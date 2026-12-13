/* Lesson 10: Raconter ce qui s’est passé. Keep phrase ids permanent. See docs/lessons/lesson-10.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Назвать время события",fr:"Situer un moment",ka:"როდის მოხდა ამბავი"},
{id:2,ru:"Что было сделано",fr:"Faire et terminer",ka:"რა გაკეთდა"},
{id:3,ru:"Поехать и вернуться",fr:"Aller et rentrer",ka:"წასვლა და დაბრუნება"},
{id:4,ru:"Объяснить, что пошло не так",fr:"Comprendre le problème",ka:"პრობლემის გაგება"},
{id:5,ru:"Рассказать продолжение",fr:"Raconter la suite",ka:"გაგრძელების მოყოლა"},
{id:6,ru:"Поделиться впечатлением",fr:"Dire son impression",ka:"შთაბეჭდილების გაზიარება"}
];
const ITEMS=[
{id:"l10_hier",b:1,fr:"Hier, j’ai pris le bus.",ph:"йэр жэ при лё бюс",ru:"Вчера я {поехал|поехала} на автобусе.",ka:"მე გუშინ ავტობუსით წავედი.",note:"Так можно рассказать, что было вчера. Запомни целиком: j’ai pris le bus.",noteKa:"ასე შეგიძლია მოყვე, რა გააკეთე გუშინ. ერთად დაიმახსოვრე: j’ai pris le bus.",tiles:["Hier,","j’ai","pris","le","bus."]},
{id:"l10_semaine",b:1,fr:"La semaine dernière, j’ai changé d’horaire.",ph:"ла сёмэн дэрньэр жэ шанжэ до́рэр",ru:"На прошлой неделе я {поменял|поменяла} расписание.",ka:"მე გასულ კვირას განრიგი შევცვალე.",note:"La semaine dernière — на прошлой неделе. J’ai changé — «я {поменял|поменяла}».",noteKa:"La semaine dernière გასულ კვირას ნიშნავს. J’ai changé — უკვე შევცვალე.",tiles:["La","semaine","dernière,","j’ai","changé","d’horaire."]},
{id:"l10_samedi",b:1,fr:"Samedi dernier, j’ai travaillé le matin.",ph:"самди дэрнье жэ травайе лё матэн",ru:"В прошлую субботу я {работал|работала} утром.",ka:"მე გასულ შაბათს დილით ვიმუშავე.",note:"Dernier après samedi signifie «прошлый».",noteKa:"Samedi dernier გასულ შაბათს ნიშნავს.",tiles:["Samedi","dernier,","j’ai","travaillé","le","matin."]},
{id:"l10_quand",b:1,fr:"C’était il y a deux jours.",ph:"сэтэ иль я дё жур",ru:"Это было два дня назад.",ka:"ეს ორი დღის წინ იყო.",note:"Il y a deux jours — два дня назад. Depuis deux jours — уже два дня.",noteKa:"Il y a deux jours ორი დღის წინ არის, depuis deux jours კი — უკვე ორი დღეა.",tiles:["C’était","il","y","a","deux","jours."]},
{id:"l10_achete",b:2,fr:"J’ai acheté un billet en ligne.",ph:"жэ аштэ эн бийэ ан линь",ru:"Я {купил|купила} билет через интернет.",ka:"მე ბილეთი ინტერნეტით ვიყიდე.",note:"J’ai acheté un billet — так можно сказать, что покупка уже сделана.",noteKa:"J’ai acheté un billet — ასე ამბობ, რომ ბილეთი უკვე იყიდე.",tiles:["J’ai","acheté","un","billet","en","ligne."]},
{id:"l10_recu",b:2,fr:"J’ai reçu un message à midi.",ph:"жэ рёсю эн мэсаж а миди",ru:"Я {получил|получила} сообщение в полдень.",ka:"მე შუადღისას შეტყობინება მივიღე.",note:"J’ai reçu — сообщение уже пришло. À midi — в 12:00.",noteKa:"J’ai reçu ნიშნავს, რომ შეტყობინება უკვე მოვიდა. À midi — 12:00-ზე.",tiles:["J’ai","reçu","un","message","à","midi."]},
{id:"l10_lu",b:2,fr:"J’ai lu le message trop tard.",ph:"жэ лю лё мэсаж тро тар",ru:"Я {прочитал|прочитала} сообщение слишком поздно.",ka:"მე შეტყობინება ძალიან გვიან წავიკითხე.",note:"J’ai lu — «я {прочитал|прочитала}». Trop tard — уже слишком поздно.",noteKa:"J’ai lu ნიშნავს „წავიკითხე“, trop tard — „ძალიან გვიან“.",tiles:["J’ai","lu","le","message","trop","tard."]},
{id:"l10_fait",b:2,fr:"J’ai fait une copie du document.",ph:"жэ фэ юн копи дю докюман",ru:"Я {сделал|сделала} копию документа.",ka:"მე საბუთის ასლი გადავიღე.",note:"J’ai fait — «я {сделал|сделала}». Дальше назови, что именно.",noteKa:"J’ai fait ნიშნავს „გავაკეთე“. შემდეგ თქვი, რა გააკეთე.",tiles:["J’ai","fait","une","copie","du","document."]},
{id:"l10_sortir",b:3,fr:"Je suis {sorti|sortie} vers neuf heures.",ph:"жё сюи сорти вэр нё вёр",ru:"Я {вышел|вышла} около девяти.",ka:"მე ცხრა საათისთვის გავედი.",note:"Je suis sorti и je suis sortie звучат одинаково. Мужчина напишет sorti, женщина — sortie.",noteKa:"Je suis sorti და je suis sortie ერთნაირად ჟღერს. კაცი წერს sorti-ს, ქალი კი sortie-ს.",tiles:["Je","suis","{sorti|sortie}","vers","neuf","heures."]},
{id:"l10_aller",b:3,fr:"Je suis {allé|allée} à la gare à pied.",ph:"жё сюи залэ а ла гар а пье",ru:"Я {пошёл|пошла} на вокзал пешком.",ka:"მე სადგურზე ფეხით წავედი.",note:"Je suis allé — «я пошёл», je suis allée — «я пошла». Звучат одинаково.",noteKa:"Je suis allé და je suis allée ერთნაირად ჟღერს და ორივე ნიშნავს „მე წავედი“.",tiles:["Je","suis","{allé|allée}","à","la","gare","à","pied."]},
{id:"l10_arrive",b:3,fr:"Je suis {arrivé|arrivée} à l’heure.",ph:"жё сюи заривэ а лёр",ru:"Я {пришёл|пришла} вовремя.",ka:"მე დროზე მივედი.",note:"À l’heure — вовремя. En retard — с опозданием.",noteKa:"À l’heure ნიშნავს „დროზე“, en retard — „დაგვიანებით“.",tiles:["Je","suis","{arrivé|arrivée}","à","l’heure."]},
{id:"l10_rentre",b:3,fr:"Je suis {rentré|rentrée} avant la pluie.",ph:"жё сюи рантрэ аван ла плюи",ru:"Я {вернулся|вернулась} домой до дождя.",ka:"მე წვიმამდე სახლში დავბრუნდი.",note:"Rentrer здесь — вернуться домой. Avant la pluie — до дождя.",noteKa:"Rentrer აქ სახლში დაბრუნებას ნიშნავს. Avant la pluie — წვიმამდე.",tiles:["Je","suis","{rentré|rentrée}","avant","la","pluie."]},
{id:"l10_rate",b:4,fr:"J’ai raté le premier train.",ph:"жэ ратэ лё прёмье трэн",ru:"Я не {успел|успела} на первый поезд.",ka:"მე პირველ მატარებელზე დამაგვიანდა.",note:"Rater le train — не успеть на поезд.",noteKa:"Rater le train ნიშნავს, რომ მატარებელზე ვერ მიასწარი.",tiles:["J’ai","raté","le","premier","train."]},
{id:"l10_oublie",b:4,fr:"J’ai oublié mon sac au café.",ph:"жэ ублиэ мон сак о кафэ",ru:"Я {забыл|забыла} сумку в кафе.",ka:"მე ჩანთა კაფეში დამრჩა.",note:"Oublier здесь значит оставить вещь и уйти.",noteKa:"Oublier აქ ნიშნავს, რომ ნივთი დაგრჩა და იქიდან წამოხვედი.",tiles:["J’ai","oublié","mon","sac","au","café."]},
{id:"l10_pascompris",b:4,fr:"Je n’ai pas compris l’annonce.",ph:"жё нэ па компри ланонс",ru:"Я не {понял|поняла} объявление.",ka:"მე განცხადება ვერ გავიგე.",note:"L’annonce здесь — сообщение по громкой связи.",noteKa:"L’annonce აქ დინამიკით გადაცემულ შეტყობინებას ნიშნავს.",tiles:["Je","n’ai","pas","compris","l’annonce."]},
{id:"l10_attendu",b:4,fr:"J’ai attendu vingt minutes dehors.",ph:"жэ атандю вэн минют дёор",ru:"Я {ждал|ждала} на улице двадцать минут.",ka:"მე გარეთ ოცი წუთი ვიცადე.",note:"Dehors — снаружи, на улице. Vingt minutes — столько времени пришлось ждать.",noteKa:"Dehors ნიშნავს „გარეთ“. Vingt minutes გვეუბნება, რამდენ ხანს მოგიწია ლოდინი.",tiles:["J’ai","attendu","vingt","minutes","dehors."]},
{id:"l10_puis",b:5,fr:"Puis j’ai demandé de l’aide.",ph:"пюи жэ дёмандэ дё лэд",ru:"Потом я {попросил|попросила} помощи.",ka:"მე მერე დახმარება ვითხოვე.",note:"Puis — «потом». Так можно начать рассказ о том, что случилось дальше.",noteKa:"Puis ნიშნავს „მერე“. ამ სიტყვით შეგიძლია დაიწყო იმის მოყოლა, რა მოხდა შემდეგ.",tiles:["Puis","j’ai","demandé","de","l’aide."]},
{id:"l10_parce",b:5,fr:"J’ai pris un taxi parce que le bus était complet.",ph:"жэ при эн такси парс кё лё бюс этэ комплэ",ru:"Я {взял|взяла} такси, потому что в автобусе не было мест.",ka:"მე ტაქსით წავედი, რადგან ავტობუსში ადგილი აღარ იყო.",note:"Parce que — «потому что». Дальше скажи, почему так вышло.",noteKa:"Parce que ნიშნავს „რადგან“. შემდეგ თქვი მიზეზი.",tiles:["J’ai","pris","un","taxi","parce","que","le","bus","était","complet."]},
{id:"l10_final",b:5,fr:"Finalement, j’ai retrouvé le sac.",ph:"финальман жэ рётрувэ лё сак",ru:"В конце концов я {нашёл|нашла} сумку.",ka:"ბოლოს ჩანთა ვიპოვე.",note:"Retrouver — найти то, что было потеряно.",noteKa:"Retrouver ნიშნავს იმის პოვნას, რაც დაკარგული იყო.",tiles:["Finalement,","j’ai","retrouvé","le","sac."]},
{id:"l10_merci",b:5,fr:"J’ai remercié la personne qui m’a {aidé|aidée}.",ph:"жэ рёмэрсье ла пэрсон ки ма эдэ",ru:"Я {поблагодарил|поблагодарила} человека за помощь.",ka:"მე იმ ადამიანს მადლობა გადავუხადე, ვინც დამეხმარა.",note:"Remercier — сказать спасибо. Aidé — здесь помог мне.",noteKa:"Remercier მადლობის თქმას ნიშნავს. Aidé აქ ნიშნავს, რომ დამეხმარა.",tiles:["J’ai","remercié","la","personne","qui","m’a","{aidé|aidée}."]},
{id:"l10_agreable",b:6,fr:"C’était une journée agréable.",ph:"сэтэ юн журнэ агрэабль",ru:"Это был приятный день.",ka:"სასიამოვნო დღე იყო.",note:"C’était помогает сказать, каким был день.",noteKa:"C’était-ით ამბობ, როგორი იყო დღე.",tiles:["C’était","une","journée","agréable."]},
{id:"l10_difficile",b:6,fr:"C’était un peu difficile au début.",ph:"сэтэ эн пё дифисиль о дэбю",ru:"Вначале было немного трудно.",ka:"თავიდან ცოტა რთული იყო.",note:"Au début — в начале, au départ.",noteKa:"Au début თავიდან, დასაწყისში ნიშნავს.",tiles:["C’était","un","peu","difficile","au","début."]},
{id:"l10_content",b:6,fr:"Ça m’a fait plaisir.",ph:"са ма фэ плэзир",ru:"Мне это было приятно.",ka:"ამან გამახარა.",note:"Фраза целиком: Ça m’a fait plaisir — «это меня порадовало».",noteKa:"მთლიანად დაიმახსოვრე: Ça m’a fait plaisir — „ამან გამახარა“.",tiles:["Ça","m’a","fait","plaisir."]},
{id:"l10_prochaine",b:6,fr:"La prochaine fois, je partirai plus tôt.",ph:"ла прошэн фуа жё партирэ плю то",ru:"В следующий раз я выйду пораньше.",ka:"შემდეგ ჯერზე უფრო ადრე გავალ.",note:"La prochaine fois — в следующий раз. Plus tôt — раньше.",noteKa:"La prochaine fois შემდეგ ჯერზე ნიშნავს, plus tôt — უფრო ადრე.",tiles:["La","prochaine","fois,","je","partirai","plus","tôt."]}
];
const GAPS=[
{item:"l10_hier",t:"___, j’ai pris le bus.",ru:"Вчера я {поехал|поехала} на автобусе.",a:"Hier",o:["d’horaire","travaillé"],ka:"მე გუშინ ავტობუსით წავედი."},
{item:"l10_semaine",t:"La semaine dernière, j’ai changé ___.",ru:"На прошлой неделе я {поменял|поменяла} расписание.",a:"d’horaire",o:["Hier","travaillé"],ka:"მე გასულ კვირას განრიგი შევცვალე."},
{item:"l10_samedi",t:"Samedi dernier, j’ai ___ le matin.",ru:"В прошлую субботу я {работал|работала} утром.",a:"travaillé",o:["Hier","d’horaire"],ka:"მე გასულ შაბათს დილით ვიმუშავე."},
{item:"l10_quand",t:"___ il y a deux jours.",ru:"Это было два дня назад.",a:"C’était",o:["Hier","d’horaire"],ka:"ეს ორი დღის წინ იყო."},
{item:"l10_achete",t:"J’ai ___ un billet en ligne.",ru:"Я {купил|купила} билет через интернет.",a:"acheté",o:["message","J’ai"],ka:"მე ბილეთი ინტერნეტით ვიყიდე."},
{item:"l10_recu",t:"J’ai reçu un ___ à midi.",ru:"Я {получил|получила} сообщение в полдень.",a:"message",o:["acheté","J’ai"],ka:"მე შუადღისას შეტყობინება მივიღე."},
{item:"l10_lu",t:"J’ai lu le ___ trop tard.",ru:"Я {прочитал|прочитала} сообщение слишком поздно.",a:"message",o:["acheté","J’ai"],ka:"მე შეტყობინება ძალიან გვიან წავიკითხე."},
{item:"l10_fait",t:"J’ai fait une copie du ___.",ru:"Я {сделал|сделала} копию документа.",a:"document",o:["acheté","message"],ka:"მე საბუთის ასლი გადავიღე."},
{item:"l10_sortir",t:"Je suis {sorti|sortie} vers neuf ___.",ru:"Я {вышел|вышла} около девяти.",a:"heures",o:["suis","l’heure"],ka:"მე ცხრა საათისთვის გავედი."},
{item:"l10_aller",t:"Je ___ {allé|allée} à la gare à pied.",ru:"Я {пошёл|пошла} на вокзал пешком.",a:"suis",o:["heures","l’heure"],ka:"მე სადგურზე ფეხით წავედი."},
{item:"l10_arrive",t:"Je suis {arrivé|arrivée} à ___.",ru:"Я {пришёл|пришла} вовремя.",a:"l’heure",o:["heures","suis"],ka:"მე დროზე მივედი."},
{item:"l10_rentre",t:"Je suis {rentré|rentrée} ___ la pluie.",ru:"Я {вернулся|вернулась} домой до дождя.",a:"avant",o:["heures","suis"],ka:"მე წვიმამდე სახლში დავბრუნდი."},
{item:"l10_rate",t:"J’ai raté le ___ train.",ru:"Я не {успел|успела} на первый поезд.",a:"premier",o:["oublié","l’annonce"],ka:"მე პირველ მატარებელზე დამაგვიანდა."},
{item:"l10_oublie",t:"J’ai ___ mon sac au café.",ru:"Я {забыл|забыла} сумку в кафе.",a:"oublié",o:["premier","l’annonce"],ka:"მე ჩანთა კაფეში დამრჩა."},
{item:"l10_pascompris",t:"Je n’ai pas compris ___.",ru:"Я не {понял|поняла} объявление.",a:"l’annonce",o:["premier","oublié"],ka:"მე განცხადება ვერ გავიგე."},
{item:"l10_attendu",t:"J’ai ___ vingt minutes dehors.",ru:"Я {ждал|ждала} на улице двадцать минут.",a:"attendu",o:["premier","oublié"],ka:"მე გარეთ ოცი წუთი ვიცადე."},
{item:"l10_puis",t:"Puis j’ai ___ de l’aide.",ru:"Потом я {попросил|попросила} помощи.",a:"demandé",o:["complet","Finalement"],ka:"მე მერე დახმარება ვითხოვე."},
{item:"l10_parce",t:"J’ai pris un taxi parce que le bus était ___.",ru:"Я {взял|взяла} такси, потому что в автобусе не было мест.",a:"complet",o:["demandé","Finalement"],ka:"მე ტაქსით წავედი, რადგან ავტობუსში ადგილი აღარ იყო."},
{item:"l10_final",t:"___, j’ai retrouvé le sac.",ru:"В конце концов я {нашёл|нашла} сумку.",a:"Finalement",o:["demandé","complet"],ka:"ბოლოს ჩანთა ვიპოვე."},
{item:"l10_merci",t:"J’ai ___ la personne qui m’a {aidé|aidée}.",ru:"Я {поблагодарил|поблагодарила} человека за помощь.",a:"remercié",o:["demandé","complet"],ka:"მე იმ ადამიანს მადლობა გადავუხადე, ვინც დამეხმარა."},
{item:"l10_agreable",t:"C’était une journée ___.",ru:"Это был приятный день.",a:"agréable",o:["difficile","plaisir"],ka:"სასიამოვნო დღე იყო."},
{item:"l10_difficile",t:"C’était un peu ___ au début.",ru:"Вначале было немного трудно.",a:"difficile",o:["agréable","plaisir"],ka:"თავიდან ცოტა რთული იყო."},
{item:"l10_content",t:"Ça m’a fait ___.",ru:"Мне это было приятно.",a:"plaisir",o:["agréable","difficile"],ka:"ამან გამახარა."},
{item:"l10_prochaine",t:"La ___ fois, je partirai plus tôt.",ru:"В следующий раз я выйду пораньше.",a:"prochaine",o:["agréable","difficile"],ka:"შემდეგ ჯერზე უფრო ადრე გავალ."}
];
const SIT=[
{item:"l10_hier",sc:"Скажи по-французски: «Вчера я {поехал|поехала} на автобусе.»",a:"Hier, j’ai pris le bus.",o:["La semaine dernière, j’ai changé d’horaire.","Samedi dernier, j’ai travaillé le matin."],ex:"Так можно рассказать, что было вчера. Запомни целиком: j’ai pris le bus.",scKa:"თქვი ფრანგულად: „მე გუშინ ავტობუსით წავედი.“",exKa:"ასე შეგიძლია მოყვე, რა გააკეთე გუშინ. ერთად დაიმახსოვრე: j’ai pris le bus."},
{item:"l10_semaine",sc:"Скажи по-французски: «На прошлой неделе я {поменял|поменяла} расписание.»",a:"La semaine dernière, j’ai changé d’horaire.",o:["Hier, j’ai pris le bus.","Samedi dernier, j’ai travaillé le matin."],ex:"La semaine dernière — на прошлой неделе. J’ai changé — «я {поменял|поменяла}».",scKa:"თქვი ფრანგულად: „მე გასულ კვირას განრიგი შევცვალე.“",exKa:"La semaine dernière გასულ კვირას ნიშნავს. J’ai changé — უკვე შევცვალე."},
{item:"l10_samedi",sc:"Скажи по-французски: «В прошлую субботу я {работал|работала} утром.»",a:"Samedi dernier, j’ai travaillé le matin.",o:["Hier, j’ai pris le bus.","La semaine dernière, j’ai changé d’horaire."],ex:"Dernier après samedi signifie «прошлый».",scKa:"თქვი ფრანგულად: „მე გასულ შაბათს დილით ვიმუშავე.“",exKa:"Samedi dernier გასულ შაბათს ნიშნავს."},
{item:"l10_quand",sc:"Скажи по-французски: «Это было два дня назад.»",a:"C’était il y a deux jours.",o:["Hier, j’ai pris le bus.","La semaine dernière, j’ai changé d’horaire."],ex:"Il y a deux jours — два дня назад. Depuis deux jours — уже два дня.",scKa:"თქვი ფრანგულად: „ეს ორი დღის წინ იყო.“",exKa:"Il y a deux jours ორი დღის წინ არის, depuis deux jours კი — უკვე ორი დღეა."},
{item:"l10_achete",sc:"Скажи по-французски: «Я {купил|купила} билет через интернет.»",a:"J’ai acheté un billet en ligne.",o:["J’ai reçu un message à midi.","J’ai lu le message trop tard."],ex:"J’ai acheté un billet — так можно сказать, что покупка уже сделана.",scKa:"თქვი ფრანგულად: „მე ბილეთი ინტერნეტით ვიყიდე.“",exKa:"J’ai acheté un billet — ასე ამბობ, რომ ბილეთი უკვე იყიდე."},
{item:"l10_recu",sc:"Скажи по-французски: «Я {получил|получила} сообщение в полдень.»",a:"J’ai reçu un message à midi.",o:["J’ai acheté un billet en ligne.","J’ai lu le message trop tard."],ex:"J’ai reçu — сообщение уже пришло. À midi — в 12:00.",scKa:"თქვი ფრანგულად: „მე შუადღისას შეტყობინება მივიღე.“",exKa:"J’ai reçu ნიშნავს, რომ შეტყობინება უკვე მოვიდა. À midi — 12:00-ზე."},
{item:"l10_lu",sc:"Скажи по-французски: «Я {прочитал|прочитала} сообщение слишком поздно.»",a:"J’ai lu le message trop tard.",o:["J’ai acheté un billet en ligne.","J’ai reçu un message à midi."],ex:"J’ai lu — «я {прочитал|прочитала}». Trop tard — уже слишком поздно.",scKa:"თქვი ფრანგულად: „მე შეტყობინება ძალიან გვიან წავიკითხე.“",exKa:"J’ai lu ნიშნავს „წავიკითხე“, trop tard — „ძალიან გვიან“."},
{item:"l10_fait",sc:"Скажи по-французски: «Я {сделал|сделала} копию документа.»",a:"J’ai fait une copie du document.",o:["J’ai acheté un billet en ligne.","J’ai reçu un message à midi."],ex:"J’ai fait — «я {сделал|сделала}». Дальше назови, что именно.",scKa:"თქვი ფრანგულად: „მე საბუთის ასლი გადავიღე.“",exKa:"J’ai fait ნიშნავს „გავაკეთე“. შემდეგ თქვი, რა გააკეთე."},
{item:"l10_sortir",sc:"Скажи по-французски: «Я {вышел|вышла} около девяти.»",a:"Je suis {sorti|sortie} vers neuf heures.",o:["Je suis {allé|allée} à la gare à pied.","Je suis {arrivé|arrivée} à l’heure."],ex:"Je suis sorti и je suis sortie звучат одинаково. Мужчина напишет sorti, женщина — sortie.",scKa:"თქვი ფრანგულად: „მე ცხრა საათისთვის გავედი.“",exKa:"Je suis sorti და je suis sortie ერთნაირად ჟღერს. კაცი წერს sorti-ს, ქალი კი sortie-ს."},
{item:"l10_aller",sc:"Скажи по-французски: «Я {пошёл|пошла} на вокзал пешком.»",a:"Je suis {allé|allée} à la gare à pied.",o:["Je suis {sorti|sortie} vers neuf heures.","Je suis {arrivé|arrivée} à l’heure."],ex:"Je suis allé — «я пошёл», je suis allée — «я пошла». Звучат одинаково.",scKa:"თქვი ფრანგულად: „მე სადგურზე ფეხით წავედი.“",exKa:"Je suis allé და je suis allée ერთნაირად ჟღერს და ორივე ნიშნავს „მე წავედი“."},
{item:"l10_arrive",sc:"Скажи по-французски: «Я {пришёл|пришла} вовремя.»",a:"Je suis {arrivé|arrivée} à l’heure.",o:["Je suis {sorti|sortie} vers neuf heures.","Je suis {allé|allée} à la gare à pied."],ex:"À l’heure — вовремя. En retard — с опозданием.",scKa:"თქვი ფრანგულად: „მე დროზე მივედი.“",exKa:"À l’heure ნიშნავს „დროზე“, en retard — „დაგვიანებით“."},
{item:"l10_rentre",sc:"Скажи по-французски: «Я {вернулся|вернулась} домой до дождя.»",a:"Je suis {rentré|rentrée} avant la pluie.",o:["Je suis {sorti|sortie} vers neuf heures.","Je suis {allé|allée} à la gare à pied."],ex:"Rentrer здесь — вернуться домой. Avant la pluie — до дождя.",scKa:"თქვი ფრანგულად: „მე წვიმამდე სახლში დავბრუნდი.“",exKa:"Rentrer აქ სახლში დაბრუნებას ნიშნავს. Avant la pluie — წვიმამდე."},
{item:"l10_rate",sc:"Скажи по-французски: «Я не {успел|успела} на первый поезд.»",a:"J’ai raté le premier train.",o:["J’ai oublié mon sac au café.","Je n’ai pas compris l’annonce."],ex:"Rater le train — не успеть на поезд.",scKa:"თქვი ფრანგულად: „მე პირველ მატარებელზე დამაგვიანდა.“",exKa:"Rater le train ნიშნავს, რომ მატარებელზე ვერ მიასწარი."},
{item:"l10_oublie",sc:"Скажи по-французски: «Я {забыл|забыла} сумку в кафе.»",a:"J’ai oublié mon sac au café.",o:["J’ai raté le premier train.","Je n’ai pas compris l’annonce."],ex:"Oublier здесь значит оставить вещь и уйти.",scKa:"თქვი ფრანგულად: „მე ჩანთა კაფეში დამრჩა.“",exKa:"Oublier აქ ნიშნავს, რომ ნივთი დაგრჩა და იქიდან წამოხვედი."},
{item:"l10_pascompris",sc:"Скажи по-французски: «Я не {понял|поняла} объявление.»",a:"Je n’ai pas compris l’annonce.",o:["J’ai raté le premier train.","J’ai oublié mon sac au café."],ex:"L’annonce здесь — сообщение по громкой связи.",scKa:"თქვი ფრანგულად: „მე განცხადება ვერ გავიგე.“",exKa:"L’annonce აქ დინამიკით გადაცემულ შეტყობინებას ნიშნავს."},
{item:"l10_attendu",sc:"Скажи по-французски: «Я {ждал|ждала} на улице двадцать минут.»",a:"J’ai attendu vingt minutes dehors.",o:["J’ai raté le premier train.","J’ai oublié mon sac au café."],ex:"Dehors — снаружи, на улице. Vingt minutes — столько времени пришлось ждать.",scKa:"თქვი ფრანგულად: „მე გარეთ ოცი წუთი ვიცადე.“",exKa:"Dehors ნიშნავს „გარეთ“. Vingt minutes გვეუბნება, რამდენ ხანს მოგიწია ლოდინი."},
{item:"l10_puis",sc:"Скажи по-французски: «Потом я {попросил|попросила} помощи.»",a:"Puis j’ai demandé de l’aide.",o:["J’ai pris un taxi parce que le bus était complet.","Finalement, j’ai retrouvé le sac."],ex:"Puis — «потом». Так можно начать рассказ о том, что случилось дальше.",scKa:"თქვი ფრანგულად: „მე მერე დახმარება ვითხოვე.“",exKa:"Puis ნიშნავს „მერე“. ამ სიტყვით შეგიძლია დაიწყო იმის მოყოლა, რა მოხდა შემდეგ."},
{item:"l10_parce",sc:"Скажи по-французски: «Я {взял|взяла} такси, потому что в автобусе не было мест.»",a:"J’ai pris un taxi parce que le bus était complet.",o:["Puis j’ai demandé de l’aide.","Finalement, j’ai retrouvé le sac."],ex:"Parce que — «потому что». Дальше скажи, почему так вышло.",scKa:"თქვი ფრანგულად: „მე ტაქსით წავედი, რადგან ავტობუსში ადგილი აღარ იყო.“",exKa:"Parce que ნიშნავს „რადგან“. შემდეგ თქვი მიზეზი."},
{item:"l10_final",sc:"Скажи по-французски: «В конце концов я {нашёл|нашла} сумку.»",a:"Finalement, j’ai retrouvé le sac.",o:["Puis j’ai demandé de l’aide.","J’ai pris un taxi parce que le bus était complet."],ex:"Retrouver — найти то, что было потеряно.",scKa:"თქვი ფრანგულად: „ბოლოს ჩანთა ვიპოვე.“",exKa:"Retrouver ნიშნავს იმის პოვნას, რაც დაკარგული იყო."},
{item:"l10_merci",sc:"Скажи по-французски: «Я {поблагодарил|поблагодарила} человека за помощь.»",a:"J’ai remercié la personne qui m’a {aidé|aidée}.",o:["Puis j’ai demandé de l’aide.","J’ai pris un taxi parce que le bus était complet."],ex:"Remercier — сказать спасибо. Aidé — здесь помог мне.",scKa:"თქვი ფრანგულად: „მე იმ ადამიანს მადლობა გადავუხადე, ვინც დამეხმარა.“",exKa:"Remercier მადლობის თქმას ნიშნავს. Aidé აქ ნიშნავს, რომ დამეხმარა."},
{item:"l10_agreable",sc:"Скажи по-французски: «Это был приятный день.»",a:"C’était une journée agréable.",o:["C’était un peu difficile au début.","Ça m’a fait plaisir."],ex:"C’était помогает сказать, каким был день.",scKa:"თქვი ფრანგულად: „სასიამოვნო დღე იყო.“",exKa:"C’était-ით ამბობ, როგორი იყო დღე."},
{item:"l10_difficile",sc:"Скажи по-французски: «Вначале было немного трудно.»",a:"C’était un peu difficile au début.",o:["C’était une journée agréable.","Ça m’a fait plaisir."],ex:"Au début — в начале, au départ.",scKa:"თქვი ფრანგულად: „თავიდან ცოტა რთული იყო.“",exKa:"Au début თავიდან, დასაწყისში ნიშნავს."},
{item:"l10_content",sc:"Скажи по-французски: «Мне это было приятно.»",a:"Ça m’a fait plaisir.",o:["C’était une journée agréable.","C’était un peu difficile au début."],ex:"Фраза целиком: Ça m’a fait plaisir — «это меня порадовало».",scKa:"თქვი ფრანგულად: „ამან გამახარა.“",exKa:"მთლიანად დაიმახსოვრე: Ça m’a fait plaisir — „ამან გამახარა“."},
{item:"l10_prochaine",sc:"Скажи по-французски: «В следующий раз я выйду пораньше.»",a:"La prochaine fois, je partirai plus tôt.",o:["C’était une journée agréable.","C’était un peu difficile au début."],ex:"La prochaine fois — в следующий раз. Plus tôt — раньше.",scKa:"თქვი ფრანგულად: „შემდეგ ჯერზე უფრო ადრე გავალ.“",exKa:"La prochaine fois შემდეგ ჯერზე ნიშნავს, plus tôt — უფრო ადრე."}
];
const TYPE=[
{item:"l10_hier",fr:"Hier, j’ai pris le bus.",ph:"йэр жэ при лё бюс",ru:"Вчера я {поехал|поехала} на автобусе.",ka:"მე გუშინ ავტობუსით წავედი."},
{item:"l10_semaine",fr:"La semaine dernière, j’ai changé d’horaire.",ph:"ла сёмэн дэрньэр жэ шанжэ до́рэр",ru:"На прошлой неделе я {поменял|поменяла} расписание.",ka:"მე გასულ კვირას განრიგი შევცვალე."},
{item:"l10_samedi",fr:"Samedi dernier, j’ai travaillé le matin.",ph:"самди дэрнье жэ травайе лё матэн",ru:"В прошлую субботу я {работал|работала} утром.",ka:"მე გასულ შაბათს დილით ვიმუშავე."},
{item:"l10_quand",fr:"C’était il y a deux jours.",ph:"сэтэ иль я дё жур",ru:"Это было два дня назад.",ka:"ეს ორი დღის წინ იყო."},
{item:"l10_achete",fr:"J’ai acheté un billet en ligne.",ph:"жэ аштэ эн бийэ ан линь",ru:"Я {купил|купила} билет через интернет.",ka:"მე ბილეთი ინტერნეტით ვიყიდე."},
{item:"l10_recu",fr:"J’ai reçu un message à midi.",ph:"жэ рёсю эн мэсаж а миди",ru:"Я {получил|получила} сообщение в полдень.",ka:"მე შუადღისას შეტყობინება მივიღე."},
{item:"l10_lu",fr:"J’ai lu le message trop tard.",ph:"жэ лю лё мэсаж тро тар",ru:"Я {прочитал|прочитала} сообщение слишком поздно.",ka:"მე შეტყობინება ძალიან გვიან წავიკითხე."},
{item:"l10_fait",fr:"J’ai fait une copie du document.",ph:"жэ фэ юн копи дю докюман",ru:"Я {сделал|сделала} копию документа.",ka:"მე საბუთის ასლი გადავიღე."},
{item:"l10_sortir",fr:"Je suis {sorti|sortie} vers neuf heures.",ph:"жё сюи сорти вэр нё вёр",ru:"Я {вышел|вышла} около девяти.",ka:"მე ცხრა საათისთვის გავედი."},
{item:"l10_aller",fr:"Je suis {allé|allée} à la gare à pied.",ph:"жё сюи залэ а ла гар а пье",ru:"Я {пошёл|пошла} на вокзал пешком.",ka:"მე სადგურზე ფეხით წავედი."},
{item:"l10_arrive",fr:"Je suis {arrivé|arrivée} à l’heure.",ph:"жё сюи заривэ а лёр",ru:"Я {пришёл|пришла} вовремя.",ka:"მე დროზე მივედი."},
{item:"l10_rentre",fr:"Je suis {rentré|rentrée} avant la pluie.",ph:"жё сюи рантрэ аван ла плюи",ru:"Я {вернулся|вернулась} домой до дождя.",ka:"მე წვიმამდე სახლში დავბრუნდი."},
{item:"l10_rate",fr:"J’ai raté le premier train.",ph:"жэ ратэ лё прёмье трэн",ru:"Я не {успел|успела} на первый поезд.",ka:"მე პირველ მატარებელზე დამაგვიანდა."},
{item:"l10_oublie",fr:"J’ai oublié mon sac au café.",ph:"жэ ублиэ мон сак о кафэ",ru:"Я {забыл|забыла} сумку в кафе.",ka:"მე ჩანთა კაფეში დამრჩა."},
{item:"l10_pascompris",fr:"Je n’ai pas compris l’annonce.",ph:"жё нэ па компри ланонс",ru:"Я не {понял|поняла} объявление.",ka:"მე განცხადება ვერ გავიგე."},
{item:"l10_attendu",fr:"J’ai attendu vingt minutes dehors.",ph:"жэ атандю вэн минют дёор",ru:"Я {ждал|ждала} на улице двадцать минут.",ka:"მე გარეთ ოცი წუთი ვიცადე."},
{item:"l10_puis",fr:"Puis j’ai demandé de l’aide.",ph:"пюи жэ дёмандэ дё лэд",ru:"Потом я {попросил|попросила} помощи.",ka:"მე მერე დახმარება ვითხოვე."},
{item:"l10_parce",fr:"J’ai pris un taxi parce que le bus était complet.",ph:"жэ при эн такси парс кё лё бюс этэ комплэ",ru:"Я {взял|взяла} такси, потому что в автобусе не было мест.",ka:"მე ტაქსით წავედი, რადგან ავტობუსში ადგილი აღარ იყო."},
{item:"l10_final",fr:"Finalement, j’ai retrouvé le sac.",ph:"финальман жэ рётрувэ лё сак",ru:"В конце концов я {нашёл|нашла} сумку.",ka:"ბოლოს ჩანთა ვიპოვე."},
{item:"l10_merci",fr:"J’ai remercié la personne qui m’a {aidé|aidée}.",ph:"жэ рёмэрсье ла пэрсон ки ма эдэ",ru:"Я {поблагодарил|поблагодарила} человека за помощь.",ka:"მე იმ ადამიანს მადლობა გადავუხადე, ვინც დამეხმარა."},
{item:"l10_agreable",fr:"C’était une journée agréable.",ph:"сэтэ юн журнэ агрэабль",ru:"Это был приятный день.",ka:"სასიამოვნო დღე იყო."},
{item:"l10_difficile",fr:"C’était un peu difficile au début.",ph:"сэтэ эн пё дифисиль о дэбю",ru:"Вначале было немного трудно.",ka:"თავიდან ცოტა რთული იყო."},
{item:"l10_content",fr:"Ça m’a fait plaisir.",ph:"са ма фэ плэзир",ru:"Мне это было приятно.",ka:"ამან გამახარა."},
{item:"l10_prochaine",fr:"La prochaine fois, je partirai plus tôt.",ph:"ла прошэн фуа жё партирэ плю то",ru:"В следующий раз я выйду пораньше.",ka:"შემდეგ ჯერზე უფრო ადრე გავალ."}
];
const DIAL=[
{w:"Maud",fr:"Hier, j’ai oublié mon sac au café.",ru:"Вчера я забыла сумку в кафе.",p:1.17,ka:"გუშინ ჩანთა კაფეში დამრჩა."},
{w:"Idriss",fr:"Qu’est-ce que tu as fait ?",ru:"Что ты сделала?",p:0.85,ka:"რა გააკეთე მერე?"},
{w:"Maud",fr:"J’ai appelé le café. La serveuse a trouvé le sac sous ma chaise.",ru:"Я позвонила в кафе. Официантка нашла сумку под моим стулом.",p:1.17,ka:"კაფეში დავრეკე. მიმტანმა ჩანთა ჩემი სკამის ქვეშ იპოვა."},
{w:"Idriss",fr:"Tu as pu le reprendre ?",ru:"Ты смогла её забрать?",p:0.85,ka:"მოახერხე ჩანთის წამოღება?"},
{w:"Maud",fr:"Oui, je suis retournée au café. J’ai remercié la serveuse.",ru:"Да, я вернулась в кафе. Я поблагодарила официантку.",p:1.17,ka:"დიახ, კაფეში დავბრუნდი და მიმტანს მადლობა გადავუხადე."}
];
const DQ=[
{q:"Где осталась сумка?",a:"В кафе",o:["В автобусе","На вокзале"],qKa:"ჩანთა სად დარჩა?",aKa:"კაფეში",oKa:["ავტობუსში","სადგურზე"]},
{q:"Кто нашёл сумку?",a:"Официантка",o:["Друг","Водитель"],qKa:"ვინ იპოვა ჩანთა?",aKa:"მიმტანმა",oKa:["მეგობარმა","მძღოლმა"]},
{q:"Где именно была сумка?",a:"Под стулом",o:["На столе","У окна"],qKa:"ზუსტად სად იყო ჩანთა?",aKa:"სკამის ქვეშ",oKa:["მაგიდაზე","ფანჯარასთან"]}
];
const OQ=[
{q:"Qu’est-ce que vous avez fait hier ?",item:"l10_hier",ru:"Что вы сделали вчера?",a:"J’ai pris le bus et je suis {allé|allée} à la gare.",ka:"გუშინ რა გააკეთეთ?"},
{q:"Pourquoi avez-vous pris le bus ?",item:"l10_rate",ru:"Почему вы сели на автобус?",a:"J’ai raté le premier train.",ka:"ავტობუსში რატომ ჩაჯექით?"},
{q:"Qu’est-ce qui s’est passé à la fin ?",item:"l10_final",ru:"Чем всё закончилось?",a:"J’ai retrouvé le sac et j’ai remercié la serveuse.",ka:"ბოლოს რა მოხდა?"}
];
const RULES=[
{n:1,ru:"Назвать время события",ka:"როდის მოხდა ამბავი",html:()=>"<p>"+esc(T("Когда рассказываешь о поездке, скажи Hier, j’ai pris le bus. Запомни целиком: j’ai pris le bus.","ავტობუსით მგზავრობაზე რომ მოყვე, თქვი Hier, j’ai pris le bus. ერთად დაიმახსოვრე: j’ai pris le bus."))+"</p>"+exl("Hier, j’ai pris le bus.",T("Вчера я {поехал|поехала} на автобусе.","მე გუშინ ავტობუსით წავედი."))+exl("La semaine dernière, j’ai changé d’horaire.",T("На прошлой неделе я {поменял|поменяла} расписание.","მე გასულ კვირას განრიგი შევცვალე."))},
{n:2,ru:"Что было сделано",ka:"რა გაკეთდა",html:()=>"<p>"+esc(T("J’ai acheté un billet — так можно рассказать о покупке билета.","J’ai acheté un billet — ასე შეგიძლია თქვა, რომ ბილეთი უკვე იყიდე."))+"</p>"+exl("J’ai acheté un billet en ligne.",T("Я {купил|купила} билет через интернет.","მე ბილეთი ინტერნეტით ვიყიდე."))+exl("J’ai reçu un message à midi.",T("Я {получил|получила} сообщение в полдень.","მე შუადღისას შეტყობინება მივიღე."))},
{n:3,ru:"Поехать и вернуться",ka:"წასვლა და დაბრუნება",html:()=>"<p>"+esc(T("На слух Je suis sorti и Je suis sortie звучат одинаково. Мужчина напишет sorti, женщина — sortie.","Je suis sorti და Je suis sortie ერთნაირად ჟღერს. კაცი წერს sorti-ს, ქალი კი sortie-ს."))+"</p>"+exl("Je suis {sorti|sortie} vers neuf heures.",T("Я {вышел|вышла} около девяти.","მე ცხრა საათისთვის გავედი."))+exl("Je suis {allé|allée} à la gare à pied.",T("Я {пошёл|пошла} на вокзал пешком.","მე სადგურზე ფეხით წავედი."))},
{n:4,ru:"Объяснить, что пошло не так",ka:"თქვი, რა პრობლემა შეგექმნა",html:()=>"<p>"+esc(T("Rater le train — не успеть на поезд.","Rater le train ნიშნავს, რომ მატარებელზე ვერ მიასწარი."))+"</p>"+exl("J’ai raté le premier train.",T("Я не {успел|успела} на первый поезд.","მე პირველ მატარებელზე დამაგვიანდა."))+exl("J’ai oublié mon sac au café.",T("Я {забыл|забыла} сумку в кафе.","მე ჩანთა კაფეში დამრჩა."))},
{n:5,ru:"Рассказать продолжение",ka:"გაგრძელების მოყოლა",html:()=>"<p>"+esc(T("Puis — «потом». Так можно начать рассказ о том, что случилось дальше.","Puis ნიშნავს „მერე“. ამ სიტყვით შეგიძლია დაიწყო იმის მოყოლა, რა მოხდა შემდეგ."))+"</p>"+exl("Puis j’ai demandé de l’aide.",T("Потом я {попросил|попросила} помощи.","მე მერე დახმარება ვითხოვე."))+exl("J’ai pris un taxi parce que le bus était complet.",T("Я {взял|взяла} такси, потому что в автобусе не было мест.","მე ტაქსით წავედი, რადგან ავტობუსში ადგილი აღარ იყო."))},
{n:6,ru:"Поделиться впечатлением",ka:"შთაბეჭდილების გაზიარება",html:()=>"<p>"+esc(T("C’était помогает сказать, каким был день.","C’était-ით ამბობ, როგორი იყო დღე."))+"</p>"+exl("C’était une journée agréable.",T("Это был приятный день.","სასიამოვნო დღე იყო."))+exl("C’était un peu difficile au début.",T("Вначале было немного трудно.","თავიდან ცოტა რთული იყო."))}
];
const RULE_FOR={l10_hier:1,l10_achete:2,l10_sortir:3,l10_rate:4,l10_puis:5,l10_agreable:6};
(window.LESSONS=window.LESSONS||[]).push({n:10,fr:"Raconter ce qui s’est passé",ru:"Рассказать, что произошло",ka:"მოყევი, რა მოხდა",
med:{kind:"SMS",fr:["Hier, j’ai oublié mon sac au café.","Finalement, j’ai retrouvé le sac !","Je suis arrivée à l’heure au rendez-vous.","Nina"],items:["l10_oublie","l10_final"],pts:[{ru:"Вчера Нина забыла сумку в кафе.",ka:"გუშინ ნინას ჩანთა კაფეში დარჩა."},{ru:"В конце концов она нашла сумку.",ka:"ბოლოს ჩანთა იპოვა."},{ru:"На встречу она пришла вовремя.",ka:"შეხვედრაზე დროულად მივიდა."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l10_hier","l10_rate","l10_final"],dq:DQ,about:["Samedi dernier, j’ai oublié mon sac au café.","Puis j’ai appelé le café. La serveuse a trouvé le sac sous ma chaise.","Je suis {revenu|revenue} le soir. J’ai remercié la serveuse.","Ça m’a fait plaisir."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Нашлась сумка",ka:"ჩანთა იპოვეს",scene:"Послушай, где была сумка и кто помог.",sceneKa:"მოუსმინე და გაიგე, სად იყო ჩანთა და ვინ დაეხმარა."},place:"Расскажи о происшествии: когда, где, что произошло, кто помог и чем кончилось.",placeKa:"მოუყევი, როდის და სად მოხდა ამბავი, რა მოხდა, ვინ დაგეხმარა და როგორ დასრულდა.",frame:["Samedi dernier, j’ai …","Puis j’ai … Quelqu’un a …","Finalement, … J’ai …","J’ai trouvé la journée …"],
packs:[
[
{fr:"hier soir",ru:"вчера вечером",ka:"გუშინ საღამოს"},
{fr:"avant-hier",ru:"позавчера",ka:"გუშინწინ"},
{fr:"la semaine dernière",ru:"на прошлой неделе",ka:"გასულ კვირას"},
{fr:"au début",ru:"вначале",ka:"თავიდან"},
{fr:"ensuite",ru:"потом",ka:"მერე"},
{fr:"aussitôt",ru:"сразу же",ka:"მაშინვე"},
{fr:"pendant une heure",ru:"в течение часа",ka:"ერთი საათის განმავლობაში"},
{fr:"au bout d’une heure",ru:"через час",ka:"ერთი საათის შემდეგ"},
{fr:"finalement",ru:"в конце концов",ka:"ბოლოს"},
{fr:"la prochaine fois",ru:"в следующий раз",ka:"შემდეგ ჯერზე"}
],
[
{fr:"un oubli",ru:"случай, когда о чём-то забыли",ka:"როცა რამე დაგავიწყდა"},
{fr:"une erreur",ru:"ошибка",ka:"შეცდომა"},
{fr:"une surprise",ru:"неожиданность",ka:"მოულოდნელი ამბავი"},
{fr:"une rencontre",ru:"встреча",ka:"შეხვედრა"},
{fr:"une solution",ru:"решение",ka:"გამოსავალი"},
{fr:"un coup de main",ru:"помощь",ka:"დახმარება"},
{fr:"une bonne nouvelle",ru:"хорошая новость",ka:"კარგი ამბავი"},
{fr:"un soulagement",ru:"облегчение",ka:"შვება"},
{fr:"une déception",ru:"разочарование",ka:"იმედგაცრუება"},
{fr:"un souvenir",ru:"воспоминание",ka:"მოგონება"}
]
]});
})();
