/* Lesson 3: Les nombres, les lettres et l’heure. Keep phrase ids permanent. See docs/lessons/lesson-03.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Сказать по буквам и проверить",fr:"Épeler et vérifier",ka:"ასო-ასო თქმა და გადამოწმება"},
{id:2,ru:"Цены",fr:"Les prix",ka:"ფასები"},
{id:3,ru:"Время отправления",fr:"L’heure du départ",ka:"გამგზავრების დრო"},
{id:4,ru:"Дата",fr:"La date",ka:"თარიღი"},
{id:5,ru:"Касса и платформа",fr:"Le guichet et le quai",ka:"სალარო და ბაქანი"},
{id:6,ru:"Что изменилось",fr:"Un changement",ka:"რა შეიცვალა"}
];
const ITEMS=[
{id:"l3_epeler",b:1,fr:"Pouvez-vous épeler ce mot ?",ph:"пувэ-ву эплэ сё мо",ru:"Можете сказать это слово по буквам?",ka:"შეგიძლიათ ამ სიტყვის ასოები სათითაოდ მითხრათ?",note:"Épeler — назвать буквы по одной.",noteKa:"Épeler ნიშნავს სიტყვის ასოების სათითაოდ დასახელებას.",tiles:["Pouvez-vous","épeler","ce","mot ?"]},
{id:"l3_lettres",b:1,fr:"Cela s’écrit avec un A.",ph:"сёла сэкри авэк эн на",ru:"Это пишется с буквой A.",ka:"ეს A-თი იწერება.",note:"Слышишь «а»? Здесь и на письме A.",noteKa:"„ა“ გესმის? აქ ეს ბგერა A-თი იწერება.",tiles:["Cela","s’écrit","avec","un","A."]},
{id:"l3_nom",b:1,fr:"Pouvez-vous écrire le nom ?",ph:"пувэ-ву экрир лё нон",ru:"Можете написать фамилию?",ka:"შეგიძლიათ გვარი დაწეროთ?",note:"На бланке le nom обычно «фамилия», le prénom — «имя».",noteKa:"ბლანკზე le nom ჩვეულებრივ გვარს ნიშნავს, le prénom კი სახელს.",tiles:["Pouvez-vous","écrire","le","nom ?"]},
{id:"l3_confirmer",b:1,fr:"J’ai bien entendu ?",ph:"жэ бьен анта́ндю",ru:"Я правильно {расслышал|расслышала}?",ka:"სწორად გავიგონე?",note:"Повтори, что {услышал|услышала}, потом спроси J’ai bien entendu ?",noteKa:"გაიმეორე, რაც გაიგონე, მერე ჰკითხე J’ai bien entendu ?",tiles:["J’ai","bien","entendu ?"]},
{id:"l3_prix",b:2,fr:"Combien ça coûte ?",ph:"комбьен са кут",ru:"Сколько это стоит?",ka:"რა ღირს?",note:"Combien значит «сколько». Здесь спрашиваем цену.",noteKa:"Combien ნიშნავს „რამდენი“. აქ ფასს ვეკითხებით.",tiles:["Combien","ça","coûte ?"]},
{id:"l3_douze",b:2,fr:"Ça fait douze euros cinquante.",ph:"са фэ дуз ёро сэнкант",ru:"С вас двенадцать евро пятьдесят центов.",ka:"თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის.",note:"Сумму 12,50 € можно сказать так: douze euros cinquante.",noteKa:"12,50 € შეგიძლია ასე თქვა: douze euros cinquante.",tiles:["Ça","fait","douze","euros","cinquante."]},
{id:"l3_vingt",b:2,fr:"C’est vingt euros.",ph:"сэ вэн тёро",ru:"Это стоит двадцать евро.",ka:"ეს ოცი ევრო ღირს.",note:"В vingt euros между словами слышится «т».",noteKa:"Vingt euros-ში სიტყვებს შორის „ტ“-ს გაიგონებ.",tiles:["C’est","vingt","euros."]},
{id:"l3_centimes",b:2,fr:"Il manque cinquante centimes.",ph:"иль манк сэнкант сантим",ru:"Не хватает пятидесяти центов.",ka:"ორმოცდაათი ცენტი აკლია.",note:"Il manque… — «не хватает…». Здесь 0,50 €.",noteKa:"Il manque… ნიშნავს „… აკლია“. აქ 0,50 € იგულისხმება.",tiles:["Il","manque","cinquante","centimes."]},
{id:"l3_heure",b:3,fr:"À quelle heure part le train ?",ph:"а кэль ёр пар лё трэн",ru:"Во сколько отправляется поезд?",ka:"რომელ საათზე გადის მატარებელი?",note:"À quelle heure ? — «во сколько?». Ответ: À dix heures.",noteKa:"À quelle heure ? ნიშნავს „რომელ საათზე?“. პასუხი: À dix heures.",tiles:["À","quelle","heure","part","le","train ?"]},
{id:"l3_dix",b:3,fr:"Il part à dix heures.",ph:"иль пар а ди зёр",ru:"Он отправляется в десять.",ka:"მატარებელი ათ საათზე გადის.",note:"На табло это 10 h. В dix heures слышится «з».",noteKa:"ტაბლოზე 10 h წერია. Dix heures-ში „ზ“-ს გაიგონებ.",tiles:["Il","part","à","dix","heures."]},
{id:"l3_demie",b:3,fr:"Il part à dix heures et demie.",ph:"иль пар а ди зёр э дёми",ru:"Он отправляется в половине одиннадцатого.",ka:"ის თერთმეტის ნახევარზე გადის — 10:30.",note:"10:30 по-русски — «половина одиннадцатого». По-французски называй десять: dix heures et demie.",noteKa:"10:30 ქართულად „თერთმეტის ნახევარია“. ფრანგულად ათი თქვი: dix heures et demie.",tiles:["Il","part","à","dix","heures","et","demie."]},
{id:"l3_midi",b:3,fr:"Le guichet ferme à midi.",ph:"лё гишэ фэрм а миди",ru:"Касса закрывается в полдень.",ka:"სალარო შუადღისას იკეტება.",note:"Midi — 12:00 днём. Minuit — 00:00.",noteKa:"Midi — დღის 12:00. Minuit — ღამის 00:00.",tiles:["Le","guichet","ferme","à","midi."]},
{id:"l3_quand",b:4,fr:"C’est pour quel jour ?",ph:"сэ пур кэль жур",ru:"На какой день?",ka:"რომელი დღისთვისაა?",note:"Так уточняют, на какой день нужна запись или на какую дату нужен билет.",noteKa:"ასე აზუსტებენ, რომელ დღეს ჩაინიშნოს შეხვედრა ან რომელ დღეზეა ბილეთი.",tiles:["C’est","pour","quel","jour ?"]},
{id:"l3_mardi",b:4,fr:"Le cours est mardi.",ph:"лё кур э марди",ru:"Занятие во вторник.",ka:"გაკვეთილი სამშაბათს არის.",note:"Mardi — вторник. Посмотри, рядом ли на расписании lundi: это понедельник.",noteKa:"Mardi სამშაბათია. განრიგში გვერდით lundi მოძებნე — ორშაბათი.",tiles:["Le","cours","est","mardi."]},
{id:"l3_novembre",b:4,fr:"Le rendez-vous est le douze novembre.",ph:"лё рандэ-ву э лё дуз новамбр",ru:"Приём двенадцатого ноября.",ka:"შეხვედრა თორმეტ ნოემბერსაა.",note:"Для даты: le + число + месяц, например le douze novembre. Для первого числа скажи le premier novembre.",noteKa:"თარიღს ასე ამბობენ: le + რიცხვი + თვე, მაგალითად le douze novembre. თვის პირველ დღეს კი ამბობენ le premier novembre.",tiles:["Le","rendez-vous","est","le","douze","novembre."]},
{id:"l3_demain",b:4,fr:"Le bureau ouvre demain.",ph:"лё бюро увр дёмэн",ru:"Бюро откроется завтра.",ka:"ოფისი ხვალ იღება.",note:"Demain — завтра. Aujourd’hui — сегодня.",noteKa:"Demain ხვალაა, aujourd’hui კი დღეს.",tiles:["Le","bureau","ouvre","demain."]},
{id:"l3_voie",b:5,fr:"Le train part de la voie deux.",ph:"лё трэн пар дё ла вуа дё",ru:"Поезд отправляется со второго пути.",ka:"მატარებელი მეორე ლიანდაგიდან გადის.",note:"На табло voie 2 — второй путь.",noteKa:"ტაბლოზე voie 2 მეორე ლიანდაგია.",tiles:["Le","train","part","de","la","voie","deux."]},
{id:"l3_gare",b:5,fr:"Le bus s’arrête devant la gare.",ph:"лё бюс сарэт дёван ла гар",ru:"Автобус останавливается перед вокзалом.",ka:"ავტობუსი სადგურის წინ ჩერდება.",note:"Devant — перед; derrière — позади.",noteKa:"Devant ნიშნავს „წინ“, derrière — „უკან“.",tiles:["Le","bus","s’arrête","devant","la","gare."]},
{id:"l3_guichet",b:5,fr:"Où est le guichet ?",ph:"у э лё гишэ",ru:"Где касса?",ka:"სად არის სალარო?",note:"Le guichet — окно обслуживания или касса.",noteKa:"Le guichet შეიძლება მომსახურების ფანჯარა იყოს ან სალარო.",tiles:["Où","est","le","guichet ?"]},
{id:"l3_sortie",b:5,fr:"La sortie est à droite.",ph:"ла сорти э а друат",ru:"Выход справа.",ka:"გასასვლელი მარჯვნივაა.",note:"Сравни à droite — справа, à gauche — слева.",noteKa:"შეადარე à droite — მარჯვნივ, à gauche — მარცხნივ.",tiles:["La","sortie","est","à","droite."]},
{id:"l3_retard",b:6,fr:"Le train a dix minutes de retard.",ph:"лё трэн а ди минют дё рётар",ru:"Поезд опаздывает на десять минут.",ka:"მატარებელი ათი წუთით აგვიანებს.",note:"После числа и слова minutes выражение de retard показывает, на сколько минут опаздывает поезд. Сравни 10 h и 10 minutes.",noteKa:"რიცხვისა და minutes-ის შემდეგ de retard გვიჩვენებს, რამდენი წუთით აგვიანებს მატარებელი. შეადარე 10 h და 10 minutes.",tiles:["Le","train","a","dix","minutes","de","retard."]},
{id:"l3_avance",b:6,fr:"Le départ est avancé à neuf heures.",ph:"лё дэпар э авансэ а нё вёр",ru:"Отправление перенесли на девять, на более раннее время.",ka:"გამგზავრების დრო გადმოიტანეს ცხრა საათზე, ანუ უფრო ადრე.",note:"Avancé — раньше. Смотри новое время после à.",noteKa:"Avancé აქ ნიშნავს „უფრო ადრე“. ახალი დრო à-ს შემდეგაა.",tiles:["Le","départ","est","avancé","à","neuf","heures."]},
{id:"l3_attendre",b:6,fr:"Il faut attendre ici.",ph:"иль фо атандр иси",ru:"Нужно подождать здесь.",ka:"აქ უნდა მოიცადო.",note:"Il faut… — «нужно…»; ici — «здесь».",noteKa:"Il faut… ნიშნავს „საჭიროა…“, ici — „აქ“.",tiles:["Il","faut","attendre","ici."]},
{id:"l3_autre",b:6,fr:"Je peux prendre un autre train ?",ph:"жё пё прандр эн нотр трэн",ru:"Можно мне сесть на другой поезд?",ka:"შემიძლია სხვა მატარებლით წავიდე?",note:"Un autre train — другой поезд. Так уточняют, можно ли поменять вариант.",noteKa:"Un autre train სხვა მატარებელია. ასე იკითხავ, შეგიძლია თუ არა სხვა ვარიანტის არჩევა.",tiles:["Je","peux","prendre","un","autre","train ?"]}
];
const GAPS=[
{item:"l3_epeler",t:"___ épeler ce mot ?",ru:"Можете сказать это слово по буквам?",a:"Pouvez-vous",o:["s’écrit","écrire"],ka:"შეგიძლიათ ამ სიტყვის ასოები სათითაოდ მითხრათ?"},
{item:"l3_lettres",t:"Cela ___ avec un A.",ru:"Это пишется с буквой A.",a:"s’écrit",o:["Pouvez-vous","écrire"],ka:"ეს A-თი იწერება."},
{item:"l3_nom",t:"___ écrire le nom ?",ru:"Можете написать фамилию?",a:"Pouvez-vous",o:["épeler","s’écrit"],ka:"შეგიძლიათ გვარი დაწეროთ?"},
{item:"l3_confirmer",t:"J’ai bien ___ ?",ru:"Я правильно {расслышал|расслышала}?",a:"entendu",o:["Pouvez-vous","s’écrit"],ka:"სწორად გავიგონე?"},
{item:"l3_prix",t:"___ ça coûte ?",ru:"Сколько это стоит?",a:"Combien",o:["cinquante","C’est"],ka:"რა ღირს?"},
{item:"l3_douze",t:"Ça fait douze euros ___.",ru:"С вас двенадцать евро пятьдесят центов.",a:"cinquante",o:["Combien","C’est"],ka:"თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის."},
{item:"l3_vingt",t:"___ vingt euros.",ru:"Это стоит двадцать евро.",a:"C’est",o:["Combien","cinquante"],ka:"ეს ოცი ევრო ღირს."},
{item:"l3_centimes",t:"Il manque ___ centimes.",ru:"Не хватает пятидесяти центов.",a:"cinquante",o:["Combien","douze"],ka:"ორმოცდაათი ცენტი აკლია."},
{item:"l3_heure",t:"À ___ heure part le train ?",ru:"Во сколько отправляется поезд?",a:"quelle",o:["heures","demie"],ka:"რომელ საათზე გადის მატარებელი?"},
{item:"l3_dix",t:"Il part à dix ___.",ru:"Он отправляется в десять.",a:"heures",o:["quelle","demie"],ka:"მატარებელი ათ საათზე გადის."},
{item:"l3_demie",t:"Il part à dix ___ et demie.",ru:"Он отправляется в половине одиннадцатого.",a:"heures",o:["quelle","part"],ka:"ის თერთმეტის ნახევარზე გადის — 10:30."},
{item:"l3_midi",t:"Le ___ ferme à midi.",ru:"Касса закрывается в полдень.",a:"guichet",o:["quelle","heures"],ka:"სალარო შუადღისას იკეტება."},
{item:"l3_quand",t:"___ pour quel jour ?",ru:"На какой день?",a:"C’est",o:["cours","rendez-vous"],ka:"რომელი დღისთვისაა?"},
{item:"l3_mardi",t:"Le ___ est mardi.",ru:"Занятие во вторник.",a:"cours",o:["C’est","rendez-vous"],ka:"გაკვეთილი სამშაბათს არის."},
{item:"l3_novembre",t:"Le ___ est le douze novembre.",ru:"Приём двенадцатого ноября.",a:"rendez-vous",o:["C’est","cours"],ka:"შეხვედრა თორმეტ ნოემბერსაა."},
{item:"l3_demain",t:"Le ___ ouvre demain.",ru:"Бюро откроется завтра.",a:"bureau",o:["C’est","cours"],ka:"ოფისი ხვალ იღება."},
{item:"l3_voie",t:"Le ___ part de la voie deux.",ru:"Поезд отправляется со второго пути.",a:"train",o:["s’arrête","guichet"],ka:"მატარებელი მეორე ლიანდაგიდან გადის."},
{item:"l3_gare",t:"Le bus ___ devant la gare.",ru:"Автобус останавливается перед вокзалом.",a:"s’arrête",o:["train","guichet"],ka:"ავტობუსი სადგურის წინ ჩერდება."},
{item:"l3_guichet",t:"Où est le ___ ?",ru:"Где касса?",a:"guichet",o:["train","s’arrête"],ka:"სად არის სალარო?"},
{item:"l3_sortie",t:"La ___ est à droite.",ru:"Выход справа.",a:"sortie",o:["train","s’arrête"],ka:"გასასვლელი მარჯვნივაა."},
{item:"l3_retard",t:"Le train a dix ___ de retard.",ru:"Поезд опаздывает на десять минут.",a:"minutes",o:["départ","attendre"],ka:"მატარებელი ათი წუთით აგვიანებს."},
{item:"l3_avance",t:"Le ___ est avancé à neuf heures.",ru:"Отправление перенесли на девять, на более раннее время.",a:"départ",o:["minutes","attendre"],ka:"გამგზავრების დრო გადმოიტანეს ცხრა საათზე, ანუ უფრო ადრე."},
{item:"l3_attendre",t:"Il faut ___ ici.",ru:"Нужно подождать здесь.",a:"attendre",o:["minutes","départ"],ka:"აქ უნდა მოიცადო."},
{item:"l3_autre",t:"Je peux ___ un autre train ?",ru:"Можно мне сесть на другой поезд?",a:"prendre",o:["minutes","départ"],ka:"შემიძლია სხვა მატარებლით წავიდე?"}
];
const SIT=[
{item:"l3_epeler",sc:"Скажи по-французски: «Можете сказать это слово по буквам?»",a:"Pouvez-vous épeler ce mot ?",o:["Cela s’écrit avec un A.","Pouvez-vous écrire le nom ?"],ex:"Épeler — назвать буквы по одной.",scKa:"თქვი ფრანგულად: „შეგიძლიათ ამ სიტყვის ასოები სათითაოდ მითხრათ?“",exKa:"Épeler ნიშნავს სიტყვის ასოების სათითაოდ დასახელებას."},
{item:"l3_lettres",sc:"Скажи по-французски: «Это пишется с буквой A.»",a:"Cela s’écrit avec un A.",o:["Pouvez-vous épeler ce mot ?","Pouvez-vous écrire le nom ?"],ex:"Слышишь «а»? Здесь и на письме A.",scKa:"თქვი ფრანგულად: „ეს A-თი იწერება.“",exKa:"„ა“ გესმის? აქ ეს ბგერა A-თი იწერება."},
{item:"l3_nom",sc:"Скажи по-французски: «Можете написать фамилию?»",a:"Pouvez-vous écrire le nom ?",o:["Pouvez-vous épeler ce mot ?","Cela s’écrit avec un A."],ex:"На бланке le nom обычно «фамилия», le prénom — «имя».",scKa:"თქვი ფრანგულად: „შეგიძლიათ გვარი დაწეროთ?“",exKa:"ბლანკზე le nom ჩვეულებრივ გვარს ნიშნავს, le prénom კი სახელს."},
{item:"l3_confirmer",sc:"Скажи по-французски: «Я правильно {расслышал|расслышала}?»",a:"J’ai bien entendu ?",o:["Pouvez-vous épeler ce mot ?","Cela s’écrit avec un A."],ex:"Повтори, что {услышал|услышала}, потом спроси J’ai bien entendu ?",scKa:"თქვი ფრანგულად: „სწორად გავიგონე?“",exKa:"გაიმეორე, რაც გაიგონე, მერე ჰკითხე J’ai bien entendu ?"},
{item:"l3_prix",sc:"Скажи по-французски: «Сколько это стоит?»",a:"Combien ça coûte ?",o:["Ça fait douze euros cinquante.","C’est vingt euros."],ex:"Combien значит «сколько». Здесь спрашиваем цену.",scKa:"თქვი ფრანგულად: „რა ღირს?“",exKa:"Combien ნიშნავს „რამდენი“. აქ ფასს ვეკითხებით."},
{item:"l3_douze",sc:"Скажи по-французски: «С вас двенадцать евро пятьдесят центов.»",a:"Ça fait douze euros cinquante.",o:["Combien ça coûte ?","C’est vingt euros."],ex:"Сумму 12,50 € можно сказать так: douze euros cinquante.",scKa:"თქვი ფრანგულად: „თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის.“",exKa:"12,50 € შეგიძლია ასე თქვა: douze euros cinquante."},
{item:"l3_vingt",sc:"Скажи по-французски: «Это стоит двадцать евро.»",a:"C’est vingt euros.",o:["Combien ça coûte ?","Ça fait douze euros cinquante."],ex:"В vingt euros между словами слышится «т».",scKa:"თქვი ფრანგულად: „ეს ოცი ევრო ღირს.“",exKa:"Vingt euros-ში სიტყვებს შორის „ტ“-ს გაიგონებ."},
{item:"l3_centimes",sc:"Скажи по-французски: «Не хватает пятидесяти центов.»",a:"Il manque cinquante centimes.",o:["Combien ça coûte ?","Ça fait douze euros cinquante."],ex:"Il manque… — «не хватает…». Здесь 0,50 €.",scKa:"თქვი ფრანგულად: „ორმოცდაათი ცენტი აკლია.“",exKa:"Il manque… ნიშნავს „… აკლია“. აქ 0,50 € იგულისხმება."},
{item:"l3_heure",sc:"Скажи по-французски: «Во сколько отправляется поезд?»",a:"À quelle heure part le train ?",o:["Il part à dix heures.","Il part à dix heures et demie."],ex:"À quelle heure ? — «во сколько?». Ответ: À dix heures.",scKa:"თქვი ფრანგულად: „რომელ საათზე გადის მატარებელი?“",exKa:"À quelle heure ? ნიშნავს „რომელ საათზე?“. პასუხი: À dix heures."},
{item:"l3_dix",sc:"Скажи по-французски: «Он отправляется в десять.»",a:"Il part à dix heures.",o:["À quelle heure part le train ?","Il part à dix heures et demie."],ex:"На табло это 10 h. В dix heures слышится «з».",scKa:"თქვი ფრანგულად: „მატარებელი ათ საათზე გადის.“",exKa:"ტაბლოზე 10 h წერია. Dix heures-ში „ზ“-ს გაიგონებ."},
{item:"l3_demie",sc:"Скажи по-французски: «Он отправляется в половине одиннадцатого.»",a:"Il part à dix heures et demie.",o:["À quelle heure part le train ?","Il part à dix heures."],ex:"10:30 по-русски — «половина одиннадцатого». По-французски называй десять: dix heures et demie.",scKa:"თქვი ფრანგულად: „ის თერთმეტის ნახევარზე გადის — 10:30.“",exKa:"10:30 ქართულად „თერთმეტის ნახევარია“. ფრანგულად ათი თქვი: dix heures et demie."},
{item:"l3_midi",sc:"Скажи по-французски: «Касса закрывается в полдень.»",a:"Le guichet ferme à midi.",o:["À quelle heure part le train ?","Il part à dix heures."],ex:"Midi — 12:00 днём. Minuit — 00:00.",scKa:"თქვი ფრანგულად: „სალარო შუადღისას იკეტება.“",exKa:"Midi — დღის 12:00. Minuit — ღამის 00:00."},
{item:"l3_quand",sc:"Скажи по-французски: «На какой день?»",a:"C’est pour quel jour ?",o:["Le cours est mardi.","Le rendez-vous est le douze novembre."],ex:"Так уточняют, на какой день нужна запись или на какую дату нужен билет.",scKa:"თქვი ფრანგულად: „რომელი დღისთვისაა?“",exKa:"ასე აზუსტებენ, რომელ დღეს ჩაინიშნოს შეხვედრა ან რომელ დღეზეა ბილეთი."},
{item:"l3_mardi",sc:"Скажи по-французски: «Занятие во вторник.»",a:"Le cours est mardi.",o:["C’est pour quel jour ?","Le rendez-vous est le douze novembre."],ex:"Mardi — вторник. Посмотри, рядом ли на расписании lundi: это понедельник.",scKa:"თქვი ფრანგულად: „გაკვეთილი სამშაბათს არის.“",exKa:"Mardi სამშაბათია. განრიგში გვერდით lundi მოძებნე — ორშაბათი."},
{item:"l3_novembre",sc:"Скажи по-французски: «Приём двенадцатого ноября.»",a:"Le rendez-vous est le douze novembre.",o:["C’est pour quel jour ?","Le cours est mardi."],ex:"Для даты: le + число + месяц, например le douze novembre. Для первого числа скажи le premier novembre.",scKa:"თქვი ფრანგულად: „შეხვედრა თორმეტ ნოემბერსაა.“",exKa:"თარიღს ასე ამბობენ: le + რიცხვი + თვე, მაგალითად le douze novembre. თვის პირველ დღეს კი ამბობენ le premier novembre."},
{item:"l3_demain",sc:"Скажи по-французски: «Бюро откроется завтра.»",a:"Le bureau ouvre demain.",o:["C’est pour quel jour ?","Le cours est mardi."],ex:"Demain — завтра. Aujourd’hui — сегодня.",scKa:"თქვი ფრანგულად: „ოფისი ხვალ იღება.“",exKa:"Demain ხვალაა, aujourd’hui კი დღეს."},
{item:"l3_voie",sc:"Скажи по-французски: «Поезд отправляется со второго пути.»",a:"Le train part de la voie deux.",o:["Le bus s’arrête devant la gare.","Où est le guichet ?"],ex:"На табло voie 2 — второй путь.",scKa:"თქვი ფრანგულად: „მატარებელი მეორე ლიანდაგიდან გადის.“",exKa:"ტაბლოზე voie 2 მეორე ლიანდაგია."},
{item:"l3_gare",sc:"Скажи по-французски: «Автобус останавливается перед вокзалом.»",a:"Le bus s’arrête devant la gare.",o:["Le train part de la voie deux.","Où est le guichet ?"],ex:"Devant — перед; derrière — позади.",scKa:"თქვი ფრანგულად: „ავტობუსი სადგურის წინ ჩერდება.“",exKa:"Devant ნიშნავს „წინ“, derrière — „უკან“."},
{item:"l3_guichet",sc:"Скажи по-французски: «Где касса?»",a:"Où est le guichet ?",o:["Le train part de la voie deux.","Le bus s’arrête devant la gare."],ex:"Le guichet — окно обслуживания или касса.",scKa:"თქვი ფრანგულად: „სად არის სალარო?“",exKa:"Le guichet შეიძლება მომსახურების ფანჯარა იყოს ან სალარო."},
{item:"l3_sortie",sc:"Скажи по-французски: «Выход справа.»",a:"La sortie est à droite.",o:["Le train part de la voie deux.","Le bus s’arrête devant la gare."],ex:"Сравни à droite — справа, à gauche — слева.",scKa:"თქვი ფრანგულად: „გასასვლელი მარჯვნივაა.“",exKa:"შეადარე à droite — მარჯვნივ, à gauche — მარცხნივ."},
{item:"l3_retard",sc:"Скажи по-французски: «Поезд опаздывает на десять минут.»",a:"Le train a dix minutes de retard.",o:["Le départ est avancé à neuf heures.","Il faut attendre ici."],ex:"После числа и слова minutes выражение de retard показывает, на сколько минут опаздывает поезд. Сравни 10 h и 10 minutes.",scKa:"თქვი ფრანგულად: „მატარებელი ათი წუთით აგვიანებს.“",exKa:"რიცხვისა და minutes-ის შემდეგ de retard გვიჩვენებს, რამდენი წუთით აგვიანებს მატარებელი. შეადარე 10 h და 10 minutes."},
{item:"l3_avance",sc:"Скажи по-французски: «Отправление перенесли на девять, на более раннее время.»",a:"Le départ est avancé à neuf heures.",o:["Le train a dix minutes de retard.","Il faut attendre ici."],ex:"Avancé — раньше. Смотри новое время после à.",scKa:"თქვი ფრანგულად: „გამგზავრების დრო გადმოიტანეს ცხრა საათზე, ანუ უფრო ადრე.“",exKa:"Avancé აქ ნიშნავს „უფრო ადრე“. ახალი დრო à-ს შემდეგაა."},
{item:"l3_attendre",sc:"Скажи по-французски: «Нужно подождать здесь.»",a:"Il faut attendre ici.",o:["Le train a dix minutes de retard.","Le départ est avancé à neuf heures."],ex:"Il faut… — «нужно…»; ici — «здесь».",scKa:"თქვი ფრანგულად: „აქ უნდა მოიცადო.“",exKa:"Il faut… ნიშნავს „საჭიროა…“, ici — „აქ“."},
{item:"l3_autre",sc:"Скажи по-французски: «Можно мне сесть на другой поезд?»",a:"Je peux prendre un autre train ?",o:["Le train a dix minutes de retard.","Le départ est avancé à neuf heures."],ex:"Un autre train — другой поезд. Так уточняют, можно ли поменять вариант.",scKa:"თქვი ფრანგულად: „შემიძლია სხვა მატარებლით წავიდე?“",exKa:"Un autre train სხვა მატარებელია. ასე იკითხავ, შეგიძლია თუ არა სხვა ვარიანტის არჩევა."}
];
const TYPE=[
{item:"l3_epeler",fr:"Pouvez-vous épeler ce mot ?",ph:"пувэ-ву эплэ сё мо",ru:"Можете сказать это слово по буквам?",ka:"შეგიძლიათ ამ სიტყვის ასოები სათითაოდ მითხრათ?"},
{item:"l3_lettres",fr:"Cela s’écrit avec un A.",ph:"сёла сэкри авэк эн на",ru:"Это пишется с буквой A.",ka:"ეს A-თი იწერება."},
{item:"l3_nom",fr:"Pouvez-vous écrire le nom ?",ph:"пувэ-ву экрир лё нон",ru:"Можете написать фамилию?",ka:"შეგიძლიათ გვარი დაწეროთ?"},
{item:"l3_confirmer",fr:"J’ai bien entendu ?",ph:"жэ бьен анта́ндю",ru:"Я правильно {расслышал|расслышала}?",ka:"სწორად გავიგონე?"},
{item:"l3_prix",fr:"Combien ça coûte ?",ph:"комбьен са кут",ru:"Сколько это стоит?",ka:"რა ღირს?"},
{item:"l3_douze",fr:"Ça fait douze euros cinquante.",ph:"са фэ дуз ёро сэнкант",ru:"С вас двенадцать евро пятьдесят центов.",ka:"თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის."},
{item:"l3_vingt",fr:"C’est vingt euros.",ph:"сэ вэн тёро",ru:"Это стоит двадцать евро.",ka:"ეს ოცი ევრო ღირს."},
{item:"l3_centimes",fr:"Il manque cinquante centimes.",ph:"иль манк сэнкант сантим",ru:"Не хватает пятидесяти центов.",ka:"ორმოცდაათი ცენტი აკლია."},
{item:"l3_heure",fr:"À quelle heure part le train ?",ph:"а кэль ёр пар лё трэн",ru:"Во сколько отправляется поезд?",ka:"რომელ საათზე გადის მატარებელი?"},
{item:"l3_dix",fr:"Il part à dix heures.",ph:"иль пар а ди зёр",ru:"Он отправляется в десять.",ka:"მატარებელი ათ საათზე გადის."},
{item:"l3_demie",fr:"Il part à dix heures et demie.",ph:"иль пар а ди зёр э дёми",ru:"Он отправляется в половине одиннадцатого.",ka:"ის თერთმეტის ნახევარზე გადის — 10:30."},
{item:"l3_midi",fr:"Le guichet ferme à midi.",ph:"лё гишэ фэрм а миди",ru:"Касса закрывается в полдень.",ka:"სალარო შუადღისას იკეტება."},
{item:"l3_quand",fr:"C’est pour quel jour ?",ph:"сэ пур кэль жур",ru:"На какой день?",ka:"რომელი დღისთვისაა?"},
{item:"l3_mardi",fr:"Le cours est mardi.",ph:"лё кур э марди",ru:"Занятие во вторник.",ka:"გაკვეთილი სამშაბათს არის."},
{item:"l3_novembre",fr:"Le rendez-vous est le douze novembre.",ph:"лё рандэ-ву э лё дуз новамбр",ru:"Приём двенадцатого ноября.",ka:"შეხვედრა თორმეტ ნოემბერსაა."},
{item:"l3_demain",fr:"Le bureau ouvre demain.",ph:"лё бюро увр дёмэн",ru:"Бюро откроется завтра.",ka:"ოფისი ხვალ იღება."},
{item:"l3_voie",fr:"Le train part de la voie deux.",ph:"лё трэн пар дё ла вуа дё",ru:"Поезд отправляется со второго пути.",ka:"მატარებელი მეორე ლიანდაგიდან გადის."},
{item:"l3_gare",fr:"Le bus s’arrête devant la gare.",ph:"лё бюс сарэт дёван ла гар",ru:"Автобус останавливается перед вокзалом.",ka:"ავტობუსი სადგურის წინ ჩერდება."},
{item:"l3_guichet",fr:"Où est le guichet ?",ph:"у э лё гишэ",ru:"Где касса?",ka:"სად არის სალარო?"},
{item:"l3_sortie",fr:"La sortie est à droite.",ph:"ла сорти э а друат",ru:"Выход справа.",ka:"გასასვლელი მარჯვნივაა."},
{item:"l3_retard",fr:"Le train a dix minutes de retard.",ph:"лё трэн а ди минют дё рётар",ru:"Поезд опаздывает на десять минут.",ka:"მატარებელი ათი წუთით აგვიანებს."},
{item:"l3_avance",fr:"Le départ est avancé à neuf heures.",ph:"лё дэпар э авансэ а нё вёр",ru:"Отправление перенесли на девять, на более раннее время.",ka:"გამგზავრების დრო გადმოიტანეს ცხრა საათზე, ანუ უფრო ადრე."},
{item:"l3_attendre",fr:"Il faut attendre ici.",ph:"иль фо атандр иси",ru:"Нужно подождать здесь.",ka:"აქ უნდა მოიცადო."},
{item:"l3_autre",fr:"Je peux prendre un autre train ?",ph:"жё пё прандр эн нотр трэн",ru:"Можно мне сесть на другой поезд?",ka:"შემიძლია სხვა მატარებლით წავიდე?"}
];
const DIAL=[
{w:"Voyageuse",fr:"Bonjour. À quelle heure part le train ?",ru:"Здравствуйте. Во сколько отправляется поезд?",p:1.17,ka:"გამარჯობა. რომელ საათზე გადის მატარებელი?"},
{w:"Agent",fr:"Le train de dix heures est supprimé. Prenez celui de dix heures et demie.",ru:"Поезд на десять отменили. Садитесь на поезд в половине одиннадцатого.",p:0.85,ka:"ათი საათის მატარებელი გაუქმდა. თერთმეტის ნახევრის მატარებლით წადით."},
{w:"Voyageuse",fr:"D’accord, dix heures et demie. Combien ça coûte ?",ru:"Хорошо, в половине одиннадцатого. Сколько стоит билет?",p:1.17,ka:"კარგი, თერთმეტის ნახევარზე. რა ღირს ბილეთი?"},
{w:"Agent",fr:"Ça fait douze euros cinquante. Le train part de la voie deux.",ru:"С вас двенадцать евро пятьдесят центов. Поезд отправляется со второго пути.",p:0.85,ka:"თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის. მატარებელი მეორე ლიანდაგიდან გადის."},
{w:"Voyageuse",fr:"Voie deux, merci !",ru:"Второй путь, спасибо!",p:1.17,ka:"მეორე ლიანდაგი, გმადლობთ!"}
];
const DQ=[
{q:"Какой поезд отменён?",a:"На 10:00",o:["На 10:30","На 12:00"],qKa:"რომელი მატარებელი გაუქმდა?",aKa:"10:00-ის",oKa:["10:30-ის","12:00-ის"]},
{q:"Во сколько отправится следующий поезд?",a:"В 10:30",o:["В 10:00","В 12:50"],qKa:"შემდეგი მატარებელი რომელ საათზე გადის?",aKa:"10:30-ზე",oKa:["10:00-ზე","12:50-ზე"]},
{q:"С какого пути отправляется поезд?",a:"Со второго",o:["С первого","С третьего"],qKa:"რომელი ლიანდაგიდან გადის მატარებელი?",aKa:"მეორე ლიანდაგიდან",oKa:["პირველი ლიანდაგიდან","მესამე ლიანდაგიდან"]},
{q:"Сколько стоит билет?",a:"12,50 €",o:["10,50 €","12 €"],qKa:"რა ღირს ბილეთი?",aKa:"12,50 €",oKa:["10,50 €","12 €"]}
];
const OQ=[
{q:"À quelle heure part votre train ?",item:"l3_heure",ru:"Во сколько отправляется ваш поезд?",a:"Il part à dix heures et demie.",ka:"რომელ საათზე გადის თქვენი მატარებელი?"},
{q:"Combien coûte le billet ?",item:"l3_douze",ru:"Сколько стоит билет?",a:"Il coûte douze euros cinquante.",ka:"რა ღირს ბილეთი?"},
{q:"De quelle voie part le train ?",item:"l3_voie",ru:"С какого пути отправляется поезд?",a:"Il part de la voie deux.",ka:"რომელი ლიანდაგიდან გადის მატარებელი?"},
{q:"Comment s’écrit le nom Lin ?",item:"l3_lettres",ru:"Как пишется фамилия Lin?",a:"L, I, N.",ka:"როგორ იწერება გვარი Lin?"}
];
const RULES=[
{n:1,ru:"Сказать по буквам и проверить",ka:"ასო-ასო თქმა და გადამოწმება",html:()=>"<p>"+esc(T("Épeler — назвать буквы по одной.","Épeler ნიშნავს სიტყვის ასოების სათითაოდ დასახელებას."))+"</p>"+exl("Pouvez-vous épeler ce mot ?",T("Можете сказать это слово по буквам?","შეგიძლიათ ამ სიტყვის ასოები სათითაოდ მითხრათ?"))+exl("Cela s’écrit avec un A.",T("Это пишется с буквой A.","ეს A-თი იწერება."))},
{n:2,ru:"Цены",ka:"ფასები",html:()=>"<p>"+esc(T("Combien значит «сколько». Здесь спрашиваем цену.","Combien ნიშნავს „რამდენი“. აქ ფასს ვეკითხებით."))+"</p>"+exl("Combien ça coûte ?",T("Сколько это стоит?","რა ღირს?"))+exl("Ça fait douze euros cinquante.",T("С вас двенадцать евро пятьдесят центов.","თორმეტი ევრო და ორმოცდაათი ცენტი გამოდის."))},
{n:3,ru:"Время отправления",ka:"გამგზავრების დრო",html:()=>"<p>"+esc(T("À quelle heure ? — «во сколько?». Ответ: À dix heures.","À quelle heure ? ნიშნავს „რომელ საათზე?“. პასუხი: À dix heures."))+"</p>"+exl("À quelle heure part le train ?",T("Во сколько отправляется поезд?","რომელ საათზე გადის მატარებელი?"))+exl("Il part à dix heures.",T("Он отправляется в десять.","ის ათ საათზე გადის."))},
{n:4,ru:"Дата",ka:"თარიღი",html:()=>"<p>"+esc(T("Так уточняют, на какой день нужна запись или на какую дату нужен билет.","ასე აზუსტებენ, რომელ დღეს ჩაინიშნოს შეხვედრა ან რომელ დღეზეა ბილეთი."))+"</p>"+exl("C’est pour quel jour ?",T("На какой день?","რომელი დღისთვისაა?"))+exl("Le cours est mardi.",T("Занятие во вторник.","გაკვეთილი სამშაბათს არის."))},
{n:5,ru:"Касса и платформа",ka:"სალარო და ბაქანი",html:()=>"<p>"+esc(T("На табло voie 2 — второй путь.","ტაბლოზე voie 2 მეორე ლიანდაგია."))+"</p>"+exl("Le train part de la voie deux.",T("Поезд отправляется со второго пути.","მატარებელი მეორე ლიანდაგიდან გადის."))+exl("Le bus s’arrête devant la gare.",T("Автобус останавливается перед вокзалом.","ავტობუსი სადგურის წინ ჩერდება."))},
{n:6,ru:"Что изменилось",ka:"რა შეიცვალა",html:()=>"<p>"+esc(T("После числа и слова minutes выражение de retard показывает, на сколько минут опаздывает поезд. Сравни 10 h и 10 minutes.","რიცხვისა და minutes-ის შემდეგ de retard გვიჩვენებს, რამდენი წუთით აგვიანებს მატარებელი. შეადარე 10 h და 10 minutes."))+"</p>"+exl("Le train a dix minutes de retard.",T("Поезд опаздывает на десять минут.","მატარებელი ათი წუთით აგვიანებს."))+exl("Le départ est avancé à neuf heures.",T("Отправление перенесли на девять, на более раннее время.","გამგზავრების დრო გადმოიტანეს ცხრა საათზე, ანუ უფრო ადრე."))}
];
const RULE_FOR={l3_epeler:1,l3_prix:2,l3_heure:3,l3_quand:4,l3_voie:5,l3_retard:6};
(window.LESSONS=window.LESSONS||[]).push({n:3,fr:"Les nombres, les lettres et l’heure",ru:"Числа, буквы и время",ka:"რიცხვები, ასოები და დრო",
med:{kind:"Annonce",fr:["Le train de dix heures a vingt minutes de retard.","Il part de la voie deux."],items:["l3_retard","l3_voie"],pts:[{ru:"Поезд в 10 часов опаздывает на 20 минут.",ka:"ათი საათის მატარებელი 20 წუთით აგვიანებს."},{ru:"Он отправляется со второго пути.",ka:"ის მეორე ლიანდაგიდან გადის."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l3_heure","l3_douze","l3_voie"],dq:DQ,about:["Salut !","Le train de dix heures est supprimé.","Je prends celui de dix heures et demie.","À tout à l’heure !"],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"У билетной кассы",ka:"ბილეთის სალაროსთან",scene:"Узнай, во сколько поезд и сколько стоит билет. Сначала слушай без текста.",sceneKa:"გაიგე, როდის გადის მატარებელი და რა ღირს ბილეთი. ჯერ ტექსტის გარეშე მოუსმინე."},place:"Представь, что сообщаешь другу о новом времени отправления.",placeKa:"წარმოიდგინე, რომ მეგობარს მატარებლის ახალ დროს ატყობინებ.",frame:["Salut … !","Le train de … est supprimé.","Je prends celui de …","À … !"],
packs:[
[
{fr:"le chiffre",ru:"цифра",ka:"ციფრი"},
{fr:"la lettre",ru:"буква",ka:"ასო"},
{fr:"le prix",ru:"цена",ka:"ფასი"},
{fr:"un euro",ru:"один евро",ka:"ერთი ევრო"},
{fr:"un centime",ru:"один цент",ka:"ერთი ცენტი"},
{fr:"une demi-heure",ru:"полчаса",ka:"ნახევარი საათი"},
{fr:"un quart d’heure",ru:"четверть часа",ka:"თხუთმეტი წუთი"},
{fr:"zéro",ru:"ноль",ka:"ნული"},
{fr:"soixante-dix",ru:"семьдесят",ka:"სამოცდაათი"},
{fr:"quatre-vingts",ru:"восемьдесят",ka:"ოთხმოცი"}
],
[
{fr:"un horaire",ru:"расписание",ka:"განრიგი"},
{fr:"le départ",ru:"отправление",ka:"გამგზავრება"},
{fr:"une arrivée",ru:"прибытие",ka:"ჩამოსვლა"},
{fr:"la voie",ru:"путь",ka:"ლიანდაგი"},
{fr:"le quai",ru:"платформа",ka:"ბაქანი"},
{fr:"un aller simple",ru:"билет в одну сторону",ka:"ბილეთი ერთი მიმართულებით"},
{fr:"un aller-retour",ru:"билет туда и обратно",ka:"ორმხრივი ბილეთი"},
{fr:"la semaine prochaine",ru:"на следующей неделе",ka:"მომავალ კვირას"},
{fr:"aujourd’hui",ru:"сегодня",ka:"დღეს"},
{fr:"le premier décembre",ru:"первое декабря",ka:"პირველი დეკემბერი"}
]
]});
})();
