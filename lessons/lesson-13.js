/* Lesson 13: Téléphone, poste et banque. Keep phrase ids permanent. See docs/lessons/lesson-13.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Начать звонок",fr:"Au téléphone",ka:"ზარის დაწყება"},
{id:2,ru:"Объяснить цель звонка",fr:"Expliquer l’appel",ka:"ზარის მიზეზის ახსნა"},
{id:3,ru:"Номер отслеживания",fr:"Le numéro",ka:"ამანათის ტრეკინგის ნომერი"},
{id:4,ru:"На почте",fr:"À la poste",ka:"ფოსტაში"},
{id:5,ru:"Платёж",fr:"Un paiement",ka:"გადახდა"},
{id:6,ru:"Передать итог разговора",fr:"Transmettre et finir",ka:"საუბრის შედეგის გადაცემა"}
];
const ITEMS=[
{id:"l13_allo",b:1,fr:"Bonjour, je voudrais parler à quelqu’un.",ph:"бонжур жё вудрэ парлэ а кэлькэн",ru:"Здравствуйте, мне хотелось бы с кем-нибудь поговорить.",ka:"გამარჯობა, ვინმესთან საუბარი მინდა.",note:"Parler à quelqu’un — поговорить с человеком.",noteKa:"Parler à quelqu’un ნიშნავს ვინმესთან საუბარს.",tiles:["Bonjour,","je","voudrais","parler","à","quelqu’un."]},
{id:"l13_appelle",b:1,fr:"Je vous appelle au sujet de mon colis.",ph:"жё ву запэль о сюжэ дё мон коли",ru:"Я звоню по поводу своей посылки.",ka:"ჩემი ამანათის თაობაზე გირეკავთ.",note:"Au sujet de… — «по поводу…».",noteKa:"Au sujet de… ნიშნავს „…-ის თაობაზე“.",tiles:["Je","vous","appelle","au","sujet","de","mon","colis."]},
{id:"l13_ligne",b:1,fr:"Ne quittez pas, s’il vous plaît.",ph:"нё китэ па силь ву плэ",ru:"Оставайтесь на линии, пожалуйста.",ka:"გთხოვთ, არ გათიშოთ.",note:"Ne quittez pas на телефоне значит «не кладите трубку».",noteKa:"Ne quittez pas ტელეფონით საუბრისას ნიშნავს „არ გათიშოთ“.",tiles:["Ne","quittez","pas,","s’il","vous","plaît."]},
{id:"l13_message",b:1,fr:"Je peux laisser un message ?",ph:"жё пё лэсэ эн мэсаж",ru:"Могу я оставить сообщение?",ka:"შეიძლება შეტყობინება დავტოვო?",note:"Laisser un message — оставить сообщение тому, кто сейчас не может ответить.",noteKa:"Laisser un message ნიშნავს შეტყობინების დატოვებას ადამიანისთვის, ვინც ახლა ვერ გიპასუხებს.",tiles:["Je","peux","laisser","un","message ?"]},
{id:"l13_viens",b:2,fr:"Je viens de recevoir votre message.",ph:"жё вьен дё рёсёвуар вотр мэсаж",ru:"Я только что {получил|получила} ваше сообщение.",ka:"მე თქვენი შეტყობინება ახლახან მივიღე.",note:"Je viens de recevoir — «я только что {получил|получила}».",noteKa:"Je viens de recevoir ნიშნავს „ახლახან მივიღე“.",tiles:["Je","viens","de","recevoir","votre","message."]},
{id:"l13_rappelle",b:2,fr:"Je vous rappelle pour mon rendez-vous.",ph:"жё ву рапэль пур мон рандэ-ву",ru:"Я перезваниваю по поводу своего приёма.",ka:"ჩაწერის თაობაზე გადმოგირეკეთ.",note:"Je rappelle — звоню ещё раз, обычно после их звонка.",noteKa:"Je rappelle ნიშნავს, რომ ხელახლა რეკავ, ხშირად მათი ზარის შემდეგ.",tiles:["Je","vous","rappelle","pour","mon","rendez-vous."]},
{id:"l13_absent",b:2,fr:"Vous avez essayé de me joindre ?",ph:"ву завэ эсэйе дё мё жуандр",ru:"Вы пытались до меня дозвониться?",ka:"ჩემთან დაკავშირებას ცდილობდით?",note:"Me joindre — дозвониться или связаться со мной.",noteKa:"Me joindre ნიშნავს ჩემთან დარეკვას ან დაკავშირებას.",tiles:["Vous","avez","essayé","de","me","joindre ?"]},
{id:"l13_confirmer",b:2,fr:"Je voudrais confirmer l’heure.",ph:"жё вудрэ конфирмэ лёр",ru:"Я хочу подтвердить время.",ka:"დროის დადასტურება მსურს.",note:"Confirmer l’heure — сказать, что время верно или удобно.",noteKa:"Confirmer l’heure ნიშნავს, რომ დრო სწორია ან გაწყობს.",tiles:["Je","voudrais","confirmer","l’heure."]},
{id:"l13_ref",b:3,fr:"Vous avez le numéro de suivi ?",ph:"ву завэ лё нюмэро дё сюиви",ru:"У вас есть номер отслеживания?",ka:"ამანათის ტრეკინგის ნომერი გაქვთ?",note:"Le numéro de suivi помогает найти, где отправление.",noteKa:"Le numéro de suivi ამანათის ნომერია, რომლითაც გაიგებ, სად არის ის.",tiles:["Vous","avez","le","numéro","de","suivi ?"]},
{id:"l13_chiffres",b:3,fr:"Je vous le donne chiffre par chiffre.",ph:"жё ву лё дон ши́фр пар ши́фр",ru:"Я продиктую номер: буду называть цифры по одной.",ka:"ნომერს ციფრებს სათითაოდ გეტყვით.",note:"Chiffre par chiffre: назови каждую цифру отдельно.",noteKa:"Chiffre par chiffre ნიშნავს ციფრების სათითაოდ თქმას.",tiles:["Je","vous","le","donne","chiffre","par","chiffre."]},
{id:"l13_repete",b:3,fr:"Pouvez-vous répéter les deux derniers chiffres ?",ph:"пувэ-ву рэпэтэ ле дё дэрнье шифр",ru:"Можете повторить две последние цифры?",ka:"ბოლო ორი ციფრი შეგიძლიათ გაიმეოროთ?",note:"Les deux derniers — два последних, в конце.",noteKa:"Les deux derniers ნიშნავს ბოლო ორს.",tiles:["Pouvez-vous","répéter","les","deux","derniers","chiffres ?"]},
{id:"l13_noter",b:3,fr:"Attendez, je note le numéro.",ph:"атандэ жё нот лё нюмэро",ru:"Подождите, я запишу номер.",ka:"მოიცადეთ, ნომერს ჩავიწერ.",note:"Je note — записываю, чтобы не забыть.",noteKa:"Je note ნიშნავს „ვიწერ, რომ არ დამავიწყდეს“.",tiles:["Attendez,","je","note","le","numéro."]},
{id:"l13_retrait",b:4,fr:"Je viens chercher un colis.",ph:"жё вьен шэршэ эн коли",ru:"Я {пришёл|пришла} забрать посылку.",ka:"ამანათის გამოსატანად მოვედი.",note:"Venir chercher — прийти, чтобы забрать.",noteKa:"Venir chercher ნივთის გამოსატანად მისვლას ნიშნავს.",tiles:["Je","viens","chercher","un","colis."]},
{id:"l13_avis",b:4,fr:"J’ai reçu un avis de passage.",ph:"жэ рёсю эн нави дё пасаж",ru:"Мне оставили извещение о попытке доставки.",ka:"შეტყობინება დამიტოვეს, რომ ამანათის ჩაბარება სცადეს.",note:"L’avis de passage сообщает, что курьер приходил, но не смог вручить посылку.",noteKa:"L’avis de passage გატყობინებს, რომ კურიერმა ამანათის ჩაბარება სცადა, მაგრამ ვერ ჩააბარა.",tiles:["J’ai","reçu","un","avis","de","passage."]},
{id:"l13_depose",b:4,fr:"Le colis est au point de retrait.",ph:"лё коли э то пуэн дё рётрэ",ru:"Посылка в пункте выдачи.",ka:"ამანათი გაცემის პუნქტშია.",note:"Le point de retrait — место, где забирают посылки.",noteKa:"Le point de retrait ამანათის გამოსატანი ადგილია.",tiles:["Le","colis","est","au","point","de","retrait."]},
{id:"l13_timbre",b:4,fr:"Il me faut un timbre pour cette lettre.",ph:"иль мё фо эн тэмбр пур сэт лэтр",ru:"Мне нужна марка для этого письма.",ka:"ამ წერილისთვის მარკა მჭირდება.",note:"Il me faut… — мне нужно что-то. Un timbre — марка.",noteKa:"Il me faut… ნიშნავს „მჭირდება“. Un timbre მარკაა.",tiles:["Il","me","faut","un","timbre","pour","cette","lettre."]},
{id:"l13_paiement",b:5,fr:"Le paiement a été refusé.",ph:"лё пэйман а этэ рёфюзэ",ru:"Платёж отклонён.",ka:"გადახდა უარყოფილია.",note:"Refusé — операция не прошла.",noteKa:"Refusé ნიშნავს, რომ გადახდა ვერ შესრულდა.",tiles:["Le","paiement","a","été","refusé."]},
{id:"l13_carte",b:5,fr:"Ma carte ne passe pas.",ph:"ма карт нё пас па",ru:"Оплата моей картой не проходит.",ka:"ჩემი ბარათით ვერ ვიხდი.",note:"Ne passe pas здесь значит, что терминал не принимает карту.",noteKa:"Ne passe pas აქ ნიშნავს, რომ ტერმინალი ბარათს ვერ იღებს.",tiles:["Ma","carte","ne","passe","pas."]},
{id:"l13_releve",b:5,fr:"Je voudrais vérifier mon relevé.",ph:"жё вудрэ вэрифье мон рёлвэ",ru:"Я хочу проверить выписку.",ka:"ამონაწერის გადამოწმება მინდა.",note:"Le relevé — список операций по счёту.",noteKa:"Le relevé ანგარიშის ოპერაციების ჩამონათვალია.",tiles:["Je","voudrais","vérifier","mon","relevé."]},
{id:"l13_prix",b:5,fr:"Y a-t-il des frais ?",ph:"и а-тиль дэ фрэ",ru:"Есть ли комиссия?",ka:"საკომისიო არის?",note:"Des frais — добавочная плата за услугу.",noteKa:"Des frais მომსახურების დამატებითი საფასურია.",tiles:["Y","a-t-il","des","frais ?"]},
{id:"l13_rendez",b:6,fr:"Ils m’ont donné un autre rendez-vous.",ph:"иль мон донэ эн нотр рандэ-ву",ru:"Мне назначили другой приём.",ka:"სხვა დროს დამინიშნეს მიღება.",note:"Ils m’ont donné un autre rendez-vous — «мне назначили приём на другое время».",noteKa:"Ils m’ont donné un autre rendez-vous — „სხვა დროს დამინიშნეს მიღება“.",tiles:["Ils","m’ont","donné","un","autre","rendez-vous."]},
{id:"l13_heure",b:6,fr:"Ils rappellent après quinze heures.",ph:"иль рапэль апрэ кэнз ёр",ru:"Они перезвонят после трёх дня.",ka:"15:00-ის შემდეგ დამირეკავენ.",note:"Après quinze heures — после 15:00.",noteKa:"Après quinze heures ნიშნავს „15:00-ის შემდეგ“.",tiles:["Ils","rappellent","après","quinze","heures."]},
{id:"l13_resumer",b:6,fr:"Le colis reste ici jusqu’à vendredi.",ph:"лё коли рэст иси жюска вандрёди",ru:"Посылка останется здесь до пятницы.",ka:"ამანათი პარასკევამდე აქ დარჩება.",note:"Jusqu’à… — до указанного дня или часа.",noteKa:"Jusqu’à… ნიშნავს „…-მდე“, მითითებულ დღემდე ან საათამდე.",tiles:["Le","colis","reste","ici","jusqu’à","vendredi."]},
{id:"l13_remercier",b:6,fr:"Merci de votre aide, au revoir.",ph:"мэрси дё вотр эд о рёвуа́р",ru:"Спасибо за помощь, до свидания.",ka:"გმადლობთ დახმარებისთვის, ნახვამდის.",note:"Фраза заканчивает вежливый звонок.",noteKa:"თავაზიანი სატელეფონო საუბარი შეგიძლია ასე დაასრულო.",tiles:["Merci","de","votre","aide,","au","revoir."]}
];
const GAPS=[
{item:"l13_allo",t:"Bonjour, je voudrais parler à ___.",ru:"Здравствуйте, мне хотелось бы с кем-нибудь поговорить.",a:"quelqu’un",o:["appelle","quittez"],ka:"გამარჯობა, ვინმესთან საუბარი მინდა."},
{item:"l13_appelle",t:"Je vous ___ au sujet de mon colis.",ru:"Я звоню по поводу своей посылки.",a:"appelle",o:["quelqu’un","quittez"],ka:"ჩემი ამანათის თაობაზე გირეკავთ."},
{item:"l13_ligne",t:"Ne ___ pas, s’il vous plaît.",ru:"Оставайтесь на линии, пожалуйста.",a:"quittez",o:["quelqu’un","appelle"],ka:"გთხოვთ, არ გათიშოთ."},
{item:"l13_message",t:"Je peux ___ un message ?",ru:"Могу я оставить сообщение?",a:"laisser",o:["quelqu’un","appelle"],ka:"შეიძლება შეტყობინება დავტოვო?"},
{item:"l13_viens",t:"Je viens de ___ votre message.",ru:"Я только что {получил|получила} ваше сообщение.",a:"recevoir",o:["rendez-vous","joindre"],ka:"მე თქვენი შეტყობინება ახლახან მივიღე."},
{item:"l13_rappelle",t:"Je vous rappelle pour mon ___.",ru:"Я перезваниваю по поводу своего приёма.",a:"rendez-vous",o:["recevoir","joindre"],ka:"ჩაწერის თაობაზე გადმოგირეკეთ."},
{item:"l13_absent",t:"Vous avez essayé de me ___ ?",ru:"Вы пытались до меня дозвониться?",a:"joindre",o:["recevoir","rendez-vous"],ka:"ჩემთან დაკავშირებას ცდილობდით?"},
{item:"l13_confirmer",t:"Je voudrais ___ l’heure.",ru:"Я хочу подтвердить время.",a:"confirmer",o:["recevoir","rendez-vous"],ka:"დროის დადასტურება მსურს."},
{item:"l13_ref",t:"Vous avez le ___ de suivi ?",ru:"У вас есть номер отслеживания?",a:"numéro",o:["chiffre","Pouvez-vous"],ka:"ამანათის ტრეკინგის ნომერი გაქვთ?"},
{item:"l13_chiffres",t:"Je vous le donne chiffre par ___.",ru:"Я продиктую номер: буду называть цифры по одной.",a:"chiffre",o:["numéro","Pouvez-vous"],ka:"ნომერს ციფრებს სათითაოდ გეტყვით."},
{item:"l13_repete",t:"___ répéter les deux derniers chiffres ?",ru:"Можете повторить две последние цифры?",a:"Pouvez-vous",o:["numéro","chiffre"],ka:"ბოლო ორი ციფრი შეგიძლიათ გაიმეოროთ?"},
{item:"l13_noter",t:"___, je note le numéro.",ru:"Подождите, я запишу номер.",a:"Attendez",o:["numéro","chiffre"],ka:"მოიცადეთ, ნომერს ჩავიწერ."},
{item:"l13_retrait",t:"Je viens ___ un colis.",ru:"Я {пришёл|пришла} забрать посылку.",a:"chercher",o:["passage","retrait"],ka:"ამანათის გამოსატანად მოვედი."},
{item:"l13_avis",t:"J’ai reçu un avis de ___.",ru:"Мне оставили извещение о попытке доставки.",a:"passage",o:["chercher","retrait"],ka:"შეტყობინება დამიტოვეს, რომ ამანათის ჩაბარება სცადეს."},
{item:"l13_depose",t:"Le colis est au point de ___.",ru:"Посылка в пункте выдачи.",a:"retrait",o:["chercher","passage"],ka:"ამანათი გაცემის პუნქტშია."},
{item:"l13_timbre",t:"Il me faut un ___ pour cette lettre.",ru:"Мне нужна марка для этого письма.",a:"timbre",o:["chercher","passage"],ka:"ამ წერილისთვის მარკა მჭირდება."},
{item:"l13_paiement",t:"Le ___ a été refusé.",ru:"Платёж отклонён.",a:"paiement",o:["carte","voudrais"],ka:"გადახდა უარყოფილია."},
{item:"l13_carte",t:"Ma ___ ne passe pas.",ru:"Оплата моей картой не проходит.",a:"carte",o:["paiement","voudrais"],ka:"ჩემი ბარათით ვერ ვიხდი."},
{item:"l13_releve",t:"Je ___ vérifier mon relevé.",ru:"Я хочу проверить выписку.",a:"voudrais",o:["paiement","carte"],ka:"ამონაწერის გადამოწმება მინდა."},
{item:"l13_prix",t:"Y ___ des frais ?",ru:"Есть ли комиссия?",a:"a-t-il",o:["paiement","carte"],ka:"საკომისიო არის?"},
{item:"l13_rendez",t:"Ils m’ont donné un autre ___.",ru:"Мне назначили другой приём.",a:"rendez-vous",o:["rappellent","vendredi"],ka:"სხვა დროს დამინიშნეს მიღება."},
{item:"l13_heure",t:"Ils ___ après quinze heures.",ru:"Они перезвонят после трёх дня.",a:"rappellent",o:["rendez-vous","vendredi"],ka:"15:00-ის შემდეგ დამირეკავენ."},
{item:"l13_resumer",t:"Le colis reste ici jusqu’à ___.",ru:"Посылка останется здесь до пятницы.",a:"vendredi",o:["rendez-vous","rappellent"],ka:"ამანათი პარასკევამდე აქ დარჩება."},
{item:"l13_remercier",t:"Merci de votre aide, au ___.",ru:"Спасибо за помощь, до свидания.",a:"revoir",o:["rendez-vous","rappellent"],ka:"გმადლობთ დახმარებისთვის, ნახვამდის."}
];
const SIT=[
{item:"l13_allo",sc:"Скажи по-французски: «Здравствуйте, мне хотелось бы с кем-нибудь поговорить.»",a:"Bonjour, je voudrais parler à quelqu’un.",o:["Je vous appelle au sujet de mon colis.","Ne quittez pas, s’il vous plaît."],ex:"Parler à quelqu’un — поговорить с человеком.",scKa:"თქვი ფრანგულად: „გამარჯობა, ვინმესთან საუბარი მინდა.“",exKa:"Parler à quelqu’un ნიშნავს ვინმესთან საუბარს."},
{item:"l13_appelle",sc:"Скажи по-французски: «Я звоню по поводу своей посылки.»",a:"Je vous appelle au sujet de mon colis.",o:["Bonjour, je voudrais parler à quelqu’un.","Ne quittez pas, s’il vous plaît."],ex:"Au sujet de… — «по поводу…».",scKa:"თქვი ფრანგულად: „ჩემი ამანათის თაობაზე გირეკავთ.“",exKa:"Au sujet de… ნიშნავს „…-ის თაობაზე“."},
{item:"l13_ligne",sc:"Скажи по-французски: «Оставайтесь на линии, пожалуйста.»",a:"Ne quittez pas, s’il vous plaît.",o:["Bonjour, je voudrais parler à quelqu’un.","Je vous appelle au sujet de mon colis."],ex:"Ne quittez pas на телефоне значит «не кладите трубку».",scKa:"თქვი ფრანგულად: „გთხოვთ, არ გათიშოთ.“",exKa:"Ne quittez pas ტელეფონით საუბრისას ნიშნავს „არ გათიშოთ“."},
{item:"l13_message",sc:"Скажи по-французски: «Могу я оставить сообщение?»",a:"Je peux laisser un message ?",o:["Bonjour, je voudrais parler à quelqu’un.","Je vous appelle au sujet de mon colis."],ex:"Laisser un message — оставить сообщение тому, кто сейчас не может ответить.",scKa:"თქვი ფრანგულად: „შეიძლება შეტყობინება დავტოვო?“",exKa:"Laisser un message ნიშნავს შეტყობინების დატოვებას ადამიანისთვის, ვინც ახლა ვერ გიპასუხებს."},
{item:"l13_viens",sc:"Скажи по-французски: «Я только что {получил|получила} ваше сообщение.»",a:"Je viens de recevoir votre message.",o:["Je vous rappelle pour mon rendez-vous.","Vous avez essayé de me joindre ?"],ex:"Je viens de recevoir — «я только что {получил|получила}».",scKa:"თქვი ფრანგულად: „მე თქვენი შეტყობინება ახლახან მივიღე.“",exKa:"Je viens de recevoir ნიშნავს „ახლახან მივიღე“."},
{item:"l13_rappelle",sc:"Скажи по-французски: «Я перезваниваю по поводу своего приёма.»",a:"Je vous rappelle pour mon rendez-vous.",o:["Je viens de recevoir votre message.","Vous avez essayé de me joindre ?"],ex:"Je rappelle — звоню ещё раз, обычно после их звонка.",scKa:"თქვი ფრანგულად: „ჩაწერის თაობაზე გადმოგირეკეთ.“",exKa:"Je rappelle ნიშნავს, რომ ხელახლა რეკავ, ხშირად მათი ზარის შემდეგ."},
{item:"l13_absent",sc:"Скажи по-французски: «Вы пытались до меня дозвониться?»",a:"Vous avez essayé de me joindre ?",o:["Je viens de recevoir votre message.","Je vous rappelle pour mon rendez-vous."],ex:"Me joindre — дозвониться или связаться со мной.",scKa:"თქვი ფრანგულად: „ჩემთან დაკავშირებას ცდილობდით?“",exKa:"Me joindre ნიშნავს ჩემთან დარეკვას ან დაკავშირებას."},
{item:"l13_confirmer",sc:"Скажи по-французски: «Я хочу подтвердить время.»",a:"Je voudrais confirmer l’heure.",o:["Je viens de recevoir votre message.","Je vous rappelle pour mon rendez-vous."],ex:"Confirmer l’heure — сказать, что время верно или удобно.",scKa:"თქვი ფრანგულად: „დროის დადასტურება მსურს.“",exKa:"Confirmer l’heure ნიშნავს, რომ დრო სწორია ან გაწყობს."},
{item:"l13_ref",sc:"Скажи по-французски: «У вас есть номер отслеживания?»",a:"Vous avez le numéro de suivi ?",o:["Je vous le donne chiffre par chiffre.","Pouvez-vous répéter les deux derniers chiffres ?"],ex:"Le numéro de suivi помогает найти, где отправление.",scKa:"თქვი ფრანგულად: „ამანათის ტრეკინგის ნომერი გაქვთ?“",exKa:"Le numéro de suivi ამანათის ნომერია, რომლითაც გაიგებ, სად არის ის."},
{item:"l13_chiffres",sc:"Скажи по-французски: «Я продиктую номер: буду называть цифры по одной.»",a:"Je vous le donne chiffre par chiffre.",o:["Vous avez le numéro de suivi ?","Pouvez-vous répéter les deux derniers chiffres ?"],ex:"Chiffre par chiffre: назови каждую цифру отдельно.",scKa:"თქვი ფრანგულად: „ნომერს ციფრებს სათითაოდ გეტყვით.“",exKa:"Chiffre par chiffre ნიშნავს ციფრების სათითაოდ თქმას."},
{item:"l13_repete",sc:"Скажи по-французски: «Можете повторить две последние цифры?»",a:"Pouvez-vous répéter les deux derniers chiffres ?",o:["Vous avez le numéro de suivi ?","Je vous le donne chiffre par chiffre."],ex:"Les deux derniers — два последних, в конце.",scKa:"თქვი ფრანგულად: „ბოლო ორი ციფრი შეგიძლიათ გაიმეოროთ?“",exKa:"Les deux derniers ნიშნავს ბოლო ორს."},
{item:"l13_noter",sc:"Скажи по-французски: «Подождите, я запишу номер.»",a:"Attendez, je note le numéro.",o:["Vous avez le numéro de suivi ?","Je vous le donne chiffre par chiffre."],ex:"Je note — записываю, чтобы не забыть.",scKa:"თქვი ფრანგულად: „მოიცადეთ, ნომერს ჩავიწერ.“",exKa:"Je note ნიშნავს „ვიწერ, რომ არ დამავიწყდეს“."},
{item:"l13_retrait",sc:"Скажи по-французски: «Я {пришёл|пришла} забрать посылку.»",a:"Je viens chercher un colis.",o:["J’ai reçu un avis de passage.","Le colis est au point de retrait."],ex:"Venir chercher — прийти, чтобы забрать.",scKa:"თქვი ფრანგულად: „ამანათის გამოსატანად მოვედი.“",exKa:"Venir chercher ნივთის გამოსატანად მისვლას ნიშნავს."},
{item:"l13_avis",sc:"Скажи по-французски: «Мне оставили извещение о попытке доставки.»",a:"J’ai reçu un avis de passage.",o:["Je viens chercher un colis.","Le colis est au point de retrait."],ex:"L’avis de passage сообщает, что курьер приходил, но не смог вручить посылку.",scKa:"თქვი ფრანგულად: „შეტყობინება დამიტოვეს, რომ ამანათის ჩაბარება სცადეს.“",exKa:"L’avis de passage გატყობინებს, რომ კურიერმა ამანათის ჩაბარება სცადა, მაგრამ ვერ ჩააბარა."},
{item:"l13_depose",sc:"Скажи по-французски: «Посылка в пункте выдачи.»",a:"Le colis est au point de retrait.",o:["Je viens chercher un colis.","J’ai reçu un avis de passage."],ex:"Le point de retrait — место, где забирают посылки.",scKa:"თქვი ფრანგულად: „ამანათი გაცემის პუნქტშია.“",exKa:"Le point de retrait ამანათის გამოსატანი ადგილია."},
{item:"l13_timbre",sc:"Скажи по-французски: «Мне нужна марка для этого письма.»",a:"Il me faut un timbre pour cette lettre.",o:["Je viens chercher un colis.","J’ai reçu un avis de passage."],ex:"Il me faut… — мне нужно что-то. Un timbre — марка.",scKa:"თქვი ფრანგულად: „ამ წერილისთვის მარკა მჭირდება.“",exKa:"Il me faut… ნიშნავს „მჭირდება“. Un timbre მარკაა."},
{item:"l13_paiement",sc:"Скажи по-французски: «Платёж отклонён.»",a:"Le paiement a été refusé.",o:["Ma carte ne passe pas.","Je voudrais vérifier mon relevé."],ex:"Refusé — операция не прошла.",scKa:"თქვი ფრანგულად: „გადახდა უარყოფილია.“",exKa:"Refusé ნიშნავს, რომ გადახდა ვერ შესრულდა."},
{item:"l13_carte",sc:"Скажи по-французски: «Оплата моей картой не проходит.»",a:"Ma carte ne passe pas.",o:["Le paiement a été refusé.","Je voudrais vérifier mon relevé."],ex:"Ne passe pas здесь значит, что терминал не принимает карту.",scKa:"თქვი ფრანგულად: „ჩემი ბარათით ვერ ვიხდი.“",exKa:"Ne passe pas აქ ნიშნავს, რომ ტერმინალი ბარათს ვერ იღებს."},
{item:"l13_releve",sc:"Скажи по-французски: «Я хочу проверить выписку.»",a:"Je voudrais vérifier mon relevé.",o:["Le paiement a été refusé.","Ma carte ne passe pas."],ex:"Le relevé — список операций по счёту.",scKa:"თქვი ფრანგულად: „ამონაწერის გადამოწმება მინდა.“",exKa:"Le relevé ანგარიშის ოპერაციების ჩამონათვალია."},
{item:"l13_prix",sc:"Скажи по-французски: «Есть ли комиссия?»",a:"Y a-t-il des frais ?",o:["Le paiement a été refusé.","Ma carte ne passe pas."],ex:"Des frais — добавочная плата за услугу.",scKa:"თქვი ფრანგულად: „საკომისიო არის?“",exKa:"Des frais მომსახურების დამატებითი საფასურია."},
{item:"l13_rendez",sc:"Скажи по-французски: «Мне назначили другой приём.»",a:"Ils m’ont donné un autre rendez-vous.",o:["Ils rappellent après quinze heures.","Le colis reste ici jusqu’à vendredi."],ex:"Ils m’ont donné un autre rendez-vous — «мне назначили приём на другое время».",scKa:"თქვი ფრანგულად: „სხვა დროს დამინიშნეს მიღება.“",exKa:"Ils m’ont donné un autre rendez-vous — „სხვა დროს დამინიშნეს მიღება“."},
{item:"l13_heure",sc:"Скажи по-французски: «Они перезвонят после трёх дня.»",a:"Ils rappellent après quinze heures.",o:["Ils m’ont donné un autre rendez-vous.","Le colis reste ici jusqu’à vendredi."],ex:"Après quinze heures — после 15:00.",scKa:"თქვი ფრანგულად: „15:00-ის შემდეგ დამირეკავენ.“",exKa:"Après quinze heures ნიშნავს „15:00-ის შემდეგ“."},
{item:"l13_resumer",sc:"Скажи по-французски: «Посылка останется здесь до пятницы.»",a:"Le colis reste ici jusqu’à vendredi.",o:["Ils m’ont donné un autre rendez-vous.","Ils rappellent après quinze heures."],ex:"Jusqu’à… — до указанного дня или часа.",scKa:"თქვი ფრანგულად: „ამანათი პარასკევამდე აქ დარჩება.“",exKa:"Jusqu’à… ნიშნავს „…-მდე“, მითითებულ დღემდე ან საათამდე."},
{item:"l13_remercier",sc:"Скажи по-французски: «Спасибо за помощь, до свидания.»",a:"Merci de votre aide, au revoir.",o:["Ils m’ont donné un autre rendez-vous.","Ils rappellent après quinze heures."],ex:"Фраза заканчивает вежливый звонок.",scKa:"თქვი ფრანგულად: „გმადლობთ დახმარებისთვის, ნახვამდის.“",exKa:"თავაზიანი სატელეფონო საუბარი შეგიძლია ასე დაასრულო."}
];
const TYPE=[
{item:"l13_allo",fr:"Bonjour, je voudrais parler à quelqu’un.",ph:"бонжур жё вудрэ парлэ а кэлькэн",ru:"Здравствуйте, мне хотелось бы с кем-нибудь поговорить.",ka:"გამარჯობა, ვინმესთან საუბარი მინდა."},
{item:"l13_appelle",fr:"Je vous appelle au sujet de mon colis.",ph:"жё ву запэль о сюжэ дё мон коли",ru:"Я звоню по поводу своей посылки.",ka:"ჩემი ამანათის თაობაზე გირეკავთ."},
{item:"l13_ligne",fr:"Ne quittez pas, s’il vous plaît.",ph:"нё китэ па силь ву плэ",ru:"Оставайтесь на линии, пожалуйста.",ka:"გთხოვთ, არ გათიშოთ."},
{item:"l13_message",fr:"Je peux laisser un message ?",ph:"жё пё лэсэ эн мэсаж",ru:"Могу я оставить сообщение?",ka:"შეიძლება შეტყობინება დავტოვო?"},
{item:"l13_viens",fr:"Je viens de recevoir votre message.",ph:"жё вьен дё рёсёвуар вотр мэсаж",ru:"Я только что {получил|получила} ваше сообщение.",ka:"მე თქვენი შეტყობინება ახლახან მივიღე."},
{item:"l13_rappelle",fr:"Je vous rappelle pour mon rendez-vous.",ph:"жё ву рапэль пур мон рандэ-ву",ru:"Я перезваниваю по поводу своего приёма.",ka:"ჩაწერის თაობაზე გადმოგირეკეთ."},
{item:"l13_absent",fr:"Vous avez essayé de me joindre ?",ph:"ву завэ эсэйе дё мё жуандр",ru:"Вы пытались до меня дозвониться?",ka:"ჩემთან დაკავშირებას ცდილობდით?"},
{item:"l13_confirmer",fr:"Je voudrais confirmer l’heure.",ph:"жё вудрэ конфирмэ лёр",ru:"Я хочу подтвердить время.",ka:"დროის დადასტურება მსურს."},
{item:"l13_ref",fr:"Vous avez le numéro de suivi ?",ph:"ву завэ лё нюмэро дё сюиви",ru:"У вас есть номер отслеживания?",ka:"ამანათის ტრეკინგის ნომერი გაქვთ?"},
{item:"l13_chiffres",fr:"Je vous le donne chiffre par chiffre.",ph:"жё ву лё дон ши́фр пар ши́фр",ru:"Я продиктую номер: буду называть цифры по одной.",ka:"ნომერს ციფრებს სათითაოდ გეტყვით."},
{item:"l13_repete",fr:"Pouvez-vous répéter les deux derniers chiffres ?",ph:"пувэ-ву рэпэтэ ле дё дэрнье шифр",ru:"Можете повторить две последние цифры?",ka:"ბოლო ორი ციფრი შეგიძლიათ გაიმეოროთ?"},
{item:"l13_noter",fr:"Attendez, je note le numéro.",ph:"атандэ жё нот лё нюмэро",ru:"Подождите, я запишу номер.",ka:"მოიცადეთ, ნომერს ჩავიწერ."},
{item:"l13_retrait",fr:"Je viens chercher un colis.",ph:"жё вьен шэршэ эн коли",ru:"Я {пришёл|пришла} забрать посылку.",ka:"ამანათის გამოსატანად მოვედი."},
{item:"l13_avis",fr:"J’ai reçu un avis de passage.",ph:"жэ рёсю эн нави дё пасаж",ru:"Мне оставили извещение о попытке доставки.",ka:"შეტყობინება დამიტოვეს, რომ ამანათის ჩაბარება სცადეს."},
{item:"l13_depose",fr:"Le colis est au point de retrait.",ph:"лё коли э то пуэн дё рётрэ",ru:"Посылка в пункте выдачи.",ka:"ამანათი გაცემის პუნქტშია."},
{item:"l13_timbre",fr:"Il me faut un timbre pour cette lettre.",ph:"иль мё фо эн тэмбр пур сэт лэтр",ru:"Мне нужна марка для этого письма.",ka:"ამ წერილისთვის მარკა მჭირდება."},
{item:"l13_paiement",fr:"Le paiement a été refusé.",ph:"лё пэйман а этэ рёфюзэ",ru:"Платёж отклонён.",ka:"გადახდა უარყოფილია."},
{item:"l13_carte",fr:"Ma carte ne passe pas.",ph:"ма карт нё пас па",ru:"Оплата моей картой не проходит.",ka:"ჩემი ბარათით ვერ ვიხდი."},
{item:"l13_releve",fr:"Je voudrais vérifier mon relevé.",ph:"жё вудрэ вэрифье мон рёлвэ",ru:"Я хочу проверить выписку.",ka:"ამონაწერის გადამოწმება მინდა."},
{item:"l13_prix",fr:"Y a-t-il des frais ?",ph:"и а-тиль дэ фрэ",ru:"Есть ли комиссия?",ka:"საკომისიო არის?"},
{item:"l13_rendez",fr:"Ils m’ont donné un autre rendez-vous.",ph:"иль мон донэ эн нотр рандэ-ву",ru:"Мне назначили другой приём.",ka:"სხვა დროს დამინიშნეს მიღება."},
{item:"l13_heure",fr:"Ils rappellent après quinze heures.",ph:"иль рапэль апрэ кэнз ёр",ru:"Они перезвонят после трёх дня.",ka:"15:00-ის შემდეგ დამირეკავენ."},
{item:"l13_resumer",fr:"Le colis reste ici jusqu’à vendredi.",ph:"лё коли рэст иси жюска вандрёди",ru:"Посылка останется здесь до пятницы.",ka:"ამანათი პარასკევამდე აქ დარჩება."},
{item:"l13_remercier",fr:"Merci de votre aide, au revoir.",ph:"мэрси дё вотр эд о рёвуа́р",ru:"Спасибо за помощь, до свидания.",ka:"გმადლობთ დახმარებისთვის, ნახვამდის."}
];
const DIAL=[
{w:"Client",fr:"Bonjour, je vous appelle au sujet de mon colis.",ru:"Здравствуйте, я звоню по поводу посылки.",p:1.17,ka:"გამარჯობა, ამანათის თაობაზე გირეკავთ."},
{w:"Agente",fr:"Vous avez le numéro de suivi ?",ru:"У вас есть номер отслеживания?",p:0.85,ka:"ამანათის ტრეკინგის ნომერი გაქვთ?"},
{w:"Client",fr:"Oui, je vous le donne chiffre par chiffre.",ru:"Да, буду называть цифры по одной.",p:1.17,ka:"დიახ, ციფრებს სათითაოდ გეტყვით."},
{w:"Agente",fr:"Merci. Le colis est au point de retrait devant la poste. Apportez une pièce d’identité.",ru:"Спасибо. Посылка в пункте выдачи перед почтой. Принесите удостоверение личности.",p:0.85,ka:"გმადლობთ. ამანათი ფოსტის წინ, გაცემის პუნქტშია. პირადობის დამადასტურებელი საბუთი მოიტანეთ."},
{w:"Client",fr:"D’accord, le point de retrait devant la poste. Merci !",ru:"Хорошо, пункт перед почтой. Спасибо!",p:1.17,ka:"კარგი, ფოსტის წინ გაცემის პუნქტში. გმადლობთ!"}
];
const DQ=[
{q:"Что надо продиктовать?",a:"Номер отслеживания",o:["Сумму","Адрес электронной почты"],qKa:"რა უნდა უკარნახო?",aKa:"ამანათის ტრეკინგის ნომერი",oKa:["თანხა","ელფოსტის მისამართი"]},
{q:"Где посылка?",a:"Перед почтой",o:["За вокзалом","У соседей"],qKa:"ამანათი სად არის?",aKa:"ფოსტის წინ",oKa:["სადგურის უკან","მეზობლებთან"]},
{q:"Что взять с собой?",a:"Удостоверение личности",o:["Банковскую карту","Конверт"],qKa:"რა უნდა წაიღო?",aKa:"პირადობის დამადასტურებელი საბუთი",oKa:["საბანკო ბარათი","კონვერტი"]}
];
const OQ=[
{q:"Pourquoi appelez-vous ?",item:"l13_appelle",ru:"По какому поводу вы звоните?",a:"Je vous appelle au sujet de mon colis.",ka:"რა საკითხზე რეკავთ?"},
{q:"Avez-vous le numéro de suivi ?",item:"l13_ref",ru:"У вас есть номер отслеживания?",a:"Oui. Je vous le donne chiffre par chiffre.",ka:"ამანათის ტრეკინგის ნომერი გაქვთ?"},
{q:"Où est votre colis, finalement ?",item:"l13_depose",ru:"Где в итоге посылка?",a:"Au point de retrait devant la poste.",ka:"ბოლოს სად არის ამანათი?"}
];
const RULES=[
{n:1,ru:"Начать звонок",ka:"ზარის დაწყება",html:()=>"<p>"+esc(T("Parler à quelqu’un — поговорить с человеком.","Parler à quelqu’un ნიშნავს ვინმესთან საუბარს."))+"</p>"+exl("Bonjour, je voudrais parler à quelqu’un.",T("Здравствуйте, мне хотелось бы с кем-нибудь поговорить.","გამარჯობა, ვინმესთან საუბარი მინდა."))+exl("Je vous appelle au sujet de mon colis.",T("Я звоню по поводу своей посылки.","ჩემი ამანათის თაობაზე გირეკავთ."))},
{n:2,ru:"Объяснить цель звонка",ka:"ზარის მიზეზის ახსნა",html:()=>"<p>"+esc(T("Je viens de recevoir: сообщение пришло только что.","Je viens de recevoir ნიშნავს „ახლახან მივიღე“."))+"</p>"+exl("Je viens de recevoir votre message.",T("Я только что {получил|получила} ваше сообщение.","მე თქვენი შეტყობინება ახლახან მივიღე."))+exl("Je vous rappelle pour mon rendez-vous.",T("Я перезваниваю по поводу своего приёма.","ჩაწერის თაობაზე გადმოგირეკეთ."))},
{n:3,ru:"Номер отслеживания",ka:"ამანათის ტრეკინგის ნომერი",html:()=>"<p>"+esc(T("Le numéro de suivi помогает найти, где отправление.","Le numéro de suivi ამანათის ნომერია, რომლითაც გაიგებ, სად არის ის."))+"</p>"+exl("Vous avez le numéro de suivi ?",T("У вас есть номер отслеживания?","ამანათის ტრეკინგის ნომერი გაქვთ?"))+exl("Je vous le donne chiffre par chiffre.",T("Я продиктую номер: буду называть цифры по одной.","ნომერს ციფრებს სათითაოდ გეტყვით."))},
{n:4,ru:"На почте",ka:"ფოსტაში",html:()=>"<p>"+esc(T("Venir chercher — прийти, чтобы забрать.","Venir chercher ნივთის გამოსატანად მისვლას ნიშნავს."))+"</p>"+exl("Je viens chercher un colis.",T("Я {пришёл|пришла} забрать посылку.","ამანათის გამოსატანად მოვედი."))+exl("J’ai reçu un avis de passage.",T("Мне оставили извещение о попытке доставки.","შეტყობინება დამიტოვეს, რომ ამანათის ჩაბარება სცადეს."))},
{n:5,ru:"Платёж",ka:"გადახდა",html:()=>"<p>"+esc(T("Refusé — операция не прошла.","Refusé ნიშნავს, რომ გადახდა ვერ შესრულდა."))+"</p>"+exl("Le paiement a été refusé.",T("Платёж отклонён.","გადახდა უარყოფილია."))+exl("Ma carte ne passe pas.",T("Оплата моей картой не проходит.","ჩემი ბარათით ვერ ვიხდი."))},
{n:6,ru:"Передать итог разговора",ka:"საუბრის შედეგის გადაცემა",html:()=>"<p>"+esc(T("Ils m’ont donné un autre rendez-vous — «мне назначили приём на другое время».","Ils m’ont donné un autre rendez-vous — „სხვა დროს დამინიშნეს მიღება“."))+"</p>"+exl("Ils m’ont donné un autre rendez-vous.",T("Мне назначили другой приём.","სხვა დროს დამინიშნეს მიღება."))+exl("Ils rappellent après quinze heures.",T("Они перезвонят после трёх дня.","15:00-ის შემდეგ დამირეკავენ."))}
];
const RULE_FOR={l13_allo:1,l13_viens:2,l13_ref:3,l13_retrait:4,l13_paiement:5,l13_rendez:6};
(window.LESSONS=window.LESSONS||[]).push({n:13,fr:"Téléphone, poste et banque",ru:"Телефон, почта и банк",ka:"ტელეფონი, ფოსტა და ბანკი",
med:{kind:"SMS",fr:["Votre colis est au point de retrait.","Le colis reste ici jusqu’à vendredi, 18 heures.","Apportez une pièce d’identité."],items:["l13_depose","l13_resumer"],pts:[{ru:"Наша посылка в пункте выдачи.",ka:"ჩვენი ამანათი გაცემის პუნქტშია."},{ru:"Посылка будет в пункте выдачи до пятницы, до 18 часов.",ka:"ამანათი გაცემის პუნქტში პარასკევს 18 საათამდე დარჩება."},{ru:"Нужно взять с собой удостоверение личности.",ka:"პირადობის დამადასტურებელი საბუთი თან უნდა წავიღოთ."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l13_appelle","l13_ref","l13_depose"],dq:DQ,about:["Bonjour, je vous contacte au sujet de mon colis.","J’ai reçu un avis, mais je ne sais pas où retirer mon colis.","Pouvez-vous me rappeler après quinze heures ?","Merci de votre aide. Cordialement."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Найти посылку",ka:"ამანათის პოვნა",scene:"Узнай, где лежит посылка и что нужно взять.",sceneKa:"გაიგე, სად არის ამანათი და რა უნდა წაიღო."},place:"Напиши в службу доставки. Объясни, в чём проблема и попроси перезвонить в удобное время.",placeKa:"მიტანის სერვისს მისწერე. აუხსენი პრობლემა და სთხოვე, შენთვის მოსახერხებელ დროს გადმოგირეკონ.",frame:["Bonjour, je vous contacte …","J’ai reçu … mais …","Pouvez-vous me rappeler … ?","Merci de … Cordialement."],
packs:[
[
{fr:"un appel",ru:"звонок",ka:"ზარი"},
{fr:"un rappel",ru:"обратный звонок",ka:"გადმორეკვა"},
{fr:"une ligne",ru:"телефонная линия",ka:"სატელეფონო ხაზი"},
{fr:"un numéro de suivi",ru:"номер отслеживания",ka:"ამანათის ტრეკინგის ნომერი"},
{fr:"un colis",ru:"посылка",ka:"ამანათი"},
{fr:"un avis de passage",ru:"извещение о попытке доставки",ka:"შეტყობინება, რომ ამანათის ჩაბარება სცადეს"},
{fr:"un timbre",ru:"марка",ka:"მარკა"},
{fr:"une enveloppe",ru:"конверт",ka:"კონვერტი"},
{fr:"un point de retrait",ru:"пункт выдачи",ka:"გაცემის პუნქტი"},
{fr:"un envoi",ru:"отправление",ka:"გზავნილი"}
],
[
{fr:"un compte",ru:"счёт",ka:"ანგარიში"},
{fr:"un relevé",ru:"выписка",ka:"ამონაწერი"},
{fr:"une carte bancaire",ru:"банковская карта",ka:"საბანკო ბარათი"},
{fr:"un paiement refusé",ru:"отклонённый платёж",ka:"უარყოფილი გადახდა"},
{fr:"les frais",ru:"комиссия",ka:"საკომისიო"},
{fr:"une référence",ru:"код заказа",ka:"შეკვეთის კოდი"},
{fr:"un montant",ru:"сумма",ka:"თანხა"},
{fr:"une date limite",ru:"крайний срок",ka:"ბოლო ვადა"},
{fr:"un reçu",ru:"квитанция",ka:"ქვითარი"},
{fr:"un guichet",ru:"окно обслуживания",ka:"მომსახურების ფანჯარა"}
]
]});
})();
