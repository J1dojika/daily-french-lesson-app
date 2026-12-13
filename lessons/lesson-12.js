/* Lesson 12: Le travail et la formation. Keep phrase ids permanent. See docs/lessons/lesson-12.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Рассказать о работе",fr:"Dire ce qu’on fait",ka:"სამუშაოზე საუბარი"},
{id:2,ru:"График работы",fr:"Le planning",ka:"სამუშაო განრიგი"},
{id:3,ru:"Понять указание",fr:"Comprendre une consigne",ka:"მითითების გაგება"},
{id:4,ru:"Предупредить и попросить помощи",fr:"Prévenir et demander de l’aide",ka:"შეტყობინება და დახმარების თხოვნა"},
{id:5,ru:"Собеседование",fr:"Un entretien",ka:"გასაუბრება"}
];
const ITEMS=[
{id:"l12_metier",b:1,fr:"Je travaille dans un magasin.",ph:"жё травай дан зэн магазэн",ru:"Я работаю в магазине.",ka:"მე მაღაზიაში ვმუშაობ.",note:"Dans un magasin — «в магазине». Здесь это место работы.",noteKa:"Dans un magasin მაღაზიაში ნიშნავს. აქ სამუშაო ადგილია.",tiles:["Je","travaille","dans","un","magasin."]},
{id:"l12_travaille",b:1,fr:"J’ai travaillé pendant cinq ans dans un café.",ph:"жэ травайе пандан сэнк ан дан зэн кафэ",ru:"Я {работал|работала} в кафе пять лет.",ka:"მე კაფეში ხუთი წელი ვიმუშავე.",note:"Pendant cinq ans — на протяжении пяти лет.",noteKa:"Pendant cinq ans ნიშნავს „ხუთი წლის განმავლობაში“.",tiles:["J’ai","travaillé","pendant","cinq","ans","dans","un","café."]},
{id:"l12_formation",b:1,fr:"Je suis une formation le soir.",ph:"жё сюи юн формасьон лё суар",ru:"Я учусь на курсах по вечерам.",ka:"მე საღამოობით კურსზე დავდივარ.",note:"Suivre une formation — учиться на курсах.",noteKa:"Suivre une formation ნიშნავს კურსზე სწავლას.",tiles:["Je","suis","une","formation","le","soir."]},
{id:"l12_tache",b:1,fr:"Je m’occupe des commandes.",ph:"жё мокюп дэ команд",ru:"Я занимаюсь заказами.",ka:"მე შეკვეთები მებარია.",note:"Je m’occupe de… — я отвечаю за это дело.",noteKa:"Je m’occupe de… ნიშნავს, რომ ამ საქმეზე შენ ხარ პასუხისმგებელი.",tiles:["Je","m’occupe","des","commandes."]},
{id:"l12_horaire",b:2,fr:"À quelle heure commence le service ?",ph:"а кэль ёр команс лё сэрвис",ru:"Во сколько начинается смена?",ka:"რომელ საათზე იწყება ცვლა?",note:"Le service здесь рабочая смена.",noteKa:"Le service აქ სამუშაო ცვლაა.",tiles:["À","quelle","heure","commence","le","service ?"]},
{id:"l12_disponible",b:2,fr:"Je suis disponible le matin.",ph:"жё сюи диспонибль лё матэн",ru:"Утром я могу работать.",ka:"მე დილით მუშაობა შემიძლია.",note:"Disponible — есть время для работы или встречи.",noteKa:"Disponible ნიშნავს, რომ სამუშაოდ ან შეხვედრისთვის დრო გაქვს.",tiles:["Je","suis","disponible","le","matin."]},
{id:"l12_pause",b:2,fr:"La pause est à douze heures trente.",ph:"ла поз э та дуз ёр трант",ru:"Перерыв в 12:30.",ka:"შესვენება 12:30-ზეა.",note:"Douze heures trente = 12:30.",noteKa:"Douze heures trente 12:30-ს ნიშნავს.",tiles:["La","pause","est","à","douze","heures","trente."]},
{id:"l12_remplacer",b:2,fr:"Je vous remplace mardi matin.",ph:"жё ву рампляс марди матэн",ru:"Я подменю вас во вторник утром.",ka:"სამშაბათ დილით შეგცვლით.",note:"Remplacer quelqu’un — занять его место на время.",noteKa:"Remplacer quelqu’un ნიშნავს ვინმეს ადგილას დროებით მუშაობას.",tiles:["Je","vous","remplace","mardi","matin."]},
{id:"l12_allumer",b:3,fr:"Allumez la lumière en entrant.",ph:"алюмэ ла люмьэр ан нантран",ru:"Включите свет, когда войдёте.",ka:"შესვლისას შუქი აანთეთ.",note:"Allumez — включите. Éteignez — выключите.",noteKa:"Allumez ნიშნავს „აანთეთ“, éteignez — „ჩააქრეთ“.",tiles:["Allumez","la","lumière","en","entrant."]},
{id:"l12_badge",b:3,fr:"Portez votre badge pendant le travail.",ph:"портэ вотр бадж пандан лё травай",ru:"Носите пропуск во время работы.",ka:"მუშაობისას საშვი გეკეთოთ.",note:"Le badge — карточка сотрудника, обычно на одежде.",noteKa:"Le badge თანამშრომლის საშვია, რომელსაც ჩვეულებრივ ტანსაცმელზე იმაგრებენ.",tiles:["Portez","votre","badge","pendant","le","travail."]},
{id:"l12_rangez",b:3,fr:"Rangez les boîtes avant de partir.",ph:"ранжэ ле буат аван дё партир",ru:"Уберите коробки перед уходом.",ka:"წასვლამდე ყუთები დაალაგეთ.",note:"Ranger — положить по местам. Avant de partir — до ухода.",noteKa:"Ranger თავის ადგილზე დალაგებაა. Avant de partir — წასვლამდე.",tiles:["Rangez","les","boîtes","avant","de","partir."]},
{id:"l12_fermer",b:3,fr:"Il faut fermer la porte à clé.",ph:"иль фо фэрмэ ла порт а клэ",ru:"Нужно запереть дверь на ключ.",ka:"კარი გასაღებით უნდა ჩაკეტო.",note:"Fermer à clé — запереть, не просто закрыть.",noteKa:"Fermer à clé გასაღებით ჩაკეტვას ნიშნავს.",tiles:["Il","faut","fermer","la","porte","à","clé."]},
{id:"l12_absence",b:4,fr:"Je ne peux pas venir aujourd’hui.",ph:"жё нё пё па вёнир ожурдюи",ru:"Сегодня я не могу прийти.",ka:"დღეს ვერ მოვალ.",note:"Сообщи, что не придёшь, и назови день.",noteKa:"თქვი, რომ ვერ მოხვალ და დაასახელე დღე.",tiles:["Je","ne","peux","pas","venir","aujourd’hui."]},
{id:"l12_aide",b:4,fr:"Vous pouvez m’aider à porter cette boîte ?",ph:"ву пувэ мэдэ а портэ сэт буат",ru:"Можете помочь мне перенести эту коробку?",ka:"ამ ყუთის გადატანაში დამეხმარებით?",note:"Aider à… — помочь сделать что-то.",noteKa:"Aider à… ნიშნავს რაიმეს გაკეთებაში დახმარებას.",tiles:["Vous","pouvez","m’aider","à","porter","cette","boîte ?"]},
{id:"l12_previens",b:4,fr:"Je vous préviens dès que possible.",ph:"жё ву прэвьен дэ кё посибль",ru:"Сообщу вам, как только смогу.",ka:"როგორც კი შევძლებ, შეგატყობინებთ.",note:"Dès que possible — при первой возможности.",noteKa:"Dès que possible ნიშნავს „როგორც კი შესაძლებელი იქნება“.",tiles:["Je","vous","préviens","dès","que","possible."]},
{id:"l12_retour",b:4,fr:"Je serai de retour jeudi.",ph:"жё сёрэ дё рётур жёди",ru:"Я вернусь в четверг.",ka:"ხუთშაბათს დავბრუნდები.",note:"De retour — снова на месте.",noteKa:"De retour ნიშნავს, რომ ისევ ადგილზე იქნები.",tiles:["Je","serai","de","retour","jeudi."]},
{id:"l12_experience",b:5,fr:"J’ai de l’expérience avec les clients.",ph:"жэ дё лэкспэрьянс авэк ле клиян",ru:"У меня есть опыт работы с клиентами.",ka:"მე კლიენტებთან მუშაობის გამოცდილება მაქვს.",note:"Avec les clients — с клиентами, в общении с ними.",noteKa:"Avec les clients ნიშნავს „კლიენტებთან“.",tiles:["J’ai","de","l’expérience","avec","les","clients."]},
{id:"l12_apprendre",b:5,fr:"Je voudrais apprendre à utiliser la caisse.",ph:"жё вудрэ апрандр а ютилизэ ла кэс",ru:"Мне хотелось бы научиться работать на кассе.",ka:"მინდა, სალაროსთან მუშაობა ვისწავლო.",note:"Apprendre à utiliser la caisse — учиться работать на кассе.",noteKa:"Apprendre à utiliser la caisse ნიშნავს სალაროსთან მუშაობის სწავლას.",tiles:["Je","voudrais","apprendre","à","utiliser","la","caisse."]},
{id:"l12_commencer",b:5,fr:"Je peux commencer lundi prochain.",ph:"жё пё комансэ лэнди прошэн",ru:"Я могу начать в следующий понедельник.",ka:"მომავალ ორშაბათს შემიძლია დავიწყო.",note:"Lundi prochain — следующий понедельник.",noteKa:"Lundi prochain მომავალ ორშაბათს ნიშნავს.",tiles:["Je","peux","commencer","lundi","prochain."]},
{id:"l12_contact",b:5,fr:"Comment peut-on vous contacter ?",ph:"коман пё-тон ву контактэ",ru:"Как с вами можно связаться?",ka:"როგორ შეიძლება დაგიკავშირდეთ?",note:"Contacter — связаться, например позвонить или написать.",noteKa:"Contacter დაკავშირებაა, მაგალითად ტელეფონით ან წერილით.",tiles:["Comment","peut-on","vous","contacter ?"]}
];
const GAPS=[
{item:"l12_metier",t:"Je ___ dans un magasin.",ru:"Я работаю в магазине.",a:"travaille",o:["travaillé","formation"],ka:"მე მაღაზიაში ვმუშაობ."},
{item:"l12_travaille",t:"J’ai ___ pendant cinq ans dans un café.",ru:"Я {работал|работала} в кафе пять лет.",a:"travaillé",o:["travaille","formation"],ka:"მე კაფეში ხუთი წელი ვიმუშავე."},
{item:"l12_formation",t:"Je suis une ___ le soir.",ru:"Я учусь на курсах по вечерам.",a:"formation",o:["travaille","travaillé"],ka:"მე საღამოობით კურსზე დავდივარ."},
{item:"l12_tache",t:"Je m’occupe des ___.",ru:"Я занимаюсь заказами.",a:"commandes",o:["travaille","travaillé"],ka:"მე შეკვეთები მებარია."},
{item:"l12_horaire",t:"À quelle heure ___ le service ?",ru:"Во сколько начинается смена?",a:"commence",o:["disponible","heures"],ka:"რომელ საათზე იწყება ცვლა?"},
{item:"l12_disponible",t:"Je suis ___ le matin.",ru:"Утром я могу работать.",a:"disponible",o:["commence","heures"],ka:"მე დილით მუშაობა შემიძლია."},
{item:"l12_pause",t:"La pause est à douze ___ trente.",ru:"Перерыв в 12:30.",a:"heures",o:["commence","disponible"],ka:"შესვენება 12:30-ზეა."},
{item:"l12_remplacer",t:"Je vous ___ mardi matin.",ru:"Я подменю вас во вторник утром.",a:"remplace",o:["commence","disponible"],ka:"სამშაბათ დილით შეგცვლით."},
{item:"l12_allumer",t:"___ la lumière en entrant.",ru:"Включите свет, когда войдёте.",a:"Allumez",o:["pendant","Rangez"],ka:"შესვლისას შუქი აანთეთ."},
{item:"l12_badge",t:"Portez votre badge ___ le travail.",ru:"Носите пропуск во время работы.",a:"pendant",o:["Allumez","Rangez"],ka:"მუშაობისას საშვი გეკეთოთ."},
{item:"l12_rangez",t:"___ les boîtes avant de partir.",ru:"Уберите коробки перед уходом.",a:"Rangez",o:["Allumez","pendant"],ka:"წასვლამდე ყუთები დაალაგეთ."},
{item:"l12_fermer",t:"Il faut ___ la porte à clé.",ru:"Нужно запереть дверь на ключ.",a:"fermer",o:["Allumez","pendant"],ka:"კარი გასაღებით უნდა ჩაკეტო."},
{item:"l12_absence",t:"Je ne peux pas venir ___.",ru:"Сегодня я не могу прийти.",a:"aujourd’hui",o:["m’aider","préviens"],ka:"დღეს ვერ მოვალ."},
{item:"l12_aide",t:"Vous pouvez ___ à porter cette boîte ?",ru:"Можете помочь мне перенести эту коробку?",a:"m’aider",o:["aujourd’hui","préviens"],ka:"ამ ყუთის გადატანაში დამეხმარებით?"},
{item:"l12_previens",t:"Je vous ___ dès que possible.",ru:"Сообщу вам, как только смогу.",a:"préviens",o:["aujourd’hui","m’aider"],ka:"როგორც კი შევძლებ, შეგატყობინებთ."},
{item:"l12_retour",t:"Je serai de ___ jeudi.",ru:"Я вернусь в четверг.",a:"retour",o:["aujourd’hui","m’aider"],ka:"ხუთშაბათს დავბრუნდები."},
{item:"l12_experience",t:"J’ai de ___ avec les clients.",ru:"У меня есть опыт работы с клиентами.",a:"l’expérience",o:["apprendre","commencer"],ka:"მე კლიენტებთან მუშაობის გამოცდილება მაქვს."},
{item:"l12_apprendre",t:"Je voudrais ___ à utiliser la caisse.",ru:"Мне хотелось бы научиться работать на кассе.",a:"apprendre",o:["l’expérience","commencer"],ka:"მინდა, სალაროსთან მუშაობა ვისწავლო."},
{item:"l12_commencer",t:"Je peux ___ lundi prochain.",ru:"Я могу начать в следующий понедельник.",a:"commencer",o:["l’expérience","apprendre"],ka:"მომავალ ორშაბათს შემიძლია დავიწყო."},
{item:"l12_contact",t:"Comment peut-on vous ___ ?",ru:"Как с вами можно связаться?",a:"contacter",o:["l’expérience","apprendre"],ka:"როგორ შეიძლება დაგიკავშირდეთ?"}
];
const SIT=[
{item:"l12_metier",sc:"Скажи по-французски: «Я работаю в магазине.»",a:"Je travaille dans un magasin.",o:["J’ai travaillé pendant cinq ans dans un café.","Je suis une formation le soir."],ex:"Dans un magasin — «в магазине». Здесь это место работы.",scKa:"თქვი ფრანგულად: „მე მაღაზიაში ვმუშაობ.“",exKa:"Dans un magasin მაღაზიაში ნიშნავს. აქ სამუშაო ადგილია."},
{item:"l12_travaille",sc:"Скажи по-французски: «Я {работал|работала} в кафе пять лет.»",a:"J’ai travaillé pendant cinq ans dans un café.",o:["Je travaille dans un magasin.","Je suis une formation le soir."],ex:"Pendant cinq ans — на протяжении пяти лет.",scKa:"თქვი ფრანგულად: „მე კაფეში ხუთი წელი ვიმუშავე.“",exKa:"Pendant cinq ans ნიშნავს „ხუთი წლის განმავლობაში“."},
{item:"l12_formation",sc:"Скажи по-французски: «Я учусь на курсах по вечерам.»",a:"Je suis une formation le soir.",o:["Je travaille dans un magasin.","J’ai travaillé pendant cinq ans dans un café."],ex:"Suivre une formation — учиться на курсах.",scKa:"თქვი ფრანგულად: „მე საღამოობით კურსზე დავდივარ.“",exKa:"Suivre une formation ნიშნავს კურსზე სწავლას."},
{item:"l12_tache",sc:"Скажи по-французски: «Я занимаюсь заказами.»",a:"Je m’occupe des commandes.",o:["Je travaille dans un magasin.","J’ai travaillé pendant cinq ans dans un café."],ex:"Je m’occupe de… — я отвечаю за это дело.",scKa:"თქვი ფრანგულად: „მე შეკვეთები მებარია.“",exKa:"Je m’occupe de… ნიშნავს, რომ ამ საქმეზე შენ ხარ პასუხისმგებელი."},
{item:"l12_horaire",sc:"Скажи по-французски: «Во сколько начинается смена?»",a:"À quelle heure commence le service ?",o:["Je suis disponible le matin.","La pause est à douze heures trente."],ex:"Le service здесь рабочая смена.",scKa:"თქვი ფრანგულად: „რომელ საათზე იწყება ცვლა?“",exKa:"Le service აქ სამუშაო ცვლაა."},
{item:"l12_disponible",sc:"Скажи по-французски: «Утром я могу работать.»",a:"Je suis disponible le matin.",o:["À quelle heure commence le service ?","La pause est à douze heures trente."],ex:"Disponible — есть время для работы или встречи.",scKa:"თქვი ფრანგულად: „მე დილით მუშაობა შემიძლია.“",exKa:"Disponible ნიშნავს, რომ სამუშაოდ ან შეხვედრისთვის დრო გაქვს."},
{item:"l12_pause",sc:"Скажи по-французски: «Перерыв в 12:30.»",a:"La pause est à douze heures trente.",o:["À quelle heure commence le service ?","Je suis disponible le matin."],ex:"Douze heures trente = 12:30.",scKa:"თქვი ფრანგულად: „შესვენება 12:30-ზეა.“",exKa:"Douze heures trente 12:30-ს ნიშნავს."},
{item:"l12_remplacer",sc:"Скажи по-французски: «Я подменю вас во вторник утром.»",a:"Je vous remplace mardi matin.",o:["À quelle heure commence le service ?","Je suis disponible le matin."],ex:"Remplacer quelqu’un — занять его место на время.",scKa:"თქვი ფრანგულად: „სამშაბათ დილით შეგცვლით.“",exKa:"Remplacer quelqu’un ნიშნავს ვინმეს ადგილას დროებით მუშაობას."},
{item:"l12_allumer",sc:"Скажи по-французски: «Включите свет, когда войдёте.»",a:"Allumez la lumière en entrant.",o:["Portez votre badge pendant le travail.","Rangez les boîtes avant de partir."],ex:"Allumez — включите. Éteignez — выключите.",scKa:"თქვი ფრანგულად: „შესვლისას შუქი აანთეთ.“",exKa:"Allumez ნიშნავს „აანთეთ“, éteignez — „ჩააქრეთ“."},
{item:"l12_badge",sc:"Скажи по-французски: «Носите пропуск во время работы.»",a:"Portez votre badge pendant le travail.",o:["Allumez la lumière en entrant.","Rangez les boîtes avant de partir."],ex:"Le badge — карточка сотрудника, обычно на одежде.",scKa:"თქვი ფრანგულად: „მუშაობისას საშვი გეკეთოთ.“",exKa:"Le badge თანამშრომლის საშვია, რომელსაც ჩვეულებრივ ტანსაცმელზე იმაგრებენ."},
{item:"l12_rangez",sc:"Скажи по-французски: «Уберите коробки перед уходом.»",a:"Rangez les boîtes avant de partir.",o:["Allumez la lumière en entrant.","Portez votre badge pendant le travail."],ex:"Ranger — положить по местам. Avant de partir — до ухода.",scKa:"თქვი ფრანგულად: „წასვლამდე ყუთები დაალაგეთ.“",exKa:"Ranger თავის ადგილზე დალაგებაა. Avant de partir — წასვლამდე."},
{item:"l12_fermer",sc:"Скажи по-французски: «Нужно запереть дверь на ключ.»",a:"Il faut fermer la porte à clé.",o:["Allumez la lumière en entrant.","Portez votre badge pendant le travail."],ex:"Fermer à clé — запереть, не просто закрыть.",scKa:"თქვი ფრანგულად: „კარი გასაღებით უნდა ჩაკეტო.“",exKa:"Fermer à clé გასაღებით ჩაკეტვას ნიშნავს."},
{item:"l12_absence",sc:"Скажи по-французски: «Сегодня я не могу прийти.»",a:"Je ne peux pas venir aujourd’hui.",o:["Vous pouvez m’aider à porter cette boîte ?","Je vous préviens dès que possible."],ex:"Сообщи, что не придёшь, и назови день.",scKa:"თქვი ფრანგულად: „დღეს ვერ მოვალ.“",exKa:"თქვი, რომ ვერ მოხვალ და დაასახელე დღე."},
{item:"l12_aide",sc:"Скажи по-французски: «Можете помочь мне перенести эту коробку?»",a:"Vous pouvez m’aider à porter cette boîte ?",o:["Je ne peux pas venir aujourd’hui.","Je vous préviens dès que possible."],ex:"Aider à… — помочь сделать что-то.",scKa:"თქვი ფრანგულად: „ამ ყუთის გადატანაში დამეხმარებით?“",exKa:"Aider à… ნიშნავს რაიმეს გაკეთებაში დახმარებას."},
{item:"l12_previens",sc:"Скажи по-французски: «Сообщу вам, как только смогу.»",a:"Je vous préviens dès que possible.",o:["Je ne peux pas venir aujourd’hui.","Vous pouvez m’aider à porter cette boîte ?"],ex:"Dès que possible — при первой возможности.",scKa:"თქვი ფრანგულად: „როგორც კი შევძლებ, შეგატყობინებთ.“",exKa:"Dès que possible ნიშნავს „როგორც კი შესაძლებელი იქნება“."},
{item:"l12_retour",sc:"Скажи по-французски: «Я вернусь в четверг.»",a:"Je serai de retour jeudi.",o:["Je ne peux pas venir aujourd’hui.","Vous pouvez m’aider à porter cette boîte ?"],ex:"De retour — снова на месте.",scKa:"თქვი ფრანგულად: „ხუთშაბათს დავბრუნდები.“",exKa:"De retour ნიშნავს, რომ ისევ ადგილზე იქნები."},
{item:"l12_experience",sc:"Скажи по-французски: «У меня есть опыт работы с клиентами.»",a:"J’ai de l’expérience avec les clients.",o:["Je voudrais apprendre à utiliser la caisse.","Je peux commencer lundi prochain."],ex:"Avec les clients — с клиентами, в общении с ними.",scKa:"თქვი ფრანგულად: „მე კლიენტებთან მუშაობის გამოცდილება მაქვს.“",exKa:"Avec les clients ნიშნავს „კლიენტებთან“."},
{item:"l12_apprendre",sc:"Скажи по-французски: «Мне хотелось бы научиться работать на кассе.»",a:"Je voudrais apprendre à utiliser la caisse.",o:["J’ai de l’expérience avec les clients.","Je peux commencer lundi prochain."],ex:"Apprendre à utiliser la caisse — учиться работать на кассе.",scKa:"თქვი ფრანგულად: „მინდა, სალაროსთან მუშაობა ვისწავლო.“",exKa:"Apprendre à utiliser la caisse ნიშნავს სალაროსთან მუშაობის სწავლას."},
{item:"l12_commencer",sc:"Скажи по-французски: «Я могу начать в следующий понедельник.»",a:"Je peux commencer lundi prochain.",o:["J’ai de l’expérience avec les clients.","Je voudrais apprendre à utiliser la caisse."],ex:"Lundi prochain — следующий понедельник.",scKa:"თქვი ფრანგულად: „მომავალ ორშაბათს შემიძლია დავიწყო.“",exKa:"Lundi prochain მომავალ ორშაბათს ნიშნავს."},
{item:"l12_contact",sc:"Скажи по-французски: «Как с вами можно связаться?»",a:"Comment peut-on vous contacter ?",o:["J’ai de l’expérience avec les clients.","Je voudrais apprendre à utiliser la caisse."],ex:"Contacter — связаться, например позвонить или написать.",scKa:"თქვი ფრანგულად: „როგორ შეიძლება დაგიკავშირდეთ?“",exKa:"Contacter დაკავშირებაა, მაგალითად ტელეფონით ან წერილით."}
];
const TYPE=[
{item:"l12_metier",fr:"Je travaille dans un magasin.",ph:"жё травай дан зэн магазэн",ru:"Я работаю в магазине.",ka:"მე მაღაზიაში ვმუშაობ."},
{item:"l12_travaille",fr:"J’ai travaillé pendant cinq ans dans un café.",ph:"жэ травайе пандан сэнк ан дан зэн кафэ",ru:"Я {работал|работала} в кафе пять лет.",ka:"მე კაფეში ხუთი წელი ვიმუშავე."},
{item:"l12_formation",fr:"Je suis une formation le soir.",ph:"жё сюи юн формасьон лё суар",ru:"Я учусь на курсах по вечерам.",ka:"მე საღამოობით კურსზე დავდივარ."},
{item:"l12_tache",fr:"Je m’occupe des commandes.",ph:"жё мокюп дэ команд",ru:"Я занимаюсь заказами.",ka:"მე შეკვეთები მებარია."},
{item:"l12_horaire",fr:"À quelle heure commence le service ?",ph:"а кэль ёр команс лё сэрвис",ru:"Во сколько начинается смена?",ka:"რომელ საათზე იწყება ცვლა?"},
{item:"l12_disponible",fr:"Je suis disponible le matin.",ph:"жё сюи диспонибль лё матэн",ru:"Утром я могу работать.",ka:"მე დილით მუშაობა შემიძლია."},
{item:"l12_pause",fr:"La pause est à douze heures trente.",ph:"ла поз э та дуз ёр трант",ru:"Перерыв в 12:30.",ka:"შესვენება 12:30-ზეა."},
{item:"l12_remplacer",fr:"Je vous remplace mardi matin.",ph:"жё ву рампляс марди матэн",ru:"Я подменю вас во вторник утром.",ka:"სამშაბათ დილით შეგცვლით."},
{item:"l12_allumer",fr:"Allumez la lumière en entrant.",ph:"алюмэ ла люмьэр ан нантран",ru:"Включите свет, когда войдёте.",ka:"შესვლისას შუქი აანთეთ."},
{item:"l12_badge",fr:"Portez votre badge pendant le travail.",ph:"портэ вотр бадж пандан лё травай",ru:"Носите пропуск во время работы.",ka:"მუშაობისას საშვი გეკეთოთ."},
{item:"l12_rangez",fr:"Rangez les boîtes avant de partir.",ph:"ранжэ ле буат аван дё партир",ru:"Уберите коробки перед уходом.",ka:"წასვლამდე ყუთები დაალაგეთ."},
{item:"l12_fermer",fr:"Il faut fermer la porte à clé.",ph:"иль фо фэрмэ ла порт а клэ",ru:"Нужно запереть дверь на ключ.",ka:"კარი გასაღებით უნდა ჩაკეტო."},
{item:"l12_absence",fr:"Je ne peux pas venir aujourd’hui.",ph:"жё нё пё па вёнир ожурдюи",ru:"Сегодня я не могу прийти.",ka:"დღეს ვერ მოვალ."},
{item:"l12_aide",fr:"Vous pouvez m’aider à porter cette boîte ?",ph:"ву пувэ мэдэ а портэ сэт буат",ru:"Можете помочь мне перенести эту коробку?",ka:"ამ ყუთის გადატანაში დამეხმარებით?"},
{item:"l12_previens",fr:"Je vous préviens dès que possible.",ph:"жё ву прэвьен дэ кё посибль",ru:"Сообщу вам, как только смогу.",ka:"როგორც კი შევძლებ, შეგატყობინებთ."},
{item:"l12_retour",fr:"Je serai de retour jeudi.",ph:"жё сёрэ дё рётур жёди",ru:"Я вернусь в четверг.",ka:"ხუთშაბათს დავბრუნდები."},
{item:"l12_experience",fr:"J’ai de l’expérience avec les clients.",ph:"жэ дё лэкспэрьянс авэк ле клиян",ru:"У меня есть опыт работы с клиентами.",ka:"მე კლიენტებთან მუშაობის გამოცდილება მაქვს."},
{item:"l12_apprendre",fr:"Je voudrais apprendre à utiliser la caisse.",ph:"жё вудрэ апрандр а ютилизэ ла кэс",ru:"Мне хотелось бы научиться работать на кассе.",ka:"მინდა, სალაროსთან მუშაობა ვისწავლო."},
{item:"l12_commencer",fr:"Je peux commencer lundi prochain.",ph:"жё пё комансэ лэнди прошэн",ru:"Я могу начать в следующий понедельник.",ka:"მომავალ ორშაბათს შემიძლია დავიწყო."},
{item:"l12_contact",fr:"Comment peut-on vous contacter ?",ph:"коман пё-тон ву контактэ",ru:"Как с вами можно связаться?",ka:"როგორ შეიძლება დაგიკავშირდეთ?"}
];
const DIAL=[
{w:"Alice",fr:"Je ne peux pas venir mardi matin. J’ai un rendez-vous.",ru:"Во вторник утром прийти не смогу. У меня встреча.",p:1.17,ka:"სამშაბათ დილით ვერ მოვალ. შეხვედრა მაქვს."},
{w:"Sam",fr:"Je peux te remplacer. À quelle heure commence le service ?",ru:"Могу тебя заменить. Во сколько начинается смена?",p:0.85,ka:"შემიძლია შეგცვალო. რომელ საათზე იწყება ცვლა?"},
{w:"Alice",fr:"À huit heures. Allume la lumière en entrant et porte ton badge.",ru:"В восемь. Включи свет, когда войдёшь, и надень пропуск.",p:1.17,ka:"რვაზე. შესვლისას შუქი აანთე და საშვი გაიკეთე."},
{w:"Sam",fr:"D’accord. Tu seras de retour mercredi ?",ru:"Хорошо. Ты вернёшься в среду?",p:0.85,ka:"კარგი. ოთხშაბათს დაბრუნდები?"},
{w:"Alice",fr:"Oui. Merci pour ton aide !",ru:"Да. Спасибо за помощь!",p:1.17,ka:"კი. მადლობა დახმარებისთვის!"}
];
const DQ=[
{q:"Почему Алиса не сможет прийти?",a:"У неё встреча",o:["Она уезжает в отпуск","Она не знает, где вход"],qKa:"ალისა რატომ ვერ მოვა?",aKa:"შეხვედრა აქვს",oKa:["შვებულებაში მიდის","არ იცის, სად არის შესასვლელი"]},
{q:"Во сколько начинается смена?",a:"В восемь",o:["В девять","В десять"],qKa:"რომელ საათზე იწყება ცვლა?",aKa:"რვაზე",oKa:["ცხრაზე","ათზე"]},
{q:"Когда она вернётся?",a:"В среду",o:["В пятницу","В понедельник"],qKa:"როდის დაბრუნდება?",aKa:"ოთხშაბათს",oKa:["პარასკევს","ორშაბათს"]}
];
const OQ=[
{q:"Où travaillez-vous ?",item:"l12_metier",ru:"Где вы работаете?",a:"Je travaille dans un magasin.",ka:"სად მუშაობთ?"},
{q:"Qu’est-ce que vous avez fait dans votre ancien travail ?",item:"l12_experience",ru:"Что вы делали на прежней работе?",a:"Je me suis {occupé|occupée} des clients et des commandes.",ka:"წინა სამსახურში რას აკეთებდით?"},
{q:"Quand pouvez-vous commencer ?",item:"l12_commencer",ru:"Когда можете начать?",a:"Je peux commencer lundi matin.",ka:"როდის შეგიძლიათ დაწყება?"}
];
const RULES=[
{n:1,ru:"Рассказать о работе",ka:"სამუშაოზე საუბარი",html:()=>"<p>"+esc(T("Je travaille dans un magasin — так можно сказать, где ты работаешь. Например: dans un magasin, dans un café.","Je travaille dans un magasin — ასე შეგიძლია თქვა, სად მუშაობ. მაგალითად: dans un magasin, dans un café."))+"</p>"+exl("Je travaille dans un magasin.",T("Я работаю в магазине.","მე მაღაზიაში ვმუშაობ."))+exl("J’ai travaillé pendant cinq ans dans un café.",T("Я {работал|работала} в кафе пять лет.","მე კაფეში ხუთი წელი ვიმუშავე."))},
{n:2,ru:"График работы",ka:"სამუშაო განრიგი",html:()=>"<p>"+esc(T("Le service здесь рабочая смена.","Le service აქ სამუშაო ცვლაა."))+"</p>"+exl("À quelle heure commence le service ?",T("Во сколько начинается смена?","რომელ საათზე იწყება ცვლა?"))+exl("Je suis disponible le matin.",T("Утром я могу работать.","მე დილით მუშაობა შემიძლია."))},
{n:3,ru:"Понять указание",ka:"მითითების გაგება",html:()=>"<p>"+esc(T("Allumez — включите. Éteignez — выключите.","Allumez ნიშნავს „აანთეთ“, éteignez — „ჩააქრეთ“."))+"</p>"+exl("Allumez la lumière en entrant.",T("Включите свет, когда войдёте.","შესვლისას შუქი აანთეთ."))+exl("Portez votre badge pendant le travail.",T("Носите пропуск во время работы.","მუშაობისას საშვი გეკეთოთ."))},
{n:4,ru:"Предупредить и попросить помощи",ka:"შეტყობინება და დახმარების თხოვნა",html:()=>"<p>"+esc(T("Сообщи, что не придёшь, и назови день.","თქვი, რომ ვერ მოხვალ და დაასახელე დღე."))+"</p>"+exl("Je ne peux pas venir aujourd’hui.",T("Сегодня я не могу прийти.","დღეს ვერ მოვალ."))+exl("Vous pouvez m’aider à porter cette boîte ?",T("Можете помочь мне перенести эту коробку?","ამ ყუთის გადატანაში დამეხმარებით?"))},
{n:5,ru:"Собеседование",ka:"გასაუბრება",html:()=>"<p>"+esc(T("Avec les clients — с клиентами, в общении с ними.","Avec les clients ნიშნავს „კლიენტებთან“."))+"</p>"+exl("J’ai de l’expérience avec les clients.",T("У меня есть опыт работы с клиентами.","მე კლიენტებთან მუშაობის გამოცდილება მაქვს."))+exl("Je voudrais apprendre à utiliser la caisse.",T("Мне хотелось бы научиться работать на кассе.","მინდა, სალაროსთან მუშაობა ვისწავლო."))}
];
const RULE_FOR={l12_metier:1,l12_horaire:2,l12_allumer:3,l12_absence:4,l12_experience:5};
(window.LESSONS=window.LESSONS||[]).push({n:12,fr:"Le travail et la formation",ru:"Работа и обучение",ka:"სამუშაო და სწავლება",
med:{kind:"SMS",fr:["Bonjour, je ne peux pas venir mardi matin.","Vous pouvez me remplacer ?","Le service commence à huit heures. Merci !","Sophie"],items:["l12_remplacer","l12_horaire"],pts:[{ru:"Коллега Софи не может прийти во вторник утром.",ka:"კოლეგა სოფი სამშაბათს დილით ვერ მოვა."},{ru:"Она просит, чтобы я {поработал|поработала} вместо неё.",ka:"მთხოვს, რომ მის ნაცვლად ვიმუშაო."},{ru:"Смена начинается в 8:00.",ka:"ცვლა რვა საათზე იწყება."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l12_metier","l12_experience","l12_commencer"],dq:DQ,about:["Bonjour, je ne peux pas venir mardi matin.","Est-ce que vous pouvez vérifier les commandes ?","Je serai de retour mercredi à huit heures.","Merci pour votre aide."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Изменение графика",ka:"განრიგის ცვლილება",scene:"Послушай, кто придёт на работу утром и что нужно сделать до работы.",sceneKa:"მოუსმინე და გაიგე, ვინ მივა სამსახურში დილით და რა უნდა გააკეთოს მუშაობამდე."},place:"Предупреди об отсутствии, передай одну задачу и скажи, когда вернёшься.",placeKa:"აცნობე, რომ ვერ მიხვალ, საქმე გადააბარე და უთხარი, როდის დაბრუნდები.",frame:["Bonjour, je ne peux pas …","Est-ce que vous pouvez … ?","Je serai de retour …","Merci pour …"],
packs:[
[
{fr:"un métier",ru:"профессия",ka:"პროფესია"},
{fr:"une formation",ru:"курс, обучение",ka:"სასწავლო კურსი"},
{fr:"une expérience",ru:"опыт",ka:"გამოცდილება"},
{fr:"un entretien",ru:"собеседование",ka:"გასაუბრება"},
{fr:"une offre d’emploi",ru:"вакансия",ka:"ვაკანსია"},
{fr:"un atelier",ru:"мастерская, занятие",ka:"სახელოსნო, პრაქტიკული მეცადინეობა"},
{fr:"un client",ru:"клиент",ka:"კლიენტი"},
{fr:"une collègue",ru:"коллега",ka:"თანამშრომელი"}
],
[
{fr:"un service",ru:"смена",ka:"ცვლა"},
{fr:"la pause",ru:"перерыв",ka:"შესვენება"},
{fr:"un badge",ru:"пропуск",ka:"საშვი"},
{fr:"une consigne",ru:"указание",ka:"მითითება"},
{fr:"une absence",ru:"отсутствие",ka:"არყოფნა"},
{fr:"une boîte",ru:"коробка",ka:"ყუთი"},
{fr:"un planning",ru:"график",ka:"განრიგი"},
{fr:"un remplacement",ru:"замена сотрудника",ka:"თანამშრომლის შეცვლა"}
]
]});
})();
