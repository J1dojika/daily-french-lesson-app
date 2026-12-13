/* Lesson 8: Une journée dans ma vie. Keep phrase ids permanent. See docs/lessons/lesson-08.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Утро",fr:"Le matin",ka:"დილა"},
{id:2,ru:"Что обычно делаем",fr:"Les choses qu’on fait souvent",ka:"რას ვაკეთებთ ხშირად"},
{id:3,ru:"Читаем расписание",fr:"Lire un horaire",ka:"განრიგის წაკითხვა"},
{id:4,ru:"Рассказать по порядку",fr:"Dire les choses dans l’ordre",ka:"ამბის მოყოლა თანმიმდევრობით"},
{id:5,ru:"Изменить планы",fr:"Changer un plan",ka:"გეგმის შეცვლა"}
];
const ITEMS=[
{id:"l8_leve",b:1,fr:"Je me lève à sept heures.",ph:"жё мё лэв а сэт ёр",ru:"Я встаю в семь.",ka:"მე შვიდ საათზე ვდგები.",note:"Запомни вместе: je me lève — «я встаю».",noteKa:"ერთად დაიმახსოვრე: je me lève — „მე ვდგები“.",tiles:["Je","me","lève","à","sept","heures."]},
{id:"l8_prepare",b:1,fr:"Je prépare le petit déjeuner.",ph:"жё прэпар лё пёти дэжёнэ",ru:"Я готовлю завтрак.",ka:"მე საუზმეს ვამზადებ.",note:"Le petit déjeuner — завтрак. Le déjeuner — обед.",noteKa:"Le petit déjeuner საუზმეა, le déjeuner — სადილი.",tiles:["Je","prépare","le","petit","déjeuner."]},
{id:"l8_part",b:1,fr:"Je pars à huit heures et quart.",ph:"жё пар а юит ёр э кар",ru:"Я выхожу в 8:15.",ka:"მე 8:15-ზე გავდივარ.",note:"Huit heures et quart — восемь пятнадцать.",noteKa:"Huit heures et quart ნიშნავს რვა საათსა და თხუთმეტ წუთს.",tiles:["Je","pars","à","huit","heures","et","quart."]},
{id:"l8_tot",b:1,fr:"Je commence tôt le matin.",ph:"жё команс то лё матэн",ru:"Я начинаю рано утром.",ka:"მე დილით ადრე ვიწყებ.",note:"Tôt — рано, tard — поздно.",noteKa:"Tôt ადრეა, tard — გვიან.",tiles:["Je","commence","tôt","le","matin."]},
{id:"l8_habitude",b:2,fr:"D’habitude, je vais à pied.",ph:"дабитюд жё вэ а пье",ru:"Обычно я хожу пешком.",ka:"მე ჩვეულებრივ ფეხით დავდივარ.",note:"D’habitude — обычно. Можно поставить в начале фразы.",noteKa:"D’habitude ნიშნავს „ჩვეულებრივ“. შეგიძლია წინადადების დასაწყისში თქვა.",tiles:["D’habitude,","je","vais","à","pied."]},
{id:"l8_travail",b:2,fr:"Je travaille du lundi au vendredi.",ph:"жё травай дю лэнди о вандрёди",ru:"Я работаю с понедельника по пятницу.",ka:"მე ორშაბათიდან პარასკევის ჩათვლით ვმუშაობ.",note:"Du lundi au vendredi — от понедельника до пятницы включительно.",noteKa:"Du lundi au vendredi — ორშაბათიდან პარასკევის ჩათვლით.",tiles:["Je","travaille","du","lundi","au","vendredi."]},
{id:"l8_marche",b:2,fr:"Je fais les courses après le travail.",ph:"жё фэ ле курс апрэ лё травай",ru:"После работы я иду за покупками.",ka:"მე სამსახურის შემდეგ საყიდლებზე მივდივარ.",note:"Faire les courses — купить продукты или повседневные вещи.",noteKa:"Faire les courses ნიშნავს სურსათის ან ყოველდღიურად საჭირო ნივთების ყიდვას.",tiles:["Je","fais","les","courses","après","le","travail."]},
{id:"l8_rare",b:2,fr:"Je prends rarement le bus.",ph:"жё пран рарман лё бюс",ru:"Я редко езжу на автобусе.",ka:"მე ავტობუსით იშვიათად ვმგზავრობ.",note:"Rarement — редко. Souvent — часто.",noteKa:"Rarement იშვიათადაა, souvent — ხშირად.",tiles:["Je","prends","rarement","le","bus."]},
{id:"l8_ouvert",b:3,fr:"La salle est ouverte de dix à dix-huit heures.",ph:"ла саль э тувэрт дё ди за диз-юит ёр",ru:"Зал открыт с десяти до восемнадцати.",ka:"დარბაზი 10:00-დან 18:00-მდე ღიაა.",note:"De dix à dix-huit heures — зал открывается в 10:00 и закрывается в 18:00.",noteKa:"De dix à dix-huit heures გვეუბნება, როდის იხსნება და როდის იკეტება.",tiles:["La","salle","est","ouverte","de","dix","à","dix-huit","heures."]},
{id:"l8_pause",b:3,fr:"La pause dure une demi-heure.",ph:"ла поз дюр юн дёми-ёр",ru:"Перерыв длится полчаса.",ka:"შესვენება ნახევარი საათი გრძელდება.",note:"Une demi-heure — тридцать минут.",noteKa:"Une demi-heure ოცდაათი წუთია.",tiles:["La","pause","dure","une","demi-heure."]},
{id:"l8_entre",b:3,fr:"Je suis libre entre midi et deux heures.",ph:"жё сюи либр антр миди э дёз ёр",ru:"Я {свободен|свободна} с полудня до двух часов дня.",ka:"შუადღის თორმეტიდან ორ საათამდე თავისუფალი ვარ.",note:"Entre midi et deux heures — с 12:00 до 14:00.",noteKa:"Entre midi et deux heures ნიშნავს 12:00-დან 14:00-მდე.",tiles:["Je","suis","libre","entre","midi","et","deux","heures."]},
{id:"l8_weekend",b:3,fr:"Le dimanche, je ne travaille pas.",ph:"лё диманш жё нё травай па",ru:"По воскресеньям я не работаю.",ka:"მე კვირაობით არ ვმუშაობ.",note:"Le dimanche здесь «по воскресеньям», а не одно воскресенье.",noteKa:"Le dimanche აქ „კვირაობით“-ს ნიშნავს და არა მხოლოდ ერთ კვირა დღეს.",tiles:["Le","dimanche,","je","ne","travaille","pas."]},
{id:"l8_avant",b:4,fr:"Avant de partir, je bois un café.",ph:"аван дё партир жё буа эн кафэ",ru:"Перед выходом я пью кофе.",ka:"მე გასვლამდე ყავას ვსვამ.",note:"Avant de partir — до того, как уйду.",noteKa:"Avant de partir ნიშნავს „გასვლამდე“.",tiles:["Avant","de","partir,","je","bois","un","café."]},
{id:"l8_ensuite",b:4,fr:"Ensuite, je prends le tram.",ph:"ансюит жё пран лё трам",ru:"Потом я сажусь на трамвай.",ka:"მე მერე ტრამვაიში ვჯდები.",note:"Ensuite — «потом». Так можно сказать, что ты делаешь дальше.",noteKa:"Ensuite ნიშნავს „მერე“. ასე შეგიძლია თქვა, შემდეგ რას აკეთებ.",tiles:["Ensuite,","je","prends","le","tram."]},
{id:"l8_apres",b:4,fr:"Après le déjeuner, je retourne au bureau.",ph:"апрэ лё дэжёнэ жё рётурн о бюро",ru:"После обеда я возвращаюсь в офис.",ka:"მე სადილის შემდეგ ოფისში ვბრუნდები.",note:"Après — после. Avant — до.",noteKa:"Après ნიშნავს „შემდეგ“, avant — „მანამდე“.",tiles:["Après","le","déjeuner,","je","retourne","au","bureau."]},
{id:"l8_soir",b:4,fr:"Le soir, je me couche vers onze heures.",ph:"лё суар жё мё куш вэр онз ёр",ru:"Вечером я ложусь около одиннадцати.",ka:"მე საღამოს, დაახლოებით თერთმეტ საათზე ვწვები.",note:"Vers onze heures — примерно в одиннадцать.",noteKa:"Vers onze heures ნიშნავს „დაახლოებით თერთმეტ საათზე“.",tiles:["Le","soir,","je","me","couche","vers","onze","heures."]},
{id:"l8_imprevu",b:5,fr:"Aujourd’hui, mon horaire change.",ph:"ожурдюи мон норэр шанж",ru:"Сегодня моё расписание меняется.",ka:"დღეს ჩემი განრიგი იცვლება.",note:"Aujourd’hui — сегодня. Mon horaire — моё расписание.",noteKa:"Aujourd’hui დღეს ნიშნავს, mon horaire — ჩემს განრიგს.",tiles:["Aujourd’hui,","mon","horaire","change."]},
{id:"l8_arriver",b:5,fr:"Je vais arriver un peu plus tard.",ph:"жё вэ заривэ эн пё плю тар",ru:"Я приду немного позже.",ka:"მე ცოტა მოგვიანებით მოვალ.",note:"Un peu plus tard — немного позже. Je vais arriver — «я приду».",noteKa:"Un peu plus tard — „ცოტა მოგვიანებით“. Je vais arriver — „მოვალ“.",tiles:["Je","vais","arriver","un","peu","plus","tard."]},
{id:"l8_finir",b:5,fr:"Je termine à six heures au lieu de cinq.",ph:"жё тэрмин а си зёр о льё дё сэнк",ru:"Я заканчиваю в шесть вместо пяти.",ka:"მე ხუთის ნაცვლად ექვსზე ვამთავრებ.",note:"Au lieu de… — вместо…",noteKa:"Au lieu de… ნიშნავს „…-ის ნაცვლად“.",tiles:["Je","termine","à","six","heures","au","lieu","de","cinq."]},
{id:"l8_avertir",b:5,fr:"Je te préviens si je suis en retard.",ph:"жё тё прэвьен си жё сюи зан рётар",ru:"Я предупрежу тебя, если опоздаю.",ka:"თუ დამაგვიანდება, შეგატყობინებ.",note:"Si — если. Être en retard — опаздывать.",noteKa:"Si ნიშნავს „თუ“, être en retard — დაგვიანებას.",tiles:["Je","te","préviens","si","je","suis","en","retard."]}
];
const GAPS=[
{item:"l8_leve",t:"Je me lève à sept ___.",ru:"Я встаю в семь.",a:"heures",o:["déjeuner","quart"],ka:"მე შვიდ საათზე ვდგები."},
{item:"l8_prepare",t:"Je prépare le petit ___.",ru:"Я готовлю завтрак.",a:"déjeuner",o:["heures","quart"],ka:"მე საუზმეს ვამზადებ."},
{item:"l8_part",t:"Je pars à huit ___ et quart.",ru:"Я выхожу в 8:15.",a:"heures",o:["lève","déjeuner"],ka:"მე 8:15-ზე გავდივარ."},
{item:"l8_tot",t:"Je ___ tôt le matin.",ru:"Я начинаю рано утром.",a:"commence",o:["heures","déjeuner"],ka:"მე დილით ადრე ვიწყებ."},
{item:"l8_habitude",t:"___, je vais à pied.",ru:"Обычно я хожу пешком.",a:"D’habitude",o:["travaille","courses"],ka:"მე ჩვეულებრივ ფეხით დავდივარ."},
{item:"l8_travail",t:"Je ___ du lundi au vendredi.",ru:"Я работаю с понедельника по пятницу.",a:"travaille",o:["D’habitude","courses"],ka:"მე ორშაბათიდან პარასკევის ჩათვლით ვმუშაობ."},
{item:"l8_marche",t:"Je fais les ___ après le travail.",ru:"После работы я иду за покупками.",a:"courses",o:["D’habitude","travaille"],ka:"მე სამსახურის შემდეგ საყიდლებზე მივდივარ."},
{item:"l8_rare",t:"Je prends ___ le bus.",ru:"Я редко езжу на автобусе.",a:"rarement",o:["D’habitude","travaille"],ka:"მე ავტობუსით იშვიათად ვმგზავრობ."},
{item:"l8_ouvert",t:"La salle est ouverte de dix à ___ heures.",ru:"Зал открыт с десяти до восемнадцати.",a:"dix-huit",o:["demi-heure","heures"],ka:"დარბაზი 10:00-დან 18:00-მდე ღიაა."},
{item:"l8_pause",t:"La pause dure une ___.",ru:"Перерыв длится полчаса.",a:"demi-heure",o:["dix-huit","heures"],ka:"შესვენება ნახევარი საათი გრძელდება."},
{item:"l8_entre",t:"Je suis libre entre midi et deux ___.",ru:"Я {свободен|свободна} с полудня до двух часов дня.",a:"heures",o:["dix-huit","demi-heure"],ka:"შუადღის თორმეტიდან ორ საათამდე თავისუფალი ვარ."},
{item:"l8_weekend",t:"Le dimanche, je ne ___ pas.",ru:"По воскресеньям я не работаю.",a:"travaille",o:["dix-huit","demi-heure"],ka:"მე კვირაობით არ ვმუშაობ."},
{item:"l8_avant",t:"Avant de ___, je bois un café.",ru:"Перед выходом я пью кофе.",a:"partir",o:["Ensuite","déjeuner"],ka:"მე გასვლამდე ყავას ვსვამ."},
{item:"l8_ensuite",t:"___, je prends le tram.",ru:"Потом я сажусь на трамвай.",a:"Ensuite",o:["partir","déjeuner"],ka:"მე მერე ტრამვაიში ვჯდები."},
{item:"l8_apres",t:"Après le ___, je retourne au bureau.",ru:"После обеда я возвращаюсь в офис.",a:"déjeuner",o:["partir","Ensuite"],ka:"მე სადილის შემდეგ ოფისში ვბრუნდები."},
{item:"l8_soir",t:"Le soir, je me ___ vers onze heures.",ru:"Вечером я ложусь около одиннадцати.",a:"couche",o:["partir","Ensuite"],ka:"მე საღამოს, დაახლოებით თერთმეტ საათზე ვწვები."},
{item:"l8_imprevu",t:"___, mon horaire change.",ru:"Сегодня моё расписание меняется.",a:"Aujourd’hui",o:["arriver","termine"],ka:"დღეს ჩემი განრიგი იცვლება."},
{item:"l8_arriver",t:"Je vais ___ un peu plus tard.",ru:"Я приду немного позже.",a:"arriver",o:["Aujourd’hui","termine"],ka:"მე ცოტა მოგვიანებით მოვალ."},
{item:"l8_finir",t:"Je ___ à six heures au lieu de cinq.",ru:"Я заканчиваю в шесть вместо пяти.",a:"termine",o:["Aujourd’hui","arriver"],ka:"მე ხუთის ნაცვლად ექვსზე ვამთავრებ."},
{item:"l8_avertir",t:"Je te ___ si je suis en retard.",ru:"Я предупрежу тебя, если опоздаю.",a:"préviens",o:["Aujourd’hui","arriver"],ka:"თუ დამაგვიანდება, შეგატყობინებ."}
];
const SIT=[
{item:"l8_leve",sc:"Скажи по-французски: «Я встаю в семь.»",a:"Je me lève à sept heures.",o:["Je prépare le petit déjeuner.","Je pars à huit heures et quart."],ex:"Запомни вместе: je me lève — «я встаю».",scKa:"თქვი ფრანგულად: „მე შვიდ საათზე ვდგები.“",exKa:"ერთად დაიმახსოვრე: je me lève — „მე ვდგები“."},
{item:"l8_prepare",sc:"Скажи по-французски: «Я готовлю завтрак.»",a:"Je prépare le petit déjeuner.",o:["Je me lève à sept heures.","Je pars à huit heures et quart."],ex:"Le petit déjeuner — завтрак. Le déjeuner — обед.",scKa:"თქვი ფრანგულად: „მე საუზმეს ვამზადებ.“",exKa:"Le petit déjeuner საუზმეა, le déjeuner — სადილი."},
{item:"l8_part",sc:"Скажи по-французски: «Я выхожу в 8:15.»",a:"Je pars à huit heures et quart.",o:["Je me lève à sept heures.","Je prépare le petit déjeuner."],ex:"Huit heures et quart — восемь пятнадцать.",scKa:"თქვი ფრანგულად: „მე 8:15-ზე გავდივარ.“",exKa:"Huit heures et quart ნიშნავს რვა საათსა და თხუთმეტ წუთს."},
{item:"l8_tot",sc:"Скажи по-французски: «Я начинаю рано утром.»",a:"Je commence tôt le matin.",o:["Je me lève à sept heures.","Je prépare le petit déjeuner."],ex:"Tôt — рано, tard — поздно.",scKa:"თქვი ფრანგულად: „მე დილით ადრე ვიწყებ.“",exKa:"Tôt ადრეა, tard — გვიან."},
{item:"l8_habitude",sc:"Скажи по-французски: «Обычно я хожу пешком.»",a:"D’habitude, je vais à pied.",o:["Je travaille du lundi au vendredi.","Je fais les courses après le travail."],ex:"D’habitude — обычно. Можно поставить в начале фразы.",scKa:"თქვი ფრანგულად: „მე ჩვეულებრივ ფეხით დავდივარ.“",exKa:"D’habitude ნიშნავს „ჩვეულებრივ“. შეგიძლია წინადადების დასაწყისში თქვა."},
{item:"l8_travail",sc:"Скажи по-французски: «Я работаю с понедельника по пятницу.»",a:"Je travaille du lundi au vendredi.",o:["D’habitude, je vais à pied.","Je fais les courses après le travail."],ex:"Du lundi au vendredi — от понедельника до пятницы включительно.",scKa:"თქვი ფრანგულად: „მე ორშაბათიდან პარასკევის ჩათვლით ვმუშაობ.“",exKa:"Du lundi au vendredi — ორშაბათიდან პარასკევის ჩათვლით."},
{item:"l8_marche",sc:"Скажи по-французски: «После работы я иду за покупками.»",a:"Je fais les courses après le travail.",o:["D’habitude, je vais à pied.","Je travaille du lundi au vendredi."],ex:"Faire les courses — купить продукты или повседневные вещи.",scKa:"თქვი ფრანგულად: „მე სამსახურის შემდეგ საყიდლებზე მივდივარ.“",exKa:"Faire les courses ნიშნავს სურსათის ან ყოველდღიურად საჭირო ნივთების ყიდვას."},
{item:"l8_rare",sc:"Скажи по-французски: «Я редко езжу на автобусе.»",a:"Je prends rarement le bus.",o:["D’habitude, je vais à pied.","Je travaille du lundi au vendredi."],ex:"Rarement — редко. Souvent — часто.",scKa:"თქვი ფრანგულად: „მე ავტობუსით იშვიათად ვმგზავრობ.“",exKa:"Rarement იშვიათადაა, souvent — ხშირად."},
{item:"l8_ouvert",sc:"Скажи по-французски: «Зал открыт с десяти до восемнадцати.»",a:"La salle est ouverte de dix à dix-huit heures.",o:["La pause dure une demi-heure.","Je suis libre entre midi et deux heures."],ex:"De dix à dix-huit heures — зал открывается в 10:00 и закрывается в 18:00.",scKa:"თქვი ფრანგულად: „დარბაზი 10:00-დან 18:00-მდე ღიაა.“",exKa:"De dix à dix-huit heures გვეუბნება, როდის იხსნება და როდის იკეტება."},
{item:"l8_pause",sc:"Скажи по-французски: «Перерыв длится полчаса.»",a:"La pause dure une demi-heure.",o:["La salle est ouverte de dix à dix-huit heures.","Je suis libre entre midi et deux heures."],ex:"Une demi-heure — тридцать минут.",scKa:"თქვი ფრანგულად: „შესვენება ნახევარი საათი გრძელდება.“",exKa:"Une demi-heure ოცდაათი წუთია."},
{item:"l8_entre",sc:"Скажи по-французски: «Я {свободен|свободна} с полудня до двух часов дня.»",a:"Je suis libre entre midi et deux heures.",o:["La salle est ouverte de dix à dix-huit heures.","La pause dure une demi-heure."],ex:"Entre midi et deux heures — с 12:00 до 14:00.",scKa:"თქვი ფრანგულად: „შუადღის თორმეტიდან ორ საათამდე თავისუფალი ვარ.“",exKa:"Entre midi et deux heures ნიშნავს 12:00-დან 14:00-მდე."},
{item:"l8_weekend",sc:"Скажи по-французски: «По воскресеньям я не работаю.»",a:"Le dimanche, je ne travaille pas.",o:["La salle est ouverte de dix à dix-huit heures.","La pause dure une demi-heure."],ex:"Le dimanche здесь «по воскресеньям», а не одно воскресенье.",scKa:"თქვი ფრანგულად: „მე კვირაობით არ ვმუშაობ.“",exKa:"Le dimanche აქ „კვირაობით“-ს ნიშნავს და არა მხოლოდ ერთ კვირა დღეს."},
{item:"l8_avant",sc:"Скажи по-французски: «Перед выходом я пью кофе.»",a:"Avant de partir, je bois un café.",o:["Ensuite, je prends le tram.","Après le déjeuner, je retourne au bureau."],ex:"Avant de partir — до того, как уйду.",scKa:"თქვი ფრანგულად: „მე გასვლამდე ყავას ვსვამ.“",exKa:"Avant de partir ნიშნავს „გასვლამდე“."},
{item:"l8_ensuite",sc:"Скажи по-французски: «Потом я сажусь на трамвай.»",a:"Ensuite, je prends le tram.",o:["Avant de partir, je bois un café.","Après le déjeuner, je retourne au bureau."],ex:"Ensuite — «потом». Так можно сказать, что ты делаешь дальше.",scKa:"თქვი ფრანგულად: „მე მერე ტრამვაიში ვჯდები.“",exKa:"Ensuite ნიშნავს „მერე“. ასე შეგიძლია თქვა, შემდეგ რას აკეთებ."},
{item:"l8_apres",sc:"Скажи по-французски: «После обеда я возвращаюсь в офис.»",a:"Après le déjeuner, je retourne au bureau.",o:["Avant de partir, je bois un café.","Ensuite, je prends le tram."],ex:"Après — после. Avant — до.",scKa:"თქვი ფრანგულად: „მე სადილის შემდეგ ოფისში ვბრუნდები.“",exKa:"Après ნიშნავს „შემდეგ“, avant — „მანამდე“."},
{item:"l8_soir",sc:"Скажи по-французски: «Вечером я ложусь около одиннадцати.»",a:"Le soir, je me couche vers onze heures.",o:["Avant de partir, je bois un café.","Ensuite, je prends le tram."],ex:"Vers onze heures — примерно в одиннадцать.",scKa:"თქვი ფრანგულად: „მე საღამოს, დაახლოებით თერთმეტ საათზე ვწვები.“",exKa:"Vers onze heures ნიშნავს „დაახლოებით თერთმეტ საათზე“."},
{item:"l8_imprevu",sc:"Скажи по-французски: «Сегодня моё расписание меняется.»",a:"Aujourd’hui, mon horaire change.",o:["Je vais arriver un peu plus tard.","Je termine à six heures au lieu de cinq."],ex:"Aujourd’hui — сегодня. Mon horaire — моё расписание.",scKa:"თქვი ფრანგულად: „დღეს ჩემი განრიგი იცვლება.“",exKa:"Aujourd’hui დღეს ნიშნავს, mon horaire — ჩემს განრიგს."},
{item:"l8_arriver",sc:"Скажи по-французски: «Я приду немного позже.»",a:"Je vais arriver un peu plus tard.",o:["Aujourd’hui, mon horaire change.","Je termine à six heures au lieu de cinq."],ex:"Un peu plus tard — немного позже. Je vais arriver — «я приду».",scKa:"თქვი ფრანგულად: „მე ცოტა მოგვიანებით მოვალ.“",exKa:"Un peu plus tard — „ცოტა მოგვიანებით“. Je vais arriver — „მოვალ“."},
{item:"l8_finir",sc:"Скажи по-французски: «Я заканчиваю в шесть вместо пяти.»",a:"Je termine à six heures au lieu de cinq.",o:["Aujourd’hui, mon horaire change.","Je vais arriver un peu plus tard."],ex:"Au lieu de… — вместо…",scKa:"თქვი ფრანგულად: „მე ხუთის ნაცვლად ექვსზე ვამთავრებ.“",exKa:"Au lieu de… ნიშნავს „…-ის ნაცვლად“."},
{item:"l8_avertir",sc:"Скажи по-французски: «Я предупрежу тебя, если опоздаю.»",a:"Je te préviens si je suis en retard.",o:["Aujourd’hui, mon horaire change.","Je vais arriver un peu plus tard."],ex:"Si — если. Être en retard — опаздывать.",scKa:"თქვი ფრანგულად: „თუ დამაგვიანდება, შეგატყობინებ.“",exKa:"Si ნიშნავს „თუ“, être en retard — დაგვიანებას."}
];
const TYPE=[
{item:"l8_leve",fr:"Je me lève à sept heures.",ph:"жё мё лэв а сэт ёр",ru:"Я встаю в семь.",ka:"მე შვიდ საათზე ვდგები."},
{item:"l8_prepare",fr:"Je prépare le petit déjeuner.",ph:"жё прэпар лё пёти дэжёнэ",ru:"Я готовлю завтрак.",ka:"მე საუზმეს ვამზადებ."},
{item:"l8_part",fr:"Je pars à huit heures et quart.",ph:"жё пар а юит ёр э кар",ru:"Я выхожу в 8:15.",ka:"მე 8:15-ზე გავდივარ."},
{item:"l8_tot",fr:"Je commence tôt le matin.",ph:"жё команс то лё матэн",ru:"Я начинаю рано утром.",ka:"მე დილით ადრე ვიწყებ."},
{item:"l8_habitude",fr:"D’habitude, je vais à pied.",ph:"дабитюд жё вэ а пье",ru:"Обычно я хожу пешком.",ka:"მე ჩვეულებრივ ფეხით დავდივარ."},
{item:"l8_travail",fr:"Je travaille du lundi au vendredi.",ph:"жё травай дю лэнди о вандрёди",ru:"Я работаю с понедельника по пятницу.",ka:"მე ორშაბათიდან პარასკევის ჩათვლით ვმუშაობ."},
{item:"l8_marche",fr:"Je fais les courses après le travail.",ph:"жё фэ ле курс апрэ лё травай",ru:"После работы я иду за покупками.",ka:"მე სამსახურის შემდეგ საყიდლებზე მივდივარ."},
{item:"l8_rare",fr:"Je prends rarement le bus.",ph:"жё пран рарман лё бюс",ru:"Я редко езжу на автобусе.",ka:"მე ავტობუსით იშვიათად ვმგზავრობ."},
{item:"l8_ouvert",fr:"La salle est ouverte de dix à dix-huit heures.",ph:"ла саль э тувэрт дё ди за диз-юит ёр",ru:"Зал открыт с десяти до восемнадцати.",ka:"დარბაზი 10:00-დან 18:00-მდე ღიაა."},
{item:"l8_pause",fr:"La pause dure une demi-heure.",ph:"ла поз дюр юн дёми-ёр",ru:"Перерыв длится полчаса.",ka:"შესვენება ნახევარი საათი გრძელდება."},
{item:"l8_entre",fr:"Je suis libre entre midi et deux heures.",ph:"жё сюи либр антр миди э дёз ёр",ru:"Я {свободен|свободна} с полудня до двух часов дня.",ka:"შუადღის თორმეტიდან ორ საათამდე თავისუფალი ვარ."},
{item:"l8_weekend",fr:"Le dimanche, je ne travaille pas.",ph:"лё диманш жё нё травай па",ru:"По воскресеньям я не работаю.",ka:"მე კვირაობით არ ვმუშაობ."},
{item:"l8_avant",fr:"Avant de partir, je bois un café.",ph:"аван дё партир жё буа эн кафэ",ru:"Перед выходом я пью кофе.",ka:"მე გასვლამდე ყავას ვსვამ."},
{item:"l8_ensuite",fr:"Ensuite, je prends le tram.",ph:"ансюит жё пран лё трам",ru:"Потом я сажусь на трамвай.",ka:"მე მერე ტრამვაიში ვჯდები."},
{item:"l8_apres",fr:"Après le déjeuner, je retourne au bureau.",ph:"апрэ лё дэжёнэ жё рётурн о бюро",ru:"После обеда я возвращаюсь в офис.",ka:"მე სადილის შემდეგ ოფისში ვბრუნდები."},
{item:"l8_soir",fr:"Le soir, je me couche vers onze heures.",ph:"лё суар жё мё куш вэр онз ёр",ru:"Вечером я ложусь около одиннадцати.",ka:"მე საღამოს, დაახლოებით თერთმეტ საათზე ვწვები."},
{item:"l8_imprevu",fr:"Aujourd’hui, mon horaire change.",ph:"ожурдюи мон норэр шанж",ru:"Сегодня моё расписание меняется.",ka:"დღეს ჩემი განრიგი იცვლება."},
{item:"l8_arriver",fr:"Je vais arriver un peu plus tard.",ph:"жё вэ заривэ эн пё плю тар",ru:"Я приду немного позже.",ka:"მე ცოტა მოგვიანებით მოვალ."},
{item:"l8_finir",fr:"Je termine à six heures au lieu de cinq.",ph:"жё тэрмин а си зёр о льё дё сэнк",ru:"Я заканчиваю в шесть вместо пяти.",ka:"მე ხუთის ნაცვლად ექვსზე ვამთავრებ."},
{item:"l8_avertir",fr:"Je te préviens si je suis en retard.",ph:"жё тё прэвьен си жё сюи зан рётар",ru:"Я предупрежу тебя, если опоздаю.",ka:"თუ დამაგვიანდება, შეგატყობინებ."}
];
const DIAL=[
{w:"Lina",fr:"Salut, je termine à dix-huit heures au lieu de dix-sept heures.",ru:"Привет, я заканчиваю в шесть вечера вместо пяти.",p:1.17,ka:"გამარჯობა, 17:00-ის ნაცვლად 18:00-ზე ვამთავრებ."},
{w:"Émile",fr:"Tu peux venir après le travail ?",ru:"Ты можешь прийти после работы?",p:0.85,ka:"სამსახურის შემდეგ შეგიძლია მოსვლა?"},
{w:"Lina",fr:"Oui. Je vais arriver vers six heures et demie.",ru:"Да. Я приду примерно в половине седьмого вечера.",p:1.17,ka:"კი. საღამოს შვიდის ნახევრისთვის მოვალ."},
{w:"Émile",fr:"D’accord. On se voit devant le cinéma.",ru:"Хорошо. Встретимся перед кинотеатром.",p:0.85,ka:"კარგი. კინოთეატრის წინ შევხვდეთ."}
];
const DQ=[
{q:"Во сколько она теперь заканчивает?",a:"В шесть вечера",o:["В пять","В семь"],qKa:"ახლა რომელ საათზე ამთავრებს?",aKa:"საღამოს ექვსზე",oKa:["ხუთზე","შვიდზე"]},
{q:"Где они встретятся?",a:"Перед кинотеатром",o:["Перед вокзалом","В офисе"],qKa:"სად შეხვდებიან?",aKa:"კინოთეატრის წინ",oKa:["სადგურის წინ","ოფისში"]},
{q:"Когда она придёт?",a:"Около 18:30",o:["Около 17:30","Ровно в 17:00"],qKa:"როდის მივა?",aKa:"18:30-ისთვის",oKa:["17:30-ისთვის","ზუსტად 17:00-ზე"]}
];
const OQ=[
{q:"À quelle heure vous levez-vous ?",item:"l8_leve",ru:"Во сколько вы встаёте?",a:"Je me lève à sept heures.",ka:"რომელ საათზე დგებით?"},
{q:"Comment allez-vous au travail d’habitude ?",item:"l8_habitude",ru:"Как вы обычно добираетесь до работы?",a:"D’habitude, je vais à pied.",ka:"სამსახურში ჩვეულებრივ როგორ მიდიხართ?"},
{q:"Pouvez-vous venir à cinq heures aujourd’hui ?",item:"l8_finir",ru:"Можете прийти сегодня в пять?",a:"Non, je termine à six heures au lieu de cinq.",ka:"დღეს ხუთ საათზე შეგიძლიათ მოსვლა?"}
];
const RULES=[
{n:1,ru:"Утро",ka:"დილა",html:()=>"<p>"+esc(T("Запомни вместе: je me lève — «я встаю».","ერთად დაიმახსოვრე: je me lève — „მე ვდგები“."))+"</p>"+exl("Je me lève à sept heures.",T("Я встаю в семь.","მე შვიდ საათზე ვდგები."))+exl("Je prépare le petit déjeuner.",T("Я готовлю завтрак.","მე საუზმეს ვამზადებ."))},
{n:2,ru:"Что обычно делаем",ka:"რას ვაკეთებთ ხშირად",html:()=>"<p>"+esc(T("D’habitude — обычно. Можно поставить в начале фразы.","D’habitude ნიშნავს „ჩვეულებრივ“. შეგიძლია წინადადების დასაწყისში თქვა."))+"</p>"+exl("D’habitude, je vais à pied.",T("Обычно я хожу пешком.","მე ჩვეულებრივ ფეხით დავდივარ."))+exl("Je travaille du lundi au vendredi.",T("Я работаю с понедельника по пятницу.","მე ორშაბათიდან პარასკევის ჩათვლით ვმუშაობ."))},
{n:3,ru:"Читаем расписание",ka:"განრიგის წაკითხვა",html:()=>"<p>"+esc(T("De dix à dix-huit heures — зал открывается в 10:00 и закрывается в 18:00.","De dix à dix-huit heures გვეუბნება, როდის იხსნება და როდის იკეტება."))+"</p>"+exl("La salle est ouverte de dix à dix-huit heures.",T("Зал открыт с десяти до восемнадцати.","დარბაზი 10:00-დან 18:00-მდე ღიაა."))+exl("La pause dure une demi-heure.",T("Перерыв длится полчаса.","შესვენება ნახევარი საათი გრძელდება."))},
{n:4,ru:"Рассказать по порядку",ka:"ამბის მოყოლა თანმიმდევრობით",html:()=>"<p>"+esc(T("Avant de partir — до того, как уйду.","Avant de partir ნიშნავს „გასვლამდე“."))+"</p>"+exl("Avant de partir, je bois un café.",T("Перед выходом я пью кофе.","მე გასვლამდე ყავას ვსვამ."))+exl("Ensuite, je prends le tram.",T("Потом я сажусь на трамвай.","მე მერე ტრამვაიში ვჯდები."))},
{n:5,ru:"Изменить планы",ka:"გეგმის შეცვლა",html:()=>"<p>"+esc(T("Aujourd’hui — сегодня. Mon horaire — моё расписание.","Aujourd’hui დღეს ნიშნავს, mon horaire — ჩემს განრიგს."))+"</p>"+exl("Aujourd’hui, mon horaire change.",T("Сегодня моё расписание меняется.","დღეს ჩემი განრიგი იცვლება."))+exl("Je vais arriver un peu plus tard.",T("Я приду немного позже.","მე ცოტა მოგვიანებით მოვალ."))}
];
const RULE_FOR={l8_leve:1,l8_habitude:2,l8_ouvert:3,l8_avant:4,l8_imprevu:5};
(window.LESSONS=window.LESSONS||[]).push({n:8,fr:"Une journée dans ma vie",ru:"Мой обычный день",ka:"ჩემი ერთი დღე",
med:{kind:"SMS",fr:["Aujourd’hui, mon horaire change.","Je termine à six heures au lieu de cinq.","Je vais arriver un peu plus tard.","Nina"],items:["l8_finir","l8_arriver"],pts:[{ru:"Это пишет Нина: сегодня у неё другое расписание.",ka:"ნინა წერს, რომ დღეს განრიგი შეეცვალა."},{ru:"Она заканчивает в 6, а не в 5.",ka:"ხუთის ნაცვლად ექვსზე ამთავრებს."},{ru:"Она придёт немного позже.",ka:"ცოტა გვიან მოვა."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l8_leve","l8_habitude","l8_finir"],dq:DQ,about:["Salut ! D’habitude, je termine à cinq heures.","Aujourd’hui, mon horaire change.","Je vais arriver vers six heures et demie.","On se voit devant le cinéma."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Изменение расписания",ka:"შეცვლილი განრიგი",scene:"Послушай и узнай, как меняется время встречи.",sceneKa:"მოუსმინე და გაიგე, როგორ იცვლება შეხვედრის დრო."},place:"Напиши знакомому о том, что обычно делаешь и что изменилось сегодня.",placeKa:"ნაცნობს მისწერე, რას აკეთებ ჩვეულებრივ და რა შეიცვალა დღეს.",frame:["Salut ! D’habitude, je …","Aujourd’hui, …","Je vais arriver vers …","On se voit …"],
packs:[
[
{fr:"le réveil",ru:"будильник",ka:"მაღვიძარა"},
{fr:"le petit déjeuner",ru:"завтрак",ka:"საუზმე"},
{fr:"une douche",ru:"душ",ka:"შხაპი"},
{fr:"le travail",ru:"работа",ka:"სამუშაო"},
{fr:"une pause",ru:"перерыв",ka:"შესვენება"},
{fr:"le déjeuner",ru:"обед",ka:"სადილი"},
{fr:"un horaire",ru:"расписание",ka:"განრიგი"},
{fr:"le coucher",ru:"отход ко сну",ka:"დაძინების დრო"}
],
[
{fr:"un jour ouvré",ru:"рабочий день",ka:"სამუშაო დღე"},
{fr:"un jour férié",ru:"официальный праздничный день",ka:"ოფიციალური უქმე დღე"},
{fr:"le matin",ru:"утро",ka:"დილა"},
{fr:"l’après-midi",ru:"вторая половина дня",ka:"შუადღის შემდეგ"},
{fr:"le soir",ru:"вечер",ka:"საღამო"},
{fr:"avant l’ouverture",ru:"до открытия",ka:"გახსნამდე"},
{fr:"après la fermeture",ru:"после закрытия",ka:"დაკეტვის შემდეგ"},
{fr:"au lieu de",ru:"вместо",ka:"ნაცვლად"}
]
]});
})();
