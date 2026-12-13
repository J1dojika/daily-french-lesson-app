/* Lesson 16: Raconter une expérience. Keep phrase ids permanent. See docs/lessons/lesson-16.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Отъезд и прибытие",fr:"Le départ et l’arrivée",ka:"გასვლა და მისვლა"},
{id:2,ru:"Место и обстановка",fr:"Le lieu et l’ambiance",ka:"ადგილი და გარემო"},
{id:3,ru:"Основные события",fr:"Les moments principaux",ka:"მთავარი მოვლენები"},
{id:4,ru:"Неожиданность",fr:"Un imprévu",ka:"მოულოდნელი ამბავი"},
{id:5,ru:"Рассказать о своих чувствах",fr:"Dire sa réaction",ka:"იმის აღწერა, რას გრძნობდი"}
];
const ITEMS=[
{id:"l16_part",b:1,fr:"Nous sommes partis tôt le matin.",ph:"ну сом парти то лё матэн",ru:"Мы выехали рано утром.",ka:"დილით ადრე გავედით.",note:"Nous sommes partis — «мы выехали». Tôt — рано.",noteKa:"Nous sommes partis ნიშნავს „გავედით“. Tôt — ადრე.",tiles:["Nous","sommes","partis","tôt","le","matin."]},
{id:"l16_arrive",b:1,fr:"Je suis {arrivé|arrivée} après midi.",ph:"жё сюи заривэ апрэ миди",ru:"Я {приехал|приехала} после полудня.",ka:"მე შუადღის შემდეგ მივედი.",note:"Жан пишет arrivé, Жанна — arrivée. Звучат они одинаково.",noteKa:"ჟანი წერს arrivé-ს, ჟანა — arrivée-ს. ორივე ერთნაირად ჟღერს.",tiles:["Je","suis","{arrivé|arrivée}","après","midi."]},
{id:"l16_route",b:1,fr:"Nous avons fait une partie du trajet à pied.",ph:"ну завон фэ юн парти дю тражэ а пье",ru:"Часть пути мы прошли пешком.",ka:"გზის ნაწილი ფეხით გავიარეთ.",note:"Une partie du trajet — часть всего пути.",noteKa:"Une partie du trajet მთელი გზის ნაწილია.",tiles:["Nous","avons","fait","une","partie","du","trajet","à","pied."]},
{id:"l16_installe",b:1,fr:"On s’est installés près de la fenêtre.",ph:"он сэ тансталэ прэ дё ла фёнэтр",ru:"Мы устроились у окна.",ka:"ფანჯარასთან ადგილი დავიკავეთ.",note:"Près de la fenêtre — у окна. On s’est installés: мы заняли место.",noteKa:"Près de la fenêtre ნიშნავს „ფანჯარასთან“. On s’est installés — „ადგილი დავიკავეთ“.",tiles:["On","s’est","installés","près","de","la","fenêtre."]},
{id:"l16_faisait",b:2,fr:"Il faisait frais au bord du lac.",ph:"иль фёзэ фрэ о бор дю лак",ru:"У озера было прохладно.",ka:"ტბის პირას გრილოდა.",note:"Il faisait… — так описывают, какая тогда была погода.",noteKa:"Il faisait… ასე ამბობ, მაშინ როგორი ამინდი იყო.",tiles:["Il","faisait","frais","au","bord","du","lac."]},
{id:"l16_beaucoup",b:2,fr:"Il y avait beaucoup de visiteurs.",ph:"иль явэ боку дё визитёр",ru:"Было много посетителей.",ka:"ბევრი დამთვალიერებელი იყო.",note:"Il y avait… — «там было…» в прошлом.",noteKa:"Il y avait… ნიშნავს „იქ იყო…“, როცა წარსულზე ამბობ.",tiles:["Il","y","avait","beaucoup","de","visiteurs."]},
{id:"l16_calme",b:2,fr:"Le jardin était très calme.",ph:"лё жардан этэ трэ кальм",ru:"В саду было очень спокойно.",ka:"ბაღში ძალიან მშვიდი გარემო იყო.",note:"Était говорит, каким было место во время события.",noteKa:"Était აქ გვეუბნება, როგორი იყო ადგილი იმ დროს.",tiles:["Le","jardin","était","très","calme."]},
{id:"l16_vue",b:2,fr:"On voyait les montagnes de loin.",ph:"он вуая ле монтань дё луэн",ru:"Мы видели горы издалека.",ka:"შორიდან მთებს ვხედავდით.",note:"Voyait — видели. De loin — издалека.",noteKa:"Voyait ნიშნავს „ვხედავდით“, de loin — „შორიდან“.",tiles:["On","voyait","les","montagnes","de","loin."]},
{id:"l16_commence",b:3,fr:"Nous avons commencé par une visite.",ph:"ну завон комансэ пар юн визит",ru:"Мы начали с экскурсии.",ka:"ექსკურსიით დავიწყეთ.",note:"Commencer par… — сначала сделать именно это.",noteKa:"Commencer par… ნიშნავს, რომ პირველად ეს გააკეთე.",tiles:["Nous","avons","commencé","par","une","visite."]},
{id:"l16_rencontre",b:3,fr:"J’ai rencontré une ancienne collègue.",ph:"жэ ранконтрэ юн ансьен колэг",ru:"Я {встретил|встретила} бывшую коллегу.",ka:"მე ყოფილ თანამშრომელს შევხვდი.",note:"Ancienne здесь «бывшая», с прежней работы.",noteKa:"Ancienne აქ ნიშნავს „ყოფილს“, წინა სამსახურიდან.",tiles:["J’ai","rencontré","une","ancienne","collègue."]},
{id:"l16_photos",b:3,fr:"J’ai pris des photos du marché.",ph:"жэ при дэ фото дю маршэ",ru:"Я {сфотографировал|сфотографировала} рынок.",ka:"მე ბაზარს ფოტოები გადავუღე.",note:"Prendre des photos — фотографировать. J’ai pris des photos — «я {сделал|сделала} фотографии».",noteKa:"Prendre des photos ფოტოების გადაღებაა. J’ai pris des photos ნიშნავს „ფოტოები გადავიღე“.",tiles:["J’ai","pris","des","photos","du","marché."]},
{id:"l16_ensuite",b:3,fr:"Ensuite, nous avons déjeuné dehors.",ph:"ансюит ну завон дэжёнэ дёор",ru:"Потом мы пообедали на свежем воздухе.",ka:"მერე გარეთ ვისადილეთ.",note:"Dehors — на улице, вне здания.",noteKa:"Dehors ნიშნავს „გარეთ“, შენობის გარეთ.",tiles:["Ensuite,","nous","avons","déjeuné","dehors."]},
{id:"l16_soudain",b:4,fr:"Tout à coup, la pluie a commencé.",ph:"ту та ку ла плюи а комансэ",ru:"Вдруг начался дождь.",ka:"უცებ წვიმა დაიწყო.",note:"Tout à coup — внезапно. Так можно начать рассказ о неожиданном событии.",noteKa:"Tout à coup ნიშნავს „უცებ“. ასე დაიწყე მოულოდნელი მოვლენის აღწერა.",tiles:["Tout","à","coup,","la","pluie","a","commencé."]},
{id:"l16_fermee",b:4,fr:"La salle était déjà fermée.",ph:"ла саль этэ дэжа фэрмэ",ru:"Зал уже был закрыт.",ka:"დარბაზი უკვე დაკეტილი იყო.",note:"Déjà — уже к тому моменту.",noteKa:"Déjà ნიშნავს „უკვე“, იმ დროისთვის.",tiles:["La","salle","était","déjà","fermée."]},
{id:"l16_change",b:4,fr:"Nous avons changé de programme.",ph:"ну завон шанжэ дё програм",ru:"Мы поменяли планы.",ka:"გეგმა შევცვალეთ.",note:"Changer de programme — выбрать другой план действий.",noteKa:"Changer de programme ნიშნავს სხვა გეგმის არჩევას.",tiles:["Nous","avons","changé","de","programme."]},
{id:"l16_trouve",b:4,fr:"Heureusement, j’ai trouvé un café ouvert.",ph:"ёрёзман жэ трувэ эн кафэ увэр",ru:"К счастью, я {нашёл|нашла} открытое кафе.",ka:"საბედნიეროდ, ღია კაფე ვიპოვე.",note:"Heureusement — к счастью, когда удалось решить проблему.",noteKa:"Heureusement ნიშნავს „საბედნიეროდ“, როცა გამოსავალი იპოვე.",tiles:["Heureusement,","j’ai","trouvé","un","café","ouvert."]},
{id:"l16_surprise",b:5,fr:"Ça m’a vraiment {surpris|surprise}.",ph:"са ма врэман {сюрпри|сюрприз}",ru:"Меня это очень удивило.",ka:"ამან ძალიან გამაკვირვა.",note:"Vraiment — действительно. Здесь подчёркивает удивление.",noteKa:"Vraiment ნიშნავს „ნამდვილად“. აქ გაკვირვებას უსვამს ხაზს.",tiles:["Ça","m’a","vraiment","{surpris|surprise}."]},
{id:"l16_soulage",b:5,fr:"J’étais {soulagé|soulagée} à la fin.",ph:"жэтэ сулажэ а ла фэн",ru:"В конце я {почувствовал|почувствовала} облегчение.",ka:"ბოლოს შვება ვიგრძენი.",note:"Soulagé — беспокойство прошло. На письме для женщины soulagée.",noteKa:"Soulagé ნიშნავს, რომ წუხილმა გაიარა. ქალი წერს soulagée-ს.",tiles:["J’étais","{soulagé|soulagée}","à","la","fin."]},
{id:"l16_souvenir",b:5,fr:"J’en garde un bon souvenir.",ph:"жан гард эн бон сувёнир",ru:"У меня остались хорошие воспоминания об этом.",ka:"კარგი მოგონება დამრჩა.",note:"J’en garde un bon souvenir — «у меня остались хорошие воспоминания об этом». En здесь значит «об этом».",noteKa:"J’en garde un bon souvenir ნიშნავს, რომ იმ ამბავზე კარგი მოგონება დაგრჩა. En აქ იმ ამბავს გულისხმობს.",tiles:["J’en","garde","un","bon","souvenir."]},
{id:"l16_refaire",b:5,fr:"J’aimerais refaire cette visite.",ph:"жэмрэ рёфэр сэт визит",ru:"Мне хотелось бы снова сходить на эту экскурсию.",ka:"სიამოვნებით წავიდოდი ამ ექსკურსიაზე კიდევ ერთხელ.",note:"Refaire — сделать ещё раз.",noteKa:"Refaire ნიშნავს „კიდევ ერთხელ გაკეთებას“.",tiles:["J’aimerais","refaire","cette","visite."]}
];
const GAPS=[
{item:"l16_part",t:"Nous ___ partis tôt le matin.",ru:"Мы выехали рано утром.",a:"sommes",o:["après","partie"],ka:"დილით ადრე გავედით."},
{item:"l16_arrive",t:"Je suis {arrivé|arrivée} ___ midi.",ru:"Я {приехал|приехала} после полудня.",a:"après",o:["sommes","partie"],ka:"მე შუადღის შემდეგ მივედი."},
{item:"l16_route",t:"Nous avons fait une ___ du trajet à pied.",ru:"Часть пути мы прошли пешком.",a:"partie",o:["sommes","après"],ka:"გზის ნაწილი ფეხით გავიარეთ."},
{item:"l16_installe",t:"On s’est ___ près de la fenêtre.",ru:"Мы устроились у окна.",a:"installés",o:["sommes","après"],ka:"ფანჯარასთან ადგილი დავიკავეთ."},
{item:"l16_faisait",t:"Il ___ frais au bord du lac.",ru:"У озера было прохладно.",a:"faisait",o:["visiteurs","jardin"],ka:"ტბის პირას გრილოდა."},
{item:"l16_beaucoup",t:"Il y avait beaucoup de ___.",ru:"Было много посетителей.",a:"visiteurs",o:["faisait","jardin"],ka:"ბევრი დამთვალიერებელი იყო."},
{item:"l16_calme",t:"Le ___ était très calme.",ru:"В саду было очень спокойно.",a:"jardin",o:["faisait","visiteurs"],ka:"ბაღში ძალიან მშვიდი გარემო იყო."},
{item:"l16_vue",t:"On voyait les ___ de loin.",ru:"Мы видели горы издалека.",a:"montagnes",o:["faisait","visiteurs"],ka:"შორიდან მთებს ვხედავდით."},
{item:"l16_commence",t:"Nous avons ___ par une visite.",ru:"Мы начали с экскурсии.",a:"commencé",o:["rencontré","photos"],ka:"ექსკურსიით დავიწყეთ."},
{item:"l16_rencontre",t:"J’ai ___ une ancienne collègue.",ru:"Я {встретил|встретила} бывшую коллегу.",a:"rencontré",o:["commencé","photos"],ka:"მე ყოფილ თანამშრომელს შევხვდი."},
{item:"l16_photos",t:"J’ai pris des ___ du marché.",ru:"Я {сфотографировал|сфотографировала} рынок.",a:"photos",o:["commencé","rencontré"],ka:"მე ბაზარს ფოტოები გადავუღე."},
{item:"l16_ensuite",t:"___, nous avons déjeuné dehors.",ru:"Потом мы пообедали на свежем воздухе.",a:"Ensuite",o:["commencé","rencontré"],ka:"მერე გარეთ ვისადილეთ."},
{item:"l16_soudain",t:"Tout à coup, la pluie a ___.",ru:"Вдруг начался дождь.",a:"commencé",o:["fermée","programme"],ka:"უცებ წვიმა დაიწყო."},
{item:"l16_fermee",t:"La salle était déjà ___.",ru:"Зал уже был закрыт.",a:"fermée",o:["commencé","programme"],ka:"დარბაზი უკვე დაკეტილი იყო."},
{item:"l16_change",t:"Nous avons changé de ___.",ru:"Мы поменяли планы.",a:"programme",o:["commencé","fermée"],ka:"გეგმა შევცვალეთ."},
{item:"l16_trouve",t:"___, j’ai trouvé un café ouvert.",ru:"К счастью, я {нашёл|нашла} открытое кафе.",a:"Heureusement",o:["commencé","fermée"],ka:"საბედნიეროდ, ღია კაფე ვიპოვე."},
{item:"l16_surprise",t:"Ça m’a ___ {surpris|surprise}.",ru:"Меня это очень удивило.",a:"vraiment",o:["J’étais","souvenir"],ka:"ამან ძალიან გამაკვირვა."},
{item:"l16_soulage",t:"___ {soulagé|soulagée} à la fin.",ru:"В конце я {почувствовал|почувствовала} облегчение.",a:"J’étais",o:["vraiment","souvenir"],ka:"ბოლოს შვება ვიგრძენი."},
{item:"l16_souvenir",t:"J’en garde un bon ___.",ru:"У меня остались хорошие воспоминания об этом.",a:"souvenir",o:["vraiment","J’étais"],ka:"კარგი მოგონება დამრჩა."},
{item:"l16_refaire",t:"___ refaire cette visite.",ru:"Мне хотелось бы снова сходить на эту экскурсию.",a:"J’aimerais",o:["vraiment","J’étais"],ka:"სიამოვნებით წავიდოდი ამ ექსკურსიაზე კიდევ ერთხელ."}
];
const SIT=[
{item:"l16_part",sc:"Скажи по-французски: «Мы выехали рано утром.»",a:"Nous sommes partis tôt le matin.",o:["Je suis {arrivé|arrivée} après midi.","Nous avons fait une partie du trajet à pied."],ex:"Nous sommes partis — «мы выехали». Tôt — рано.",scKa:"თქვი ფრანგულად: „დილით ადრე გავედით.“",exKa:"Nous sommes partis ნიშნავს „გავედით“. Tôt — ადრე."},
{item:"l16_arrive",sc:"Скажи по-французски: «Я {приехал|приехала} после полудня.»",a:"Je suis {arrivé|arrivée} après midi.",o:["Nous sommes partis tôt le matin.","Nous avons fait une partie du trajet à pied."],ex:"Жан пишет arrivé, Жанна — arrivée. Звучат они одинаково.",scKa:"თქვი ფრანგულად: „მე შუადღის შემდეგ მივედი.“",exKa:"ჟანი წერს arrivé-ს, ჟანა — arrivée-ს. ორივე ერთნაირად ჟღერს."},
{item:"l16_route",sc:"Скажи по-французски: «Часть пути мы прошли пешком.»",a:"Nous avons fait une partie du trajet à pied.",o:["Nous sommes partis tôt le matin.","Je suis {arrivé|arrivée} après midi."],ex:"Une partie du trajet — часть всего пути.",scKa:"თქვი ფრანგულად: „გზის ნაწილი ფეხით გავიარეთ.“",exKa:"Une partie du trajet მთელი გზის ნაწილია."},
{item:"l16_installe",sc:"Скажи по-французски: «Мы устроились у окна.»",a:"On s’est installés près de la fenêtre.",o:["Nous sommes partis tôt le matin.","Je suis {arrivé|arrivée} après midi."],ex:"Près de la fenêtre — у окна. On s’est installés: мы заняли место.",scKa:"თქვი ფრანგულად: „ფანჯარასთან ადგილი დავიკავეთ.“",exKa:"Près de la fenêtre ნიშნავს „ფანჯარასთან“. On s’est installés — „ადგილი დავიკავეთ“."},
{item:"l16_faisait",sc:"Скажи по-французски: «У озера было прохладно.»",a:"Il faisait frais au bord du lac.",o:["Il y avait beaucoup de visiteurs.","Le jardin était très calme."],ex:"Il faisait… — так описывают, какая тогда была погода.",scKa:"თქვი ფრანგულად: „ტბის პირას გრილოდა.“",exKa:"Il faisait… ასე ამბობ, მაშინ როგორი ამინდი იყო."},
{item:"l16_beaucoup",sc:"Скажи по-французски: «Было много посетителей.»",a:"Il y avait beaucoup de visiteurs.",o:["Il faisait frais au bord du lac.","Le jardin était très calme."],ex:"Il y avait… — «там было…» в прошлом.",scKa:"თქვი ფრანგულად: „ბევრი დამთვალიერებელი იყო.“",exKa:"Il y avait… ნიშნავს „იქ იყო…“, როცა წარსულზე ამბობ."},
{item:"l16_calme",sc:"Скажи по-французски: «В саду было очень спокойно.»",a:"Le jardin était très calme.",o:["Il faisait frais au bord du lac.","Il y avait beaucoup de visiteurs."],ex:"Était говорит, каким было место во время события.",scKa:"თქვი ფრანგულად: „ბაღში ძალიან მშვიდი გარემო იყო.“",exKa:"Était აქ გვეუბნება, როგორი იყო ადგილი იმ დროს."},
{item:"l16_vue",sc:"Скажи по-французски: «Мы видели горы издалека.»",a:"On voyait les montagnes de loin.",o:["Il faisait frais au bord du lac.","Il y avait beaucoup de visiteurs."],ex:"Voyait — видели. De loin — издалека.",scKa:"თქვი ფრანგულად: „შორიდან მთებს ვხედავდით.“",exKa:"Voyait ნიშნავს „ვხედავდით“, de loin — „შორიდან“."},
{item:"l16_commence",sc:"Скажи по-французски: «Мы начали с экскурсии.»",a:"Nous avons commencé par une visite.",o:["J’ai rencontré une ancienne collègue.","J’ai pris des photos du marché."],ex:"Commencer par… — сначала сделать именно это.",scKa:"თქვი ფრანგულად: „ექსკურსიით დავიწყეთ.“",exKa:"Commencer par… ნიშნავს, რომ პირველად ეს გააკეთე."},
{item:"l16_rencontre",sc:"Скажи по-французски: «Я {встретил|встретила} бывшую коллегу.»",a:"J’ai rencontré une ancienne collègue.",o:["Nous avons commencé par une visite.","J’ai pris des photos du marché."],ex:"Ancienne здесь «бывшая», с прежней работы.",scKa:"თქვი ფრანგულად: „მე ყოფილ თანამშრომელს შევხვდი.“",exKa:"Ancienne აქ ნიშნავს „ყოფილს“, წინა სამსახურიდან."},
{item:"l16_photos",sc:"Скажи по-французски: «Я {сфотографировал|сфотографировала} рынок.»",a:"J’ai pris des photos du marché.",o:["Nous avons commencé par une visite.","J’ai rencontré une ancienne collègue."],ex:"Prendre des photos — фотографировать. J’ai pris des photos — «я {сделал|сделала} фотографии».",scKa:"თქვი ფრანგულად: „მე ბაზარს ფოტოები გადავუღე.“",exKa:"Prendre des photos ფოტოების გადაღებაა. J’ai pris des photos ნიშნავს „ფოტოები გადავიღე“."},
{item:"l16_ensuite",sc:"Скажи по-французски: «Потом мы пообедали на свежем воздухе.»",a:"Ensuite, nous avons déjeuné dehors.",o:["Nous avons commencé par une visite.","J’ai rencontré une ancienne collègue."],ex:"Dehors — на улице, вне здания.",scKa:"თქვი ფრანგულად: „მერე გარეთ ვისადილეთ.“",exKa:"Dehors ნიშნავს „გარეთ“, შენობის გარეთ."},
{item:"l16_soudain",sc:"Скажи по-французски: «Вдруг начался дождь.»",a:"Tout à coup, la pluie a commencé.",o:["La salle était déjà fermée.","Nous avons changé de programme."],ex:"Tout à coup — внезапно. Так можно начать рассказ о неожиданном событии.",scKa:"თქვი ფრანგულად: „უცებ წვიმა დაიწყო.“",exKa:"Tout à coup ნიშნავს „უცებ“. ასე დაიწყე მოულოდნელი მოვლენის აღწერა."},
{item:"l16_fermee",sc:"Скажи по-французски: «Зал уже был закрыт.»",a:"La salle était déjà fermée.",o:["Tout à coup, la pluie a commencé.","Nous avons changé de programme."],ex:"Déjà — уже к тому моменту.",scKa:"თქვი ფრანგულად: „დარბაზი უკვე დაკეტილი იყო.“",exKa:"Déjà ნიშნავს „უკვე“, იმ დროისთვის."},
{item:"l16_change",sc:"Скажи по-французски: «Мы поменяли планы.»",a:"Nous avons changé de programme.",o:["Tout à coup, la pluie a commencé.","La salle était déjà fermée."],ex:"Changer de programme — выбрать другой план действий.",scKa:"თქვი ფრანგულად: „გეგმა შევცვალეთ.“",exKa:"Changer de programme ნიშნავს სხვა გეგმის არჩევას."},
{item:"l16_trouve",sc:"Скажи по-французски: «К счастью, я {нашёл|нашла} открытое кафе.»",a:"Heureusement, j’ai trouvé un café ouvert.",o:["Tout à coup, la pluie a commencé.","La salle était déjà fermée."],ex:"Heureusement — к счастью, когда удалось решить проблему.",scKa:"თქვი ფრანგულად: „საბედნიეროდ, ღია კაფე ვიპოვე.“",exKa:"Heureusement ნიშნავს „საბედნიეროდ“, როცა გამოსავალი იპოვე."},
{item:"l16_surprise",sc:"Скажи по-французски: «Меня это очень удивило.»",a:"Ça m’a vraiment {surpris|surprise}.",o:["J’étais {soulagé|soulagée} à la fin.","J’en garde un bon souvenir."],ex:"Vraiment — действительно. Здесь подчёркивает удивление.",scKa:"თქვი ფრანგულად: „ამან ძალიან გამაკვირვა.“",exKa:"Vraiment ნიშნავს „ნამდვილად“. აქ გაკვირვებას უსვამს ხაზს."},
{item:"l16_soulage",sc:"Скажи по-французски: «В конце я {почувствовал|почувствовала} облегчение.»",a:"J’étais {soulagé|soulagée} à la fin.",o:["Ça m’a vraiment {surpris|surprise}.","J’en garde un bon souvenir."],ex:"Soulagé — беспокойство прошло. На письме для женщины soulagée.",scKa:"თქვი ფრანგულად: „ბოლოს შვება ვიგრძენი.“",exKa:"Soulagé ნიშნავს, რომ წუხილმა გაიარა. ქალი წერს soulagée-ს."},
{item:"l16_souvenir",sc:"Скажи по-французски: «У меня остались хорошие воспоминания об этом.»",a:"J’en garde un bon souvenir.",o:["Ça m’a vraiment {surpris|surprise}.","J’étais {soulagé|soulagée} à la fin."],ex:"J’en garde un bon souvenir — «у меня остались хорошие воспоминания об этом». En здесь значит «об этом».",scKa:"თქვი ფრანგულად: „კარგი მოგონება დამრჩა.“",exKa:"J’en garde un bon souvenir ნიშნავს, რომ იმ ამბავზე კარგი მოგონება დაგრჩა. En აქ იმ ამბავს გულისხმობს."},
{item:"l16_refaire",sc:"Скажи по-французски: «Мне хотелось бы снова сходить на эту экскурсию.»",a:"J’aimerais refaire cette visite.",o:["Ça m’a vraiment {surpris|surprise}.","J’étais {soulagé|soulagée} à la fin."],ex:"Refaire — сделать ещё раз.",scKa:"თქვი ფრანგულად: „სიამოვნებით წავიდოდი ამ ექსკურსიაზე კიდევ ერთხელ.“",exKa:"Refaire ნიშნავს „კიდევ ერთხელ გაკეთებას“."}
];
const TYPE=[
{item:"l16_part",fr:"Nous sommes partis tôt le matin.",ph:"ну сом парти то лё матэн",ru:"Мы выехали рано утром.",ka:"დილით ადრე გავედით."},
{item:"l16_arrive",fr:"Je suis {arrivé|arrivée} après midi.",ph:"жё сюи заривэ апрэ миди",ru:"Я {приехал|приехала} после полудня.",ka:"მე შუადღის შემდეგ მივედი."},
{item:"l16_route",fr:"Nous avons fait une partie du trajet à pied.",ph:"ну завон фэ юн парти дю тражэ а пье",ru:"Часть пути мы прошли пешком.",ka:"გზის ნაწილი ფეხით გავიარეთ."},
{item:"l16_installe",fr:"On s’est installés près de la fenêtre.",ph:"он сэ тансталэ прэ дё ла фёнэтр",ru:"Мы устроились у окна.",ka:"ფანჯარასთან ადგილი დავიკავეთ."},
{item:"l16_faisait",fr:"Il faisait frais au bord du lac.",ph:"иль фёзэ фрэ о бор дю лак",ru:"У озера было прохладно.",ka:"ტბის პირას გრილოდა."},
{item:"l16_beaucoup",fr:"Il y avait beaucoup de visiteurs.",ph:"иль явэ боку дё визитёр",ru:"Было много посетителей.",ka:"ბევრი დამთვალიერებელი იყო."},
{item:"l16_calme",fr:"Le jardin était très calme.",ph:"лё жардан этэ трэ кальм",ru:"В саду было очень спокойно.",ka:"ბაღში ძალიან მშვიდი გარემო იყო."},
{item:"l16_vue",fr:"On voyait les montagnes de loin.",ph:"он вуая ле монтань дё луэн",ru:"Мы видели горы издалека.",ka:"შორიდან მთებს ვხედავდით."},
{item:"l16_commence",fr:"Nous avons commencé par une visite.",ph:"ну завон комансэ пар юн визит",ru:"Мы начали с экскурсии.",ka:"ექსკურსიით დავიწყეთ."},
{item:"l16_rencontre",fr:"J’ai rencontré une ancienne collègue.",ph:"жэ ранконтрэ юн ансьен колэг",ru:"Я {встретил|встретила} бывшую коллегу.",ka:"მე ყოფილ თანამშრომელს შევხვდი."},
{item:"l16_photos",fr:"J’ai pris des photos du marché.",ph:"жэ при дэ фото дю маршэ",ru:"Я {сфотографировал|сфотографировала} рынок.",ka:"მე ბაზარს ფოტოები გადავუღე."},
{item:"l16_ensuite",fr:"Ensuite, nous avons déjeuné dehors.",ph:"ансюит ну завон дэжёнэ дёор",ru:"Потом мы пообедали на свежем воздухе.",ka:"მერე გარეთ ვისადილეთ."},
{item:"l16_soudain",fr:"Tout à coup, la pluie a commencé.",ph:"ту та ку ла плюи а комансэ",ru:"Вдруг начался дождь.",ka:"უცებ წვიმა დაიწყო."},
{item:"l16_fermee",fr:"La salle était déjà fermée.",ph:"ла саль этэ дэжа фэрмэ",ru:"Зал уже был закрыт.",ka:"დარბაზი უკვე დაკეტილი იყო."},
{item:"l16_change",fr:"Nous avons changé de programme.",ph:"ну завон шанжэ дё програм",ru:"Мы поменяли планы.",ka:"გეგმა შევცვალეთ."},
{item:"l16_trouve",fr:"Heureusement, j’ai trouvé un café ouvert.",ph:"ёрёзман жэ трувэ эн кафэ увэр",ru:"К счастью, я {нашёл|нашла} открытое кафе.",ka:"საბედნიეროდ, ღია კაფე ვიპოვე."},
{item:"l16_surprise",fr:"Ça m’a vraiment {surpris|surprise}.",ph:"са ма врэман {сюрпри|сюрприз}",ru:"Меня это очень удивило.",ka:"ამან ძალიან გამაკვირვა."},
{item:"l16_soulage",fr:"J’étais {soulagé|soulagée} à la fin.",ph:"жэтэ сулажэ а ла фэн",ru:"В конце я {почувствовал|почувствовала} облегчение.",ka:"ბოლოს შვება ვიგრძენი."},
{item:"l16_souvenir",fr:"J’en garde un bon souvenir.",ph:"жан гард эн бон сувёнир",ru:"У меня остались хорошие воспоминания об этом.",ka:"კარგი მოგონება დამრჩა."},
{item:"l16_refaire",fr:"J’aimerais refaire cette visite.",ph:"жэмрэ рёфэр сэт визит",ru:"Мне хотелось бы снова сходить на эту экскурсию.",ka:"სიამოვნებით წავიდოდი ამ ექსკურსიაზე კიდევ ერთხელ."}
];
const DIAL=[
{w:"Nina",fr:"Nous sommes partis tôt pour nous promener près du lac.",ru:"Мы уехали рано, чтобы погулять у озера.",p:1.17,ka:"ტბასთან სასეირნოდ ადრე წავედით."},
{w:"Hugo",fr:"Il faisait beau ?",ru:"Погода была хорошая?",p:0.85,ka:"კარგი ამინდი იყო?"},
{w:"Nina",fr:"Au début, oui. Tout à coup, la pluie a commencé.",ru:"Вначале да. Вдруг начался дождь.",p:1.17,ka:"თავიდან კი. მერე უცებ წვიმა დაიწყო."},
{w:"Hugo",fr:"Alors vous avez changé de programme ?",ru:"Тогда вы поменяли планы?",p:0.85,ka:"მაშინ გეგმა შეცვალეთ?"},
{w:"Nina",fr:"Oui, nous avons déjeuné au café. J’ai rencontré une ancienne collègue. J’en garde un bon souvenir.",ru:"Да, пообедали в кафе. Я встретила бывшую коллегу. У меня остались хорошие воспоминания об этом.",p:1.17,ka:"დიახ, კაფეში ვისადილეთ. ყოფილ თანამშრომელს შევხვდი. კარგი მოგონება დამრჩა."}
];
const DQ=[
{q:"Куда они сначала отправились?",a:"К озеру",o:["На вокзал","На рынок"],qKa:"ჯერ სად წავიდნენ?",aKa:"ტბასთან",oKa:["სადგურზე","ბაზარში"]},
{q:"Что изменило планы?",a:"Дождь",o:["Опоздание поезда","Закрытие кафе"],qKa:"გეგმა რამ შეცვალა?",aKa:"წვიმამ",oKa:["მატარებლის დაგვიანებამ","კაფეს დაკეტვამ"]},
{q:"Кого встретила Нина?",a:"Бывшую коллегу",o:["Соседа","Сестру"],qKa:"ნინა ვის შეხვდა?",aKa:"ყოფილ თანამშრომელს",oKa:["მეზობელს","დას"]}
];
const OQ=[
{q:"À quelle heure êtes-vous partis ?",item:"l16_part",ru:"Во сколько вы выехали?",a:"Nous sommes partis à huit heures du matin.",ka:"რომელ საათზე გახვედით?"},
{q:"Quel temps faisait-il au départ ?",item:"l16_faisait",ru:"Какая сначала была погода?",a:"Il faisait frais, mais il y avait du soleil.",ka:"თავიდან როგორი ამინდი იყო?"},
{q:"Quel souvenir gardez-vous de la journée ?",item:"l16_souvenir",ru:"Какое воспоминание осталось от этого дня?",a:"J’en garde un bon souvenir parce que j’ai rencontré une ancienne collègue.",ka:"რა დაგამახსოვრდათ იმ დღიდან?"}
];
const RULES=[
{n:1,ru:"Отъезд и прибытие",ka:"გასვლა და მისვლა",html:()=>"<p>"+esc(T("Nous sommes partis — «мы выехали». Tôt — рано.","Nous sommes partis ნიშნავს „გავედით“. Tôt — ადრე."))+"</p>"+exl("Nous sommes partis tôt le matin.",T("Мы выехали рано утром.","დილით ადრე გავედით."))+exl("Je suis {arrivé|arrivée} après midi.",T("Я {приехал|приехала} после полудня.","მე შუადღის შემდეგ მივედი."))},
{n:2,ru:"Место и обстановка",ka:"ადგილი და გარემო",html:()=>"<p>"+esc(T("Il faisait… — так описывают, какая тогда была погода.","Il faisait… ასე ამბობ, მაშინ როგორი ამინდი იყო."))+"</p>"+exl("Il faisait frais au bord du lac.",T("У озера было прохладно.","ტბის პირას გრილოდა."))+exl("Il y avait beaucoup de visiteurs.",T("Было много посетителей.","ბევრი დამთვალიერებელი იყო."))},
{n:3,ru:"Основные события",ka:"მთავარი მოვლენები",html:()=>"<p>"+esc(T("Commencer par… — сначала сделать именно это.","Commencer par… ნიშნავს, რომ პირველად ეს გააკეთე."))+"</p>"+exl("Nous avons commencé par une visite.",T("Мы начали с экскурсии.","ექსკურსიით დავიწყეთ."))+exl("J’ai rencontré une ancienne collègue.",T("Я {встретил|встретила} бывшую коллегу.","მე ყოფილ თანამშრომელს შევხვდი."))},
{n:4,ru:"Неожиданность",ka:"მოულოდნელი ამბავი",html:()=>"<p>"+esc(T("Tout à coup — внезапно. Так можно начать рассказ о неожиданном событии.","Tout à coup ნიშნავს „უცებ“. ასე დაიწყე მოულოდნელი მოვლენის აღწერა."))+"</p>"+exl("Tout à coup, la pluie a commencé.",T("Вдруг начался дождь.","უცებ წვიმა დაიწყო."))+exl("La salle était déjà fermée.",T("Зал уже был закрыт.","დარბაზი უკვე დაკეტილი იყო."))},
{n:5,ru:"Сказать о своих чувствах",ka:"იმის აღწერა, რას გრძნობდი",html:()=>"<p>"+esc(T("Vraiment — действительно. Здесь подчёркивает удивление.","Vraiment ნიშნავს „ნამდვილად“. აქ გაკვირვებას უსვამს ხაზს."))+"</p>"+exl("Ça m’a vraiment {surpris|surprise}.",T("Меня это очень удивило.","ამან ძალიან გამაკვირვა."))+exl("J’étais {soulagé|soulagée} à la fin.",T("В конце я {почувствовал|почувствовала} облегчение.","ბოლოს შვება ვიგრძენი."))}
];
const RULE_FOR={l16_part:1,l16_faisait:2,l16_commence:3,l16_soudain:4,l16_surprise:5};
(window.LESSONS=window.LESSONS||[]).push({n:16,fr:"Raconter une expérience",ru:"Рассказать о поездке или событии",ka:"მოყევი, სად იყავი და რა მოხდა",
med:{kind:"Carte postale",fr:["Nous sommes partis tôt le matin.","Il faisait frais au bord du lac.","Tout à coup, la pluie a commencé.","Mais j’en garde un bon souvenir !","Nina"],items:["l16_part","l16_faisait"],pts:[{ru:"Нина пишет, что они выехали рано утром.",ka:"ნინა წერს, რომ დილით ადრე გავიდნენ."},{ru:"У озера было прохладно.",ka:"ტბის პირას გრილოდა."},{ru:"Вдруг пошёл дождь, но у Нины остались хорошие воспоминания.",ka:"უცებ წვიმა დაიწყო, მაგრამ ნინას კარგი მოგონება დარჩა."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l16_part","l16_faisait","l16_souvenir"],dq:DQ,about:["Dimanche, nous sommes partis tôt pour aller au lac.","L’endroit était calme. Tout à coup, la pluie a commencé.","Nous avons changé de programme et nous avons déjeuné à l’abri.","J’ai aimé la journée. J’aimerais refaire cette visite."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"После дождя",ka:"წვიმის შემდეგ",scene:"Послушай рассказ и найди причину смены плана.",sceneKa:"მოუსმინე ამბავს და გაიგე, რატომ შეიცვალა გეგმა."},place:"Опиши место, расскажи, как планы изменились, и поделись впечатлениями.",placeKa:"აღწერე ადგილი, მოყევი, როგორ შეიცვალა გეგმა და გაგვიზიარე შთაბეჭდილება.",frame:["Dimanche, nous sommes partis …","L’endroit était … Tout à coup, …","Nous avons changé …","J’ai aimé … J’aimerais …"],
packs:[
[
{fr:"un trajet",ru:"поездка, путь",ka:"მგზავრობა, გზა"},
{fr:"un départ",ru:"отъезд",ka:"გასვლა"},
{fr:"une arrivée",ru:"прибытие",ka:"მისვლა"},
{fr:"une étape",ru:"этап",ka:"ეტაპი"},
{fr:"la rive",ru:"берег",ka:"ნაპირი"},
{fr:"un sentier",ru:"тропинка",ka:"ბილიკი"},
{fr:"une randonnée",ru:"пеший поход",ka:"ლაშქრობა"},
{fr:"une rencontre",ru:"встреча",ka:"შეხვედრა"}
],
[
{fr:"une averse",ru:"короткий сильный дождь",ka:"ხანმოკლე ძლიერი წვიმა"},
{fr:"le calme",ru:"спокойствие",ka:"სიმშვიდე"},
{fr:"une surprise",ru:"неожиданность",ka:"მოულოდნელი ამბავი"},
{fr:"un imprévu",ru:"непредвиденное событие",ka:"გაუთვალისწინებელი ამბავი"},
{fr:"un soulagement",ru:"облегчение",ka:"შვება"},
{fr:"une déception",ru:"разочарование",ka:"იმედგაცრუება"},
{fr:"un bon souvenir",ru:"приятное воспоминание",ka:"კარგი მოგონება"},
{fr:"un moment agréable",ru:"приятный момент",ka:"სასიამოვნო მომენტი"}
]
]});
})();
