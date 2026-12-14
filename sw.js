/* Service worker: lets the app open without internet and keeps it up to date.
   - The page: network first with a 3 s limit (a new version arrives as soon as there is
     internet), then the cached copy when offline or too slow.
   - Icons and manifest: cache first.
   - Google Fonts: from cache, refreshed in the background (CORS responses, never opaque).
   - Anything else (the progress backend): never touched, always the network.
   The origin j1dojika.github.io is shared by every Pages site of the account, so this
   worker only ever creates or deletes caches whose name starts with "lecon-fr-".
   VERSION is replaced by tools/publish.sh on every publish, so each publish installs
   a new worker that precaches the new files. */
const VERSION = "3ba5241";
const PREFIX = "lecon-fr-";
const APP = PREFIX + "app-" + VERSION;
const FONTS = PREFIX + "fonts-v2";
const INDEX = new URL("./", self.location).href;
// Every lesson file of index.html is listed here too, so a new lesson works offline from the first launch.
const SHELL = ["./", "lessons/lesson-01.js", "lessons/lesson-02.js", "lessons/lesson-03.js", "lessons/lesson-04.js", "lessons/lesson-05.js", "lessons/lesson-06.js", "lessons/lesson-07.js", "lessons/lesson-08.js", "lessons/lesson-09.js", "lessons/lesson-10.js", "lessons/lesson-11.js", "lessons/lesson-12.js", "lessons/lesson-13.js", "lessons/lesson-14.js", "lessons/lesson-15.js", "lessons/lesson-16.js", "lessons/lesson-17.js", "lessons/lesson-18.js", "lessons/lesson-19.js", "lessons/lesson-20.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
// Must be exactly the stylesheet URL in index.html, so the first offline launch has the fonts too.
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;600;700;800&family=Nunito:wght@400;600;700;800&display=swap";

async function cacheFonts() {
  try {
    const c = await caches.open(FONTS);
    const res = await fetch(FONT_CSS, { mode: "cors" });
    if (!res.ok) return;
    await c.put(FONT_CSS, res.clone());
    const urls = [...(await res.text()).matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map((m) => m[1]);
    await Promise.all(urls.map((u) => fetch(u, { mode: "cors" }).then((r) => (r.ok ? c.put(u, r) : null)).catch(() => null)));
  } catch (e) { /* fonts are a nicety: the app works with system fonts */ }
}

self.addEventListener("install", (event) => {
  // cache: "reload" skips the HTTP cache (GitHub Pages sends max-age=600).
  event.waitUntil(
    Promise.all([
      caches.open(APP).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))),
      cacheFonts(),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== APP && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function pageFromNetwork(req) {
  return fetch(req, { cache: "no-cache" }).then((res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(APP).then((c) => c.put(INDEX, copy));
      return res;
    }
    // A GitHub error page (404, 5xx): better the last good copy of the app.
    return caches.match(INDEX).then((hit) => hit || res);
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === "navigate") {
      event.respondWith(new Promise((resolve) => {
        let done = false;
        const fallback = () => caches.match(INDEX).then((hit) => {
          if (!done && hit) { done = true; resolve(hit); }
          return hit;
        });
        const timer = setTimeout(fallback, 3000);
        pageFromNetwork(req)
          .then((res) => { clearTimeout(timer); if (!done) { done = true; resolve(res); } })
          .catch(() => { clearTimeout(timer); fallback().then((hit) => { if (!done) { done = true; resolve(hit || Response.error()); } }); });
      }));
      return;
    }
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(APP).then((c) => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(FONTS).then((c) => c.match(req, { ignoreVary: true }).then((hit) => {
        const net = fetch(req).then((res) => {
          if (res.ok) c.put(req, res.clone());
          return res;
        }).catch(() => hit || Response.error());
        return hit || net;
      }))
    );
  }
  // Everything else (the progress backend): not intercepted.
});
