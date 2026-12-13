/* Lesson 9: Le logement et les voisins. Keep phrase ids permanent. See docs/lessons/lesson-09.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Описать жильё",fr:"Décrire un logement",ka:"საცხოვრებლის აღწერა"},
{id:2,ru:"Сообщить о поломке",fr:"Signaler un problème",ka:"გაუმართაობის შესახებ შეტყობინება"},
{id:3,ru:"Договориться о визите",fr:"Demander un passage",ka:"ვიზიტზე შეთანხმება"},
{id:4,ru:"Общение с соседями",fr:"Au quotidien avec les voisins",ka:"მეზობლებთან ურთიერთობა"},
{id:5,ru:"Прочитать объявление в доме",fr:"Lire un avis dans l’immeuble",ka:"კორპუსის განცხადების წაკითხვა"}
];
const ITEMS=[
{id:"l9_habite",b:1,fr:"J’habite au deuxième étage.",ph:"жабит о дёзьэм эта́ж",ru:"Я живу на втором этаже.",ka:"მე მეორე სართულზე ვცხოვრობ.",note:"Во Франции этаж, где вход, — это 0 (rez-de-chaussée). Deuxième étage — по-нашему третий.",noteKa:"საფრანგეთში შესასვლელის სართული 0-ია (rez-de-chaussée). Deuxième étage ჩვენებურად მესამე სართულია.",tiles:["J’habite","au","deuxième","étage."]},
{id:"l9_piece",b:1,fr:"L’appartement a deux pièces.",ph:"лапартёман а дё пьэс",ru:"В квартире две комнаты.",ka:"ბინაში ორი ოთახია.",note:"В объявлении deux pièces — две жилые комнаты. Не обязательно две спальни.",noteKa:"განცხადებაში deux pièces ორი საცხოვრებელი ოთახია. შეიძლება ორივე საძინებელი არ იყოს.",tiles:["L’appartement","a","deux","pièces."]},
{id:"l9_fenetre",b:1,fr:"La fenêtre donne sur la cour.",ph:"ла фёнэтр дон сюр ла кур",ru:"Окно выходит во двор.",ka:"ფანჯარა ეზოს გადაჰყურებს.",note:"Donne sur la cour — из окна видно двор.",noteKa:"Donne sur la cour ნიშნავს, რომ ფანჯრიდან ეზო ჩანს.",tiles:["La","fenêtre","donne","sur","la","cour."]},
{id:"l9_louer",b:1,fr:"Le loyer est de six cents euros.",ph:"лё луайе э дё си сан зёро",ru:"Арендная плата — шестьсот евро.",ka:"ქირა ექვსასი ევროა.",note:"Le loyer — сумма за аренду. В объявлениях чаще за месяц.",noteKa:"Le loyer ქირაა. განცხადებაში ჩვეულებრივ ერთი თვის თანხას წერენ.",tiles:["Le","loyer","est","de","six","cents","euros."]},
{id:"l9_chauffage",b:2,fr:"Le chauffage ne marche plus.",ph:"лё шофаж нё марш плю",ru:"Отопление больше не работает.",ka:"გათბობა აღარ მუშაობს.",note:"Ne… plus — «больше не». Раньше работало.",noteKa:"Ne… plus ნიშნავს „აღარ“. ადრე მუშაობდა.",tiles:["Le","chauffage","ne","marche","plus."]},
{id:"l9_fuite",b:2,fr:"Il y a une fuite sous l’évier.",ph:"иль я юн фюит су левье",ru:"Под раковиной протечка.",ka:"ნიჟარის ქვეშ წყალი ჟონავს.",note:"Une fuite — «протечка»: где-то течёт вода. Sous — «под».",noteKa:"Une fuite ნიშნავს, რომ სადღაც წყალი ჟონავს. Sous ნიშნავს „ქვეშ“.",tiles:["Il","y","a","une","fuite","sous","l’évier."]},
{id:"l9_cle",b:2,fr:"La clé ne tourne pas.",ph:"ла клэ нё турн па",ru:"Ключ не поворачивается.",ka:"გასაღები არ ტრიალებს.",note:"Tourner — поворачиваться. Здесь речь о ключе в двери.",noteKa:"Tourner ტრიალს ნიშნავს. აქ კარში ჩადებულ გასაღებზეა საუბარი.",tiles:["La","clé","ne","tourne","pas."]},
{id:"l9_ascenseur",b:2,fr:"L’ascenseur est en panne.",ph:"ласансьёр э тан пан",ru:"Лифт не работает.",ka:"ლიფტი გაფუჭებულია.",note:"En panne — сломался, сейчас не работает.",noteKa:"En panne ნიშნავს, რომ მოწყობილობა გაფუჭებულია და არ მუშაობს.",tiles:["L’ascenseur","est","en","panne."]},
{id:"l9_passer",b:3,fr:"Vous pouvez passer demain matin ?",ph:"ву пувэ пасэ дёмэн матэн",ru:"Вы можете зайти завтра утром?",ka:"ხვალ დილით შეგიძლიათ შემოიაროთ?",note:"Passer здесь «зайти ненадолго».",noteKa:"Passer აქ ცოტა ხნით შემოვლას ნიშნავს.",tiles:["Vous","pouvez","passer","demain","matin ?"]},
{id:"l9_reparer",b:3,fr:"Quelqu’un peut venir réparer la porte ?",ph:"кэлькэн пё вёнир рэпарэ ла порт",ru:"Кто-нибудь может прийти и починить дверь?",ka:"ვინმეს შეუძლია მოვიდეს და კარი შეაკეთოს?",note:"Réparer — починить. Здесь la porte — дверь.",noteKa:"Réparer შეკეთებას ნიშნავს. აქ la porte კარია.",tiles:["Quelqu’un","peut","venir","réparer","la","porte ?"]},
{id:"l9_plutot",b:3,fr:"Plutôt le matin, si possible.",ph:"плюто лё матэн си посибль",ru:"Лучше утром, если возможно.",ka:"თუ შეიძლება, მირჩევნია დილით.",note:"Plutôt значит «лучше так», когда выбираешь.",noteKa:"Plutôt აქ არჩევანს გამოხატავს — „მირჩევნია“.",tiles:["Plutôt","le","matin,","si","possible."]},
{id:"l9_sonner",b:3,fr:"Sonnez chez moi en arrivant.",ph:"сонэ шэ муа ан нариван",ru:"Когда придёте, позвоните в дверь моей квартиры.",ka:"როცა მოხვალთ, ჩემი ბინის კარზე ზარი დარეკეთ.",note:"Sonnez здесь значит «позвоните в дверь».",noteKa:"Sonnez აქ ნიშნავს „კარზე ზარი დარეკეთ“.",tiles:["Sonnez","chez","moi","en","arrivant."]},
{id:"l9_bruit",b:4,fr:"On entend du bruit le soir.",ph:"он нантан дю брюи лё суар",ru:"По вечерам слышен шум.",ka:"საღამოობით ხმაური ისმის.",note:"Du bruit — шум. On entend — слышно.",noteKa:"Du bruit ხმაურია, on entend — „ისმის“.",tiles:["On","entend","du","bruit","le","soir."]},
{id:"l9_moins",b:4,fr:"Vous pouvez faire un peu moins de bruit ?",ph:"ву пувэ фэр эн пё муэн дё брюи",ru:"Можете немного потише?",ka:"შეგიძლიათ ცოტა ნაკლებად იხმაუროთ?",note:"Moins de bruit — меньше шума, потише.",noteKa:"Moins de bruit ნაკლებ ხმაურს ნიშნავს.",tiles:["Vous","pouvez","faire","un","peu","moins","de","bruit ?"]},
{id:"l9_prevenir",b:4,fr:"Je voulais vous prévenir.",ph:"жё вулэ ву прэвёнир",ru:"Мне хотелось вас предупредить.",ka:"მინდოდა, თქვენთვის შემეტყობინებინა.",note:"Prévenir — сообщить заранее, чтобы не было неожиданности.",noteKa:"Prévenir ნიშნავს წინასწარ შეტყობინებას, რომ მოულოდნელი არ იყოს.",tiles:["Je","voulais","vous","prévenir."]},
{id:"l9_comprise",b:4,fr:"Merci pour votre compréhension.",ph:"мэрси пур вотр компрэансьон",ru:"Спасибо за понимание.",ka:"გმადლობთ გაგებისთვის.",note:"Удобное завершение вежливой просьбы.",noteKa:"თავაზიანი თხოვნის ასე დასრულებაც შეგიძლია.",tiles:["Merci","pour","votre","compréhension."]},
{id:"l9_eau",b:5,fr:"L’eau sera coupée demain matin.",ph:"ло сёра купэ дёмэн матэн",ru:"Завтра утром отключат воду.",ka:"ხვალ დილით წყალს გათიშავენ.",note:"L’eau sera coupée — из крана временно не пойдёт вода.",noteKa:"L’eau sera coupée ნიშნავს, რომ ონკანიდან წყალი დროებით აღარ წამოვა.",tiles:["L’eau","sera","coupée","demain","matin."]},
{id:"l9_poubelles",b:5,fr:"Sortez les poubelles le mardi soir.",ph:"сортэ ле пубэль лё марди суар",ru:"Выносите мусорные баки по вторникам вечером.",ka:"ნაგვის ურნები სამშაბათობით საღამოს გაიტანეთ.",note:"Les poubelles — баки. Ici le mardi soir значит «по вторникам вечером».",noteKa:"Les poubelles ნაგვის ურნებია. Le mardi soir აქ ნიშნავს „ყოველ სამშაბათს საღამოს“.",tiles:["Sortez","les","poubelles","le","mardi","soir."]},
{id:"l9_colis",b:5,fr:"Votre colis est chez le gardien.",ph:"вотр коли э шэ лё гардьен",ru:"Ваша посылка у консьержа.",ka:"თქვენი ამანათი კორპუსის მომვლელთანაა.",note:"Chez le gardien — у человека, который смотрит за домом.",noteKa:"Chez le gardien ნიშნავს იმ ადამიანთან, ვინც კორპუსს უვლის.",tiles:["Votre","colis","est","chez","le","gardien."]},
{id:"l9_acces",b:5,fr:"Laissez l’entrée libre.",ph:"лэсэ лантрэ либр",ru:"Не загромождайте вход.",ka:"შესასვლელი თავისუფალი დატოვეთ.",note:"Libre здесь «ничем не занятый», чтобы можно было пройти.",noteKa:"Libre აქ ნიშნავს, რომ გზა არაფრით უნდა ჩაიხერგოს და გავლა შეიძლებოდეს.",tiles:["Laissez","l’entrée","libre."]}
];
const GAPS=[
{item:"l9_habite",t:"___ au deuxième étage.",ru:"Я живу на втором этаже.",a:"J’habite",o:["L’appartement","fenêtre"],ka:"მე მეორე სართულზე ვცხოვრობ."},
{item:"l9_piece",t:"___ a deux pièces.",ru:"В квартире две комнаты.",a:"L’appartement",o:["J’habite","fenêtre"],ka:"ბინაში ორი ოთახია."},
{item:"l9_fenetre",t:"La ___ donne sur la cour.",ru:"Окно выходит во двор.",a:"fenêtre",o:["J’habite","L’appartement"],ka:"ფანჯარა ეზოს გადაჰყურებს."},
{item:"l9_louer",t:"Le ___ est de six cents euros.",ru:"Арендная плата — шестьсот евро.",a:"loyer",o:["J’habite","L’appartement"],ka:"ქირა ექვსასი ევროა."},
{item:"l9_chauffage",t:"Le ___ ne marche plus.",ru:"Отопление больше не работает.",a:"chauffage",o:["l’évier","tourne"],ka:"გათბობა აღარ მუშაობს."},
{item:"l9_fuite",t:"Il y a une fuite sous ___.",ru:"Под раковиной протечка.",a:"l’évier",o:["chauffage","tourne"],ka:"ნიჟარის ქვეშ წყალი ჟონავს."},
{item:"l9_cle",t:"La clé ne ___ pas.",ru:"Ключ не поворачивается.",a:"tourne",o:["chauffage","l’évier"],ka:"გასაღები არ ტრიალებს."},
{item:"l9_ascenseur",t:"___ est en panne.",ru:"Лифт не работает.",a:"L’ascenseur",o:["chauffage","l’évier"],ka:"ლიფტი გაფუჭებულია."},
{item:"l9_passer",t:"Vous ___ passer demain matin ?",ru:"Вы можете зайти завтра утром?",a:"pouvez",o:["Quelqu’un","possible"],ka:"ხვალ დილით შეგიძლიათ შემოიაროთ?"},
{item:"l9_reparer",t:"___ peut venir réparer la porte ?",ru:"Кто-нибудь может прийти и починить дверь?",a:"Quelqu’un",o:["pouvez","possible"],ka:"ვინმეს შეუძლია მოვიდეს და კარი შეაკეთოს?"},
{item:"l9_plutot",t:"Plutôt le matin, si ___.",ru:"Лучше утром, если возможно.",a:"possible",o:["pouvez","Quelqu’un"],ka:"თუ შეიძლება, მირჩევნია დილით."},
{item:"l9_sonner",t:"Sonnez chez moi en ___.",ru:"Когда придёте, позвоните в дверь моей квартиры.",a:"arrivant",o:["pouvez","Quelqu’un"],ka:"როცა მოხვალთ, ჩემი ბინის კარზე ზარი დარეკეთ."},
{item:"l9_bruit",t:"On ___ du bruit le soir.",ru:"По вечерам слышен шум.",a:"entend",o:["pouvez","prévenir"],ka:"საღამოობით ხმაური ისმის."},
{item:"l9_moins",t:"Vous ___ faire un peu moins de bruit ?",ru:"Можете немного потише?",a:"pouvez",o:["entend","prévenir"],ka:"შეგიძლიათ ცოტა ნაკლებად იხმაუროთ?"},
{item:"l9_prevenir",t:"Je voulais vous ___.",ru:"Мне хотелось вас предупредить.",a:"prévenir",o:["entend","pouvez"],ka:"მინდოდა, თქვენთვის შემეტყობინებინა."},
{item:"l9_comprise",t:"Merci pour votre ___.",ru:"Спасибо за понимание.",a:"compréhension",o:["entend","pouvez"],ka:"გმადლობთ გაგებისთვის."},
{item:"l9_eau",t:"L’eau sera ___ demain matin.",ru:"Завтра утром отключат воду.",a:"coupée",o:["poubelles","gardien"],ka:"ხვალ დილით წყალს გათიშავენ."},
{item:"l9_poubelles",t:"Sortez les ___ le mardi soir.",ru:"Выносите мусорные баки по вторникам вечером.",a:"poubelles",o:["coupée","gardien"],ka:"ნაგვის ურნები სამშაბათობით საღამოს გაიტანეთ."},
{item:"l9_colis",t:"Votre colis est chez le ___.",ru:"Ваша посылка у консьержа.",a:"gardien",o:["coupée","poubelles"],ka:"თქვენი ამანათი კორპუსის მომვლელთანაა."},
{item:"l9_acces",t:"Laissez ___ libre.",ru:"Не загромождайте вход.",a:"l’entrée",o:["coupée","poubelles"],ka:"შესასვლელი თავისუფალი დატოვეთ."}
];
const SIT=[
{item:"l9_habite",sc:"Скажи по-французски: «Я живу на втором этаже.»",a:"J’habite au deuxième étage.",o:["L’appartement a deux pièces.","La fenêtre donne sur la cour."],ex:"Во Франции этаж, где вход, — это 0 (rez-de-chaussée). Deuxième étage — по-нашему третий.",scKa:"თქვი ფრანგულად: „მე მეორე სართულზე ვცხოვრობ.“",exKa:"საფრანგეთში შესასვლელის სართული 0-ია (rez-de-chaussée). Deuxième étage ჩვენებურად მესამე სართულია."},
{item:"l9_piece",sc:"Скажи по-французски: «В квартире две комнаты.»",a:"L’appartement a deux pièces.",o:["J’habite au deuxième étage.","La fenêtre donne sur la cour."],ex:"В объявлении deux pièces — две жилые комнаты. Не обязательно две спальни.",scKa:"თქვი ფრანგულად: „ბინაში ორი ოთახია.“",exKa:"განცხადებაში deux pièces ორი საცხოვრებელი ოთახია. შეიძლება ორივე საძინებელი არ იყოს."},
{item:"l9_fenetre",sc:"Скажи по-французски: «Окно выходит во двор.»",a:"La fenêtre donne sur la cour.",o:["J’habite au deuxième étage.","L’appartement a deux pièces."],ex:"Donne sur la cour — из окна видно двор.",scKa:"თქვი ფრანგულად: „ფანჯარა ეზოს გადაჰყურებს.“",exKa:"Donne sur la cour ნიშნავს, რომ ფანჯრიდან ეზო ჩანს."},
{item:"l9_louer",sc:"Скажи по-французски: «Арендная плата — шестьсот евро.»",a:"Le loyer est de six cents euros.",o:["J’habite au deuxième étage.","L’appartement a deux pièces."],ex:"Le loyer — сумма за аренду. В объявлениях чаще за месяц.",scKa:"თქვი ფრანგულად: „ქირა ექვსასი ევროა.“",exKa:"Le loyer ქირაა. განცხადებაში ჩვეულებრივ ერთი თვის თანხას წერენ."},
{item:"l9_chauffage",sc:"Скажи по-французски: «Отопление больше не работает.»",a:"Le chauffage ne marche plus.",o:["Il y a une fuite sous l’évier.","La clé ne tourne pas."],ex:"Ne… plus — «больше не». Раньше работало.",scKa:"თქვი ფრანგულად: „გათბობა აღარ მუშაობს.“",exKa:"Ne… plus ნიშნავს „აღარ“. ადრე მუშაობდა."},
{item:"l9_fuite",sc:"Скажи по-французски: «Под раковиной протечка.»",a:"Il y a une fuite sous l’évier.",o:["Le chauffage ne marche plus.","La clé ne tourne pas."],ex:"Une fuite — «протечка»: где-то течёт вода. Sous — «под».",scKa:"თქვი ფრანგულად: „ნიჟარის ქვეშ წყალი ჟონავს.“",exKa:"Une fuite ნიშნავს, რომ სადღაც წყალი ჟონავს. Sous ნიშნავს „ქვეშ“."},
{item:"l9_cle",sc:"Скажи по-французски: «Ключ не поворачивается.»",a:"La clé ne tourne pas.",o:["Le chauffage ne marche plus.","Il y a une fuite sous l’évier."],ex:"Tourner — поворачиваться. Здесь речь о ключе в двери.",scKa:"თქვი ფრანგულად: „გასაღები არ ტრიალებს.“",exKa:"Tourner ტრიალს ნიშნავს. აქ კარში ჩადებულ გასაღებზეა საუბარი."},
{item:"l9_ascenseur",sc:"Скажи по-французски: «Лифт не работает.»",a:"L’ascenseur est en panne.",o:["Le chauffage ne marche plus.","Il y a une fuite sous l’évier."],ex:"En panne — сломался, сейчас не работает.",scKa:"თქვი ფრანგულად: „ლიფტი გაფუჭებულია.“",exKa:"En panne ნიშნავს, რომ მოწყობილობა გაფუჭებულია და არ მუშაობს."},
{item:"l9_passer",sc:"Скажи по-французски: «Вы можете зайти завтра утром?»",a:"Vous pouvez passer demain matin ?",o:["Quelqu’un peut venir réparer la porte ?","Plutôt le matin, si possible."],ex:"Passer здесь «зайти ненадолго».",scKa:"თქვი ფრანგულად: „ხვალ დილით შეგიძლიათ შემოიაროთ?“",exKa:"Passer აქ ცოტა ხნით შემოვლას ნიშნავს."},
{item:"l9_reparer",sc:"Скажи по-французски: «Кто-нибудь может прийти и починить дверь?»",a:"Quelqu’un peut venir réparer la porte ?",o:["Vous pouvez passer demain matin ?","Plutôt le matin, si possible."],ex:"Réparer — починить. Здесь la porte — дверь.",scKa:"თქვი ფრანგულად: „ვინმეს შეუძლია მოვიდეს და კარი შეაკეთოს?“",exKa:"Réparer შეკეთებას ნიშნავს. აქ la porte კარია."},
{item:"l9_plutot",sc:"Скажи по-французски: «Лучше утром, если возможно.»",a:"Plutôt le matin, si possible.",o:["Vous pouvez passer demain matin ?","Quelqu’un peut venir réparer la porte ?"],ex:"Plutôt значит «лучше так», когда выбираешь.",scKa:"თქვი ფრანგულად: „თუ შეიძლება, მირჩევნია დილით.“",exKa:"Plutôt აქ არჩევანს გამოხატავს — „მირჩევნია“."},
{item:"l9_sonner",sc:"Скажи по-французски: «Когда придёте, позвоните в дверь моей квартиры.»",a:"Sonnez chez moi en arrivant.",o:["Vous pouvez passer demain matin ?","Quelqu’un peut venir réparer la porte ?"],ex:"Sonnez здесь значит «позвоните в дверь».",scKa:"თქვი ფრანგულად: „როცა მოხვალთ, ჩემი ბინის კარზე ზარი დარეკეთ.“",exKa:"Sonnez აქ ნიშნავს „კარზე ზარი დარეკეთ“."},
{item:"l9_bruit",sc:"Скажи по-французски: «По вечерам слышен шум.»",a:"On entend du bruit le soir.",o:["Vous pouvez faire un peu moins de bruit ?","Je voulais vous prévenir."],ex:"Du bruit — шум. On entend — слышно.",scKa:"თქვი ფრანგულად: „საღამოობით ხმაური ისმის.“",exKa:"Du bruit ხმაურია, on entend — „ისმის“."},
{item:"l9_moins",sc:"Скажи по-французски: «Можете немного потише?»",a:"Vous pouvez faire un peu moins de bruit ?",o:["On entend du bruit le soir.","Je voulais vous prévenir."],ex:"Moins de bruit — меньше шума, потише.",scKa:"თქვი ფრანგულად: „შეგიძლიათ ცოტა ნაკლებად იხმაუროთ?“",exKa:"Moins de bruit ნაკლებ ხმაურს ნიშნავს."},
{item:"l9_prevenir",sc:"Скажи по-французски: «Мне хотелось вас предупредить.»",a:"Je voulais vous prévenir.",o:["On entend du bruit le soir.","Vous pouvez faire un peu moins de bruit ?"],ex:"Prévenir — сообщить заранее, чтобы не было неожиданности.",scKa:"თქვი ფრანგულად: „მინდოდა, თქვენთვის შემეტყობინებინა.“",exKa:"Prévenir ნიშნავს წინასწარ შეტყობინებას, რომ მოულოდნელი არ იყოს."},
{item:"l9_comprise",sc:"Скажи по-французски: «Спасибо за понимание.»",a:"Merci pour votre compréhension.",o:["On entend du bruit le soir.","Vous pouvez faire un peu moins de bruit ?"],ex:"Удобное завершение вежливой просьбы.",scKa:"თქვი ფრანგულად: „გმადლობთ გაგებისთვის.“",exKa:"თავაზიანი თხოვნის ასე დასრულებაც შეგიძლია."},
{item:"l9_eau",sc:"Скажи по-французски: «Завтра утром отключат воду.»",a:"L’eau sera coupée demain matin.",o:["Sortez les poubelles le mardi soir.","Votre colis est chez le gardien."],ex:"L’eau sera coupée — из крана временно не пойдёт вода.",scKa:"თქვი ფრანგულად: „ხვალ დილით წყალს გათიშავენ.“",exKa:"L’eau sera coupée ნიშნავს, რომ ონკანიდან წყალი დროებით აღარ წამოვა."},
{item:"l9_poubelles",sc:"Скажи по-французски: «Выносите мусорные баки по вторникам вечером.»",a:"Sortez les poubelles le mardi soir.",o:["L’eau sera coupée demain matin.","Votre colis est chez le gardien."],ex:"Les poubelles — баки. Ici le mardi soir значит «по вторникам вечером».",scKa:"თქვი ფრანგულად: „ნაგვის ურნები სამშაბათობით საღამოს გაიტანეთ.“",exKa:"Les poubelles ნაგვის ურნებია. Le mardi soir აქ ნიშნავს „ყოველ სამშაბათს საღამოს“."},
{item:"l9_colis",sc:"Скажи по-французски: «Ваша посылка у консьержа.»",a:"Votre colis est chez le gardien.",o:["L’eau sera coupée demain matin.","Sortez les poubelles le mardi soir."],ex:"Chez le gardien — у человека, который смотрит за домом.",scKa:"თქვი ფრანგულად: „თქვენი ამანათი კორპუსის მომვლელთანაა.“",exKa:"Chez le gardien ნიშნავს იმ ადამიანთან, ვინც კორპუსს უვლის."},
{item:"l9_acces",sc:"Скажи по-французски: «Не загромождайте вход.»",a:"Laissez l’entrée libre.",o:["L’eau sera coupée demain matin.","Sortez les poubelles le mardi soir."],ex:"Libre здесь «ничем не занятый», чтобы можно было пройти.",scKa:"თქვი ფრანგულად: „შესასვლელი თავისუფალი დატოვეთ.“",exKa:"Libre აქ ნიშნავს, რომ გზა არაფრით უნდა ჩაიხერგოს და გავლა შეიძლებოდეს."}
];
const TYPE=[
{item:"l9_habite",fr:"J’habite au deuxième étage.",ph:"жабит о дёзьэм эта́ж",ru:"Я живу на втором этаже.",ka:"მე მეორე სართულზე ვცხოვრობ."},
{item:"l9_piece",fr:"L’appartement a deux pièces.",ph:"лапартёман а дё пьэс",ru:"В квартире две комнаты.",ka:"ბინაში ორი ოთახია."},
{item:"l9_fenetre",fr:"La fenêtre donne sur la cour.",ph:"ла фёнэтр дон сюр ла кур",ru:"Окно выходит во двор.",ka:"ფანჯარა ეზოს გადაჰყურებს."},
{item:"l9_louer",fr:"Le loyer est de six cents euros.",ph:"лё луайе э дё си сан зёро",ru:"Арендная плата — шестьсот евро.",ka:"ქირა ექვსასი ევროა."},
{item:"l9_chauffage",fr:"Le chauffage ne marche plus.",ph:"лё шофаж нё марш плю",ru:"Отопление больше не работает.",ka:"გათბობა აღარ მუშაობს."},
{item:"l9_fuite",fr:"Il y a une fuite sous l’évier.",ph:"иль я юн фюит су левье",ru:"Под раковиной протечка.",ka:"ნიჟარის ქვეშ წყალი ჟონავს."},
{item:"l9_cle",fr:"La clé ne tourne pas.",ph:"ла клэ нё турн па",ru:"Ключ не поворачивается.",ka:"გასაღები არ ტრიალებს."},
{item:"l9_ascenseur",fr:"L’ascenseur est en panne.",ph:"ласансьёр э тан пан",ru:"Лифт не работает.",ka:"ლიფტი გაფუჭებულია."},
{item:"l9_passer",fr:"Vous pouvez passer demain matin ?",ph:"ву пувэ пасэ дёмэн матэн",ru:"Вы можете зайти завтра утром?",ka:"ხვალ დილით შეგიძლიათ შემოიაროთ?"},
{item:"l9_reparer",fr:"Quelqu’un peut venir réparer la porte ?",ph:"кэлькэн пё вёнир рэпарэ ла порт",ru:"Кто-нибудь может прийти и починить дверь?",ka:"ვინმეს შეუძლია მოვიდეს და კარი შეაკეთოს?"},
{item:"l9_plutot",fr:"Plutôt le matin, si possible.",ph:"плюто лё матэн си посибль",ru:"Лучше утром, если возможно.",ka:"თუ შეიძლება, მირჩევნია დილით."},
{item:"l9_sonner",fr:"Sonnez chez moi en arrivant.",ph:"сонэ шэ муа ан нариван",ru:"Когда придёте, позвоните в дверь моей квартиры.",ka:"როცა მოხვალთ, ჩემი ბინის კარზე ზარი დარეკეთ."},
{item:"l9_bruit",fr:"On entend du bruit le soir.",ph:"он нантан дю брюи лё суар",ru:"По вечерам слышен шум.",ka:"საღამოობით ხმაური ისმის."},
{item:"l9_moins",fr:"Vous pouvez faire un peu moins de bruit ?",ph:"ву пувэ фэр эн пё муэн дё брюи",ru:"Можете немного потише?",ka:"შეგიძლიათ ცოტა ნაკლებად იხმაუროთ?"},
{item:"l9_prevenir",fr:"Je voulais vous prévenir.",ph:"жё вулэ ву прэвёнир",ru:"Мне хотелось вас предупредить.",ka:"მინდოდა, თქვენთვის შემეტყობინებინა."},
{item:"l9_comprise",fr:"Merci pour votre compréhension.",ph:"мэрси пур вотр компрэансьон",ru:"Спасибо за понимание.",ka:"გმადლობთ გაგებისთვის."},
{item:"l9_eau",fr:"L’eau sera coupée demain matin.",ph:"ло сёра купэ дёмэн матэн",ru:"Завтра утром отключат воду.",ka:"ხვალ დილით წყალს გათიშავენ."},
{item:"l9_poubelles",fr:"Sortez les poubelles le mardi soir.",ph:"сортэ ле пубэль лё марди суар",ru:"Выносите мусорные баки по вторникам вечером.",ka:"ნაგვის ურნები სამშაბათობით საღამოს გაიტანეთ."},
{item:"l9_colis",fr:"Votre colis est chez le gardien.",ph:"вотр коли э шэ лё гардьен",ru:"Ваша посылка у консьержа.",ka:"თქვენი ამანათი კორპუსის მომვლელთანაა."},
{item:"l9_acces",fr:"Laissez l’entrée libre.",ph:"лэсэ лантрэ либр",ru:"Не загромождайте вход.",ka:"შესასვლელი თავისუფალი დატოვეთ."}
];
const DIAL=[
{w:"Locataire",fr:"Bonjour, le chauffage ne marche plus. Vous pouvez passer demain matin ?",ru:"Здравствуйте, отопление больше не работает. Можете зайти завтра утром?",p:1.17,ka:"გამარჯობა, გათბობა აღარ მუშაობს. ხვალ დილით შეგიძლიათ შემოიაროთ?"},
{w:"Technicien",fr:"Demain matin, je ne peux pas. Je peux après quinze heures.",ru:"Завтра утром не могу. Могу после трёх дня.",p:0.85,ka:"ხვალ დილით ვერ მოვალ. 15:00-ის შემდეგ შემიძლია."},
{w:"Locataire",fr:"D’accord. J’habite au deuxième étage. Sonnez chez moi en arrivant.",ru:"Хорошо. Я живу на втором этаже. Когда придёте, позвоните в дверь моей квартиры.",p:1.17,ka:"კარგი. მეორე სართულზე ვცხოვრობ. როცა მოხვალთ, ჩემი ბინის კარზე ზარი დარეკეთ."},
{w:"Technicien",fr:"Je note. À demain !",ru:"Записываю. До завтра!",p:0.85,ka:"ჩავინიშნე. ხვალამდე!"}
];
const DQ=[
{q:"Что больше не работает?",a:"Отопление",o:["Лифт","Ключ"],qKa:"რა აღარ მუშაობს?",aKa:"გათბობა",oKa:["ლიფტი","გასაღები"]},
{q:"Когда мастер придёт?",a:"Завтра после 15:00",o:["Сегодня утром","Завтра до 12:00"],qKa:"ოსტატი როდის მოვა?",aKa:"ხვალ 15:00-ის შემდეგ",oKa:["დღეს დილით","ხვალ 12:00-მდე"]},
{q:"Что мастер должен сделать, когда придёт?",a:"Позвонить в дверь",o:["Забрать письмо","Позвонить консьержу"],qKa:"ოსტატმა მოსვლისას რა უნდა გააკეთოს?",aKa:"ბინის კარზე ზარი დარეკოს",oKa:["წერილი გამოიტანოს","კორპუსის მომვლელს დაურეკოს"]}
];
const OQ=[
{q:"Qu’est-ce qui ne marche plus ?",item:"l9_chauffage",ru:"Что больше не работает?",a:"Le chauffage ne marche plus.",ka:"რა აღარ მუშაობს?"},
{q:"Est-ce que je peux passer demain matin ?",item:"l9_passer",ru:"Могу я зайти завтра утром?",a:"Plutôt l’après-midi, si possible.",ka:"ხვალ დილით შემიძლია შემოვიარო?"},
{q:"À quel étage habitez-vous ?",item:"l9_habite",ru:"На каком этаже вы живёте?",a:"J’habite au deuxième étage.",ka:"რომელ სართულზე ცხოვრობთ?"}
];
const RULES=[
{n:1,ru:"Описать жильё",ka:"საცხოვრებლის აღწერა",html:()=>"<p>"+esc(T("Во Франции этаж, где вход, — это 0 (rez-de-chaussée). Deuxième étage — по-нашему третий.","საფრანგეთში შესასვლელის სართული 0-ია (rez-de-chaussée). Deuxième étage ჩვენებურად მესამე სართულია."))+"</p>"+exl("J’habite au deuxième étage.",T("Я живу на втором этаже.","მე მეორე სართულზე ვცხოვრობ."))+exl("L’appartement a deux pièces.",T("В квартире две комнаты.","ბინაში ორი ოთახია."))},
{n:2,ru:"Сообщить о поломке",ka:"გაუმართაობის შესახებ შეტყობინება",html:()=>"<p>"+esc(T("Ne… plus — «больше не». Раньше работало.","Ne… plus ნიშნავს „აღარ“. ადრე მუშაობდა."))+"</p>"+exl("Le chauffage ne marche plus.",T("Отопление больше не работает.","გათბობა აღარ მუშაობს."))+exl("Il y a une fuite sous l’évier.",T("Под раковиной протечка.","ნიჟარის ქვეშ წყალი ჟონავს."))},
{n:3,ru:"Договориться о визите",ka:"ვიზიტზე შეთანხმება",html:()=>"<p>"+esc(T("Passer здесь «зайти ненадолго».","Passer აქ ცოტა ხნით შემოვლას ნიშნავს."))+"</p>"+exl("Vous pouvez passer demain matin ?",T("Вы можете зайти завтра утром?","ხვალ დილით შეგიძლიათ შემოიაროთ?"))+exl("Quelqu’un peut venir réparer la porte ?",T("Кто-нибудь может прийти и починить дверь?","ვინმეს შეუძლია მოვიდეს და კარი შეაკეთოს?"))},
{n:4,ru:"Общение с соседями",ka:"მეზობლებთან ურთიერთობა",html:()=>"<p>"+esc(T("Du bruit — шум. On entend — слышно.","Du bruit ხმაურია, on entend — „ისმის“."))+"</p>"+exl("On entend du bruit le soir.",T("По вечерам слышен шум.","საღამოობით ხმაური ისმის."))+exl("Vous pouvez faire un peu moins de bruit ?",T("Можете немного потише?","შეგიძლიათ ცოტა ნაკლებად იხმაუროთ?"))},
{n:5,ru:"Прочитать объявление в доме",ka:"კორპუსის განცხადების წაკითხვა",html:()=>"<p>"+esc(T("L’eau sera coupée — из крана временно не пойдёт вода.","L’eau sera coupée ნიშნავს, რომ ონკანიდან წყალი დროებით აღარ წამოვა."))+"</p>"+exl("L’eau sera coupée demain matin.",T("Завтра утром отключат воду.","ხვალ დილით წყალს გათიშავენ."))+exl("Sortez les poubelles le mardi soir.",T("Выносите мусорные баки по вторникам вечером.","ნაგვის ურნები სამშაბათობით საღამოს გაიტანეთ."))}
];
const RULE_FOR={l9_habite:1,l9_chauffage:2,l9_passer:3,l9_bruit:4,l9_eau:5};
(window.LESSONS=window.LESSONS||[]).push({n:9,fr:"Le logement et les voisins",ru:"Жильё и соседи",ka:"საცხოვრებელი და მეზობლები",
med:{kind:"Affiche",fr:["L’eau sera coupée demain matin, de huit heures à midi.","Merci pour votre compréhension."],items:["l9_eau","l9_comprise"],pts:[{ru:"Завтра утром отключат воду.",ka:"ხვალ დილით წყალს გათიშავენ."},{ru:"С 8 до 12 часов.",ka:"რვიდან თორმეტ საათამდე."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l9_chauffage","l9_passer","l9_habite"],dq:DQ,about:["Bonjour,","Le chauffage ne marche plus depuis hier.","Vous pouvez passer demain après-midi ? Je suis chez moi après quinze heures.","Merci pour votre aide."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Сломалось отопление",ka:"გათბობა გაფუჭდა",scene:"Послушай, когда придёт мастер и что ему нужно сделать у входа.",sceneKa:"მოუსმინე და გაიგე, როდის მოვა ოსტატი და რა უნდა გააკეთოს შესასვლელთან."},place:"Опиши поломку, попроси зайти и скажи, когда будешь дома.",placeKa:"აღწერე, რა გაფუჭდა, სთხოვე მოსვლა და აუხსენი, როდის იქნები სახლში.",frame:["Bonjour, …","… ne marche plus depuis …","Vous pouvez passer … ? Je suis chez moi …","Merci pour …"],
packs:[
[
{fr:"un appartement",ru:"квартира",ka:"ბინა"},
{fr:"une pièce",ru:"комната",ka:"ოთახი"},
{fr:"une chambre",ru:"спальня",ka:"საძინებელი"},
{fr:"le salon",ru:"гостиная",ka:"მისაღები ოთახი"},
{fr:"la cuisine",ru:"кухня",ka:"სამზარეულო"},
{fr:"un étage",ru:"этаж",ka:"სართული"},
{fr:"un loyer",ru:"арендная плата",ka:"ქირა"},
{fr:"les charges",ru:"дополнительные платежи",ka:"დამატებითი გადასახადები"}
],
[
{fr:"un chauffage",ru:"отопление",ka:"გათბობა"},
{fr:"une fuite",ru:"протечка",ka:"გაჟონვა"},
{fr:"un évier",ru:"кухонная раковина",ka:"სამზარეულოს ნიჟარა"},
{fr:"une clé",ru:"ключ",ka:"გასაღები"},
{fr:"un ascenseur",ru:"лифт",ka:"ლიფტი"},
{fr:"un voisin",ru:"сосед",ka:"მეზობელი"},
{fr:"le gardien",ru:"консьерж",ka:"კორპუსის მომვლელი / დაცვა"},
{fr:"une poubelle",ru:"мусорный бак",ka:"ნაგვის ურნა"}
]
]});
})();
