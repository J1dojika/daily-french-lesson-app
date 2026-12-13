/* Lesson 18: La météo, les saisons et les lieux. Keep phrase ids permanent. See docs/lessons/lesson-18.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Говорить о погоде",fr:"Parler de la météo",ka:"ამინდზე საუბარი"},
{id:2,ru:"Времена года",fr:"Les saisons",ka:"წელიწადის დროები"},
{id:3,ru:"Читать карту",fr:"Lire un plan",ka:"რუკის კითხვა"},
{id:4,ru:"Описать место",fr:"Décrire un endroit",ka:"ადგილის აღწერა"},
{id:5,ru:"Изменить планы из-за погоды",fr:"Adapter un projet",ka:"ამინდის გამო გეგმის შეცვლა"}
];
const ITEMS=[
{id:"l18_soleil",b:1,fr:"Il fera beau demain matin.",ph:"иль фёра бо дёмэн матэн",ru:"Завтра утром будет хорошая погода.",ka:"ხვალ დილით კარგი ამინდი იქნება.",note:"Il fera beau — хорошая погода по прогнозу.",noteKa:"Il fera beau ნიშნავს, რომ კარგი ამინდია მოსალოდნელი.",tiles:["Il","fera","beau","demain","matin."]},
{id:"l18_pluie",b:1,fr:"Il va pleuvoir en fin de journée.",ph:"иль ва плёвуар ан фэн дё журнэ",ru:"Под конец дня пойдёт дождь.",ka:"დღის ბოლოს იწვიმებს.",note:"En fin de journée — ближе к концу дня.",noteKa:"En fin de journée ნიშნავს „დღის ბოლოსკენ“.",tiles:["Il","va","pleuvoir","en","fin","de","journée."]},
{id:"l18_vent",b:1,fr:"Il y aura du vent près du lac.",ph:"иль йора дю ван прэ дю лак",ru:"У озера будет ветрено.",ka:"ტბასთან ქარი იქნება.",note:"Il y aura… — «будет…». Например, Il y aura du vent — «будет ветер».",noteKa:"Il y aura… ნიშნავს „იქნება…“. მაგალითად, Il y aura du vent — „ქარი იქნება“.",tiles:["Il","y","aura","du","vent","près","du","lac."]},
{id:"l18_chaleur",b:1,fr:"La température monte dans l’après-midi.",ph:"ла тампэратюр монт дан лапрэ-миди",ru:"Во второй половине дня температура поднимается.",ka:"შუადღის შემდეგ ტემპერატურა იმატებს.",note:"Monte — поднимается. Baisse — опускается.",noteKa:"Monte იმატებს, baisse — იკლებს.",tiles:["La","température","monte","dans","l’après-midi."]},
{id:"l18_printemps",b:2,fr:"Au printemps, les journées sont plus longues.",ph:"о прэнтан ле журнэ сон плю лонг",ru:"Весной дни длиннее.",ka:"გაზაფხულზე დღეები უფრო გრძელია.",note:"Au printemps — весной. Les journées sont plus longues: дольше светло.",noteKa:"Au printemps ნიშნავს „გაზაფხულზე“. Les journées sont plus longues: გარეთ უფრო დიდხანს არის ნათელი.",tiles:["Au","printemps,","les","journées","sont","plus","longues."]},
{id:"l18_ete",b:2,fr:"En été, je préfère sortir tôt.",ph:"ан нэтэ жё прэфэр сортир то",ru:"Летом я предпочитаю выходить пораньше.",ka:"ზაფხულში გარეთ ადრე გასვლა მირჩევნია.",note:"En été — «летом». Tôt — «рано». Здесь речь о времени, когда ещё не жарко.",noteKa:"En été ნიშნავს „ზაფხულში“, tôt — „ადრე“. აქ ადამიანი გარეთ გადის, სანამ დაცხება.",tiles:["En","été,","je","préfère","sortir","tôt."]},
{id:"l18_hiver",b:2,fr:"Il faisait très froid en hiver.",ph:"иль фёзэ трэ фруа ан нивэр",ru:"Зимой было очень холодно.",ka:"ზამთარში ძალიან ციოდა.",note:"Il faisait froid — так было тогда, в прошлом.",noteKa:"Il faisait froid აღწერს, როგორ ციოდა მაშინ.",tiles:["Il","faisait","très","froid","en","hiver."]},
{id:"l18_automne",b:2,fr:"Le parc est plus calme en automne.",ph:"лё парк э плю кальм ан нотон",ru:"Осенью в парке спокойнее.",ka:"შემოდგომაზე პარკში უფრო სიმშვიდეა.",note:"En automne — осенью. Plus calme — спокойнее.",noteKa:"En automne შემოდგომაზეა, plus calme — უფრო მშვიდი.",tiles:["Le","parc","est","plus","calme","en","automne."]},
{id:"l18_nord",b:3,fr:"Le village se trouve au nord du lac.",ph:"лё вилаж сё трув о нор дю лак",ru:"Деревня находится к северу от озера.",ka:"სოფელი ტბის ჩრდილოეთითაა.",note:"Au nord de… — к северу от…; на карте обычно сверху.",noteKa:"Au nord de… ნიშნავს „…-ის ჩრდილოეთით“. რუკაზე ჩვეულებრივ ზემოთაა.",tiles:["Le","village","se","trouve","au","nord","du","lac."]},
{id:"l18_chemin",b:3,fr:"Le chemin commence après le pont.",ph:"лё шёмэн команс апрэ лё пон",ru:"Тропа начинается после моста.",ka:"ბილიკი ხიდის შემდეგ იწყება.",note:"Après le pont — пройти мост и только потом искать путь.",noteKa:"Après le pont ნიშნავს, რომ ჯერ ხიდზე უნდა გადახვიდე და მერე ბილიკი მოძებნო.",tiles:["Le","chemin","commence","après","le","pont."]},
{id:"l18_riviere",b:3,fr:"Suivez la rivière jusqu’au parc.",ph:"сюивэ ла ривьэр жюско парк",ru:"Идите вдоль реки до парка.",ka:"მდინარეს პარკამდე გაჰყევით.",note:"Suivez la rivière — держитесь рядом с рекой по пути.",noteKa:"Suivez la rivière ნიშნავს, რომ მდინარეს უნდა გაუყვე.",tiles:["Suivez","la","rivière","jusqu’au","parc."]},
{id:"l18_fermee",b:3,fr:"L’entrée de l’est est fermée.",ph:"лантрэ дё лэст э фэрмэ",ru:"Восточный вход закрыт.",ka:"აღმოსავლეთის მხარეს შესასვლელი დაკეტილია.",note:"L’est — восток. L’ouest — запад.",noteKa:"L’est აღმოსავლეთია, l’ouest — დასავლეთი.",tiles:["L’entrée","de","l’est","est","fermée."]},
{id:"l18_calme",b:4,fr:"C’est un endroit calme, loin du centre.",ph:"сэ тэн нандруа кальм луэн дю сантр",ru:"Это тихое место, далеко от центра.",ka:"ეს ცენტრიდან მოშორებული, მშვიდი ადგილია.",note:"Loin du centre — далеко от центра. Près du centre — близко.",noteKa:"Loin du centre ცენტრიდან შორსაა, près du centre — ცენტრთან ახლოს.",tiles:["C’est","un","endroit","calme,","loin","du","centre."]},
{id:"l18_vue",b:4,fr:"On a une belle vue sur la vallée.",ph:"он на юн бэль вю сюр ла валэ",ru:"Оттуда красивый вид на долину.",ka:"იქიდან ხეობის ლამაზი ხედი იშლება.",note:"Une belle vue sur… — красивый вид, например на долину.",noteKa:"Une belle vue sur… ასე ამბობ, როცა საიდანღაც ლამაზი ხედი იშლება, მაგალითად, ხეობაზე.",tiles:["On","a","une","belle","vue","sur","la","vallée."]},
{id:"l18_viens",b:4,fr:"J’y vais quand il fait beau.",ph:"жи вэ кан тиль фэ бо",ru:"Я хожу туда, когда хорошая погода.",ka:"მე იქ კარგ ამინდში დავდივარ.",note:"Y здесь заменяет уже названное место: туда.",noteKa:"Y აქ უკვე დასახელებულ ადგილს ცვლის და ნიშნავს „იქ“.",tiles:["J’y","vais","quand","il","fait","beau."]},
{id:"l18_famille",b:4,fr:"C’est un bon endroit pour se promener en famille.",ph:"сэ тэн бон нандруа пур сё промёнэ ан фамий",ru:"Это хорошее место для прогулок с семьёй.",ka:"ეს კარგი ადგილია ოჯახთან ერთად სასეირნოდ.",note:"En famille — вместе со своей семьёй.",noteKa:"En famille ნიშნავს ოჯახთან ერთად.",tiles:["C’est","un","bon","endroit","pour","se","promener","en","famille."]},
{id:"l18_continuer",b:5,fr:"S’il ne pleut pas, on continuera jusqu’au lac.",ph:"силь нё плё па он континюра жюско лак",ru:"Если дождя не будет, пойдём дальше до озера.",ka:"თუ არ იწვიმებს, გზას ტბამდე გავაგრძელებთ.",note:"S’il ne pleut pas — если дождя не будет.",noteKa:"S’il ne pleut pas ნიშნავს „თუ არ იწვიმებს“.",tiles:["S’il","ne","pleut","pas,","on","continuera","jusqu’au","lac."]},
{id:"l18_changer",b:5,fr:"On va changer de programme à cause du vent.",ph:"он ва шанжэ дё програм а коз дю ван",ru:"Мы поменяем планы из-за ветра.",ka:"ქარის გამო გეგმას შევცვლით.",note:"À cause du vent значит «из-за ветра».",noteKa:"À cause du vent ნიშნავს „ქარის გამო“.",tiles:["On","va","changer","de","programme","à","cause","du","vent."]},
{id:"l18_interieur",b:5,fr:"Je propose une visite à l’intérieur.",ph:"жё пропоз юн визит а лентэрьёр",ru:"Предлагаю экскурсию в помещении.",ka:"შენობაში დათვალიერებას გთავაზობ.",note:"À l’intérieur — внутри. Dehors — снаружи.",noteKa:"À l’intérieur შიგნითაა, dehors — გარეთ.",tiles:["Je","propose","une","visite","à","l’intérieur."]},
{id:"l18_attendre",b:5,fr:"Attendons que la pluie s’arrête.",ph:"атандон кё ла плюи сарэт",ru:"Давайте подождём, пока дождь пройдёт.",ka:"მოვიცადოთ, სანამ წვიმა გადაიღებს.",note:"Attendons… — «давайте подождём…».",noteKa:"Attendons… ნიშნავს „მოვიცადოთ…“.",tiles:["Attendons","que","la","pluie","s’arrête."]}
];
const GAPS=[
{item:"l18_soleil",t:"Il fera beau ___ matin.",ru:"Завтра утром будет хорошая погода.",a:"demain",o:["pleuvoir","aura"],ka:"ხვალ დილით კარგი ამინდი იქნება."},
{item:"l18_pluie",t:"Il va ___ en fin de journée.",ru:"Под конец дня пойдёт дождь.",a:"pleuvoir",o:["demain","aura"],ka:"დღის ბოლოს იწვიმებს."},
{item:"l18_vent",t:"Il y ___ du vent près du lac.",ru:"У озера будет ветрено.",a:"aura",o:["demain","pleuvoir"],ka:"ტბასთან ქარი იქნება."},
{item:"l18_chaleur",t:"La température monte dans ___.",ru:"Во второй половине дня температура поднимается.",a:"l’après-midi",o:["demain","pleuvoir"],ka:"შუადღის შემდეგ ტემპერატურა იმატებს."},
{item:"l18_printemps",t:"Au ___, les journées sont plus longues.",ru:"Весной дни длиннее.",a:"printemps",o:["préfère","faisait"],ka:"გაზაფხულზე დღეები უფრო გრძელია."},
{item:"l18_ete",t:"En été, je ___ sortir tôt.",ru:"Летом я предпочитаю выходить пораньше.",a:"préfère",o:["printemps","faisait"],ka:"ზაფხულში გარეთ ადრე გასვლა მირჩევნია."},
{item:"l18_hiver",t:"Il ___ très froid en hiver.",ru:"Зимой было очень холодно.",a:"faisait",o:["printemps","préfère"],ka:"ზამთარში ძალიან ციოდა."},
{item:"l18_automne",t:"Le parc est plus calme en ___.",ru:"Осенью в парке спокойнее.",a:"automne",o:["printemps","préfère"],ka:"შემოდგომაზე პარკში უფრო სიმშვიდეა."},
{item:"l18_nord",t:"Le ___ se trouve au nord du lac.",ru:"Деревня находится к северу от озера.",a:"village",o:["commence","jusqu’au"],ka:"სოფელი ტბის ჩრდილოეთითაა."},
{item:"l18_chemin",t:"Le chemin ___ après le pont.",ru:"Тропа начинается после моста.",a:"commence",o:["village","jusqu’au"],ka:"ბილიკი ხიდის შემდეგ იწყება."},
{item:"l18_riviere",t:"Suivez la rivière ___ parc.",ru:"Идите вдоль реки до парка.",a:"jusqu’au",o:["village","commence"],ka:"მდინარეს პარკამდე გაჰყევით."},
{item:"l18_fermee",t:"___ de l’est est fermée.",ru:"Восточный вход закрыт.",a:"L’entrée",o:["village","commence"],ka:"აღმოსავლეთის მხარეს შესასვლელი დაკეტილია."},
{item:"l18_calme",t:"C’est un ___ calme, loin du centre.",ru:"Это тихое место, далеко от центра.",a:"endroit",o:["vallée","quand"],ka:"ეს ცენტრიდან მოშორებული, მშვიდი ადგილია."},
{item:"l18_vue",t:"On a une belle vue sur la ___.",ru:"Оттуда красивый вид на долину.",a:"vallée",o:["endroit","quand"],ka:"იქიდან ხეობის ლამაზი ხედი იშლება."},
{item:"l18_viens",t:"J’y vais ___ il fait beau.",ru:"Я хожу туда, когда хорошая погода.",a:"quand",o:["endroit","vallée"],ka:"მე იქ კარგ ამინდში დავდივარ."},
{item:"l18_famille",t:"C’est un bon endroit pour se ___ en famille.",ru:"Это хорошее место для прогулок с семьёй.",a:"promener",o:["endroit","vallée"],ka:"ეს კარგი ადგილია ოჯახთან ერთად სასეირნოდ."},
{item:"l18_continuer",t:"S’il ne pleut pas, on ___ jusqu’au lac.",ru:"Если дождя не будет, пойдём дальше до озера.",a:"continuera",o:["programme","l’intérieur"],ka:"თუ არ იწვიმებს, გზას ტბამდე გავაგრძელებთ."},
{item:"l18_changer",t:"On va changer de ___ à cause du vent.",ru:"Мы поменяем планы из-за ветра.",a:"programme",o:["continuera","l’intérieur"],ka:"ქარის გამო გეგმას შევცვლით."},
{item:"l18_interieur",t:"Je propose une visite à ___.",ru:"Предлагаю экскурсию в помещении.",a:"l’intérieur",o:["continuera","programme"],ka:"შენობაში დათვალიერებას გთავაზობ."},
{item:"l18_attendre",t:"___ que la pluie s’arrête.",ru:"Давайте подождём, пока дождь пройдёт.",a:"Attendons",o:["continuera","programme"],ka:"მოვიცადოთ, სანამ წვიმა გადაიღებს."}
];
const SIT=[
{item:"l18_soleil",sc:"Скажи по-французски: «Завтра утром будет хорошая погода.»",a:"Il fera beau demain matin.",o:["Il va pleuvoir en fin de journée.","Il y aura du vent près du lac."],ex:"Il fera beau — хорошая погода по прогнозу.",scKa:"თქვი ფრანგულად: „ხვალ დილით კარგი ამინდი იქნება.“",exKa:"Il fera beau ნიშნავს, რომ კარგი ამინდია მოსალოდნელი."},
{item:"l18_pluie",sc:"Скажи по-французски: «Под конец дня пойдёт дождь.»",a:"Il va pleuvoir en fin de journée.",o:["Il fera beau demain matin.","Il y aura du vent près du lac."],ex:"En fin de journée — ближе к концу дня.",scKa:"თქვი ფრანგულად: „დღის ბოლოს იწვიმებს.“",exKa:"En fin de journée ნიშნავს „დღის ბოლოსკენ“."},
{item:"l18_vent",sc:"Скажи по-французски: «У озера будет ветрено.»",a:"Il y aura du vent près du lac.",o:["Il fera beau demain matin.","Il va pleuvoir en fin de journée."],ex:"Il y aura… — «будет…». Например, Il y aura du vent — «будет ветер».",scKa:"თქვი ფრანგულად: „ტბასთან ქარი იქნება.“",exKa:"Il y aura… ნიშნავს „იქნება…“. მაგალითად, Il y aura du vent — „ქარი იქნება“."},
{item:"l18_chaleur",sc:"Скажи по-французски: «Во второй половине дня температура поднимается.»",a:"La température monte dans l’après-midi.",o:["Il fera beau demain matin.","Il va pleuvoir en fin de journée."],ex:"Monte — поднимается. Baisse — опускается.",scKa:"თქვი ფრანგულად: „შუადღის შემდეგ ტემპერატურა იმატებს.“",exKa:"Monte იმატებს, baisse — იკლებს."},
{item:"l18_printemps",sc:"Скажи по-французски: «Весной дни длиннее.»",a:"Au printemps, les journées sont plus longues.",o:["En été, je préfère sortir tôt.","Il faisait très froid en hiver."],ex:"Au printemps — весной. Les journées sont plus longues: дольше светло.",scKa:"თქვი ფრანგულად: „გაზაფხულზე დღეები უფრო გრძელია.“",exKa:"Au printemps ნიშნავს „გაზაფხულზე“. Les journées sont plus longues: გარეთ უფრო დიდხანს არის ნათელი."},
{item:"l18_ete",sc:"Скажи по-французски: «Летом я предпочитаю выходить пораньше.»",a:"En été, je préfère sortir tôt.",o:["Au printemps, les journées sont plus longues.","Il faisait très froid en hiver."],ex:"En été — «летом». Tôt — «рано». Здесь речь о времени, когда ещё не жарко.",scKa:"თქვი ფრანგულად: „ზაფხულში გარეთ ადრე გასვლა მირჩევნია.“",exKa:"En été ნიშნავს „ზაფხულში“, tôt — „ადრე“. აქ ადამიანი გარეთ გადის, სანამ დაცხება."},
{item:"l18_hiver",sc:"Скажи по-французски: «Зимой было очень холодно.»",a:"Il faisait très froid en hiver.",o:["Au printemps, les journées sont plus longues.","En été, je préfère sortir tôt."],ex:"Il faisait froid — так было тогда, в прошлом.",scKa:"თქვი ფრანგულად: „ზამთარში ძალიან ციოდა.“",exKa:"Il faisait froid აღწერს, როგორ ციოდა მაშინ."},
{item:"l18_automne",sc:"Скажи по-французски: «Осенью в парке спокойнее.»",a:"Le parc est plus calme en automne.",o:["Au printemps, les journées sont plus longues.","En été, je préfère sortir tôt."],ex:"En automne — осенью. Plus calme — спокойнее.",scKa:"თქვი ფრანგულად: „შემოდგომაზე პარკში უფრო სიმშვიდეა.“",exKa:"En automne შემოდგომაზეა, plus calme — უფრო მშვიდი."},
{item:"l18_nord",sc:"Скажи по-французски: «Деревня находится к северу от озера.»",a:"Le village se trouve au nord du lac.",o:["Le chemin commence après le pont.","Suivez la rivière jusqu’au parc."],ex:"Au nord de… — к северу от…; на карте обычно сверху.",scKa:"თქვი ფრანგულად: „სოფელი ტბის ჩრდილოეთითაა.“",exKa:"Au nord de… ნიშნავს „…-ის ჩრდილოეთით“. რუკაზე ჩვეულებრივ ზემოთაა."},
{item:"l18_chemin",sc:"Скажи по-французски: «Тропа начинается после моста.»",a:"Le chemin commence après le pont.",o:["Le village se trouve au nord du lac.","Suivez la rivière jusqu’au parc."],ex:"Après le pont — пройти мост и только потом искать путь.",scKa:"თქვი ფრანგულად: „ბილიკი ხიდის შემდეგ იწყება.“",exKa:"Après le pont ნიშნავს, რომ ჯერ ხიდზე უნდა გადახვიდე და მერე ბილიკი მოძებნო."},
{item:"l18_riviere",sc:"Скажи по-французски: «Идите вдоль реки до парка.»",a:"Suivez la rivière jusqu’au parc.",o:["Le village se trouve au nord du lac.","Le chemin commence après le pont."],ex:"Suivez la rivière — держитесь рядом с рекой по пути.",scKa:"თქვი ფრანგულად: „მდინარეს პარკამდე გაჰყევით.“",exKa:"Suivez la rivière ნიშნავს, რომ მდინარეს უნდა გაუყვე."},
{item:"l18_fermee",sc:"Скажи по-французски: «Восточный вход закрыт.»",a:"L’entrée de l’est est fermée.",o:["Le village se trouve au nord du lac.","Le chemin commence après le pont."],ex:"L’est — восток. L’ouest — запад.",scKa:"თქვი ფრანგულად: „აღმოსავლეთის მხარეს შესასვლელი დაკეტილია.“",exKa:"L’est აღმოსავლეთია, l’ouest — დასავლეთი."},
{item:"l18_calme",sc:"Скажи по-французски: «Это тихое место, далеко от центра.»",a:"C’est un endroit calme, loin du centre.",o:["On a une belle vue sur la vallée.","J’y vais quand il fait beau."],ex:"Loin du centre — далеко от центра. Près du centre — близко.",scKa:"თქვი ფრანგულად: „ეს ცენტრიდან მოშორებული, მშვიდი ადგილია.“",exKa:"Loin du centre ცენტრიდან შორსაა, près du centre — ცენტრთან ახლოს."},
{item:"l18_vue",sc:"Скажи по-французски: «Оттуда красивый вид на долину.»",a:"On a une belle vue sur la vallée.",o:["C’est un endroit calme, loin du centre.","J’y vais quand il fait beau."],ex:"Une belle vue sur… — красивый вид, например на долину.",scKa:"თქვი ფრანგულად: „იქიდან ხეობის ლამაზი ხედი იშლება.“",exKa:"Une belle vue sur… ასე ამბობ, როცა საიდანღაც ლამაზი ხედი იშლება, მაგალითად, ხეობაზე."},
{item:"l18_viens",sc:"Скажи по-французски: «Я хожу туда, когда хорошая погода.»",a:"J’y vais quand il fait beau.",o:["C’est un endroit calme, loin du centre.","On a une belle vue sur la vallée."],ex:"Y здесь заменяет уже названное место: туда.",scKa:"თქვი ფრანგულად: „მე იქ კარგ ამინდში დავდივარ.“",exKa:"Y აქ უკვე დასახელებულ ადგილს ცვლის და ნიშნავს „იქ“."},
{item:"l18_famille",sc:"Скажи по-французски: «Это хорошее место для прогулок с семьёй.»",a:"C’est un bon endroit pour se promener en famille.",o:["C’est un endroit calme, loin du centre.","On a une belle vue sur la vallée."],ex:"En famille — вместе со своей семьёй.",scKa:"თქვი ფრანგულად: „ეს კარგი ადგილია ოჯახთან ერთად სასეირნოდ.“",exKa:"En famille ნიშნავს ოჯახთან ერთად."},
{item:"l18_continuer",sc:"Скажи по-французски: «Если дождя не будет, пойдём дальше до озера.»",a:"S’il ne pleut pas, on continuera jusqu’au lac.",o:["On va changer de programme à cause du vent.","Je propose une visite à l’intérieur."],ex:"S’il ne pleut pas — если дождя не будет.",scKa:"თქვი ფრანგულად: „თუ არ იწვიმებს, გზას ტბამდე გავაგრძელებთ.“",exKa:"S’il ne pleut pas ნიშნავს „თუ არ იწვიმებს“."},
{item:"l18_changer",sc:"Скажи по-французски: «Мы поменяем планы из-за ветра.»",a:"On va changer de programme à cause du vent.",o:["S’il ne pleut pas, on continuera jusqu’au lac.","Je propose une visite à l’intérieur."],ex:"À cause du vent значит «из-за ветра».",scKa:"თქვი ფრანგულად: „ქარის გამო გეგმას შევცვლით.“",exKa:"À cause du vent ნიშნავს „ქარის გამო“."},
{item:"l18_interieur",sc:"Скажи по-французски: «Предлагаю экскурсию в помещении.»",a:"Je propose une visite à l’intérieur.",o:["S’il ne pleut pas, on continuera jusqu’au lac.","On va changer de programme à cause du vent."],ex:"À l’intérieur — внутри. Dehors — снаружи.",scKa:"თქვი ფრანგულად: „შენობაში დათვალიერებას გთავაზობ.“",exKa:"À l’intérieur შიგნითაა, dehors — გარეთ."},
{item:"l18_attendre",sc:"Скажи по-французски: «Давайте подождём, пока дождь пройдёт.»",a:"Attendons que la pluie s’arrête.",o:["S’il ne pleut pas, on continuera jusqu’au lac.","On va changer de programme à cause du vent."],ex:"Attendons… — «давайте подождём…».",scKa:"თქვი ფრანგულად: „მოვიცადოთ, სანამ წვიმა გადაიღებს.“",exKa:"Attendons… ნიშნავს „მოვიცადოთ…“."}
];
const TYPE=[
{item:"l18_soleil",fr:"Il fera beau demain matin.",ph:"иль фёра бо дёмэн матэн",ru:"Завтра утром будет хорошая погода.",ka:"ხვალ დილით კარგი ამინდი იქნება."},
{item:"l18_pluie",fr:"Il va pleuvoir en fin de journée.",ph:"иль ва плёвуар ан фэн дё журнэ",ru:"Под конец дня пойдёт дождь.",ka:"დღის ბოლოს იწვიმებს."},
{item:"l18_vent",fr:"Il y aura du vent près du lac.",ph:"иль йора дю ван прэ дю лак",ru:"У озера будет ветрено.",ka:"ტბასთან ქარი იქნება."},
{item:"l18_chaleur",fr:"La température monte dans l’après-midi.",ph:"ла тампэратюр монт дан лапрэ-миди",ru:"Во второй половине дня температура поднимается.",ka:"შუადღის შემდეგ ტემპერატურა იმატებს."},
{item:"l18_printemps",fr:"Au printemps, les journées sont plus longues.",ph:"о прэнтан ле журнэ сон плю лонг",ru:"Весной дни длиннее.",ka:"გაზაფხულზე დღეები უფრო გრძელია."},
{item:"l18_ete",fr:"En été, je préfère sortir tôt.",ph:"ан нэтэ жё прэфэр сортир то",ru:"Летом я предпочитаю выходить пораньше.",ka:"ზაფხულში გარეთ ადრე გასვლა მირჩევნია."},
{item:"l18_hiver",fr:"Il faisait très froid en hiver.",ph:"иль фёзэ трэ фруа ан нивэр",ru:"Зимой было очень холодно.",ka:"ზამთარში ძალიან ციოდა."},
{item:"l18_automne",fr:"Le parc est plus calme en automne.",ph:"лё парк э плю кальм ан нотон",ru:"Осенью в парке спокойнее.",ka:"შემოდგომაზე პარკში უფრო სიმშვიდეა."},
{item:"l18_nord",fr:"Le village se trouve au nord du lac.",ph:"лё вилаж сё трув о нор дю лак",ru:"Деревня находится к северу от озера.",ka:"სოფელი ტბის ჩრდილოეთითაა."},
{item:"l18_chemin",fr:"Le chemin commence après le pont.",ph:"лё шёмэн команс апрэ лё пон",ru:"Тропа начинается после моста.",ka:"ბილიკი ხიდის შემდეგ იწყება."},
{item:"l18_riviere",fr:"Suivez la rivière jusqu’au parc.",ph:"сюивэ ла ривьэр жюско парк",ru:"Идите вдоль реки до парка.",ka:"მდინარეს პარკამდე გაჰყევით."},
{item:"l18_fermee",fr:"L’entrée de l’est est fermée.",ph:"лантрэ дё лэст э фэрмэ",ru:"Восточный вход закрыт.",ka:"აღმოსავლეთის მხარეს შესასვლელი დაკეტილია."},
{item:"l18_calme",fr:"C’est un endroit calme, loin du centre.",ph:"сэ тэн нандруа кальм луэн дю сантр",ru:"Это тихое место, далеко от центра.",ka:"ეს ცენტრიდან მოშორებული, მშვიდი ადგილია."},
{item:"l18_vue",fr:"On a une belle vue sur la vallée.",ph:"он на юн бэль вю сюр ла валэ",ru:"Оттуда красивый вид на долину.",ka:"იქიდან ხეობის ლამაზი ხედი იშლება."},
{item:"l18_viens",fr:"J’y vais quand il fait beau.",ph:"жи вэ кан тиль фэ бо",ru:"Я хожу туда, когда хорошая погода.",ka:"მე იქ კარგ ამინდში დავდივარ."},
{item:"l18_famille",fr:"C’est un bon endroit pour se promener en famille.",ph:"сэ тэн бон нандруа пур сё промёнэ ан фамий",ru:"Это хорошее место для прогулок с семьёй.",ka:"ეს კარგი ადგილია ოჯახთან ერთად სასეირნოდ."},
{item:"l18_continuer",fr:"S’il ne pleut pas, on continuera jusqu’au lac.",ph:"силь нё плё па он континюра жюско лак",ru:"Если дождя не будет, пойдём дальше до озера.",ka:"თუ არ იწვიმებს, გზას ტბამდე გავაგრძელებთ."},
{item:"l18_changer",fr:"On va changer de programme à cause du vent.",ph:"он ва шанжэ дё програм а коз дю ван",ru:"Мы поменяем планы из-за ветра.",ka:"ქარის გამო გეგმას შევცვლით."},
{item:"l18_interieur",fr:"Je propose une visite à l’intérieur.",ph:"жё пропоз юн визит а лентэрьёр",ru:"Предлагаю экскурсию в помещении.",ka:"შენობაში დათვალიერებას გთავაზობ."},
{item:"l18_attendre",fr:"Attendons que la pluie s’arrête.",ph:"атандон кё ла плюи сарэт",ru:"Давайте подождём, пока дождь пройдёт.",ka:"მოვიცადოთ, სანამ წვიმა გადაიღებს."}
];
const DIAL=[
{w:"Mira",fr:"Il y aura du vent près du lac cet après-midi.",ru:"Сегодня во второй половине дня у озера будет ветрено.",p:1.17,ka:"დღეს შუადღის შემდეგ ტბასთან ქარი იქნება."},
{w:"Ilan",fr:"On va changer de programme ?",ru:"Поменяем планы?",p:0.85,ka:"გეგმა შევცვალოთ?"},
{w:"Mira",fr:"Oui, je propose une visite à l’intérieur. Le musée est ouvert jusqu’à dix-huit heures.",ru:"Да, предлагаю экскурсию в помещении. Музей открыт до шести вечера.",p:1.17,ka:"დიახ, შენობაში დათვალიერებას გთავაზობ. მუზეუმი 18:00-მდე ღიაა."},
{w:"Ilan",fr:"D’accord. On se retrouve devant le musée à quinze heures.",ru:"Хорошо. Встретимся перед музеем в три часа дня.",p:0.85,ka:"კარგი. 15:00-ზე მუზეუმის წინ შევხვდეთ."}
];
const DQ=[
{q:"Где будет ветер?",a:"У озера",o:["В центре","У вокзала"],qKa:"სად იქნება ქარი?",aKa:"ტბასთან",oKa:["ცენტრში","სადგურთან"]},
{q:"Куда они пойдут вместо озера?",a:"В музей",o:["На рынок","В кино"],qKa:"ტბის ნაცვლად სად წავლენ?",aKa:"მუზეუმში",oKa:["ბაზარში","კინოში"]},
{q:"Во сколько они встретятся?",a:"В 15:00",o:["В 18:00","В полдень"],qKa:"რომელ საათზე შეხვდებიან?",aKa:"15:00-ზე",oKa:["18:00-ზე","შუადღისას"]}
];
const OQ=[
{q:"Quel temps fera-t-il le matin ?",item:"l18_soleil",ru:"Какая погода будет утром?",a:"Il fera beau demain matin.",ka:"დილით როგორი ამინდი იქნება?"},
{q:"Pourquoi aimez-vous cet endroit ?",item:"l18_vue",ru:"Почему вам нравится это место?",a:"On a une belle vue sur la vallée.",ka:"ეს ადგილი რატომ მოგწონთ?"},
{q:"Et s’il pleut, qu’est-ce qu’on fait ?",item:"l18_interieur",ru:"А если пойдёт дождь, что будем делать?",a:"Je propose une visite à l’intérieur.",ka:"თუ იწვიმებს, რას ვიზამთ?"}
];
const RULES=[
{n:1,ru:"Говорить о погоде",ka:"ამინდზე საუბარი",html:()=>"<p>"+esc(T("Il fera beau — хорошая погода по прогнозу.","Il fera beau ნიშნავს, რომ კარგი ამინდია მოსალოდნელი."))+"</p>"+exl("Il fera beau demain matin.",T("Завтра утром будет хорошая погода.","ხვალ დილით კარგი ამინდი იქნება."))+exl("Il va pleuvoir en fin de journée.",T("Под конец дня пойдёт дождь.","დღის ბოლოს იწვიმებს."))},
{n:2,ru:"Времена года",ka:"წელიწადის დროები",html:()=>"<p>"+esc(T("Au printemps — весной. En été — летом.","Au printemps ნიშნავს „გაზაფხულზე“, en été — „ზაფხულში“."))+"</p>"+exl("Au printemps, les journées sont plus longues.",T("Весной дни длиннее.","გაზაფხულზე დღეები უფრო გრძელია."))+exl("En été, je préfère sortir tôt.",T("Летом я предпочитаю выходить пораньше.","ზაფხულში გარეთ ადრე გასვლა მირჩევნია."))},
{n:3,ru:"Читать карту",ka:"რუკის კითხვა",html:()=>"<p>"+esc(T("Au nord de… — к северу от…; на карте обычно сверху.","Au nord de… ნიშნავს „…-ის ჩრდილოეთით“. რუკაზე ჩვეულებრივ ზემოთაა."))+"</p>"+exl("Le village se trouve au nord du lac.",T("Деревня находится к северу от озера.","სოფელი ტბის ჩრდილოეთითაა."))+exl("Le chemin commence après le pont.",T("Тропа начинается после моста.","ბილიკი ხიდის შემდეგ იწყება."))},
{n:4,ru:"Описать место",ka:"ადგილის აღწერა",html:()=>"<p>"+esc(T("Loin du centre — далеко от центра. Près du centre — близко.","Loin du centre ცენტრიდან შორსაა, près du centre — ცენტრთან ახლოს."))+"</p>"+exl("C’est un endroit calme, loin du centre.",T("Это тихое место, далеко от центра.","ეს ცენტრიდან მოშორებული, მშვიდი ადგილია."))+exl("On a une belle vue sur la vallée.",T("Оттуда красивый вид на долину.","იქიდან ხეობის ლამაზი ხედი იშლება."))},
{n:5,ru:"Изменить планы из-за погоды",ka:"ამინდის გამო გეგმის შეცვლა",html:()=>"<p>"+esc(T("S’il ne pleut pas — если дождя не будет.","S’il ne pleut pas ნიშნავს „თუ არ იწვიმებს“."))+"</p>"+exl("S’il ne pleut pas, on continuera jusqu’au lac.",T("Если дождя не будет, пойдём дальше до озера.","თუ არ იწვიმებს, გზას ტბამდე გავაგრძელებთ."))+exl("On va changer de programme à cause du vent.",T("Мы поменяем планы из-за ветра.","ქარის გამო გეგმას შევცვლით."))}
];
const RULE_FOR={l18_soleil:1,l18_printemps:2,l18_nord:3,l18_calme:4,l18_continuer:5};
(window.LESSONS=window.LESSONS||[]).push({n:18,fr:"La météo, les saisons et les lieux",ru:"Погода, времена года и места",ka:"ამინდი, წელიწადის დროები და ადგილები",
med:{kind:"Météo",fr:["Demain matin, il fera beau.","Il va pleuvoir en fin de journée.","Il y aura du vent près du lac."],items:["l18_soleil","l18_pluie"],pts:[{ru:"Завтра утром будет хорошая погода.",ka:"ხვალ დილით კარგი ამინდი იქნება."},{ru:"Под конец дня пойдёт дождь.",ka:"დღის ბოლოს იწვიმებს."},{ru:"У озера будет ветер.",ka:"ტბასთან ქარი იქნება."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l18_soleil","l18_vue","l18_interieur"],dq:DQ,about:["Samedi, nous voulions nous promener au bord du lac.","Il faisait beau le matin, mais le vent est devenu plus fort.","Nous sommes donc allés au musée.","J’ai aimé cette visite parce que la salle était calme."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Поменять план из-за ветра",ka:"გეგმის შეცვლა ქარის გამო",scene:"Послушай, какая прогулка отменяется и чем её заменяют.",sceneKa:"მოუსმინე, რომელი გასეირნება უქმდება და რას გააკეთებენ მის ნაცვლად."},place:"Опиши прогулку, которую пришлось изменить из-за погоды.",placeKa:"აღწერე გასეირნება, რომელიც ამინდის გამო სხვანაირად დაგეგმე.",frame:["Samedi, nous voulions …","Il faisait … mais …","Nous sommes donc …","J’ai aimé … parce que …"],
packs:[
[
{fr:"une prévision",ru:"прогноз",ka:"პროგნოზი"},
{fr:"un rayon de soleil",ru:"луч солнца",ka:"მზის სხივი"},
{fr:"le vent",ru:"ветер",ka:"ქარი"},
{fr:"un nuage",ru:"облако",ka:"ღრუბელი"},
{fr:"la pluie",ru:"дождь",ka:"წვიმა"},
{fr:"la neige",ru:"снег",ka:"თოვლი"},
{fr:"la chaleur",ru:"жара",ka:"სიცხე"},
{fr:"un orage",ru:"гроза",ka:"ჭექა-ქუხილი"}
],
[
{fr:"une vallée",ru:"долина",ka:"ხეობა"},
{fr:"une rivière",ru:"река",ka:"მდინარე"},
{fr:"une rive",ru:"берег",ka:"ნაპირი"},
{fr:"un chemin",ru:"дорога, тропинка",ka:"გზა, ბილიკი"},
{fr:"un pont",ru:"мост",ka:"ხიდი"},
{fr:"l’entrée",ru:"вход",ka:"შესასვლელი"},
{fr:"un abri",ru:"укрытие",ka:"თავშესაფარი"},
{fr:"une aire de pique-nique",ru:"место для пикника",ka:"საპიკნიკე ადგილი"}
]
]});
})();
