/* Lesson 7: Les transports et les itinéraires. Keep phrase ids permanent. See docs/lessons/lesson-07.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Найти остановку",fr:"Trouver le bon arrêt",ka:"სწორი გაჩერების პოვნა"},
{id:2,ru:"Спросить дорогу",fr:"Demander le chemin",ka:"გზის კითხვა"},
{id:3,ru:"Сориентироваться",fr:"Se repérer",ka:"ორიენტირება"},
{id:4,ru:"Оплатить поездку",fr:"Acheter le trajet",ka:"მგზავრობის გადახდა"},
{id:5,ru:"Сбой в пути",fr:"Un trajet perturbé",ka:"შეფერხება გზაზე"},
{id:6,ru:"Выбрать другой путь",fr:"Choisir un autre trajet",ka:"სხვა გზის არჩევა"}
];
const ITEMS=[
{id:"l7_arret",b:1,fr:"Où est l’arrêt du bus pour le centre ?",ph:"у э ларэ дю бюс пур лё сантр",ru:"Где остановка автобуса, который идёт в центр?",ka:"სად არის ცენტრისკენ მიმავალი ავტობუსის გაჩერება?",note:"Pour le centre — «до центра». Назови, куда едешь.",noteKa:"Pour le centre ნიშნავს „ცენტრისკენ“. თქვი, სად მიდიხარ.",tiles:["Où","est","l’arrêt","du","bus","pour","le","centre ?"]},
{id:"l7_prochain",b:1,fr:"Le prochain bus arrive dans cinq minutes.",ph:"лё прошэн бюс арив дан сэнк минют",ru:"Следующий автобус будет через пять минут.",ka:"შემდეგი ავტობუსი ხუთ წუთში მოვა.",note:"Dans cinq minutes — через пять минут, отсчёт начинается сейчас.",noteKa:"Dans cinq minutes ნიშნავს „ხუთ წუთში“: ხუთი წუთი ამ მომენტიდან უნდა დაითვალო.",tiles:["Le","prochain","bus","arrive","dans","cinq","minutes."]},
{id:"l7_ligne",b:1,fr:"Prenez la ligne quatre.",ph:"прёнэ ла линь катр",ru:"Садитесь на маршрут номер четыре.",ka:"მეოთხე ხაზის ავტობუსით წადით.",note:"La ligne — маршрут, а здесь у него номер четыре.",noteKa:"La ligne მარშრუტის ხაზია. აქ მისი ნომერია ოთხი.",tiles:["Prenez","la","ligne","quatre."]},
{id:"l7_descends",b:1,fr:"Je descends au prochain arrêt.",ph:"жё дэсан о прошэн нарэ",ru:"Я выхожу на следующей остановке.",ka:"შემდეგ გაჩერებაზე ჩამოვალ.",note:"Descendre du bus — выйти из автобуса.",noteKa:"Descendre du bus ნიშნავს ავტობუსიდან ჩამოსვლას.",tiles:["Je","descends","au","prochain","arrêt."]},
{id:"l7_aller",b:2,fr:"Comment aller à la gare ?",ph:"коман алэ а ла гар",ru:"Как пройти на вокзал?",ka:"სადგურზე როგორ მივიდე?",note:"Comment aller à… ? — «как добраться до…?».",noteKa:"Comment aller à… ? ნიშნავს „როგორ მივიდე …-ზე?“.",tiles:["Comment","aller","à","la","gare ?"]},
{id:"l7_toutdroit",b:2,fr:"Continuez tout droit.",ph:"континюэ ту друа",ru:"Идите прямо.",ka:"პირდაპირ გააგრძელეთ გზა.",note:"Tout droit — прямо. À droite — направо.",noteKa:"Tout droit პირდაპირაა, à droite — მარჯვნივ.",tiles:["Continuez","tout","droit."]},
{id:"l7_tournez",b:2,fr:"Tournez à gauche au feu.",ph:"турнэ а гош о фё",ru:"На светофоре поверните налево.",ka:"შუქნიშანთან მარცხნივ შეუხვიეთ.",note:"Au feu здесь «у светофора». À gauche — налево.",noteKa:"Au feu აქ ნიშნავს „შუქნიშანთან“, à gauche — „მარცხნივ“.",tiles:["Tournez","à","gauche","au","feu."]},
{id:"l7_traversez",b:2,fr:"Traversez la rue devant la boulangerie.",ph:"травэрсэ ла рю дёван ла буланжри",ru:"Перейдите улицу перед булочной.",ka:"საცხობის წინ გადაკვეთეთ ქუჩა.",note:"Traverser la rue — перейти на другую сторону.",noteKa:"Traverser la rue ქუჩის მეორე მხარეს გადასვლაა.",tiles:["Traversez","la","rue","devant","la","boulangerie."]},
{id:"l7_face",b:3,fr:"L’arrêt est en face de la poste.",ph:"ларэ э тан фас дё ла пост",ru:"Остановка напротив почты.",ka:"გაჩერება ფოსტის მოპირდაპირე მხარესაა.",note:"En face de — точно напротив, через улицу или площадку.",noteKa:"En face de ნიშნავს „პირდაპირ მოპირდაპირე მხარეს“, მაგალითად, ქუჩის ან მოედნის გადაღმა.",tiles:["L’arrêt","est","en","face","de","la","poste."]},
{id:"l7_entre",b:3,fr:"La station est entre la mairie et la poste.",ph:"ла стасьон э тантр ла мэри э ла пост",ru:"Станция между мэрией и почтой.",ka:"სადგური მერიასა და ფოსტას შორისაა.",note:"Entre A et B — между A и B.",noteKa:"Entre A et B ნიშნავს „A-სა და B-ს შორის“.",tiles:["La","station","est","entre","la","mairie","et","la","poste."]},
{id:"l7_loin",b:3,fr:"C’est loin à pied ?",ph:"сэ луэн а пье",ru:"Пешком далеко?",ka:"ფეხით შორია?",note:"À pied — пешком, en bus — на автобусе.",noteKa:"À pied ფეხითაა, en bus — ავტობუსით.",tiles:["C’est","loin","à","pied ?"]},
{id:"l7_minutes",b:3,fr:"C’est à dix minutes d’ici.",ph:"сэ та ди минют дисси",ru:"Отсюда десять минут.",ka:"აქედან ათი წუთის სავალია.",note:"D’ici — отсюда. Здесь говорят о времени в пути.",noteKa:"D’ici აქედან ნიშნავს. აქ მგზავრობის დროზეა საუბარი.",tiles:["C’est","à","dix","minutes","d’ici."]},
{id:"l7_ticket",b:4,fr:"Je voudrais un aller-retour.",ph:"жё вудрэ эн налэ-рётур",ru:"Мне билет туда и обратно.",ka:"ერთი ორმხრივი ბილეთი მინდა.",note:"Aller-retour — туда и обратно. Aller simple — только туда.",noteKa:"Aller-retour წასასვლელად და დასაბრუნებლად არის. Aller simple მხოლოდ წასასვლელადაა.",tiles:["Je","voudrais","un","aller-retour."]},
{id:"l7_valider",b:4,fr:"Où faut-il valider le ticket ?",ph:"у фо-тиль валидэ лё тикэ",ru:"Где нужно отметить билет?",ka:"სად უნდა გავატარო ბილეთი?",note:"Valider — отметь билет в автомате, как показано рядом с ним.",noteKa:"Valider ნიშნავს ბილეთის აპარატში დაფიქსირებას. ნახე, რა არის ნაჩვენები აპარატთან.",tiles:["Où","faut-il","valider","le","ticket ?"]},
{id:"l7_automate",b:4,fr:"Le distributeur ne marche pas.",ph:"лё дистрибютёр нё марш па",ru:"Автомат не работает.",ka:"ბილეთების აპარატი არ მუშაობს.",note:"Ne marche pas здесь «не работает».",noteKa:"Ne marche pas აქ ნიშნავს „არ მუშაობს“.",tiles:["Le","distributeur","ne","marche","pas."]},
{id:"l7_correspondance",b:4,fr:"Il y a une correspondance à Lyon.",ph:"иль я юн корэспонданс а льон",ru:"В Лионе нужно пересесть.",ka:"ლიონში სხვა ტრანსპორტზე უნდა გადაჯდე.",note:"Une correspondance — пересадка с одного транспорта на другой.",noteKa:"Une correspondance ერთი ტრანსპორტიდან მეორეზე გადაჯდომაა.",tiles:["Il","y","a","une","correspondance","à","Lyon."]},
{id:"l7_supprime",b:5,fr:"Ce départ est supprimé.",ph:"сё дэпар э сюпримэ",ru:"Этот рейс отменён.",ka:"ეს რეისი გაუქმდა.",note:"Supprimé — рейса не будет. En retard — будет позже.",noteKa:"Supprimé ნიშნავს, რომ რეისი აღარ იქნება, en retard — რომ დააგვიანებს.",tiles:["Ce","départ","est","supprimé."]},
{id:"l7_voie",b:5,fr:"Le quai a changé.",ph:"лё кэ а шанжэ",ru:"Поезд будет у другой платформы.",ka:"ბაქანი შეიცვალა.",note:"Le quai — платформа, на которой ждут.",noteKa:"Le quai ბაქანია, სადაც მატარებელს ელოდები.",tiles:["Le","quai","a","changé."]},
{id:"l7_remplace",b:5,fr:"Un bus remplace le train.",ph:"эн бюс рампляс лё трэн",ru:"Вместо поезда идёт автобус.",ka:"მატარებლის ნაცვლად ავტობუსი მიდის.",note:"Remplace: один транспорт идёт вместо другого.",noteKa:"Remplace ნიშნავს, რომ ერთი ტრანსპორტი მეორეს ცვლის.",tiles:["Un","bus","remplace","le","train."]},
{id:"l7_attendre",b:5,fr:"Combien de temps faut-il attendre ?",ph:"комбьен дё тан фо-тиль атандр",ru:"Сколько времени ждать?",ka:"რამდენ ხანს უნდა დაველოდო?",note:"Combien de temps ? — «сколько времени?».",noteKa:"Combien de temps ? ნიშნავს „რამდენ ხანს?“.",tiles:["Combien","de","temps","faut-il","attendre ?"]},
{id:"l7_autre",b:6,fr:"Je peux passer par le centre.",ph:"жё пё пасэ пар лё сантр",ru:"Я могу поехать через центр.",ka:"შემიძლია ცენტრის გავლით წავიდე.",note:"Passer par… — ехать или идти через место.",noteKa:"Passer par… ნიშნავს რომელიმე ადგილის გავლით წასვლას.",tiles:["Je","peux","passer","par","le","centre."]},
{id:"l7_mieux",b:6,fr:"Le tram est plus rapide.",ph:"лё трам э плю рапид",ru:"Трамвай быстрее.",ka:"ტრამვაი უფრო სწრაფია.",note:"Plus rapide — быстрее. Moins rapide — медленнее.",noteKa:"Plus rapide უფრო სწრაფია, moins rapide — უფრო ნელი.",tiles:["Le","tram","est","plus","rapide."]},
{id:"l7_plan",b:6,fr:"Montrez-moi sur le plan, s’il vous plaît.",ph:"монтрэ-муа сюр лё план силь ву плэ",ru:"Покажите на карте, пожалуйста.",ka:"რუკაზე მაჩვენეთ, თუ შეიძლება.",note:"Sur le plan — на схеме или карте этого места.",noteKa:"Sur le plan ნიშნავს ამ ადგილის სქემაზე ან რუკაზე.",tiles:["Montrez-moi","sur","le","plan,","s’il","vous","plaît."]},
{id:"l7_confirme",b:6,fr:"Je prends donc le bus devant la gare.",ph:"жё пран донк лё бюс дёван ла гар",ru:"Значит, я сяду на автобус перед вокзалом.",ka:"მაშინ ავტობუსში სადგურის წინ ჩავჯდები.",note:"Donc помогает повторить, какой вариант ты {выбрал|выбрала}.",noteKa:"Donc-ით აჯამებ, რომელი ვარიანტი აირჩიე.",tiles:["Je","prends","donc","le","bus","devant","la","gare."]}
];
const GAPS=[
{item:"l7_arret",t:"Où est ___ du bus pour le centre ?",ru:"Где остановка автобуса, который идёт в центр?",a:"l’arrêt",o:["prochain","Prenez"],ka:"სად არის ცენტრისკენ მიმავალი ავტობუსის გაჩერება?"},
{item:"l7_prochain",t:"Le ___ bus arrive dans cinq minutes.",ru:"Следующий автобус будет через пять минут.",a:"prochain",o:["l’arrêt","Prenez"],ka:"შემდეგი ავტობუსი ხუთ წუთში მოვა."},
{item:"l7_ligne",t:"___ la ligne quatre.",ru:"Садитесь на маршрут номер четыре.",a:"Prenez",o:["l’arrêt","prochain"],ka:"მეოთხე ხაზის ავტობუსით წადით."},
{item:"l7_descends",t:"Je ___ au prochain arrêt.",ru:"Я выхожу на следующей остановке.",a:"descends",o:["l’arrêt","prochain"],ka:"შემდეგ გაჩერებაზე ჩამოვალ."},
{item:"l7_aller",t:"___ aller à la gare ?",ru:"Как пройти на вокзал?",a:"Comment",o:["Continuez","Tournez"],ka:"სადგურზე როგორ მივიდე?"},
{item:"l7_toutdroit",t:"___ tout droit.",ru:"Идите прямо.",a:"Continuez",o:["Comment","Tournez"],ka:"პირდაპირ გააგრძელეთ გზა."},
{item:"l7_tournez",t:"___ à gauche au feu.",ru:"На светофоре поверните налево.",a:"Tournez",o:["Comment","Continuez"],ka:"შუქნიშანთან მარცხნივ შეუხვიეთ."},
{item:"l7_traversez",t:"Traversez la rue devant la ___.",ru:"Перейдите улицу перед булочной.",a:"boulangerie",o:["Comment","Continuez"],ka:"საცხობის წინ გადაკვეთეთ ქუჩა."},
{item:"l7_face",t:"___ est en face de la poste.",ru:"Остановка напротив почты.",a:"L’arrêt",o:["station","C’est"],ka:"გაჩერება ფოსტის მოპირდაპირე მხარესაა."},
{item:"l7_entre",t:"La ___ est entre la mairie et la poste.",ru:"Станция между мэрией и почтой.",a:"station",o:["L’arrêt","C’est"],ka:"სადგური მერიასა და ფოსტას შორისაა."},
{item:"l7_loin",t:"___ loin à pied ?",ru:"Пешком далеко?",a:"C’est",o:["L’arrêt","station"],ka:"ფეხით შორია?"},
{item:"l7_minutes",t:"C’est à dix ___ d’ici.",ru:"Отсюда десять минут.",a:"minutes",o:["L’arrêt","station"],ka:"აქედან ათი წუთის სავალია."},
{item:"l7_ticket",t:"Je voudrais un ___.",ru:"Мне билет туда и обратно.",a:"aller-retour",o:["faut-il","distributeur"],ka:"ერთი ორმხრივი ბილეთი მინდა."},
{item:"l7_valider",t:"Où ___ valider le ticket ?",ru:"Где нужно отметить билет?",a:"faut-il",o:["aller-retour","distributeur"],ka:"სად უნდა გავატარო ბილეთი?"},
{item:"l7_automate",t:"Le ___ ne marche pas.",ru:"Автомат не работает.",a:"distributeur",o:["aller-retour","faut-il"],ka:"ბილეთების აპარატი არ მუშაობს."},
{item:"l7_correspondance",t:"Il y a une ___ à Lyon.",ru:"В Лионе нужно пересесть.",a:"correspondance",o:["aller-retour","faut-il"],ka:"ლიონში სხვა ტრანსპორტზე უნდა გადაჯდე."},
{item:"l7_supprime",t:"Ce départ est ___.",ru:"Этот рейс отменён.",a:"supprimé",o:["changé","remplace"],ka:"ეს რეისი გაუქმდა."},
{item:"l7_voie",t:"Le quai a ___.",ru:"Поезд будет у другой платформы.",a:"changé",o:["supprimé","remplace"],ka:"ბაქანი შეიცვალა."},
{item:"l7_remplace",t:"Un bus ___ le train.",ru:"Вместо поезда идёт автобус.",a:"remplace",o:["supprimé","changé"],ka:"მატარებლის ნაცვლად ავტობუსი მიდის."},
{item:"l7_attendre",t:"Combien de temps faut-il ___ ?",ru:"Сколько времени ждать?",a:"attendre",o:["supprimé","changé"],ka:"რამდენ ხანს უნდა დაველოდო?"},
{item:"l7_autre",t:"Je peux ___ par le centre.",ru:"Я могу поехать через центр.",a:"passer",o:["rapide","Montrez-moi"],ka:"შემიძლია ცენტრის გავლით წავიდე."},
{item:"l7_mieux",t:"Le tram est plus ___.",ru:"Трамвай быстрее.",a:"rapide",o:["passer","Montrez-moi"],ka:"ტრამვაი უფრო სწრაფია."},
{item:"l7_plan",t:"___ sur le plan, s’il vous plaît.",ru:"Покажите на карте, пожалуйста.",a:"Montrez-moi",o:["passer","rapide"],ka:"რუკაზე მაჩვენეთ, თუ შეიძლება."},
{item:"l7_confirme",t:"Je ___ donc le bus devant la gare.",ru:"Значит, я сяду на автобус перед вокзалом.",a:"prends",o:["passer","rapide"],ka:"მაშინ ავტობუსში სადგურის წინ ჩავჯდები."}
];
const SIT=[
{item:"l7_arret",sc:"Скажи по-французски: «Где остановка автобуса, который идёт в центр?»",a:"Où est l’arrêt du bus pour le centre ?",o:["Le prochain bus arrive dans cinq minutes.","Prenez la ligne quatre."],ex:"Pour le centre — «до центра». Назови, куда едешь.",scKa:"თქვი ფრანგულად: „სად არის ცენტრისკენ მიმავალი ავტობუსის გაჩერება?“",exKa:"Pour le centre ნიშნავს „ცენტრისკენ“. თქვი, სად მიდიხარ."},
{item:"l7_prochain",sc:"Скажи по-французски: «Следующий автобус будет через пять минут.»",a:"Le prochain bus arrive dans cinq minutes.",o:["Où est l’arrêt du bus pour le centre ?","Prenez la ligne quatre."],ex:"Dans cinq minutes — через пять минут, отсчёт начинается сейчас.",scKa:"თქვი ფრანგულად: „შემდეგი ავტობუსი ხუთ წუთში მოვა.“",exKa:"Dans cinq minutes ნიშნავს „ხუთ წუთში“: ხუთი წუთი ამ მომენტიდან უნდა დაითვალო."},
{item:"l7_ligne",sc:"Скажи по-французски: «Садитесь на маршрут номер четыре.»",a:"Prenez la ligne quatre.",o:["Où est l’arrêt du bus pour le centre ?","Le prochain bus arrive dans cinq minutes."],ex:"La ligne — маршрут, а здесь у него номер четыре.",scKa:"თქვი ფრანგულად: „მეოთხე ხაზის ავტობუსით წადით.“",exKa:"La ligne მარშრუტის ხაზია. აქ მისი ნომერია ოთხი."},
{item:"l7_descends",sc:"Скажи по-французски: «Я выхожу на следующей остановке.»",a:"Je descends au prochain arrêt.",o:["Où est l’arrêt du bus pour le centre ?","Le prochain bus arrive dans cinq minutes."],ex:"Descendre du bus — выйти из автобуса.",scKa:"თქვი ფრანგულად: „შემდეგ გაჩერებაზე ჩამოვალ.“",exKa:"Descendre du bus ნიშნავს ავტობუსიდან ჩამოსვლას."},
{item:"l7_aller",sc:"Скажи по-французски: «Как пройти на вокзал?»",a:"Comment aller à la gare ?",o:["Continuez tout droit.","Tournez à gauche au feu."],ex:"Comment aller à… ? — «как добраться до…?».",scKa:"თქვი ფრანგულად: „სადგურზე როგორ მივიდე?“",exKa:"Comment aller à… ? ნიშნავს „როგორ მივიდე …-ზე?“."},
{item:"l7_toutdroit",sc:"Скажи по-французски: «Идите прямо.»",a:"Continuez tout droit.",o:["Comment aller à la gare ?","Tournez à gauche au feu."],ex:"Tout droit — прямо. À droite — направо.",scKa:"თქვი ფრანგულად: „პირდაპირ გააგრძელეთ გზა.“",exKa:"Tout droit პირდაპირაა, à droite — მარჯვნივ."},
{item:"l7_tournez",sc:"Скажи по-французски: «На светофоре поверните налево.»",a:"Tournez à gauche au feu.",o:["Comment aller à la gare ?","Continuez tout droit."],ex:"Au feu здесь «у светофора». À gauche — налево.",scKa:"თქვი ფრანგულად: „შუქნიშანთან მარცხნივ შეუხვიეთ.“",exKa:"Au feu აქ ნიშნავს „შუქნიშანთან“, à gauche — „მარცხნივ“."},
{item:"l7_traversez",sc:"Скажи по-французски: «Перейдите улицу перед булочной.»",a:"Traversez la rue devant la boulangerie.",o:["Comment aller à la gare ?","Continuez tout droit."],ex:"Traverser la rue — перейти на другую сторону.",scKa:"თქვი ფრანგულად: „საცხობის წინ გადაკვეთეთ ქუჩა.“",exKa:"Traverser la rue ქუჩის მეორე მხარეს გადასვლაა."},
{item:"l7_face",sc:"Скажи по-французски: «Остановка напротив почты.»",a:"L’arrêt est en face de la poste.",o:["La station est entre la mairie et la poste.","C’est loin à pied ?"],ex:"En face de — точно напротив, через улицу или площадку.",scKa:"თქვი ფრანგულად: „გაჩერება ფოსტის მოპირდაპირე მხარესაა.“",exKa:"En face de ნიშნავს „პირდაპირ მოპირდაპირე მხარეს“, მაგალითად, ქუჩის ან მოედნის გადაღმა."},
{item:"l7_entre",sc:"Скажи по-французски: «Станция между мэрией и почтой.»",a:"La station est entre la mairie et la poste.",o:["L’arrêt est en face de la poste.","C’est loin à pied ?"],ex:"Entre A et B — между A и B.",scKa:"თქვი ფრანგულად: „სადგური მერიასა და ფოსტას შორისაა.“",exKa:"Entre A et B ნიშნავს „A-სა და B-ს შორის“."},
{item:"l7_loin",sc:"Скажи по-французски: «Пешком далеко?»",a:"C’est loin à pied ?",o:["L’arrêt est en face de la poste.","La station est entre la mairie et la poste."],ex:"À pied — пешком, en bus — на автобусе.",scKa:"თქვი ფრანგულად: „ფეხით შორია?“",exKa:"À pied ფეხითაა, en bus — ავტობუსით."},
{item:"l7_minutes",sc:"Скажи по-французски: «Отсюда десять минут.»",a:"C’est à dix minutes d’ici.",o:["L’arrêt est en face de la poste.","La station est entre la mairie et la poste."],ex:"D’ici — отсюда. Здесь говорят о времени в пути.",scKa:"თქვი ფრანგულად: „აქედან ათი წუთის სავალია.“",exKa:"D’ici აქედან ნიშნავს. აქ მგზავრობის დროზეა საუბარი."},
{item:"l7_ticket",sc:"Скажи по-французски: «Мне билет туда и обратно.»",a:"Je voudrais un aller-retour.",o:["Où faut-il valider le ticket ?","Le distributeur ne marche pas."],ex:"Aller-retour — туда и обратно. Aller simple — только туда.",scKa:"თქვი ფრანგულად: „ერთი ორმხრივი ბილეთი მინდა.“",exKa:"Aller-retour წასასვლელად და დასაბრუნებლად არის. Aller simple მხოლოდ წასასვლელადაა."},
{item:"l7_valider",sc:"Скажи по-французски: «Где нужно отметить билет?»",a:"Où faut-il valider le ticket ?",o:["Je voudrais un aller-retour.","Le distributeur ne marche pas."],ex:"Valider — отметь билет в автомате, как показано рядом с ним.",scKa:"თქვი ფრანგულად: „სად უნდა გავატარო ბილეთი?“",exKa:"Valider ნიშნავს ბილეთის აპარატში დაფიქსირებას. ნახე, რა არის ნაჩვენები აპარატთან."},
{item:"l7_automate",sc:"Скажи по-французски: «Автомат не работает.»",a:"Le distributeur ne marche pas.",o:["Je voudrais un aller-retour.","Où faut-il valider le ticket ?"],ex:"Ne marche pas здесь «не работает».",scKa:"თქვი ფრანგულად: „ბილეთების აპარატი არ მუშაობს.“",exKa:"Ne marche pas აქ ნიშნავს „არ მუშაობს“."},
{item:"l7_correspondance",sc:"Скажи по-французски: «В Лионе нужно пересесть.»",a:"Il y a une correspondance à Lyon.",o:["Je voudrais un aller-retour.","Où faut-il valider le ticket ?"],ex:"Une correspondance — пересадка с одного транспорта на другой.",scKa:"თქვი ფრანგულად: „ლიონში სხვა ტრანსპორტზე უნდა გადაჯდე.“",exKa:"Une correspondance ერთი ტრანსპორტიდან მეორეზე გადაჯდომაა."},
{item:"l7_supprime",sc:"Скажи по-французски: «Этот рейс отменён.»",a:"Ce départ est supprimé.",o:["Le quai a changé.","Un bus remplace le train."],ex:"Supprimé — рейса не будет. En retard — будет позже.",scKa:"თქვი ფრანგულად: „ეს რეისი გაუქმდა.“",exKa:"Supprimé ნიშნავს, რომ რეისი აღარ იქნება, en retard — რომ დააგვიანებს."},
{item:"l7_voie",sc:"Скажи по-французски: «Поезд будет у другой платформы.»",a:"Le quai a changé.",o:["Ce départ est supprimé.","Un bus remplace le train."],ex:"Le quai — платформа, на которой ждут.",scKa:"თქვი ფრანგულად: „ბაქანი შეიცვალა.“",exKa:"Le quai ბაქანია, სადაც მატარებელს ელოდები."},
{item:"l7_remplace",sc:"Скажи по-французски: «Вместо поезда идёт автобус.»",a:"Un bus remplace le train.",o:["Ce départ est supprimé.","Le quai a changé."],ex:"Remplace: один транспорт идёт вместо другого.",scKa:"თქვი ფრანგულად: „მატარებლის ნაცვლად ავტობუსი მიდის.“",exKa:"Remplace ნიშნავს, რომ ერთი ტრანსპორტი მეორეს ცვლის."},
{item:"l7_attendre",sc:"Скажи по-французски: «Сколько времени ждать?»",a:"Combien de temps faut-il attendre ?",o:["Ce départ est supprimé.","Le quai a changé."],ex:"Combien de temps ? — «сколько времени?».",scKa:"თქვი ფრანგულად: „რამდენ ხანს უნდა დაველოდო?“",exKa:"Combien de temps ? ნიშნავს „რამდენ ხანს?“."},
{item:"l7_autre",sc:"Скажи по-французски: «Я могу поехать через центр.»",a:"Je peux passer par le centre.",o:["Le tram est plus rapide.","Montrez-moi sur le plan, s’il vous plaît."],ex:"Passer par… — ехать или идти через место.",scKa:"თქვი ფრანგულად: „შემიძლია ცენტრის გავლით წავიდე.“",exKa:"Passer par… ნიშნავს რომელიმე ადგილის გავლით წასვლას."},
{item:"l7_mieux",sc:"Скажи по-французски: «Трамвай быстрее.»",a:"Le tram est plus rapide.",o:["Je peux passer par le centre.","Montrez-moi sur le plan, s’il vous plaît."],ex:"Plus rapide — быстрее. Moins rapide — медленнее.",scKa:"თქვი ფრანგულად: „ტრამვაი უფრო სწრაფია.“",exKa:"Plus rapide უფრო სწრაფია, moins rapide — უფრო ნელი."},
{item:"l7_plan",sc:"Скажи по-французски: «Покажите на карте, пожалуйста.»",a:"Montrez-moi sur le plan, s’il vous plaît.",o:["Je peux passer par le centre.","Le tram est plus rapide."],ex:"Sur le plan — на схеме или карте этого места.",scKa:"თქვი ფრანგულად: „რუკაზე მაჩვენეთ, თუ შეიძლება.“",exKa:"Sur le plan ნიშნავს ამ ადგილის სქემაზე ან რუკაზე."},
{item:"l7_confirme",sc:"Скажи по-французски: «Значит, я сяду на автобус перед вокзалом.»",a:"Je prends donc le bus devant la gare.",o:["Je peux passer par le centre.","Le tram est plus rapide."],ex:"Donc помогает повторить, какой вариант ты {выбрал|выбрала}.",scKa:"თქვი ფრანგულად: „მაშინ ავტობუსში სადგურის წინ ჩავჯდები.“",exKa:"Donc-ით აჯამებ, რომელი ვარიანტი აირჩიე."}
];
const TYPE=[
{item:"l7_arret",fr:"Où est l’arrêt du bus pour le centre ?",ph:"у э ларэ дю бюс пур лё сантр",ru:"Где остановка автобуса, который идёт в центр?",ka:"სად არის ცენტრისკენ მიმავალი ავტობუსის გაჩერება?"},
{item:"l7_prochain",fr:"Le prochain bus arrive dans cinq minutes.",ph:"лё прошэн бюс арив дан сэнк минют",ru:"Следующий автобус будет через пять минут.",ka:"შემდეგი ავტობუსი ხუთ წუთში მოვა."},
{item:"l7_ligne",fr:"Prenez la ligne quatre.",ph:"прёнэ ла линь катр",ru:"Садитесь на маршрут номер четыре.",ka:"მეოთხე ხაზის ავტობუსით წადით."},
{item:"l7_descends",fr:"Je descends au prochain arrêt.",ph:"жё дэсан о прошэн нарэ",ru:"Я выхожу на следующей остановке.",ka:"შემდეგ გაჩერებაზე ჩამოვალ."},
{item:"l7_aller",fr:"Comment aller à la gare ?",ph:"коман алэ а ла гар",ru:"Как пройти на вокзал?",ka:"სადგურზე როგორ მივიდე?"},
{item:"l7_toutdroit",fr:"Continuez tout droit.",ph:"континюэ ту друа",ru:"Идите прямо.",ka:"პირდაპირ გააგრძელეთ გზა."},
{item:"l7_tournez",fr:"Tournez à gauche au feu.",ph:"турнэ а гош о фё",ru:"На светофоре поверните налево.",ka:"შუქნიშანთან მარცხნივ შეუხვიეთ."},
{item:"l7_traversez",fr:"Traversez la rue devant la boulangerie.",ph:"травэрсэ ла рю дёван ла буланжри",ru:"Перейдите улицу перед булочной.",ka:"საცხობის წინ გადაკვეთეთ ქუჩა."},
{item:"l7_face",fr:"L’arrêt est en face de la poste.",ph:"ларэ э тан фас дё ла пост",ru:"Остановка напротив почты.",ka:"გაჩერება ფოსტის მოპირდაპირე მხარესაა."},
{item:"l7_entre",fr:"La station est entre la mairie et la poste.",ph:"ла стасьон э тантр ла мэри э ла пост",ru:"Станция между мэрией и почтой.",ka:"სადგური მერიასა და ფოსტას შორისაა."},
{item:"l7_loin",fr:"C’est loin à pied ?",ph:"сэ луэн а пье",ru:"Пешком далеко?",ka:"ფეხით შორია?"},
{item:"l7_minutes",fr:"C’est à dix minutes d’ici.",ph:"сэ та ди минют дисси",ru:"Отсюда десять минут.",ka:"აქედან ათი წუთის სავალია."},
{item:"l7_ticket",fr:"Je voudrais un aller-retour.",ph:"жё вудрэ эн налэ-рётур",ru:"Мне билет туда и обратно.",ka:"ერთი ორმხრივი ბილეთი მინდა."},
{item:"l7_valider",fr:"Où faut-il valider le ticket ?",ph:"у фо-тиль валидэ лё тикэ",ru:"Где нужно отметить билет?",ka:"სად უნდა გავატარო ბილეთი?"},
{item:"l7_automate",fr:"Le distributeur ne marche pas.",ph:"лё дистрибютёр нё марш па",ru:"Автомат не работает.",ka:"ბილეთების აპარატი არ მუშაობს."},
{item:"l7_correspondance",fr:"Il y a une correspondance à Lyon.",ph:"иль я юн корэспонданс а льон",ru:"В Лионе нужно пересесть.",ka:"ლიონში სხვა ტრანსპორტზე უნდა გადაჯდე."},
{item:"l7_supprime",fr:"Ce départ est supprimé.",ph:"сё дэпар э сюпримэ",ru:"Этот рейс отменён.",ka:"ეს რეისი გაუქმდა."},
{item:"l7_voie",fr:"Le quai a changé.",ph:"лё кэ а шанжэ",ru:"Поезд будет у другой платформы.",ka:"ბაქანი შეიცვალა."},
{item:"l7_remplace",fr:"Un bus remplace le train.",ph:"эн бюс рампляс лё трэн",ru:"Вместо поезда идёт автобус.",ka:"მატარებლის ნაცვლად ავტობუსი მიდის."},
{item:"l7_attendre",fr:"Combien de temps faut-il attendre ?",ph:"комбьен дё тан фо-тиль атандр",ru:"Сколько времени ждать?",ka:"რამდენ ხანს უნდა დაველოდო?"},
{item:"l7_autre",fr:"Je peux passer par le centre.",ph:"жё пё пасэ пар лё сантр",ru:"Я могу поехать через центр.",ka:"შემიძლია ცენტრის გავლით წავიდე."},
{item:"l7_mieux",fr:"Le tram est plus rapide.",ph:"лё трам э плю рапид",ru:"Трамвай быстрее.",ka:"ტრამვაი უფრო სწრაფია."},
{item:"l7_plan",fr:"Montrez-moi sur le plan, s’il vous plaît.",ph:"монтрэ-муа сюр лё план силь ву плэ",ru:"Покажите на карте, пожалуйста.",ka:"რუკაზე მაჩვენეთ, თუ შეიძლება."},
{item:"l7_confirme",fr:"Je prends donc le bus devant la gare.",ph:"жё пран донк лё бюс дёван ла гар",ru:"Значит, я сяду на автобус перед вокзалом.",ka:"მაშინ ავტობუსში სადგურის წინ ჩავჯდები."}
];
const DIAL=[
{w:"Voyageur",fr:"Bonjour. Ce départ est supprimé ?",ru:"Здравствуйте. Этот рейс отменили?",p:1.17,ka:"გამარჯობა. ეს რეისი გაუქმდა?"},
{w:"Agente",fr:"Oui. Un bus remplace le train. Il part à dix heures de la place du Marché.",ru:"Да. Вместо поезда идёт автобус. Он отправляется в десять с Рыночной площади.",p:0.85,ka:"დიახ. მატარებლის ნაცვლად ავტობუსი მიდის. ბაზრის მოედნიდან ათ საათზე გადის."},
{w:"Voyageur",fr:"Comment aller à la place du Marché ?",ru:"Как пройти на Рыночную площадь?",p:1.17,ka:"ბაზრის მოედანზე როგორ მივიდე?"},
{w:"Agente",fr:"Continuez tout droit, puis tournez à gauche au feu.",ru:"Идите прямо, потом на светофоре поверните налево.",p:0.85,ka:"პირდაპირ წადით, მერე შუქნიშანთან მარცხნივ შეუხვიეთ."},
{w:"Voyageur",fr:"D’accord, le bus part de la place à dix heures. Merci !",ru:"Хорошо, автобус отправляется с площади в десять. Спасибо!",p:1.17,ka:"კარგი, ავტობუსი მოედნიდან ათ საათზე გადის. გმადლობთ!"}
];
const DQ=[
{q:"На чём можно поехать вместо поезда?",a:"На автобусе",o:["На трамвае","На метро"],qKa:"მატარებლის ნაცვლად რით შეიძლება წასვლა?",aKa:"ავტობუსით",oKa:["ტრამვაით","მეტროთი"]},
{q:"Когда отправляется автобус?",a:"В 10:00",o:["В 8:00","В 12:00"],qKa:"როდის გადის ავტობუსი?",aKa:"10:00-ზე",oKa:["8:00-ზე","12:00-ზე"]},
{q:"Где повернуть налево?",a:"У светофора",o:["За вокзалом","У почты"],qKa:"სად შეუხვევ მარცხნივ?",aKa:"შუქნიშანთან",oKa:["სადგურის უკან","ფოსტასთან"]}
];
const OQ=[
{q:"Comment aller à la gare ?",item:"l7_aller",ru:"Как дойти до вокзала?",a:"Continuez tout droit et tournez à gauche au feu.",ka:"სადგურზე როგორ მივიდე?"},
{q:"Est-ce que le train va partir ?",item:"l7_supprime",ru:"Поезд отправится?",a:"Non, il est supprimé. Un bus le remplace.",ka:"მატარებელი გავა?"},
{q:"Quelle autre ligne pouvez-vous prendre ?",item:"l7_autre",ru:"На каком ещё маршруте вы можете поехать?",a:"Je peux prendre la ligne quatre.",ka:"სხვა რომელი ხაზით შეგიძლიათ წასვლა?"}
];
const RULES=[
{n:1,ru:"Найти остановку",ka:"სწორი გაჩერების პოვნა",html:()=>"<p>"+esc(T("Pour le centre — «до центра». Назови, куда едешь.","Pour le centre ნიშნავს „ცენტრისკენ“. თქვი, სად მიდიხარ."))+"</p>"+exl("Où est l’arrêt du bus pour le centre ?",T("Где остановка автобуса до центра?","სად არის ცენტრისკენ მიმავალი ავტობუსის გაჩერება?"))+exl("Le prochain bus arrive dans cinq minutes.",T("Следующий автобус будет через пять минут.","შემდეგი ავტობუსი ხუთ წუთში მოვა."))},
{n:2,ru:"Спросить дорогу",ka:"გზის კითხვა",html:()=>"<p>"+esc(T("Comment aller à… ? — «как добраться до…?».","Comment aller à… ? ნიშნავს „როგორ მივიდე …-ზე?“."))+"</p>"+exl("Comment aller à la gare ?",T("Как пройти на вокзал?","სადგურზე როგორ მივიდე?"))+exl("Continuez tout droit.",T("Идите прямо.","პირდაპირ გააგრძელეთ გზა."))},
{n:3,ru:"Сориентироваться",ka:"ორიენტირება",html:()=>"<p>"+esc(T("En face de — точно напротив, через улицу или площадку.","En face de ნიშნავს „პირდაპირ მოპირდაპირე მხარეს“, მაგალითად, ქუჩის ან მოედნის გადაღმა."))+"</p>"+exl("L’arrêt est en face de la poste.",T("Остановка напротив почты.","გაჩერება ფოსტის მოპირდაპირე მხარესაა."))+exl("La station est entre la mairie et la poste.",T("Станция между мэрией и почтой.","სადგური მერიასა და ფოსტას შორისაა."))},
{n:4,ru:"Оплатить поездку",ka:"მგზავრობის გადახდა",html:()=>"<p>"+esc(T("Aller-retour — туда и обратно. Aller simple — только туда.","Aller-retour ორივე მიმართულებითაა, aller simple — მხოლოდ ერთი მიმართულებით."))+"</p>"+exl("Je voudrais un aller-retour.",T("Мне билет туда и обратно.","ორმხრივი ბილეთი მინდა."))+exl("Où faut-il valider le ticket ?",T("Где нужно отметить билет?","სად უნდა გავატარო ბილეთი?"))},
{n:5,ru:"Сбой в пути",ka:"შეფერხება გზაზე",html:()=>"<p>"+esc(T("Supprimé — рейса не будет. En retard — будет позже.","Supprimé ნიშნავს, რომ რეისი აღარ იქნება, en retard — რომ დააგვიანებს."))+"</p>"+exl("Ce départ est supprimé.",T("Этот рейс отменён.","ეს რეისი გაუქმდა."))+exl("Le quai a changé.",T("Платформа изменилась.","ბაქანი შეიცვალა."))},
{n:6,ru:"Выбрать другой путь",ka:"სხვა გზის არჩევა",html:()=>"<p>"+esc(T("Passer par… — ехать или идти через место.","Passer par… ნიშნავს რომელიმე ადგილის გავლით წასვლას."))+"</p>"+exl("Je peux passer par le centre.",T("Я могу поехать через центр.","შემიძლია ცენტრის გავლით წავიდე."))+exl("Le tram est plus rapide.",T("Трамвай быстрее.","ტრამვაი უფრო სწრაფია."))}
];
const RULE_FOR={l7_arret:1,l7_aller:2,l7_face:3,l7_ticket:4,l7_supprime:5,l7_autre:6};
(window.LESSONS=window.LESSONS||[]).push({n:7,fr:"Les transports et les itinéraires",ru:"Транспорт и дорога",ka:"ტრანსპორტი და მარშრუტები",
med:{kind:"Annonce",fr:["Le train de neuf heures est supprimé.","Un bus remplace le train.","Départ devant la gare."],items:["l7_supprime","l7_remplace"],pts:[{ru:"Поезд в 9 часов отменили.",ka:"ცხრა საათის მატარებელი გააუქმეს."},{ru:"Вместо поезда будет автобус.",ka:"მატარებლის ნაცვლად ავტობუსი იქნება."},{ru:"Посадка в автобус — перед вокзалом.",ka:"ავტობუსი სადგურის წინიდან გადის."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l7_aller","l7_supprime","l7_autre"],dq:DQ,about:["Salut, le train est supprimé.","Le bus part à dix heures de la place du Marché.","Tourne à gauche au feu. On se voit sur la place !"],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Автобус вместо поезда",ka:"ავტობუსი მატარებლის ნაცვლად",scene:"Узнай, что случилось с поездом и где найти автобус.",sceneKa:"გაიგე, რა მოუვიდა მატარებელს და სად უნდა მოძებნო ავტობუსი."},place:"Напиши другу, куда идти, во сколько автобус и почему изменилась дорога.",placeKa:"მეგობარს მისწერე, სად წავიდეს, როდის არის ავტობუსი და რატომ შეიცვალა გზა.",frame:["Salut, le train …","Le bus part à … de …","Tourne … On se voit … !"],
packs:[
[
{fr:"un arrêt",ru:"остановка",ka:"გაჩერება"},
{fr:"une ligne",ru:"маршрут",ka:"ხაზი"},
{fr:"un ticket",ru:"билет",ka:"ბილეთი"},
{fr:"un aller-retour",ru:"билет туда и обратно",ka:"ორმხრივი ბილეთი"},
{fr:"un aller simple",ru:"билет в одну сторону",ka:"ბილეთი ერთი მიმართულებით"},
{fr:"le quai",ru:"платформа",ka:"ბაქანი"},
{fr:"une correspondance",ru:"пересадка",ka:"გადაჯდომა"},
{fr:"une gare",ru:"вокзал",ka:"სადგური"},
{fr:"le terminus",ru:"конечная",ka:"ბოლო გაჩერება"},
{fr:"un passage piéton",ru:"пешеходный переход",ka:"ქვეითთა გადასასვლელი"}
],
[
{fr:"la rue",ru:"улица",ka:"ქუჩა"},
{fr:"un feu",ru:"светофор",ka:"შუქნიშანი"},
{fr:"la place",ru:"площадь",ka:"მოედანი"},
{fr:"le rond-point",ru:"круговой перекрёсток",ka:"წრიული გზაჯვარედინი"},
{fr:"un pont",ru:"мост",ka:"ხიდი"},
{fr:"un détour",ru:"объезд",ka:"შემოვლითი გზა"},
{fr:"un plan",ru:"план, схема",ka:"რუკა, სქემა"},
{fr:"un retard",ru:"задержка",ka:"დაგვიანება"},
{fr:"un départ supprimé",ru:"отменённое отправление",ka:"გაუქმებული რეისი"},
{fr:"le bus de remplacement",ru:"автобус взамен поезда",ka:"მატარებლის შემცვლელი ავტობუსი"}
]
]});
})();
