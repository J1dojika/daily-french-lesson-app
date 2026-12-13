/* Lesson 2 · Moi et ma famille: content. Phrase ids are permanent: never rename or reuse one.
   Draft: docs/lessons/lesson-02.md. Personal details come from the Sheet: {age} {agePh} {ageRu} (birth date),
   {job} (a French sentence), {partner} (the other learner's name), {bornFr} {bornRu} {bornKa} {bornPh} (birthplace),
   {since} {sincePh} (year of arrival in France). */
(function(){
/* The app's helpers, given by index.html (window.LH) when a rule card is drawn. */
const T=(a,b)=>window.LH.T(a,b),KA=()=>window.LH.KA(),esc=s=>window.LH.esc(s),sb=(...a)=>window.LH.sb(...a),exl=(a,b)=>window.LH.exl(a,b);
const BLOCKS=[
{id:1,ru:"Обо мне",fr:"Parler de moi",ka:"ჩემ შესახებ"},
{id:2,ru:"Моя семья",fr:"Ma famille",ka:"ჩემი ოჯახი"},
{id:3,ru:"Работа",fr:"Le travail",ka:"სამსახური"},
{id:4,ru:"Вопросы на экзамене",fr:"Les questions de l'examinateur",ka:"კითხვები გამოცდაზე"},
{id:5,ru:"Познакомить",fr:"Présenter quelqu'un",ka:"ვინმეს გაცნობა"}
];
const ITEMS=[
{id:"l2_age",b:1,fr:"J'ai {age} ans.",ph:"жэ {agePh}",ru:"Мне {ageRu}.",note:"По-французски возраст как будто «имеют»: J'ai … ans — «у меня … лет». Число и ans [ан] склеиваются: deux ans [дё за́н], neuf ans [нё ва́н].",ka:"მე {age} წლის ვარ.",noteKa:"ფრანგულად ასაკზე ასე ამბობენ: J'ai … ans — სიტყვასიტყვით: „მე მაქვს … წელი“. ქართულად კი ვამბობთ: „მე … წლის ვარ“. რიცხვი და ans [ан] ერთად გამოითქმის: deux ans [дё за́н], neuf ans [нё ва́н]."},
{id:"l2_nationalite",b:1,fr:"Je suis {géorgien|géorgienne}.",ph:"жё сюи́ {жеоржье́(н)|жеоржье́н}",ru:"Я {грузин|грузинка}.",note:"Послушай géorgien: конец слова звучит в нос, «н» отдельно не слышно, поэтому в подсказке оно в скобках. А в конце géorgienne «н» слышно чётко. Послушай оба слова в правиле 3.",ka:"მე ქართველი ვარ.",noteKa:"მოუსმინე, როგორ ჟღერს géorgien: სიტყვის ბოლო ცხვირით ჟღერს და „ნ“ ცალკე არ ისმის, ამიტომ მინიშნებაში ფრჩხილებშია. géorgienne-ის ბოლოს კი „ნ“ მკაფიოდ ისმის. ორივე სიტყვას მე-3 წესში მოუსმინე.",no:["l2_ne"]},
{id:"l2_ne",b:1,fr:"Je suis {né|née} à {bornFr}.",ph:"жё сюи́ нэ а {bornPh}",ru:"Я {родился|родилась} {bornRu}.",note:"né и née звучат одинаково: [нэ]. Для женщины на письме добавляется e.",ka:"მე {bornKa} დავიბადე.",noteKa:"né და née ერთნაირად ჟღერს: [нэ]. ქალის შემთხვევაში მხოლოდ დაწერისას ემატება e.",no:["l2_nationalite"]},
{id:"l2_depuis",b:1,fr:"J'habite en France depuis {since}.",ph:"жаби́т ан франс дёпюи́ {sincePh}",ru:"Я живу во Франции с {since} года.",note:"depuis [дёпюи́] = «с» (с какого времени). Год говорят как обычное число: 2015 — deux mille quinze [дё миль кэнз]. Послушай и повтори число целиком.",tiles:["J'habite","en France","depuis","{since}."],ka:"მე საფრანგეთში {since} წლიდან ვცხოვრობ.",noteKa:"depuis [дёпюи́] = „-დან“ (როდიდან?). წლის რიცხვი ჩვეულებრივი რიცხვივით ითქმის: 2015 — deux mille quinze [дё миль кэнз] — ორი ათას თხუთმეტი. მოუსმინე და რიცხვი მთლიანად გაიმეორე.",no:["l2_cote"]},
{id:"l2_cote",b:1,fr:"J'habite à côté de Valence.",ph:"жаби́т а коте́ дё вала́нс",ru:"Я живу рядом с Валансом.",note:"à côté de = рядом с. Точнее, чем «J'habite à Valence», если живёшь не в самом Валансе.",ka:"მე ვალანსთან ახლოს ვცხოვრობ.",noteKa:"à côté de = ახლოს, გვერდით. უფრო ზუსტია, ვიდრე „J'habite à Valence“, თუ თავად ვალანსში არ ცხოვრობ.",no:["l2_depuis"]},
{id:"l2_marie",b:2,fr:"Je suis {marié|mariée}.",ph:"жё сюи́ марье́",ru:"Я {женат|замужем}.",note:"По-русски мужчина «женат», а женщина «замужем» — разные слова. По-французски одно: marié. Женщина пишет mariée, но звучит так же.",ka:"მე დაქორწინებული ვარ.",noteKa:"ქართულად ორივე შემთხვევაში ვამბობთ „დაქორწინებული ვარ“. ფრანგულად კაცი წერს marié-ს, ქალი კი — mariée-ს. ორივე ერთნაირად ჟღერს.",no:["l2_esmarie"]},
{id:"l2_deuxfils",b:2,fr:"J'ai deux fils.",ph:"жэ дё фис",ru:"У меня два сына.",note:"fils читается [фис]: l молчит, а s звучит, это редкий случай. Одно слово и для одного сына, и для двух.",ka:"მე ორი ვაჟიშვილი მყავს.",noteKa:"fils იკითხება [фис]: l არ ისმის, s კი ისმის — ეს იშვიათი შემთხვევაა. ერთი სიტყვაა ერთი ვაჟიშვილისთვისაც და ორისთვისაც.",no:["l2_cestfils"]},
{id:"l2_aine",b:2,fr:"Mon fils aîné habite à Paris.",ph:"мон фис энэ́ аби́т а пари́",ru:"Мой старший сын живёт в Париже.",note:"aîné [энэ́] = старший. В Paris s на конце молчит: [пари́].",tiles:["Mon fils","aîné","habite","à Paris."],ka:"ჩემი უფროსი ვაჟიშვილი პარიზში ცხოვრობს.",noteKa:"aîné [энэ́] = უფროსი. Paris-ში ბოლო s არ იკითხება: [пари́].",no:["l2_cadet"]},
{id:"l2_cadet",b:2,fr:"Mon fils cadet habite avec nous.",ph:"мон фис кадэ́ аби́т аве́к ну",ru:"Мой младший сын живёт с нами.",note:"cadet [кадэ́] = младший. avec nous [аве́к ну] = с нами.",ka:"ჩემი უმცროსი ვაჟიშვილი ჩვენთან ერთად ცხოვრობს.",noteKa:"cadet [кадэ́] = უმცროსი. avec nous [аве́к ну] = ჩვენთან ერთად.",no:["l2_aine"]},
{id:"l2_famille",b:2,fr:"J'ai de la famille en France.",ph:"жэ дё ля фами́й ан франс",ru:"У меня есть родственники во Франции.",note:"Послушай, как заканчивается famille [фами́й]: в конце слышен звук, похожий на русское «й».",ka:"მე საფრანგეთში ნათესავები მყავს.",noteKa:"მოუსმინე, როგორ მთავრდება famille [фами́й]. ბოლოს რუსული „й“-ს მსგავსი ხმა ისმის."},
{id:"l2_cherche",b:3,fr:"Je cherche du travail.",ph:"жё шерш дю трава́й",ru:"Я ищу работу.",note:"travail [трава́й] = работа: ail читается «ай».",ka:"მე სამსახურს ვეძებ.",noteKa:"travail [трава́й] = სამსახური, სამუშაო: ail იკითხება «აი»."},
{id:"l2_inscrit",b:3,fr:"Je suis {inscrit|inscrite} à France Travail.",ph:"жё сюи́ {энскри́|энскри́т} а франс трава́й",ru:"Я {зарегистрирован|зарегистрирована} в France Travail.",note:"France Travail — служба занятости (раньше Pôle emploi). Здесь мужчину и женщину слышно: inscrit [энскри́], inscrite [энскри́т] — «т» звучит.",ka:"მე France Travail-ში ვარ რეგისტრირებული.",noteKa:"France Travail — დასაქმების სამსახური (ადრე Pôle emploi). აქ კაცისა და ქალის ფორმები განსხვავებულად გამოითქმის: inscrit [энскри́] — კაცის ფორმა; inscrite [энскри́т] — ქალის ფორმა. ქალის ფორმაში ბოლო «ტ» ისმის."},
{id:"l2_arret",b:3,fr:"Je suis en arrêt de travail.",ph:"жё сюи́ ан нарэ́ дё трава́й",ru:"Я на больничном.",note:"arrêt de travail: врач выдал справку, и я временно не работаю. en и arrêt склеиваются: [ан нарэ́]. travail — то же слово, что в «Je cherche du travail».",ka:"მე ბიულეტენზე ვარ.",noteKa:"arrêt de travail: ექიმის ცნობა მაქვს და დროებით არ ვმუშაობ. en და arrêt ერთმანეთს ებმის: [ан нарэ́]. travail — იგივე სიტყვაა, რაც «Je cherche du travail»-ში."},
{id:"l2_quelage",b:4,fr:"Quel âge avez-vous ?",ph:"кэла́ж аве́ ву",ru:"Сколько вам лет?",note:"Запомни вопрос и ответ вместе: Quel âge avez-vous ? — J'ai 42 ans. («Сколько вам лет? — Мне 42 года.»)",ka:"რამდენი წლის ხართ?",noteKa:"კითხვა და პასუხი ერთად დაიმახსოვრე: Quel âge avez-vous ? — J'ai 42 ans. („რამდენი წლის ხართ? — 42 წლის ვარ.“)"},
{id:"l2_enfants",b:4,fr:"Vous avez des enfants ?",ph:"ву заве́ дэ занфа́н",ru:"У вас есть дети?",note:"enfants [анфа́н] = дети. Ответ: J'ai deux fils.",ka:"შვილები გყავთ?",noteKa:"enfants [анфа́н] = შვილები, ბავშვები. პასუხი: J'ai deux fils."},
{id:"l2_esmarie",b:4,fr:"Vous êtes {marié|mariée} ?",ph:"ву зэт марье́",ru:"Вы {женаты|замужем}?",note:"Послушай разницу: Vous êtes marié. («Вы женаты.») и Vous êtes marié ? («Вы женаты?»). В вопросе голос в конце поднимается, как по-русски. Ответ: Oui, je suis {marié|mariée}.",ka:"დაქორწინებული ხართ?",noteKa:"მოუსმინე განსხვავებას: Vous êtes marié. („დაქორწინებული ხართ.“) და Vous êtes marié ? („დაქორწინებული ხართ?“). კითხვაში ბოლოს ხმა მაღლა იწევს, როგორც ქართულად. პასუხი: Oui, je suis marié / mariée.",no:["l2_marie"]},
{id:"l2_depuisquand",b:4,fr:"Vous êtes en France depuis quand ?",ph:"ву зэт ан франс дёпюи́ кан",ru:"С какого времени вы во Франции?",note:"depuis quand [дёпюи́ кан] = с какого времени. Ответ: depuis {since}.",ka:"როდიდან ხართ საფრანგეთში?",noteKa:"depuis quand [дёпюи́ кан] = როდიდან. პასუხი: depuis {since}."},
{id:"l2_faites",b:4,fr:"Qu'est-ce que vous faites dans la vie ?",ph:"кэс кё ву фэт дан ля ви",ru:"Чем вы занимаетесь?",note:"Дословно «что вы делаете в жизни?». Так спрашивают, чем человек занимается: работает, учится или ищет работу.",tiles:["Qu'est-ce que","vous","faites","dans la vie ?"],ka:"რას საქმიანობთ?",noteKa:"პირდაპირი მნიშვნელობით — „რას აკეთებთ ცხოვრებაში?“ ასე კითხულობენ, რას საქმიანობს ადამიანი: მუშაობს, სწავლობს თუ სამსახურს ეძებს."},
{id:"l2_presente",b:5,fr:"Je vous présente {ma femme|mon mari}.",ph:"жё ву преза́нт {ма фам|мон мари́}",ru:"Познакомьтесь, это {моя жена|мой муж}.",note:"femme [фам] — и «жена», и «женщина». mari [мари́] = муж.",tiles:["Je","vous","présente","{ma femme.|mon mari.}"],ka:"გაიცანით, ეს {ჩემი ცოლია|ჩემი ქმარია}.",noteKa:"femme [фам] — „ცოლიც“ და „ქალიც“. mari [мари́] = ქმარი.",no:["l2_cestfils"]},
{id:"l2_cestfils",b:5,fr:"C'est mon fils.",ph:"сэ мон фис",ru:"Это мой сын.",note:"C'est [сэ] = это. Так же: C'est ma femme. C'est mon mari.",ka:"ეს ჩემი ვაჟიშვილია.",noteKa:"C'est [сэ] = ეს არის. ასევე: C'est ma femme. C'est mon mari.",no:["l2_deuxfils","l2_presente"]}
];
const GAPS=[
{item:"l2_age",t:"J'___ {age} ans.",ru:"Мне {ageRu}.",a:"ai",o:["suis","habite"],ka:"მე {age} წლის ვარ."},
{item:"l2_age",t:"J'ai {age} ___.",ru:"Мне {ageRu}.",a:"ans",o:["famille","France"],ka:"მე {age} წლის ვარ."},
{item:"l2_nationalite",t:"Je ___ {géorgien|géorgienne}.",ru:"Я {грузин|грузинка}.",a:"suis",o:["ai","viens"],ka:"მე ქართველი ვარ."},
{item:"l2_ne",t:"Je suis {né|née} ___ {bornFr}.",ru:"Я {родился|родилась} {bornRu}.",a:"à",o:["de","avec"],ka:"მე {bornKa} დავიბადე."},
{item:"l2_depuis",t:"J'habite en France ___ {since}.",ru:"Я живу во Франции с {since} года.",a:"depuis",o:["à","de"],ka:"მე საფრანგეთში {since} წლიდან ვცხოვრობ."},
{item:"l2_cote",t:"J'habite à ___ de Valence.",ru:"Я живу рядом с Валансом.",a:"côté",o:["France","Paris"],ka:"მე ვალანსთან ახლოს ვცხოვრობ."},
{item:"l2_marie",t:"Je suis ___.",ru:"Я {женат|замужем}.",a:"{marié|mariée}",o:["{géorgien|géorgienne}","{inscrit|inscrite}"],ka:"მე დაქორწინებული ვარ."},
{item:"l2_deuxfils",t:"J'ai deux ___.",ru:"У меня два сына.",a:"fils",o:["ans","famille"],ka:"მე ორი ვაჟიშვილი მყავს."},
{item:"l2_aine",t:"Mon fils ___ habite à Paris.",ru:"Мой старший сын живёт в Париже.",a:"aîné",o:["cadet","deux"],ka:"ჩემი უფროსი ვაჟიშვილი პარიზში ცხოვრობს."},
{item:"l2_cadet",t:"Mon fils cadet habite ___ nous.",ru:"Мой младший сын живёт с нами.",a:"avec",o:["à","de"],ka:"ჩემი უმცროსი ვაჟიშვილი ჩვენთან ერთად ცხოვრობს."},
{item:"l2_famille",t:"J'ai de la ___ en France.",ru:"У меня есть родственники во Франции.",a:"famille",o:["femme","fils"],ka:"მე საფრანგეთში ნათესავები მყავს."},
{item:"l2_cherche",t:"Je ___ du travail.",ru:"Я ищу работу.",a:"cherche",o:["habite","suis"],ka:"მე სამსახურს ვეძებ."},
{item:"l2_inscrit",t:"Je suis {inscrit|inscrite} à France ___.",ru:"Я {зарегистрирован|зарегистрирована} в France Travail.",a:"Travail",o:["Valence","Paris"],ka:"მე France Travail-ში ვარ რეგისტრირებული."},
{item:"l2_arret",t:"Je suis en ___ de travail.",ru:"Я на больничном.",a:"arrêt",o:["France","famille"],ka:"მე ბიულეტენზე ვარ."},
{item:"l2_quelage",t:"___ âge avez-vous ?",ru:"Сколько вам лет?",a:"Quel",o:["Comment","Où"],ka:"რამდენი წლის ხართ?"},
{item:"l2_enfants",t:"Vous avez des ___ ?",ru:"У вас есть дети?",a:"enfants",o:["ans","famille"],ka:"შვილები გყავთ?"},
{item:"l2_esmarie",t:"Vous ___ {marié|mariée} ?",ru:"Вы {женаты|замужем}?",a:"êtes",o:["avez","habitez"],ka:"დაქორწინებული ხართ?"},
{item:"l2_depuisquand",t:"Vous êtes en France depuis ___ ?",ru:"С какого времени вы во Франции?",a:"quand",o:["où","quel"],ka:"როდიდან ხართ საფრანგეთში?"},
{item:"l2_faites",t:"Qu'est-ce que vous ___ dans la vie ?",ru:"Чем вы занимаетесь?",a:"faites",o:["êtes","avez"],ka:"რას საქმიანობთ?"},
{item:"l2_presente",t:"Je vous ___ {ma femme|mon mari}.",ru:"Познакомьтесь, это {моя жена|мой муж}.",a:"présente",o:["appelle","habite"],ka:"გაიცანით, ეს {ჩემი ცოლია|ჩემი ქმარია}."},
{item:"l2_cestfils",t:"C'est ___ fils.",ru:"Это мой сын.",a:"mon",o:["ma","je"],ka:"ეს ჩემი ვაჟიშვილია."}
];
const SIT=[
{item:"l2_age",sc:"На экзамене тебя спрашивают:",line:"Quel âge avez-vous ?",a:"J'ai {age} ans.",o:["J'ai deux fils.","Je suis {marié|mariée}."],ex:"Quel âge avez-vous ? — Сколько вам лет? Ответ: J'ai … ans.",scKa:"გამოცდაზე გეკითხებიან:",exKa:"Quel âge avez-vous ? — რამდენი წლის ხართ? პასუხი: J'ai … ans."},
{item:"l2_deuxfils",sc:"Тебя спрашивают:",line:"Vous avez des enfants ?",a:"J'ai deux fils.",o:["Je suis {marié|mariée}.","J'habite à côté de Valence."],ex:"enfants = дети.",scKa:"გეკითხებიან:",exKa:"enfants = შვილები."},
{item:"l2_cherche",sc:"В France Travail тебя спрашивают, чем ты занимаешься. Ты ищешь работу. Что ты ответишь?",line:"Qu'est-ce que vous faites dans la vie ?",a:"Je cherche du travail.",o:["Je suis {né|née} à {bornFr}.","J'ai de la famille en France."],ex:"Je cherche = я ищу.",scKa:"France Travail-ში გეკითხებიან, რას საქმიანობ. სამსახურს ეძებ. რას უპასუხებ?",exKa:"Je cherche = ვეძებ."},
{item:"l2_presente",sc:"Ты знакомишь {жену|мужа} с соседкой. Что ты скажешь?",a:"Je vous présente {ma femme|mon mari}.",o:["C'est mon fils.","Je suis {marié|mariée}."],ex:"Je vous présente… = познакомьтесь, это…",scKa:"გინდა, მეზობელ ქალს შენი {ცოლი|ქმარი} გააცნო. რას ეტყვი?",exKa:"Je vous présente… = გაიცანით, ეს…"},
{item:"l2_depuis",sc:"Секретарь у врача спрашивает:",line:"Vous êtes en France depuis quand ?",a:"J'habite en France depuis {since}.",o:["J'habite à côté de Valence.","J'ai {age} ans."],ex:"depuis quand = с какого времени.",scKa:"ექიმთან მდივანი გეკითხება:",exKa:"depuis quand = როდიდან."},
{item:"l2_ne",sc:"Тебя спрашивают:",line:"Où êtes-vous {né|née} ?",a:"Je suis {né|née} à {bornFr}.",o:["Je suis {géorgien|géorgienne}.","J'habite à côté de Valence."],ex:"Où êtes-vous {né|née} ? = Где вы родились?",scKa:"გეკითხებიან:",exKa:"Où êtes-vous {né|née} ? = სად დაიბადეთ?"},
{item:"l2_aine",sc:"Ты хочешь сказать, что твой старший сын живёт в Париже:",a:"Mon fils aîné habite à Paris.",o:["Mon fils cadet habite avec nous.","J'ai de la famille en France."],ex:"aîné = старший, cadet = младший.",scKa:"გინდა თქვა, რომ შენი უფროსი ვაჟიშვილი პარიზში ცხოვრობს:",exKa:"aîné = უფროსი, cadet = უმცროსი."},
{item:"l2_arret",sc:"Ты сейчас не работаешь: ты на больничном. Что ты скажешь?",a:"Je suis en arrêt de travail.",o:["Je cherche du travail.","Je suis {inscrit|inscrite} à France Travail."],ex:"arrêt de travail = больничный: врач выдал справку, и ты временно не работаешь.",scKa:"ახლა არ მუშაობ: ბიულეტენზე ხარ. რას იტყვი?",exKa:"arrêt de travail = ბიულეტენი: ექიმის ცნობა გაქვს და დროებით არ მუშაობ."},
{item:"l2_marie",sc:"Экзаменатор спрашивает:",line:"Vous êtes {marié|mariée} ?",a:"Je suis {marié|mariée}.",o:["J'ai deux fils.","Je suis {géorgien|géorgienne}."],ex:"Vous êtes… ? — Je suis…",scKa:"გამომცდელი გეკითხება:",exKa:"Vous êtes… ? — Je suis…"},
{item:"l2_famille",sc:"Сосед спрашивает, есть ли у тебя родные во Франции. Да, есть:",a:"J'ai de la famille en France.",o:["J'habite en France depuis {since}.","Je suis {marié|mariée}."],ex:"famille = семья, родные.",scKa:"მეზობელი გეკითხება, გყავს თუ არა ნათესავები საფრანგეთში. დიახ, გყავს:",exKa:"famille = ოჯახი, ნათესავები."},
{item:"l2_cestfils",sc:"Ты знакомишь соседку со своим сыном. Что ты скажешь?",a:"C'est mon fils.",o:["Je vous présente {ma femme|mon mari}.","Mon fils cadet habite avec nous."],ex:"C'est = это.",scKa:"მეზობელ ქალს შენს ვაჟიშვილს აცნობ. რას ეტყვი?",exKa:"C'est = ეს არის."},
{item:"l2_faites",sc:"Ты хочешь узнать, чем человек занимается.",a:"Qu'est-ce que vous faites dans la vie ?",o:["Quel âge avez-vous ?","Vous avez des enfants ?"],ex:"Человек может ответить, что работает, учится или ищет работу.",scKa:"გინდა გაიგო, რას საქმიანობს ეს ადამიანი.",exKa:"ადამიანს შეუძლია გიპასუხოს, რომ მუშაობს, სწავლობს ან სამსახურს ეძებს."},
{item:"l2_quelage",sc:"Ты хочешь спросить соседку, сколько ей лет:",a:"Quel âge avez-vous ?",o:["Vous avez des enfants ?","Vous êtes en France depuis quand ?"],ex:"Quel âge avez-vous ? = Сколько вам лет?",scKa:"გინდა მეზობელ ქალს ჰკითხო, რამდენი წლისაა:",exKa:"Quel âge avez-vous ? = რამდენი წლის ხართ?"},
{item:"l2_nationalite",sc:"В мэрии ты заполняешь анкету. Тебя спрашивают:",line:"Vous êtes de quelle nationalité ?",a:"Je suis {géorgien|géorgienne}.",o:["J'ai de la famille en France.","Je cherche du travail."],ex:"Vous êtes de quelle nationalité ? = Какое у вас гражданство? nationalité = гражданство.",scKa:"მერიაში ანკეტას ავსებ. გეკითხებიან:",exKa:"Vous êtes de quelle nationalité ? = რომელი ქვეყნის მოქალაქე ხართ? nationalité = მოქალაქეობა."}
];
const TYPE=[
{item:"l2_deuxfils",fr:"deux fils",ph:"дё фис",ru:"два сына",ka:"ორი ვაჟიშვილი"},
{item:"l2_cestfils",fr:"un fils",ph:"эн фис",ru:"один сын",ka:"ერთი ვაჟიშვილი"},
{item:"l2_famille",fr:"famille",ph:"фами́й",ru:"семья, родные",ka:"ოჯახი, ნათესავები"},
{item:"l2_cherche",fr:"travail",ph:"трава́й",ru:"работа",ka:"სამსახური"},
{item:"l2_enfants",fr:"enfants",ph:"анфа́н",ru:"дети",ka:"შვილები"},
{item:"l2_presente",fr:"{femme|mari}",ph:"{фам|мари́}",ru:"{жена|муж}",ka:"{ცოლი|ქმარი}"},
{item:"l2_marie",fr:"{marié|mariée}",ph:"марье́",ru:"{женат|замужем}",ka:"დაქორწინებული"},
{item:"l2_age",fr:"deux ans",ph:"дё за́н",ru:"два года",ka:"ორი წელი"}
];
/* [letters, sound in Russian, example, how to read it, sound explained in Georgian] */
const READ=[["ill","й","famille","фами́й","[й] — მოუსმინე სიტყვის ბოლოს"],["ai, aî","э","aîné","энэ́","«ე»"],["ail","ай","travail","трава́й","«აი»"],["eu","ё","deux","дё","«ო» და «ე»-ს შორის"],["qu","к","quand","кан","«კ»"],["in","«эн» в нос","inscrit","энскри́","«ენ» ცხვირით"],["ê","э","êtes","эт","«ე»"],["-s","в Paris не слышна, а в fils слышна","Paris","пари́","Paris-ის ბოლოს S არ ისმის, fils-ის ბოლოს კი ისმის"]];
const DIAL=[
{w:"L'examinatrice",fr:"Bonjour Monsieur. Asseyez-vous, s'il vous plaît.",ru:"Здравствуйте. Садитесь, пожалуйста.",p:1.25,ka:"გამარჯობა. დაბრძანდით, თუ შეიძლება."},
{w:"Levan",fr:"Bonjour Madame. Merci.",ru:"Здравствуйте. Спасибо.",p:.8,ka:"გამარჯობა. გმადლობთ."},
{w:"L'examinatrice",fr:"Comment vous appelez-vous ?",ru:"Как вас зовут?",p:1.25,ka:"რა გქვიათ?"},
{w:"Levan",fr:"Je m'appelle Levan.",ru:"Меня зовут Леван.",p:.8,ka:"მე მქვია ლევანი."},
{w:"L'examinatrice",fr:"Quel âge avez-vous ?",ru:"Сколько вам лет?",p:1.25,ka:"რამდენი წლის ხართ?"},
{w:"Levan",fr:"J'ai cinquante ans.",ru:"Мне пятьдесят лет.",p:.8,ka:"მე ორმოცდაათი წლის ვარ."},
{w:"L'examinatrice",fr:"Vous venez d'où ?",ru:"Откуда вы?",p:1.25,ka:"საიდან ხართ?"},
{w:"Levan",fr:"Je viens de Géorgie. Je suis né à Koutaïssi.",ru:"Я из Грузии. Я родился в Кутаиси.",p:.8,ka:"მე საქართველოდან ვარ. ქუთაისში დავიბადე."},
{w:"L'examinatrice",fr:"Vous êtes marié ?",ru:"Вы женаты?",p:1.25,ka:"დაქორწინებული ხართ?"},
{w:"Levan",fr:"Oui, je suis marié. Ma femme s'appelle Tamar.",ru:"Да, я женат. Мою жену зовут Тамар.",p:.8,ka:"დიახ, დაქორწინებული ვარ. ჩემს ცოლს თამარი ჰქვია."},
{w:"L'examinatrice",fr:"Vous avez des enfants ?",ru:"У вас есть дети?",p:1.25,ka:"შვილები გყავთ?"},
{w:"Levan",fr:"Oui, j'ai une fille. Elle habite à Lyon.",ru:"Да, у меня одна дочь. Она живёт в Лионе.",p:.8,ka:"დიახ, ერთი ქალიშვილი მყავს. ის ლიონში ცხოვრობს."},
{w:"L'examinatrice",fr:"Qu'est-ce que vous faites dans la vie ?",ru:"Чем вы занимаетесь?",p:1.25,ka:"რას საქმიანობთ?"},
{w:"Levan",fr:"Je cherche du travail. Je suis inscrit à France Travail.",ru:"Я ищу работу. Я зарегистрирован в France Travail.",p:.8,ka:"სამსახურს ვეძებ. France Travail-ში ვარ რეგისტრირებული."},
{w:"L'examinatrice",fr:"Très bien. Merci Monsieur.",ru:"Очень хорошо. Спасибо.",p:1.25,ka:"ძალიან კარგი. გმადლობთ."}
];
/* The dialogue is built on these phrases: it comes as a session task once they are all met. */
const DIAL_ITEMS=["l2_quelage","l2_esmarie","l2_enfants","l2_faites","l2_cherche","l2_inscrit"];
const DQ=[
{q:"Сколько ему лет?",a:"50 лет",o:["40 лет","60 лет"],qKa:"რამდენი წლისაა?",aKa:"50 წლის",oKa:["40 წლის","60 წლის"]},
{q:"Где он родился?",a:"В Кутаиси",o:["В Тбилиси","В Батуми"],qKa:"სად დაიბადა?",aKa:"ქუთაისში",oKa:["თბილისში","ბათუმში"]},
{q:"Как зовут его жену?",a:"Тамар",o:["Нино","Мари"],qKa:"რა ჰქვია მის ცოლს?",aKa:"თამარი",oKa:["ნინო","მარი"]},
{q:"У Левана есть дети?",a:"Да, одна дочь",o:["Да, два сына","Нет, детей нет"],qKa:"ლევანს შვილები ჰყავს?",aKa:"დიახ, ერთი ქალიშვილი ჰყავს",oKa:["დიახ, ორი ვაჟიშვილი ჰყავს","არა, შვილები არ ჰყავს"]},
{q:"Где живёт его дочь?",a:"В Лионе",o:["В Париже","В Валансе"],qKa:"სად ცხოვრობს მისი ქალიშვილი?",aKa:"ლიონში",oKa:["პარიზში","ვალანსში"]},
{q:"Чем он занимается?",a:"Ищет работу",o:["Работает в аптеке","На пенсии"],qKa:"რას საქმიანობს?",aKa:"სამსახურს ეძებს",oKa:["აფთიაქში მუშაობს","პენსიაზეა"]}
];
/* The learner's own monologue; {job} and {partner} come from the Sheet. Empty lines are left out. */
const ABOUT=["Bonjour !","Je m'appelle {name}.","J'ai {age} ans.","Je suis {géorgien|géorgienne}, je suis {né|née} à {bornFr}.","J'habite en France depuis {since}, à côté de Valence.","Je suis {marié|mariée}.","{Ma femme s'appelle|Mon mari s'appelle} {partner}.","J'ai deux fils.","Mon fils aîné habite à Paris.","Mon fils cadet habite avec nous.","{job}"];
const OQ=[
{q:"Quel âge avez-vous ?",item:"l2_quelage",ru:"Сколько вам лет?",a:"J'ai {age} ans.",ka:"რამდენი წლის ხართ?"},
{q:"Où êtes-vous {né|née} ?",item:"l2_ne",ru:"Где вы родились?",a:"Je suis {né|née} à {bornFr}.",ka:"სად დაიბადეთ?"},
{q:"Vous êtes en France depuis quand ?",item:"l2_depuisquand",ru:"С какого времени вы во Франции?",a:"J'habite en France depuis {since}.",ka:"როდიდან ხართ საფრანგეთში?"},
{q:"Vous êtes {marié|mariée} ?",item:"l2_esmarie",ru:"Вы {женаты|замужем}?",a:"Oui, je suis {marié|mariée}.",ka:"დაქორწინებული ხართ?"},
{q:"Vous avez des enfants ?",item:"l2_enfants",ru:"У вас есть дети?",a:"Oui, j'ai deux fils.",ka:"შვილები გყავთ?"},
{q:"Qu'est-ce que vous faites dans la vie ?",item:"l2_faites",ru:"Чем вы занимаетесь?",a:"{job}",ka:"რას საქმიანობთ?"}
];
const RULES=[
{n:1,ru:"Как сказать, сколько тебе лет",ka:"როგორ თქვა, რამდენი წლის ხარ",html:()=>T(`<p>По-русски говорят: «мне 42 года». По-французски — «у меня 42 года»:</p>`,`<p>ქართულად ვამბობთ: „42 წლის ვარ“. ფრანგულად ამბობენ „მაქვს 42 წელი“:</p>`)+exl("J'ai 42 ans.",T("Мне 42 года.","42 წლის ვარ."))+T(`<p>Учим вопрос и ответ вместе:</p>`,`<p>კითხვა და პასუხი ერთად ვისწავლოთ:</p>`)+exl("Quel âge avez-vous ?",T("Сколько вам лет?","რამდენი წლის ხართ?"))},
{n:2,ru:"Мой и моя: mon, ma",ka:"ჩემი: mon და ma",html:()=>T(`<p>В этих примерах по-французски «мой» и «моя» — это <b class="frc">mon</b> и <b class="frc">ma</b>. Часто как по-русски: <b class="frc">mon fils</b> — «мой сын», <b class="frc">ma femme</b> — «моя жена». Но не всегда: <b class="frc">mon livre</b> — «моя книга». Поэтому запоминай вместе со словом.</p>`,`<p>ქართულად ორივე შემთხვევაში ვამბობთ „ჩემი“: ჩემი ვაჟიშვილი, ჩემი ცოლი. ფრანგულ მაგალითებში ორი სიტყვა გვხვდება: <b class="frc">mon</b> და <b class="frc">ma</b>. დაიმახსოვრე მთლიანად: <b class="frc">mon fils</b>, <b class="frc">ma femme</b>.</p>`)+exl("mon fils",T("мой сын","ჩემი ვაჟიშვილი"))+exl("mon mari",T("мой муж","ჩემი ქმარი"))+exl("ma femme",T("моя жена","ჩემი ცოლი"))+exl("ma famille",T("моя семья","ჩემი ოჯახი"))+exl("mon livre",T("моя книга","ჩემი წიგნი"))},
{n:3,ru:"Мужчина и женщина: иногда слышно",ka:"კაცი და ქალი: ზოგჯერ განსხვავება ისმის",html:()=>T(`<p>В уроке 1 <b class="frc">enchanté</b> и <b class="frc">enchantée</b> звучат одинаково. Здесь тоже: <b class="frc">marié / mariée</b>, <b class="frc">né / née</b>.</p><p>Но иногда разницу слышно: <b class="frc">géorgien / géorgienne</b>, <b class="frc">inscrit / inscrite</b>. Говори свою форму.</p>`,`<p>პირველ გაკვეთილზე <b class="frc">enchanté</b> და <b class="frc">enchantée</b> ერთნაირად ჟღერს. აქაც: <b class="frc">marié / mariée</b>, <b class="frc">né / née</b>.</p><p>მაგრამ ზოგჯერ განსხვავება ისმის: <b class="frc">géorgien / géorgienne</b>, <b class="frc">inscrit / inscrite</b>. თქვი შენი ფორმა.</p>`)+exl("géorgien",T("мужчина","კაცი"))+exl("géorgienne",T("женщина","ქალი"))+exl("inscrit",T("мужчина","კაცი"))+exl("inscrite",T("женщина","ქალი"))},
{n:4,ru:"Слова склеиваются",ka:"სიტყვები ერთმანეთს ეწებება",html:()=>T(`<p>Послушай: в этих примерах между словами слышен звук, похожий на «з».</p>`,`<p>მოუსმინე: ამ მაგალითებში სიტყვებს შორის „ზ“-ს მსგავსი ხმა ისმის.</p>`)+exl("vous avez","[ву заве́]")+exl("des enfants","[дэ занфа́н]")+exl("deux ans","[дё за́н]")+T(`<p>Теперь послушай отдельно <b class="frc">neuf</b> и <b class="frc">neuf ans</b>: во втором F звучит как «в».</p>`,`<p>ახლა ცალ-ცალკე მოუსმინე <b class="frc">neuf</b>-ს და <b class="frc">neuf ans</b>-ს: მეორეში F ისმის როგორც „ვ“.</p>`)+exl("neuf","[нёф]")+exl("neuf ans","[нё ва́н]")},
{n:5,ru:"Как меняется голос в вопросе",ka:"როგორ იცვლება ხმა კითხვისას",html:()=>T(`<p>«Вы женаты.» и «Вы женаты?» — те же слова, только голос в конце поднимается. По-французски так же:</p>`,`<p>„დაქორწინებული ხართ.“ და „დაქორწინებული ხართ?“ — იგივე სიტყვებია, მხოლოდ ბოლოს ხმა მაღლა იწევს. ფრანგულადაც ასეა:</p>`)+exl("Vous êtes marié.",T("Вы женаты.","დაქორწინებული ხართ."))+exl("Vous êtes marié ?",T("Вы женаты?","დაქორწინებული ხართ?"))+T(`<p>Ответ:</p>`,`<p>პასუხი:</p>`)+exl("Oui, je suis marié.",T("Да, я женат. (мужчина)","დიახ, დაქორწინებული ვარ. (კაცი)"))+exl("Oui, je suis mariée.",T("Да, я замужем. (женщина)","დიახ, დაქორწინებული ვარ. (ქალი)"))+exl("Vous avez des enfants ?",T("У вас есть дети?","შვილები გყავთ?"))},
{n:6,ru:"Как читать: новые буквы",ka:"როგორ წავიკითხოთ: ახალი ასოები",html:()=>`<p>${T("Ещё несколько сочетаний букв из этого урока:","კიდევ რამდენიმე ასოთა წყობა ამ გაკვეთილიდან. კვადრატულ ფრჩხილებში [ ] — როგორ წავიკითხოთ, რუსული ასოებით:")}</p><div class="rd">${READ.map(r=>`<div class="rdr"><b class="frc">${esc(r[0])}</b><span>→ ${esc(KA()?r[4]:r[1])}</span>${sb(r[2],r[2]+" ["+r[3]+"]",false,"chip")}</div>`).join("")}</div><div class="row">${sb("fils","fils [фис]",false,"chip")}</div>`}
];
/* The first time one of these phrases is met, its rule card comes just before it. */
const RULE_FOR={l2_age:1,l2_nationalite:3,l2_aine:2,l2_famille:6,l2_enfants:4,l2_esmarie:5};
(window.LESSONS=window.LESSONS||[]).push({n:2,fr:"Moi et ma famille",ru:"Я и моя семья",ka:"მე და ჩემი ოჯახი",
med:{kind:"SMS",fr:["Bonjour, c'est Anna, la femme de Marc.","Nous habitons à côté de vous.","Vous êtes en France depuis quand ?"],items:["l2_cote","l2_depuisquand"],pts:[{ru:"Нам пишет Анна, жена Марка.",ka:"მარკის ცოლი ანა გვწერს."},{ru:"Они живут рядом с нами.",ka:"ისინი ჩვენ გვერდით ცხოვრობენ."},{ru:"Она спрашивает, как давно мы во Франции.",ka:"გვეკითხება, რამდენი ხანია საფრანგეთში ვართ."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:DIAL_ITEMS,dq:DQ,about:ABOUT,oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Беседа на экзамене",ka:"გასაუბრება გამოცდაზე",scene:"Леван сдаёт устный экзамен. Послушай разговор 2–3 раза. Сначала без текста, как на экзамене.",sceneKa:"ლევანი ზეპირ გამოცდას აბარებს. მოუსმინე საუბარს 2–3‑ჯერ. ჯერ ტექსტის გარეშე, როგორც გამოცდაზე."},
place:"Представь, что ты на экзамене или знакомишься с соседями.",placeKa:"წარმოიდგინე, რომ გამოცდაზე ხარ ან მეზობლებს ეცნობი.",
frame:["Je m'appelle …","J'ai … ans.","Je suis … (marié / mariée).","J'ai … (enfants).","Mon fils aîné habite à …"]});
})();
