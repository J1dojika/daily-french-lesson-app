/* Lesson 4: Chez le médecin et à la pharmacie. Keep phrase ids permanent. See docs/lessons/lesson-04.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Сказать, где болит",fr:"Dire où ça fait mal",ka:"თქვი, რა გტკივა"},
{id:2,ru:"С какого времени?",fr:"Depuis quand ?",ka:"როდიდან?"},
{id:3,ru:"Записаться на приём",fr:"Prendre rendez-vous",ka:"ჩაეწერე მიღებაზე"},
{id:4,ru:"Уточнить по телефону",fr:"Préciser au téléphone",ka:"ტელეფონით დააზუსტე"},
{id:5,ru:"В аптеке",fr:"À la pharmacie",ka:"აფთიაქში"},
{id:6,ru:"Следующий шаг",fr:"La prochaine étape",ka:"შემდეგი ნაბიჯი"}
];
const ITEMS=[
{id:"l4_gorge",b:1,fr:"J’ai mal à la gorge.",ph:"жэ маль а ла горж",ru:"У меня болит горло.",ka:"მე ყელი მტკივა.",note:"J’ai mal à… — «у меня болит…». Здесь: à la gorge.",noteKa:"J’ai mal à… ნიშნავს, რომ რაღაც გტკივა. აქ à la gorge ყელს ნიშნავს.",tiles:["J’ai","mal","à","la","gorge."]},
{id:"l4_tete",b:1,fr:"J’ai mal à la tête.",ph:"жэ маль а ла тэт",ru:"У меня болит голова.",ka:"მე თავი მტკივა.",note:"Сравни à la tête — голова, à la gorge — горло.",noteKa:"შეადარე à la tête — თავი, à la gorge — ყელი.",tiles:["J’ai","mal","à","la","tête."]},
{id:"l4_ventre",b:1,fr:"J’ai mal au ventre.",ph:"жэ маль о вантр",ru:"У меня болит живот.",ka:"მე მუცელი მტკივა.",note:"Запомни вместе: au ventre. Здесь вместо à la слышим au.",noteKa:"დაიმახსოვრე ერთად: au ventre. აქ à la-ს ნაცვლად au გვესმის.",tiles:["J’ai","mal","au","ventre."]},
{id:"l4_toux",b:1,fr:"Je tousse beaucoup.",ph:"жё тус боку",ru:"Я много кашляю.",ka:"მე ბევრს ვახველებ.",note:"Beaucoup — «много». Здесь: je tousse beaucoup.",noteKa:"Beaucoup ნიშნავს „ბევრს“. აქ გვაქვს je tousse beaucoup.",tiles:["Je","tousse","beaucoup."]},
{id:"l4_depuis",b:2,fr:"Ça dure depuis deux jours.",ph:"са дюр дёпюи дё жур",ru:"Это продолжается уже два дня.",ka:"ეს უკვე ორი დღეა გრძელდება.",note:"Ça dure depuis deux jours: началось два дня назад и всё ещё продолжается.",noteKa:"Ça dure depuis deux jours: ორი დღის წინ დაიწყო და ჯერ კიდევ გრძელდება.",tiles:["Ça","dure","depuis","deux","jours."]},
{id:"l4_hier",b:2,fr:"J’ai mal depuis hier.",ph:"жэ маль дёпюи йэр",ru:"У меня болит со вчерашнего дня.",ka:"გუშინდელი დღიდან მტკივა.",note:"Hier — вчера. Если спрашивают depuis quand, ответь depuis hier.",noteKa:"Hier ნიშნავს „გუშინ“. კითხვაზე depuis quand უპასუხე depuis hier.",tiles:["J’ai","mal","depuis","hier."]},
{id:"l4_matin",b:2,fr:"La douleur a commencé ce matin.",ph:"ла дулёр а комансэ сё матэн",ru:"Боль началась сегодня утром.",ka:"ტკივილი დღეს დილით დაიწყო.",note:"Ce matin — сегодня утром; hier matin — вчера утром.",noteKa:"Ce matin დღეს დილითაა, hier matin კი გუშინ დილით.",tiles:["La","douleur","a","commencé","ce","matin."]},
{id:"l4_fort",b:2,fr:"J’ai plus mal le soir.",ph:"жэ плю маль лё суар",ru:"Вечером у меня болит сильнее.",ka:"საღამოს უფრო მეტად მტკივა.",note:"Plus mal — «сильнее болит»; le soir — «по вечерам».",noteKa:"Plus mal ნიშნავს „უფრო მეტად მტკივა“, le soir — „საღამოს“.",tiles:["J’ai","plus","mal","le","soir."]},
{id:"l4_rdv",b:3,fr:"Je voudrais prendre rendez-vous.",ph:"жё вудрэ прандр рандэ-ву",ru:"Я {хотел бы|хотела бы} записаться на приём.",ka:"ექიმთან ჩაწერა მინდა, თუ შეიძლება.",note:"Je voudrais — вежливое начало просьбы. Потом скажи, чего хочешь.",noteKa:"Je voudrais თხოვნის თავაზიანი დასაწყისია. მერე თქვი, რა გჭირდება.",tiles:["Je","voudrais","prendre","rendez-vous."]},
{id:"l4_possible",b:3,fr:"Vous avez une place aujourd’hui ?",ph:"ву завэ юн пляс ожурдюи",ru:"У вас есть свободное время сегодня?",ka:"დღეს მიღებაზე თავისუფალი ადგილი გაქვთ?",note:"Une place в разговоре о приёме — свободное время в расписании.",noteKa:"მიღებაზე საუბრისას une place განრიგში თავისუფალ დროს ნიშნავს.",tiles:["Vous","avez","une","place","aujourd’hui ?"]},
{id:"l4_medecin",b:3,fr:"Le médecin est disponible jeudi.",ph:"лё мэдсэн э диспонибль жёди",ru:"Врач сможет принять в четверг.",ka:"ექიმს ხუთშაბათს შეუძლია მიღება.",note:"Disponible — здесь «может принять». Jeudi — четверг.",noteKa:"Disponible აქ ნიშნავს, რომ ექიმს მიღება შეუძლია. Jeudi ხუთშაბათია.",tiles:["Le","médecin","est","disponible","jeudi."]},
{id:"l4_apresmidi",b:3,fr:"Je suis libre l’après-midi.",ph:"жё сюи либр лапрэ-миди",ru:"Я {свободен|свободна} во второй половине дня.",ka:"შუადღის შემდეგ თავისუფალი ვარ.",note:"L’après-midi — время после 12:00, до вечера.",noteKa:"L’après-midi შუადღიდან საღამომდე პერიოდია.",tiles:["Je","suis","libre","l’après-midi."]},
{id:"l4_rappeler",b:4,fr:"Vous pouvez me rappeler ?",ph:"ву пувэ мё раплэ",ru:"Можете мне перезвонить?",ka:"შეგიძლიათ გადმომირეკოთ?",note:"Appeler — позвонить, rappeler — перезвонить.",noteKa:"Appeler დარეკვაა, rappeler აქ გადმორეკვას ნიშნავს.",tiles:["Vous","pouvez","me","rappeler ?"]},
{id:"l4_sur",b:4,fr:"Vous avez dit quinze heures ?",ph:"ву завэ ди кэнз ёр",ru:"Вы сказали три часа дня?",ka:"თქვენ 15:00 თქვით?",note:"Quinze heures = 15:00. Если плохо расслышишь, переспроси.",noteKa:"Quinze heures 15:00-ია. თუ კარგად ვერ გაიგონე, გადაამოწმე.",tiles:["Vous","avez","dit","quinze","heures ?"]},
{id:"l4_numero",b:4,fr:"Je vous donne mon numéro.",ph:"жё ву дон мон нюмэро",ru:"Я дам вам свой номер.",ka:"ჩემს ნომერს გეტყვით.",note:"Mon numéro здесь номер телефона. Читай цифры спокойно.",noteKa:"Mon numéro აქ ტელეფონის ნომერს ნიშნავს. ციფრები მშვიდად თქვი.",tiles:["Je","vous","donne","mon","numéro."]},
{id:"l4_signaler",b:4,fr:"Je ne peux pas venir jeudi.",ph:"жё нё пё па вёнир жёди",ru:"Я не могу прийти в четверг.",ka:"ხუთშაბათს ვერ მოვალ.",note:"Je ne peux pas — «я не могу». Venir — прийти.",noteKa:"Je ne peux pas ნიშნავს „არ შემიძლია“, venir — „მოსვლა“.",tiles:["Je","ne","peux","pas","venir","jeudi."]},
{id:"l4_ordonnance",b:5,fr:"Voici mon ordonnance.",ph:"вуаси мон ордона́нс",ru:"Вот мой рецепт.",ka:"აი ჩემი რეცეპტი.",note:"Когда передаёшь рецепт, voici значит «вот».",noteKa:"როცა რეცეპტს აწვდი, voici ნიშნავს „აი“.",tiles:["Voici","mon","ordonnance."]},
{id:"l4_allergie",b:5,fr:"J’ai une allergie.",ph:"жэ юн алэржи",ru:"У меня аллергия.",ka:"მე ალერგია მაქვს.",note:"J’ai… — «у меня есть…». Если нужно, уточни на что.",noteKa:"J’ai… ნიშნავს „მე მაქვს…“. საჭიროებისას დააზუსტე, რაზე გაქვს.",tiles:["J’ai","une","allergie."]},
{id:"l4_notice",b:5,fr:"Où est la notice ?",ph:"у э ла нотис",ru:"Где инструкция к лекарству?",ka:"სად არის წამლის ინსტრუქცია?",note:"La notice — листок с указаниями в упаковке.",noteKa:"La notice შეფუთვაში ჩადებული ინსტრუქციაა.",tiles:["Où","est","la","notice ?"]},
{id:"l4_comment",b:5,fr:"Comment dois-je le prendre ?",ph:"коман дуа-жё лё прандр",ru:"Как мне это принимать?",ka:"როგორ უნდა მივიღო ეს წამალი?",note:"Comment ? — «как?». Так спрашивают, что делать с лекарством.",noteKa:"Comment ? ნიშნავს „როგორ?“. ასე იკითხავ, როგორ მიიღო წამალი.",tiles:["Comment","dois-je","le","prendre ?"]},
{id:"l4_apporter",b:6,fr:"Qu’est-ce que je dois apporter ?",ph:"кэс кё жё дуа апортэ",ru:"Что мне нужно принести?",ka:"რა უნდა მოვიტანო?",note:"Apporter — принести с собой. Je dois — «мне нужно».",noteKa:"Apporter ნიშნავს თან მოტანას. Je dois — „უნდა“.",tiles:["Qu’est-ce","que","je","dois","apporter ?"]},
{id:"l4_carte",b:6,fr:"Il faut apporter la carte Vitale.",ph:"иль фо апортэ ла карт виталь",ru:"Нужно принести карту Vitale.",ka:"Carte Vitale თან უნდა მოიტანო.",note:"Вот пример ответа на «Qu’est-ce que je dois apporter ?».",noteKa:"ეს არის პასუხის მაგალითი კითხვაზე «Qu’est-ce que je dois apporter ?».",tiles:["Il","faut","apporter","la","carte","Vitale."]},
{id:"l4_accueil",b:6,fr:"Je dois passer à l’accueil ?",ph:"жё дуа пасэ а лакёй",ru:"Мне нужно зайти на стойку регистрации?",ka:"მისაღებში უნდა შევიარო?",note:"L’accueil — место, где встречают посетителей и дают им нужную информацию.",noteKa:"L’accueil ის ადგილია, სადაც მოსულებს ხვდებიან და ინფორმაციას აწვდიან.",tiles:["Je","dois","passer","à","l’accueil ?"]},
{id:"l4_confirme",b:6,fr:"D’accord, je viens jeudi à quinze heures.",ph:"дакор жё вьен жёди а кэнз ёр",ru:"Хорошо, я приду в четверг в три часа дня.",ka:"კარგი, ხუთშაბათს 15:00-ზე მოვალ.",note:"Перед тем как попрощаться, повтори день и час вместе.",noteKa:"დამშვიდობებამდე დღე და საათი ერთად გაიმეორე.",tiles:["D’accord,","je","viens","jeudi","à","quinze","heures."]}
];
const GAPS=[
{item:"l4_gorge",t:"J’ai mal à la ___.",ru:"У меня болит горло.",a:"gorge",o:["J’ai","ventre"],ka:"მე ყელი მტკივა."},
{item:"l4_tete",t:"___ mal à la tête.",ru:"У меня болит голова.",a:"J’ai",o:["gorge","ventre"],ka:"მე თავი მტკივა."},
{item:"l4_ventre",t:"J’ai mal au ___.",ru:"У меня болит живот.",a:"ventre",o:["gorge","J’ai"],ka:"მე მუცელი მტკივა."},
{item:"l4_toux",t:"Je tousse ___.",ru:"Я много кашляю.",a:"beaucoup",o:["gorge","J’ai"],ka:"მე ბევრს ვახველებ."},
{item:"l4_depuis",t:"Ça dure ___ deux jours.",ru:"Это продолжается уже два дня.",a:"depuis",o:["J’ai","commencé"],ka:"ეს უკვე ორი დღეა გრძელდება."},
{item:"l4_hier",t:"J’ai mal ___ hier.",ru:"У меня болит со вчерашнего дня.",a:"depuis",o:["jours","commencé"],ka:"გუშინდელი დღიდან მტკივა."},
{item:"l4_matin",t:"La douleur a ___ ce matin.",ru:"Боль началась сегодня утром.",a:"commencé",o:["depuis","J’ai"],ka:"ტკივილი დღეს დილით დაიწყო."},
{item:"l4_fort",t:"___ plus mal le soir.",ru:"Вечером у меня болит сильнее.",a:"J’ai",o:["depuis","hier"],ka:"საღამოს უფრო მეტად მტკივა."},
{item:"l4_rdv",t:"Je voudrais prendre ___.",ru:"Я {хотел бы|хотела бы} записаться на приём.",a:"rendez-vous",o:["aujourd’hui","disponible"],ka:"ექიმთან ჩაწერა მინდა, თუ შეიძლება."},
{item:"l4_possible",t:"Vous avez une place ___ ?",ru:"У вас есть свободное время сегодня?",a:"aujourd’hui",o:["rendez-vous","disponible"],ka:"დღეს მიღებაზე თავისუფალი ადგილი გაქვთ?"},
{item:"l4_medecin",t:"Le médecin est ___ jeudi.",ru:"Врач сможет принять в четверг.",a:"disponible",o:["rendez-vous","aujourd’hui"],ka:"ექიმს ხუთშაბათს შეუძლია მიღება."},
{item:"l4_apresmidi",t:"Je suis libre ___.",ru:"Я {свободен|свободна} во второй половине дня.",a:"l’après-midi",o:["rendez-vous","aujourd’hui"],ka:"შუადღის შემდეგ თავისუფალი ვარ."},
{item:"l4_rappeler",t:"Vous pouvez me ___ ?",ru:"Можете мне перезвонить?",a:"rappeler",o:["quinze","numéro"],ka:"შეგიძლიათ გადმომირეკოთ?"},
{item:"l4_sur",t:"Vous avez dit ___ heures ?",ru:"Вы сказали три часа дня?",a:"quinze",o:["rappeler","numéro"],ka:"თქვენ 15:00 თქვით?"},
{item:"l4_numero",t:"Je vous donne mon ___.",ru:"Я дам вам свой номер.",a:"numéro",o:["rappeler","quinze"],ka:"ჩემს ნომერს გეტყვით."},
{item:"l4_signaler",t:"Je ne peux pas ___ jeudi.",ru:"Я не могу прийти в четверг.",a:"venir",o:["rappeler","quinze"],ka:"ხუთშაბათს ვერ მოვალ."},
{item:"l4_ordonnance",t:"Voici mon ___.",ru:"Вот мой рецепт.",a:"ordonnance",o:["allergie","notice"],ka:"აი ჩემი რეცეპტი."},
{item:"l4_allergie",t:"J’ai une ___.",ru:"У меня аллергия.",a:"allergie",o:["ordonnance","notice"],ka:"მე ალერგია მაქვს."},
{item:"l4_notice",t:"Où est la ___ ?",ru:"Где инструкция к лекарству?",a:"notice",o:["ordonnance","allergie"],ka:"სად არის წამლის ინსტრუქცია?"},
{item:"l4_comment",t:"___ dois-je le prendre ?",ru:"Как мне это принимать?",a:"Comment",o:["ordonnance","allergie"],ka:"როგორ უნდა მივიღო ეს წამალი?"},
{item:"l4_apporter",t:"___ que je dois apporter ?",ru:"Что мне нужно принести?",a:"Qu’est-ce",o:["apporter","l’accueil"],ka:"რა უნდა მოვიტანო?"},
{item:"l4_carte",t:"Il faut ___ la carte Vitale.",ru:"Нужно принести карту Vitale.",a:"apporter",o:["Qu’est-ce","l’accueil"],ka:"Carte Vitale თან უნდა მოიტანო."},
{item:"l4_accueil",t:"Je dois passer à ___ ?",ru:"Мне нужно зайти на стойку регистрации?",a:"l’accueil",o:["Qu’est-ce","apporter"],ka:"მისაღებში უნდა შევიარო?"},
{item:"l4_confirme",t:"___, je viens jeudi à quinze heures.",ru:"Хорошо, я приду в четверг в три часа дня.",a:"D’accord",o:["Qu’est-ce","apporter"],ka:"კარგი, ხუთშაბათს 15:00-ზე მოვალ."}
];
const SIT=[
{item:"l4_gorge",sc:"Скажи по-французски: «У меня болит горло.»",a:"J’ai mal à la gorge.",o:["J’ai mal à la tête.","J’ai mal au ventre."],ex:"J’ai mal à… — «у меня болит…». Здесь: à la gorge.",scKa:"თქვი ფრანგულად: „მე ყელი მტკივა.“",exKa:"J’ai mal à… ნიშნავს, რომ რაღაც გტკივა. აქ à la gorge ყელს ნიშნავს."},
{item:"l4_tete",sc:"Скажи по-французски: «У меня болит голова.»",a:"J’ai mal à la tête.",o:["J’ai mal à la gorge.","J’ai mal au ventre."],ex:"Сравни à la tête — голова, à la gorge — горло.",scKa:"თქვი ფრანგულად: „მე თავი მტკივა.“",exKa:"შეადარე à la tête — თავი, à la gorge — ყელი."},
{item:"l4_ventre",sc:"Скажи по-французски: «У меня болит живот.»",a:"J’ai mal au ventre.",o:["J’ai mal à la gorge.","J’ai mal à la tête."],ex:"Запомни вместе: au ventre. Здесь вместо à la слышим au.",scKa:"თქვი ფრანგულად: „მე მუცელი მტკივა.“",exKa:"დაიმახსოვრე ერთად: au ventre. აქ à la-ს ნაცვლად au გვესმის."},
{item:"l4_toux",sc:"Скажи по-французски: «Я много кашляю.»",a:"Je tousse beaucoup.",o:["J’ai mal à la gorge.","J’ai mal à la tête."],ex:"Beaucoup — «много». Здесь: je tousse beaucoup.",scKa:"თქვი ფრანგულად: „მე ბევრს ვახველებ.“",exKa:"Beaucoup ნიშნავს „ბევრს“. აქ გვაქვს je tousse beaucoup."},
{item:"l4_depuis",sc:"Скажи по-французски: «Это продолжается уже два дня.»",a:"Ça dure depuis deux jours.",o:["J’ai mal depuis hier.","La douleur a commencé ce matin."],ex:"Ça dure depuis deux jours: началось два дня назад и всё ещё продолжается.",scKa:"თქვი ფრანგულად: „ეს უკვე ორი დღეა გრძელდება.“",exKa:"Ça dure depuis deux jours: ორი დღის წინ დაიწყო და ჯერ კიდევ გრძელდება."},
{item:"l4_hier",sc:"Скажи по-французски: «У меня болит со вчерашнего дня.»",a:"J’ai mal depuis hier.",o:["Ça dure depuis deux jours.","La douleur a commencé ce matin."],ex:"Hier — вчера. Если спрашивают depuis quand, ответь depuis hier.",scKa:"თქვი ფრანგულად: „გუშინდელი დღიდან მტკივა.“",exKa:"Hier ნიშნავს „გუშინ“. კითხვაზე depuis quand უპასუხე depuis hier."},
{item:"l4_matin",sc:"Скажи по-французски: «Боль началась сегодня утром.»",a:"La douleur a commencé ce matin.",o:["Ça dure depuis deux jours.","J’ai mal depuis hier."],ex:"Ce matin — сегодня утром; hier matin — вчера утром.",scKa:"თქვი ფრანგულად: „ტკივილი დღეს დილით დაიწყო.“",exKa:"Ce matin დღეს დილითაა, hier matin კი გუშინ დილით."},
{item:"l4_fort",sc:"Скажи по-французски: «Вечером у меня болит сильнее.»",a:"J’ai plus mal le soir.",o:["Ça dure depuis deux jours.","J’ai mal depuis hier."],ex:"Plus mal — «сильнее болит»; le soir — «по вечерам».",scKa:"თქვი ფრანგულად: „საღამოს უფრო მეტად მტკივა.“",exKa:"Plus mal ნიშნავს „უფრო მეტად მტკივა“, le soir — „საღამოს“."},
{item:"l4_rdv",sc:"Скажи по-французски: «Я {хотел бы|хотела бы} записаться на приём.»",a:"Je voudrais prendre rendez-vous.",o:["Vous avez une place aujourd’hui ?","Le médecin est disponible jeudi."],ex:"Je voudrais — вежливое начало просьбы. Потом скажи, чего хочешь.",scKa:"თქვი ფრანგულად: „ექიმთან ჩაწერა მინდა, თუ შეიძლება.“",exKa:"Je voudrais თხოვნის თავაზიანი დასაწყისია. მერე თქვი, რა გჭირდება."},
{item:"l4_possible",sc:"Скажи по-французски: «У вас есть свободное время сегодня?»",a:"Vous avez une place aujourd’hui ?",o:["Je voudrais prendre rendez-vous.","Le médecin est disponible jeudi."],ex:"Une place в разговоре о приёме — свободное время в расписании.",scKa:"თქვი ფრანგულად: „დღეს მიღებაზე თავისუფალი ადგილი გაქვთ?“",exKa:"მიღებაზე საუბრისას une place განრიგში თავისუფალ დროს ნიშნავს."},
{item:"l4_medecin",sc:"Скажи по-французски: «Врач сможет принять в четверг.»",a:"Le médecin est disponible jeudi.",o:["Je voudrais prendre rendez-vous.","Vous avez une place aujourd’hui ?"],ex:"Disponible — здесь «может принять». Jeudi — четверг.",scKa:"თქვი ფრანგულად: „ექიმს ხუთშაბათს შეუძლია მიღება.“",exKa:"Disponible აქ ნიშნავს, რომ ექიმს მიღება შეუძლია. Jeudi ხუთშაბათია."},
{item:"l4_apresmidi",sc:"Скажи по-французски: «Я {свободен|свободна} во второй половине дня.»",a:"Je suis libre l’après-midi.",o:["Je voudrais prendre rendez-vous.","Vous avez une place aujourd’hui ?"],ex:"L’après-midi — время после 12:00, до вечера.",scKa:"თქვი ფრანგულად: „შუადღის შემდეგ თავისუფალი ვარ.“",exKa:"L’après-midi შუადღიდან საღამომდე პერიოდია."},
{item:"l4_rappeler",sc:"Скажи по-французски: «Можете мне перезвонить?»",a:"Vous pouvez me rappeler ?",o:["Vous avez dit quinze heures ?","Je vous donne mon numéro."],ex:"Appeler — позвонить, rappeler — перезвонить.",scKa:"თქვი ფრანგულად: „შეგიძლიათ გადმომირეკოთ?“",exKa:"Appeler დარეკვაა, rappeler აქ გადმორეკვას ნიშნავს."},
{item:"l4_sur",sc:"Скажи по-французски: «Вы сказали три часа дня?»",a:"Vous avez dit quinze heures ?",o:["Vous pouvez me rappeler ?","Je vous donne mon numéro."],ex:"Quinze heures = 15:00. Если плохо расслышишь, переспроси.",scKa:"თქვი ფრანგულად: „თქვენ 15:00 თქვით?“",exKa:"Quinze heures 15:00-ია. თუ კარგად ვერ გაიგონე, გადაამოწმე."},
{item:"l4_numero",sc:"Скажи по-французски: «Я дам вам свой номер.»",a:"Je vous donne mon numéro.",o:["Vous pouvez me rappeler ?","Vous avez dit quinze heures ?"],ex:"Mon numéro здесь номер телефона. Читай цифры спокойно.",scKa:"თქვი ფრანგულად: „ჩემს ნომერს გეტყვით.“",exKa:"Mon numéro აქ ტელეფონის ნომერს ნიშნავს. ციფრები მშვიდად თქვი."},
{item:"l4_signaler",sc:"Скажи по-французски: «Я не могу прийти в четверг.»",a:"Je ne peux pas venir jeudi.",o:["Vous pouvez me rappeler ?","Vous avez dit quinze heures ?"],ex:"Je ne peux pas — «я не могу». Venir — прийти.",scKa:"თქვი ფრანგულად: „ხუთშაბათს ვერ მოვალ.“",exKa:"Je ne peux pas ნიშნავს „არ შემიძლია“, venir — „მოსვლა“."},
{item:"l4_ordonnance",sc:"Скажи по-французски: «Вот мой рецепт.»",a:"Voici mon ordonnance.",o:["J’ai une allergie.","Où est la notice ?"],ex:"Когда передаёшь рецепт, voici значит «вот».",scKa:"თქვი ფრანგულად: „აი ჩემი რეცეპტი.“",exKa:"როცა რეცეპტს აწვდი, voici ნიშნავს „აი“."},
{item:"l4_allergie",sc:"Скажи по-французски: «У меня аллергия.»",a:"J’ai une allergie.",o:["Voici mon ordonnance.","Où est la notice ?"],ex:"J’ai… — «у меня есть…». Если нужно, уточни на что.",scKa:"თქვი ფრანგულად: „მე ალერგია მაქვს.“",exKa:"J’ai… ნიშნავს „მე მაქვს…“. საჭიროებისას დააზუსტე, რაზე გაქვს."},
{item:"l4_notice",sc:"Скажи по-французски: «Где инструкция к лекарству?»",a:"Où est la notice ?",o:["Voici mon ordonnance.","J’ai une allergie."],ex:"La notice — листок с указаниями в упаковке.",scKa:"თქვი ფრანგულად: „სად არის წამლის ინსტრუქცია?“",exKa:"La notice შეფუთვაში ჩადებული ინსტრუქციაა."},
{item:"l4_comment",sc:"Скажи по-французски: «Как мне это принимать?»",a:"Comment dois-je le prendre ?",o:["Voici mon ordonnance.","J’ai une allergie."],ex:"Comment ? — «как?». Так спрашивают, что делать с лекарством.",scKa:"თქვი ფრანგულად: „როგორ უნდა მივიღო ეს წამალი?“",exKa:"Comment ? ნიშნავს „როგორ?“. ასე იკითხავ, როგორ მიიღო წამალი."},
{item:"l4_apporter",sc:"Скажи по-французски: «Что мне нужно принести?»",a:"Qu’est-ce que je dois apporter ?",o:["Il faut apporter la carte Vitale.","Je dois passer à l’accueil ?"],ex:"Apporter — принести с собой. Je dois — «мне нужно».",scKa:"თქვი ფრანგულად: „რა უნდა მოვიტანო?“",exKa:"Apporter ნიშნავს თან მოტანას. Je dois — „უნდა“."},
{item:"l4_carte",sc:"Скажи по-французски: «Нужно принести карту Vitale.»",a:"Il faut apporter la carte Vitale.",o:["Qu’est-ce que je dois apporter ?","Je dois passer à l’accueil ?"],ex:"Вот пример ответа на «Qu’est-ce que je dois apporter ?».",scKa:"თქვი ფრანგულად: „Carte Vitale თან უნდა მოიტანო.“",exKa:"ეს არის პასუხის მაგალითი კითხვაზე «Qu’est-ce que je dois apporter ?»."},
{item:"l4_accueil",sc:"Скажи по-французски: «Мне нужно зайти на стойку регистрации?»",a:"Je dois passer à l’accueil ?",o:["Qu’est-ce que je dois apporter ?","Il faut apporter la carte Vitale."],ex:"L’accueil — место, где встречают посетителей и дают им нужную информацию.",scKa:"თქვი ფრანგულად: „მისაღებში უნდა შევიარო?“",exKa:"L’accueil ის ადგილია, სადაც მოსულებს ხვდებიან და ინფორმაციას აწვდიან."},
{item:"l4_confirme",sc:"Скажи по-французски: «Хорошо, я приду в четверг в три часа дня.»",a:"D’accord, je viens jeudi à quinze heures.",o:["Qu’est-ce que je dois apporter ?","Il faut apporter la carte Vitale."],ex:"Перед тем как попрощаться, повтори день и час вместе.",scKa:"თქვი ფრანგულად: „კარგი, ხუთშაბათს 15:00-ზე მოვალ.“",exKa:"დამშვიდობებამდე დღე და საათი ერთად გაიმეორე."}
];
const TYPE=[
{item:"l4_gorge",fr:"J’ai mal à la gorge.",ph:"жэ маль а ла горж",ru:"У меня болит горло.",ka:"მე ყელი მტკივა."},
{item:"l4_tete",fr:"J’ai mal à la tête.",ph:"жэ маль а ла тэт",ru:"У меня болит голова.",ka:"მე თავი მტკივა."},
{item:"l4_ventre",fr:"J’ai mal au ventre.",ph:"жэ маль о вантр",ru:"У меня болит живот.",ka:"მე მუცელი მტკივა."},
{item:"l4_toux",fr:"Je tousse beaucoup.",ph:"жё тус боку",ru:"Я много кашляю.",ka:"მე ბევრს ვახველებ."},
{item:"l4_depuis",fr:"Ça dure depuis deux jours.",ph:"са дюр дёпюи дё жур",ru:"Это продолжается уже два дня.",ka:"ეს უკვე ორი დღეა გრძელდება."},
{item:"l4_hier",fr:"J’ai mal depuis hier.",ph:"жэ маль дёпюи йэр",ru:"У меня болит со вчерашнего дня.",ka:"გუშინდელი დღიდან მტკივა."},
{item:"l4_matin",fr:"La douleur a commencé ce matin.",ph:"ла дулёр а комансэ сё матэн",ru:"Боль началась сегодня утром.",ka:"ტკივილი დღეს დილით დაიწყო."},
{item:"l4_fort",fr:"J’ai plus mal le soir.",ph:"жэ плю маль лё суар",ru:"Вечером у меня болит сильнее.",ka:"საღამოს უფრო მეტად მტკივა."},
{item:"l4_rdv",fr:"Je voudrais prendre rendez-vous.",ph:"жё вудрэ прандр рандэ-ву",ru:"Я {хотел бы|хотела бы} записаться на приём.",ka:"ექიმთან ჩაწერა მინდა, თუ შეიძლება."},
{item:"l4_possible",fr:"Vous avez une place aujourd’hui ?",ph:"ву завэ юн пляс ожурдюи",ru:"У вас есть свободное время сегодня?",ka:"დღეს მიღებაზე თავისუფალი ადგილი გაქვთ?"},
{item:"l4_medecin",fr:"Le médecin est disponible jeudi.",ph:"лё мэдсэн э диспонибль жёди",ru:"Врач сможет принять в четверг.",ka:"ექიმს ხუთშაბათს შეუძლია მიღება."},
{item:"l4_apresmidi",fr:"Je suis libre l’après-midi.",ph:"жё сюи либр лапрэ-миди",ru:"Я {свободен|свободна} во второй половине дня.",ka:"შუადღის შემდეგ თავისუფალი ვარ."},
{item:"l4_rappeler",fr:"Vous pouvez me rappeler ?",ph:"ву пувэ мё раплэ",ru:"Можете мне перезвонить?",ka:"შეგიძლიათ გადმომირეკოთ?"},
{item:"l4_sur",fr:"Vous avez dit quinze heures ?",ph:"ву завэ ди кэнз ёр",ru:"Вы сказали три часа дня?",ka:"თქვენ 15:00 თქვით?"},
{item:"l4_numero",fr:"Je vous donne mon numéro.",ph:"жё ву дон мон нюмэро",ru:"Я дам вам свой номер.",ka:"ჩემს ნომერს გეტყვით."},
{item:"l4_signaler",fr:"Je ne peux pas venir jeudi.",ph:"жё нё пё па вёнир жёди",ru:"Я не могу прийти в четверг.",ka:"ხუთშაბათს ვერ მოვალ."},
{item:"l4_ordonnance",fr:"Voici mon ordonnance.",ph:"вуаси мон ордона́нс",ru:"Вот мой рецепт.",ka:"აი ჩემი რეცეპტი."},
{item:"l4_allergie",fr:"J’ai une allergie.",ph:"жэ юн алэржи",ru:"У меня аллергия.",ka:"მე ალერგია მაქვს."},
{item:"l4_notice",fr:"Où est la notice ?",ph:"у э ла нотис",ru:"Где инструкция к лекарству?",ka:"სად არის წამლის ინსტრუქცია?"},
{item:"l4_comment",fr:"Comment dois-je le prendre ?",ph:"коман дуа-жё лё прандр",ru:"Как мне это принимать?",ka:"როგორ უნდა მივიღო ეს წამალი?"},
{item:"l4_apporter",fr:"Qu’est-ce que je dois apporter ?",ph:"кэс кё жё дуа апортэ",ru:"Что мне нужно принести?",ka:"რა უნდა მოვიტანო?"},
{item:"l4_carte",fr:"Il faut apporter la carte Vitale.",ph:"иль фо апортэ ла карт виталь",ru:"Нужно принести карту Vitale.",ka:"Carte Vitale თან უნდა მოიტანო."},
{item:"l4_accueil",fr:"Je dois passer à l’accueil ?",ph:"жё дуа пасэ а лакёй",ru:"Мне нужно зайти на стойку регистрации?",ka:"მისაღებში უნდა შევიარო?"},
{item:"l4_confirme",fr:"D’accord, je viens jeudi à quinze heures.",ph:"дакор жё вьен жёди а кэнз ёр",ru:"Хорошо, я приду в четверг в три часа дня.",ka:"კარგი, ხუთშაბათს 15:00-ზე მოვალ."}
];
const DIAL=[
{w:"Patiente",fr:"Bonjour. Je voudrais prendre rendez-vous, s’il vous plaît.",ru:"Здравствуйте. Я хочу записаться на приём.",p:1.17,ka:"გამარჯობა. ექიმთან ჩაწერა მინდა, თუ შეიძლება."},
{w:"Secrétaire",fr:"Bonjour. Jeudi à neuf heures, ça vous va ?",ru:"Здравствуйте. В четверг в девять вам удобно?",p:0.85,ka:"გამარჯობა. ხუთშაბათს ცხრა საათზე გაწყობთ?"},
{w:"Patiente",fr:"Je travaille le matin. Vous avez une place à quinze heures ?",ru:"Я работаю утром. У вас есть свободное время в три часа дня?",p:1.17,ka:"დილით ვმუშაობ. 15:00-ზე ჩაწერა შეიძლება?"},
{w:"Secrétaire",fr:"Oui. Je vous attends jeudi à quinze heures.",ru:"Да. Жду вас в четверг в три часа дня.",p:0.85,ka:"დიახ. ხუთშაბათს 15:00-ზე გელოდებით."},
{w:"Patiente",fr:"Jeudi à quinze heures. Merci, au revoir !",ru:"В четверг в три часа дня. Спасибо, до свидания!",p:1.17,ka:"ხუთშაბათს 15:00-ზე. გმადლობთ, ნახვამდის!"},
{w:"Secrétaire",fr:"Au revoir !",ru:"До свидания!",p:0.85,ka:"ნახვამდის!"}
];
const DQ=[
{q:"Зачем звонят?",a:"Записаться на приём",o:["Отменить приём","Узнать цену"],qKa:"რატომ რეკავენ?",aKa:"მიღებაზე ჩასაწერად",oKa:["მიღების გასაუქმებლად","ფასის გასაგებად"]},
{q:"Почему утро не подходит?",a:"Утром работает",o:["Утром едет в другой город","Утром у врача нет времени"],qKa:"რატომ არ აწყობს დილა?",aKa:"დილით მუშაობს",oKa:["დილით სხვა ქალაქში მიდის","დილით ექიმი დაკავებულია"]},
{q:"На какой день и час записались?",a:"Четверг, 15:00",o:["Четверг, 9:00","Пятница, 15:00"],qKa:"რომელ დღეს და რომელ საათზე ჩაიწერა?",aKa:"ხუთშაბათი, 15:00",oKa:["ხუთშაბათი, 9:00","პარასკევი, 15:00"]}
];
const OQ=[
{q:"Où avez-vous mal ?",item:"l4_gorge",ru:"Где у вас болит?",a:"J’ai mal à la gorge.",ka:"რა გტკივათ?"},
{q:"Depuis quand avez-vous mal ?",item:"l4_depuis",ru:"Как давно у вас болит?",a:"Depuis deux jours.",ka:"როდიდან გტკივათ?"},
{q:"Pourquoi vous appelez ?",item:"l4_rdv",ru:"Почему вы звоните?",a:"Je voudrais prendre rendez-vous.",ka:"რატომ რეკავთ?"},
{q:"Jeudi matin, ça vous va ?",item:"l4_apresmidi",ru:"В четверг утром вам удобно?",a:"Non, je suis libre l’après-midi.",ka:"ხუთშაბათს დილით გაწყობთ?"}
];
const RULES=[
{n:1,ru:"Сказать, где болит",ka:"თქვი, რა გტკივა",html:()=>"<p>"+esc(T("J’ai mal à… — «у меня болит…». Здесь: à la gorge.","J’ai mal à… ნიშნავს, რომ რაღაც გტკივა. აქ à la gorge ყელს ნიშნავს."))+"</p>"+exl("J’ai mal à la gorge.",T("У меня болит горло.","მე ყელი მტკივა."))+exl("J’ai mal à la tête.",T("У меня болит голова.","მე თავი მტკივა."))},
{n:2,ru:"С какого времени?",ka:"როდიდან?",html:()=>"<p>"+esc(T("Ça dure depuis deux jours: началось два дня назад и всё ещё продолжается.","Ça dure depuis deux jours: ორი დღის წინ დაიწყო და ჯერ კიდევ გრძელდება."))+"</p>"+exl("Ça dure depuis deux jours.",T("Это продолжается уже два дня.","ეს უკვე ორი დღეა გრძელდება."))+exl("J’ai mal depuis hier.",T("У меня болит со вчерашнего дня.","გუშინდელი დღიდან მტკივა."))},
{n:3,ru:"Записаться на приём",ka:"ჩაეწერე მიღებაზე",html:()=>"<p>"+esc(T("Je voudrais — вежливое начало просьбы. Потом скажи, чего хочешь.","Je voudrais თხოვნის თავაზიანი დასაწყისია. მერე თქვი, რა გჭირდება."))+"</p>"+exl("Je voudrais prendre rendez-vous.",T("Я {хотел бы|хотела бы} записаться на приём.","ექიმთან ჩაწერა მინდა, თუ შეიძლება."))+exl("Vous avez une place aujourd’hui ?",T("У вас есть свободное время сегодня?","დღეს მიღებაზე თავისუფალი ადგილი გაქვთ?"))},
{n:4,ru:"Уточнить по телефону",ka:"ტელეფონით დააზუსტე",html:()=>"<p>"+esc(T("Appeler — позвонить, rappeler — перезвонить.","Appeler დარეკვაა, rappeler აქ გადმორეკვას ნიშნავს."))+"</p>"+exl("Vous pouvez me rappeler ?",T("Можете мне перезвонить?","შეგიძლიათ გადმომირეკოთ?"))+exl("Vous avez dit quinze heures ?",T("Вы сказали три часа дня?","თქვენ 15:00 თქვით?"))},
{n:5,ru:"В аптеке",ka:"აფთიაქში",html:()=>"<p>"+esc(T("Когда передаёшь рецепт, voici значит «вот».","როცა რეცეპტს აწვდი, voici ნიშნავს „აი“."))+"</p>"+exl("Voici mon ordonnance.",T("Вот мой рецепт.","აი ჩემი რეცეპტი."))+exl("J’ai une allergie.",T("У меня аллергия.","მე ალერგია მაქვს."))},
{n:6,ru:"Следующий шаг",ka:"შემდეგი ნაბიჯი",html:()=>"<p>"+esc(T("Apporter — принести с собой. Je dois — «мне нужно».","Apporter ნიშნავს თან მოტანას. Je dois — „უნდა“."))+"</p>"+exl("Qu’est-ce que je dois apporter ?",T("Что мне нужно принести?","რა უნდა მოვიტანო?"))+exl("Il faut apporter la carte Vitale.",T("Нужно принести карту Vitale.","Carte Vitale თან უნდა მოიტანო."))}
];
const RULE_FOR={l4_gorge:1,l4_depuis:2,l4_rdv:3,l4_rappeler:4,l4_ordonnance:5,l4_apporter:6};
(window.LESSONS=window.LESSONS||[]).push({n:4,fr:"Chez le médecin et à la pharmacie",ru:"У врача и в аптеке",ka:"ექიმთან და აფთიაქში",
med:{kind:"Message vocal",fr:["Bonjour, ici le cabinet médical.","Le médecin n’est pas disponible jeudi.","Je vous propose vendredi à quinze heures.","Il faut apporter la carte Vitale."],items:["l4_medecin","l4_carte"],pts:[{ru:"Звонили из кабинета врача.",ka:"ექიმის კაბინეტიდან დარეკეს."},{ru:"В четверг врач принять не может.",ka:"ხუთშაბათს ექიმი ვერ მიგვიღებს."},{ru:"Предлагают пятницу, 15:00.",ka:"გვთავაზობენ პარასკევს, 15:00-ზე."},{ru:"Нужно взять с собой карту Vitale.",ka:"Vitale-ის ბარათი თან უნდა წავიღოთ."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l4_gorge","l4_depuis","l4_rdv"],dq:DQ,about:["Bonjour,","Je voudrais prendre rendez-vous.","Je suis libre jeudi après-midi. Avez-vous une place à quinze heures ?","Merci et bonne journée."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Записаться по телефону",ka:"ტელეფონით ჩაეწერე",scene:"Послушай звонок. Заметь, какое время предложили сначала и на какое договорились.",sceneKa:"მოუსმინე სატელეფონო საუბარს. დაიმახსოვრე, ჯერ რა დრო შესთავაზეს და ბოლოს რაზე შეთანხმდნენ."},place:"Представь, что пишешь в кабинет врача и просишь записать тебя на приём.",placeKa:"წარმოიდგინე, რომ ექიმის კაბინეტში წერ და მიღებაზე ჩაწერას ითხოვ.",frame:["Bonjour, …","Je voudrais …","Je suis libre … Avez-vous une place à … ?","Merci et …"],
packs:[
[
{fr:"la gorge",ru:"горло",ka:"ყელი"},
{fr:"la tête",ru:"голова",ka:"თავი"},
{fr:"le dos",ru:"спина",ka:"ზურგი"},
{fr:"le ventre",ru:"живот",ka:"მუცელი"},
{fr:"une dent",ru:"зуб",ka:"კბილი"},
{fr:"la jambe",ru:"нога",ka:"ფეხი"},
{fr:"le nez",ru:"нос",ka:"ცხვირი"},
{fr:"une oreille",ru:"ухо",ka:"ყური"},
{fr:"la toux",ru:"кашель",ka:"ხველა"},
{fr:"la douleur",ru:"боль",ka:"ტკივილი"}
],
[
{fr:"un rendez-vous",ru:"приём, встреча",ka:"მიღება, შეხვედრა"},
{fr:"un cabinet",ru:"кабинет, врачебная практика",ka:"ექიმის კაბინეტი"},
{fr:"un créneau",ru:"свободное время для записи",ka:"ჩასაწერი დრო"},
{fr:"l’accueil",ru:"стойка регистрации",ka:"მისაღები"},
{fr:"la salle d’attente",ru:"зал ожидания",ka:"მოსაცდელი"},
{fr:"la carte Vitale",ru:"карта Vitale",ka:"ბარათი Carte Vitale"},
{fr:"une ordonnance",ru:"рецепт врача",ka:"ექიმის რეცეპტი"},
{fr:"une boîte",ru:"коробка",ka:"ყუთი"},
{fr:"la notice",ru:"инструкция",ka:"ინსტრუქცია"},
{fr:"une pharmacie",ru:"аптека",ka:"აფთიაქი"}
]
]});
})();
