/* Lesson 1 · Bonjour: content. Phrase ids are permanent: never rename or reuse one.
   Loaded before the app script; the rules' html() runs later, once the app's helpers exist. */
(function(){
/* The app's helpers, given by index.html (window.LH) when a rule card is drawn. */
const T=(a,b)=>window.LH.T(a,b),KA=()=>window.LH.KA(),esc=s=>window.LH.esc(s),sb=(...a)=>window.LH.sb(...a),exl=(a,b)=>window.LH.exl(a,b);
const BLOCKS=[
{id:1,ru:"Здороваться и прощаться",fr:"Saluer",ka:"მისალმება და დამშვიდობება"},
{id:2,ru:"Вежливость",fr:"Être poli",ka:"თავაზიანობა"},
{id:3,ru:"Рассказать о себе",fr:"Se présenter",ka:"ვყვები ჩემ შესახებ"},
{id:4,ru:"Вопросы, которые тебе зададут",fr:"Les questions",ka:"კითხვები, რომლებსაც დაგისვამენ"},
{id:5,ru:"Спасательные фразы",fr:"Phrases de secours",ka:"მაშველი ფრაზები"}
];
const ITEMS=[
{id:"bonjour",gl:[["bon","добрый","კარგი"],["jour","день","დღე"]],b:1,fr:"Bonjour !",ph:"бонжу́р",ru:"Здравствуйте! Добрый день!",note:"Говорят утром и днём. Во Франции «Bonjour» говорят всегда, когда входят в магазин, в аптеку, к врачу. Без него — невежливо.",no:["madame","monsieur"],ka:"გამარჯობა!",noteKa:"ამბობენ დილით და დღისით. საფრანგეთში «Bonjour»-ს ყოველთვის ამბობენ, როცა მაღაზიაში, აფთიაქში ან ექიმთან შედიან. მისალმების გამოტოვება უზრდელობად ითვლება."},
{id:"bonsoir",gl:[["bon","добрый","კარგი"],["soir","вечер","საღამო"]],b:1,fr:"Bonsoir !",ph:"бонсуа́р",ru:"Добрый вечер!",note:"Вечером, примерно после 18 часов.",ka:"საღამო მშვიდობისა!",noteKa:"საღამოს, დაახლოებით 18 საათის შემდეგ."},
{id:"aurevoir",gl:[["au revoir","до свидания (дословно: «до встречи снова»)","ნახვამდის (სიტყვასიტყვით: „ხელახლა შეხვედრამდე“)"]],b:1,fr:"Au revoir !",ph:"о рёвуа́р",ru:"До свидания!",note:"Когда уходим.",ka:"ნახვამდის!",noteKa:"როცა მივდივართ."},
{id:"madame",gl:[["Bonjour","здравствуйте","გამარჯობა"],["Madame","госпожа (так обращаются к женщине)","ქალბატონო (ასე მიმართავენ ქალს)"]],b:1,fr:"Bonjour Madame !",ph:"бонжу́р мада́м",ru:"Здравствуйте! (женщине)",note:"Так вежливо здороваться с женщиной.",no:["bonjour"],ka:"გამარჯობა! (როცა ქალს ესალმები)",noteKa:"ასე თავაზიანად ესალმებიან ქალს."},
{id:"monsieur",gl:[["Bonjour","здравствуйте","გამარჯობა"],["Monsieur","господин (так обращаются к мужчине)","ბატონო (ასე მიმართავენ კაცს)"]],b:1,fr:"Bonjour Monsieur !",ph:"бонжу́р мёсьё",ru:"Здравствуйте! (мужчине)",note:"Так вежливо здороваться с мужчиной. Monsieur пишется странно, а читается «мёсьё».",no:["bonjour"],ka:"გამარჯობა! (როცა კაცს ესალმები)",noteKa:"ასე თავაზიანად ესალმებიან კაცს. Monsieur უცნაურად იწერება, იკითხება კი [мёсьё]."},
{id:"merci",b:2,fr:"Merci !",ph:"мэрси́",ru:"Спасибо!",note:"Ещё теплее: Merci beaucoup ! [мэрси́ боку́] — Большое спасибо!",ka:"გმადლობთ!",noteKa:"უფრო თბილად: Merci beaucoup ! [мэрси́ боку́] — დიდი მადლობა!"},
{id:"svp",gl:[["s'il vous plaît","пожалуйста (дословно: «если вам нравится»)","თუ შეიძლება (სიტყვასიტყვით: „თუ მოგწონთ“)"]],b:2,fr:"S'il vous plaît.",ph:"силь ву плэ",ru:"Пожалуйста (когда просим).",note:"Например: Une baguette, s'il vous plaît. [юн баге́т, силь ву плэ] — Багет, пожалуйста.",tiles:["S'il","vous","plaît."],ka:"თუ შეიძლება (როცა რამეს ვითხოვთ).",noteKa:"მაგალითად: Une baguette, s'il vous plaît. [юн баге́т, силь ву плэ] — ერთი ბაგეტი, თუ შეიძლება."},
{id:"ouimerci",gl:[["oui","да","დიახ"],["merci","спасибо","გმადლობთ"]],b:2,fr:"Oui, merci.",ph:"уи, мэрси́",ru:"Да, спасибо.",note:"Когда тебе что-то предлагают и ты хочешь.",ka:"დიახ, გმადლობთ.",noteKa:"როცა რამეს გთავაზობენ და გინდა."},
{id:"nonmerci",gl:[["non","нет","არა"],["merci","спасибо","გმადლობთ"]],b:2,fr:"Non, merci.",ph:"нон, мэрси́",ru:"Нет, спасибо.",note:"Когда тебе что-то предлагают, а ты не хочешь. Это вежливо.",ka:"არა, გმადლობთ.",noteKa:"როცა რამეს გთავაზობენ, შენ კი არ გინდა. ეს თავაზიანია."},
{id:"appelle",gl:[["je","я","მე"],["m'appelle","зовусь (меня зовут)","მქვია"]],b:3,fr:"Je m'appelle {name}.",ph:"жё мапе́ль {nameRu}",ru:"Меня зовут {nameRu}.",note:"Запомни фразу целиком. Je m'appelle… — «Меня зовут…».",tiles:["Je","m'appelle","{name}."],ka:"მე მქვია {nameKa}.",noteKa:"ეს ფრაზა მთლიანად დაიმახსოვრე. Je m'appelle… ნიშნავს „მე მქვია…“."},
{id:"habite",gl:[["j'","я","მე"],["habite","живу","ვცხოვრობ"],["à","в","-ში"],["Valence","Валанс","ვალანსი"]],b:3,fr:"J'habite à Valence.",ph:"жаби́т а вала́нс",ru:"Я живу в Валансе.",note:"Буква h не читается: habite → «аби́т».",tiles:["J'habite","à","Valence."],ka:"მე ვცხოვრობ ვალანსში.",noteKa:"ასო h არ იკითხება: habite → [аби́т]."},
{id:"viens",gl:[["je","я","მე"],["viens","прихожу (я родом)","მოვდივარ"],["de","из","-დან"],["Géorgie","Грузия","საქართველო"]],b:3,fr:"Je viens de Géorgie.",ph:"жё вьен дё жеоржи́",ru:"Я из Грузии.",note:"de = из (откуда).",tiles:["Je","viens","de","Géorgie."],ka:"მე საქართველოდან ვარ.",noteKa:"de = «-დან» (საიდან?)."},
{id:"parle",gl:[["je","я","მე"],["parle","говорю","ვლაპარაკობ"],["russe","русский язык","რუსული ენა"],["et","и","და"],["géorgien","грузинский язык","ქართული ენა"]],b:3,fr:"Je parle russe et géorgien.",ph:"жё парль рюс э жеоржье́(н)",ru:"Я говорю по-русски и по-грузински.",note:"et [э] = и. russe — русский, géorgien — грузинский, français [франсэ́] — французский.",tiles:["Je","parle","russe","et","géorgien."],ka:"მე ვლაპარაკობ რუსულად და ქართულად.",noteKa:"et [э] = და. russe — რუსული, géorgien — ქართული, français [франсэ́] — ფრანგული."},
{id:"enchante",b:3,fr:"Enchant{é|ée} !",ph:"аншанте́",ru:"Очень приятно!",note:"Говорят при знакомстве. Мужчина пишет Enchanté, женщина — Enchantée. Звучит одинаково. Почему? Для женщины в конце добавляется -e (правило 4).",ka:"სასიამოვნოა თქვენი გაცნობა!",noteKa:"ამბობენ, როცა ვინმეს ეცნობიან. კაცი წერს Enchanté, ქალი — Enchantée. ჟღერს ერთნაირად. რატომ? ქალი სიტყვის ბოლოს -e-ს ამატებს (წესი 4)."},
{id:"comment",gl:[["comment","как","როგორ (აქ: რა)"],["vous","вы","თქვენ"],["appelez-vous","зовётесь (вас зовут)","გქვიათ"]],b:4,fr:"Comment vous appelez-vous ?",ph:"кома́н ву запле́ ву",ru:"Как вас зовут?",note:"Этот вопрос тебе зададут в мэрии, у врача и на экзамене.",tiles:["Comment","vous","appelez-vous ?"],ka:"რა გქვიათ?",noteKa:"ამ კითხვას დაგისვამენ მერიაში, ექიმთან და გამოცდაზე."},
{id:"habitez",gl:[["vous","вы","თქვენ"],["habitez","живёте","ცხოვრობთ"],["où","где","სად"]],b:4,fr:"Vous habitez où ?",ph:"ву забите́ у",ru:"Где вы живёте?",note:"où [у] = где. Ответ: J'habite à Valence.",tiles:["Vous","habitez","où ?"],ka:"სად ცხოვრობთ?",noteKa:"où [у] = სად. პასუხი: J'habite à Valence."},
{id:"venez",gl:[["vous","вы","თქვენ"],["venez","приходите (вы родом)","მოდიხართ"],["d'où","откуда (de = из, où = где)","საიდან (de = -დან, où = სად)"]],b:4,fr:"Vous venez d'où ?",ph:"ву вёне́ ду",ru:"Откуда вы?",note:"d'où [ду] = откуда. Это de [дё] «из» + où [у] «где». où начинается на букву o, поэтому de теряет «e»: d'où. Ответ: Je viens de Géorgie.",tiles:["Vous","venez","d'où ?"],ka:"საიდან ხართ?",noteKa:"d'où [ду] = საიდან. ეს არის de [дё] «-დან» + où [у] «სად». où იწყება o-თი, ამიტომ de კარგავს «e»-ს: d'où. პასუხი: Je viens de Géorgie."},
{id:"comprends",gl:[["je","я","მე"],["ne … pas","не (стоит с двух сторон)","არ (ორივე მხარეს დგას)"],["comprends","понимаю","მესმის"]],b:5,fr:"Je ne comprends pas.",ph:"жё нё компра́н па",ru:"Я не понимаю.",note:"Не бойся это говорить — французы объяснят ещё раз.",tiles:["Je","ne","comprends","pas."],ka:"მე არ მესმის.",noteKa:"ნუ გეშინია ამის თქმის — ფრანგები კიდევ ერთხელ აგიხსნიან."},
{id:"repeter",gl:[["vous","вы","თქვენ"],["pouvez","можете","შეგიძლიათ"],["répéter","повторить","გამეორება"],["s'il vous plaît","пожалуйста","თუ შეიძლება"]],b:5,fr:"Vous pouvez répéter, s'il vous plaît ?",ph:"ву пуве́ репете́, силь ву плэ",ru:"Можете повторить, пожалуйста?",note:"Это можно сказать и на экзамене — это нормально.",tiles:["Vous","pouvez","répéter,","s'il","vous","plaît ?"],ka:"შეგიძლიათ კიდევ ერთხელ თქვათ, გთხოვთ?",noteKa:"ამის თქმა გამოცდაზეც შეიძლება — ეს ნორმალურია."},
{id:"lentement",gl:[["plus","более, ещё","უფრო"],["lentement","медленно","ნელა"],["s'il vous plaît","пожалуйста","თუ შეიძლება"]],b:5,fr:"Plus lentement, s'il vous plaît.",ph:"плю лантма́н, силь ву плэ",ru:"Медленнее, пожалуйста.",note:"Если говорят слишком быстро.",tiles:["Plus","lentement,","s'il","vous","plaît."],ka:"უფრო ნელა, თუ შეიძლება.",noteKa:"თუ ძალიან სწრაფად ლაპარაკობენ."}
];
const GAPS=[
{item:"bonjour",t:"Bon___ !",ru:"Добрый день!",a:"jour",o:["soir","revoir"],ka:"გამარჯობა!"},
{item:"bonsoir",t:"Bon___ !",ru:"Добрый вечер!",a:"soir",o:["jour","revoir"],ka:"საღამო მშვიდობისა!"},
{item:"aurevoir",t:"Au ___ !",ru:"До свидания!",a:"revoir",o:["soir","jour"],ka:"ნახვამდის!"},
{item:"madame",t:"Bonjour ___ !",ru:"Здравствуйте! (женщине)",a:"Madame",o:["Monsieur"],ka:"გამარჯობა! (როცა ქალს ესალმები)"},
{item:"monsieur",t:"Bonjour ___ !",ru:"Здравствуйте! (мужчине)",a:"Monsieur",o:["Madame"],ka:"გამარჯობა! (როცა კაცს ესალმები)"},
{item:"svp",t:"S'il vous ___.",ru:"Пожалуйста.",a:"plaît",o:["pas","où"],ka:"თუ შეიძლება."},
{item:"ouimerci",t:"___, merci.",ru:"Да, спасибо.",a:"Oui",o:["Non","Où"],ka:"დიახ, გმადლობთ."},
{item:"nonmerci",t:"___, merci.",ru:"Нет, спасибо.",a:"Non",o:["Oui","Nom"],ka:"არა, გმადლობთ."},
{item:"appelle",t:"___ m'appelle {name}.",ru:"Меня зовут {nameRu}.",a:"Je",o:["J'","Vous"],ka:"მე მქვია {nameKa}."},
{item:"appelle",t:"Je ___ {name}.",ru:"Меня зовут {nameRu}.",a:"m'appelle",o:["habite","parle"],ka:"მე მქვია {nameKa}."},
{item:"habite",t:"J'habite ___ Valence.",ru:"Я живу в Валансе.",a:"à",o:["de","et"],ka:"მე ვცხოვრობ ვალანსში."},
{item:"habite",t:"___habite à Valence.",ru:"Я живу в Валансе.",a:"J'",o:["Je","Vous"],ka:"მე ვცხოვრობ ვალანსში."},
{item:"viens",t:"Je viens ___ Géorgie.",ru:"Я из Грузии.",a:"de",o:["à","et"],ka:"მე საქართველოდან ვარ."},
{item:"viens",t:"Je ___ de Géorgie.",ru:"Я из Грузии.",a:"viens",o:["parle","habite"],ka:"მე საქართველოდან ვარ."},
{item:"parle",t:"Je ___ russe et géorgien.",ru:"Я говорю по-русски и по-грузински.",a:"parle",o:["viens","habite"],ka:"მე ვლაპარაკობ რუსულად და ქართულად."},
{item:"parle",t:"Je parle russe ___ géorgien.",ru:"Я говорю по-русски и по-грузински.",a:"et",o:["de","à"],ka:"მე ვლაპარაკობ რუსულად და ქართულად."},
{item:"enchante",t:"Monsieur : ___",ru:"Мужчина пишет «Очень приятно!»",a:"Enchanté !",o:["Enchantée !"],ka:"კაცი წერს «სასიამოვნოა თქვენი გაცნობა!»"},
{item:"enchante",t:"Madame : ___",ru:"Женщина пишет «Очень приятно!»",a:"Enchantée !",o:["Enchanté !"],ka:"ქალი წერს «სასიამოვნოა თქვენი გაცნობა!»"},
{item:"comment",t:"Comment vous ___-vous ?",ru:"Как вас зовут?",a:"appelez",o:["habitez","venez"],ka:"რა გქვიათ?"},
{item:"habitez",t:"Vous habitez ___ ?",ru:"Где вы живёте?",a:"où",o:["de","et"],ka:"სად ცხოვრობთ?"},
{item:"venez",t:"Vous venez ___ ?",ru:"Откуда вы?",a:"d'où",o:["où","à"],ka:"საიდან ხართ?"},
{item:"comprends",t:"Je ne comprends ___.",ru:"Я не понимаю.",a:"pas",o:["où","et"],ka:"მე არ მესმის."},
{item:"repeter",t:"Vous pouvez ___, s'il vous plaît ?",ru:"Можете повторить, пожалуйста?",a:"répéter",o:["habiter","venir"],ka:"შეგიძლიათ კიდევ ერთხელ თქვათ, გთხოვთ?"},
{item:"lentement",t:"Plus ___, s'il vous plaît.",ru:"Медленнее, пожалуйста.",a:"lentement",o:["merci","bonsoir"],ka:"უფრო ნელა, თუ შეიძლება."}
];
const SIT=[
{item:"bonjour",sc:"Утро. Ты встречаешь соседа на лестнице. Что ты скажешь?",a:"Bonjour !",o:["Bonsoir !","Au revoir !"],ex:"Утром и днём — Bonjour.",scKa:"დილაა. კიბეზე მეზობელს ხვდები. რას ეტყვი?",exKa:"დილით და დღისით — Bonjour."},
{item:"bonsoir",sc:"Вечер, 20:00. Ты приходишь в гости к соседу. Что ты скажешь?",a:"Bonsoir !",o:["Au revoir !","Merci !"],ex:"Вечером — Bonsoir.",scKa:"საღამოა, 20:00. მეზობელთან სტუმრად მიდიხარ. რას ეტყვი?",exKa:"საღამოს — Bonsoir."},
{item:"aurevoir",sc:"Ты выходишь из магазина. Что ты скажешь?",a:"Au revoir !",o:["Bonjour !","Enchant{é|ée} !"],ex:"Когда уходим — Au revoir.",scKa:"მაღაზიიდან გამოდიხარ. რას იტყვი?",exKa:"როცა მივდივართ — Au revoir."},
{item:"madame",sc:"Утро. Ты входишь в булочную. Продавец — женщина. Что ты скажешь?",a:"Bonjour Madame !",o:["Bonsoir Madame !","Au revoir Madame !"],ex:"Утром — Bonjour. К женщине — Madame.",scKa:"დილაა. საცხობში შედიხარ. გამყიდველი ქალია. რას ეტყვი?",exKa:"დილით — Bonjour. ქალს — Madame."},
{item:"monsieur",sc:"Утро. В аптеке тебя встречает мужчина. Что ты скажешь?",a:"Bonjour Monsieur !",o:["Bonjour Madame !","Au revoir Monsieur !"],ex:"К мужчине — Monsieur.",scKa:"დილაა. აფთიაქში კაცი გხვდება. რას ეტყვი?",exKa:"კაცს — Monsieur."},
{item:"merci",sc:"Продавщица даёт тебе хлеб. Что ты скажешь?",a:"Merci !",o:["Bonsoir !","Je ne comprends pas."],ex:"Когда тебе что-то дают — Merci.",scKa:"გამყიდველი პურს გაძლევს. რას ეტყვი?",exKa:"როცა რამეს გაძლევენ — Merci."},
{item:"svp",sc:"Ты просишь хлеб в булочной: «Une baguette, …»",a:"s'il vous plaît.",o:["au revoir.","je ne comprends pas."],ex:"Когда просим — s'il vous plaît.",scKa:"საცხობში პურს ითხოვ: «Une baguette, …»",exKa:"როცა ვითხოვთ — s'il vous plaît."},
{item:"ouimerci",sc:"Тебе предлагают кофе. Ты хочешь кофе.",line:"Un café ?",a:"Oui, merci.",o:["Non, merci.","Au revoir !"],ex:"Хочешь — Oui, merci.",scKa:"ყავას გთავაზობენ. ყავა გინდა.",exKa:"გინდა — Oui, merci."},
{item:"nonmerci",sc:"В магазине тебе предлагают пакет. Тебе он не нужен.",line:"Un sac ?",a:"Non, merci.",o:["Oui, merci.","Bonsoir !"],ex:"Не хочешь — Non, merci. Это вежливо.",scKa:"მაღაზიაში პარკს გთავაზობენ. არ გჭირდება.",exKa:"არ გინდა — Non, merci. ეს თავაზიანია."},
{item:"appelle",sc:"В мэрии сотрудница спрашивает тебя:",line:"Comment vous appelez-vous ?",a:"Je m'appelle {name}.",o:["J'habite à Valence.","Je viens de Géorgie."],ex:"Comment vous appelez-vous ? = Как вас зовут?",scKa:"მერიაში თანამშრომელი გეკითხება:",exKa:"Comment vous appelez-vous ? = რა გქვიათ?"},
{item:"habite",sc:"У врача тебя спрашивают:",line:"Vous habitez où ?",a:"J'habite à Valence.",o:["Je m'appelle {name}.","Je parle russe et géorgien."],ex:"Vous habitez où ? = Где вы живёте?",scKa:"ექიმთან გეკითხებიან:",exKa:"Vous habitez où ? = სად ცხოვრობთ?"},
{item:"viens",sc:"Новая соседка спрашивает тебя:",line:"Vous venez d'où ?",a:"Je viens de Géorgie.",o:["J'habite à Valence.","Merci !"],ex:"Vous venez d'où ? = Откуда вы?",scKa:"ახალი მეზობელი გეკითხება:",exKa:"Vous venez d'où ? = საიდან ხართ?"},
{item:"parle",sc:"Тебя спрашивают, на каких языках ты говоришь:",line:"Vous parlez quelles langues ?",a:"Je parle russe et géorgien.",o:["Je viens de Géorgie.","Je m'appelle {name}."],ex:"langues [ланг] = языки.",scKa:"გეკითხებიან, რომელ ენებზე საუბრობ:",exKa:"langues [ланг] = ენები."},
{item:"enchante",sc:"Ты знакомишься с женщиной. Ответ звучит одинаково для мужчины и для женщины. Как ты напишешь ответ?",line:"Je m'appelle Sophie. Enchantée !",a:"Enchant{é|ée} !",o:["Enchant{ée|é} !","Au revoir !"],ex:"Ты — {мужчина|женщина}, поэтому пишешь Enchant{é|ée}.",scKa:"ქალს ეცნობი. პასუხი კაცისთვისაც და ქალისთვისაც ერთნაირად ჟღერს. პასუხს როგორ დაწერ?",exKa:"თუ კაცი ხარ, წერ Enchanté-ს. თუ ქალი ხარ, წერ Enchantée-ს."},
{item:"comment",sc:"Ты хочешь узнать, как зовут человека. Что ты спросишь?",a:"Comment vous appelez-vous ?",o:["Vous habitez où ?","Vous venez d'où ?"],ex:"Comment vous appelez-vous ? = Как вас зовут?",scKa:"გინდა გაიგო, რა ჰქვია ადამიანს. რას ჰკითხავ?",exKa:"Comment vous appelez-vous ? = რა გქვიათ?"},
{item:"habitez",sc:"Ты хочешь узнать, где живёт человек. Что ты спросишь?",a:"Vous habitez où ?",o:["Vous venez d'où ?","Comment vous appelez-vous ?"],ex:"où = где.",scKa:"გინდა გაიგო, სად ცხოვრობს ადამიანი. რას ჰკითხავ?",exKa:"où = სად."},
{item:"venez",sc:"Ты хочешь узнать, откуда человек. Что ты спросишь?",a:"Vous venez d'où ?",o:["Vous habitez où ?","Je ne comprends pas."],ex:"d'où = откуда.",scKa:"გინდა გაიგო, საიდანაა ადამიანი. რას ჰკითხავ?",exKa:"d'où = საიდან."},
{item:"comprends",sc:"Врач говорит очень быстро, и ты ничего не {понял|поняла}. Что ты скажешь?",line:"Vous avez votre carte Vitale ?",a:"Je ne comprends pas.",o:["Enchant{é|ée} !","Bonsoir !"],ex:"Je ne comprends pas = Я не понимаю.",scKa:"ექიმი ძალიან სწრაფად ლაპარაკობს და ვერაფერი გაიგე. რას ეტყვი?",exKa:"Je ne comprends pas = მე არ მესმის."},
{item:"repeter",sc:"Ты не {расслышал|расслышала}. Попроси повторить:",a:"Vous pouvez répéter, s'il vous plaît ?",o:["Je m'appelle {name}.","Au revoir !"],ex:"répéter = повторить.",scKa:"კარგად ვერ გაიგონე. სთხოვე, გაიმეოროს:",exKa:"répéter = გამეორება."},
{item:"lentement",sc:"Человек говорит слишком быстро. Попроси говорить медленнее:",a:"Plus lentement, s'il vous plaît.",o:["Oui, merci.","Bonjour Monsieur !"],ex:"Plus lentement = медленнее.",scKa:"ადამიანი ძალიან სწრაფად ლაპარაკობს. სთხოვე, უფრო ნელა ილაპარაკოს:",exKa:"Plus lentement = უფრო ნელა."}
];
const TYPE=[
{item:"bonjour",fr:"Bonjour",ph:"бонжу́р",ru:"Здравствуйте / Добрый день",ka:"გამარჯობა"},
{item:"bonsoir",fr:"Bonsoir",ph:"бонсуа́р",ru:"Добрый вечер",ka:"საღამო მშვიდობისა"},
{item:"aurevoir",fr:"Au revoir",ph:"о рёвуа́р",ru:"До свидания",ka:"ნახვამდის"},
{item:"merci",fr:"Merci",ph:"мэрси́",ru:"Спасибо",ka:"გმადლობთ"},
{item:"madame",fr:"Madame",ph:"мада́м",ru:"мадам (к женщине)",ka:"მადამ (ქალს)"},
{item:"monsieur",fr:"Monsieur",ph:"мёсьё",ru:"месье (к мужчине)",ka:"მესიე (კაცს)"},
{item:"ouimerci",fr:"Oui",ph:"уи",ru:"Да",ka:"დიახ"},
{item:"nonmerci",fr:"Non",ph:"нон",ru:"Нет",ka:"არა"},
{item:"viens",fr:"Géorgie",ph:"жеоржи́",ru:"Грузия",ka:"საქართველო"},
{item:"habite",fr:"Valence",ph:"вала́нс",ru:"Валанс",ka:"ვალანსი"}
];
/* [letters, sound in Russian, example, how to read it, sound explained in Georgian] */
const READ=[["ou","у","vous","ву","«უ»"],["oi","уа","bonsoir","бонсуа́р","«უა»"],["au","о","au revoir","о рёвуа́р","«ო»"],["an, en","«ан» в нос","lentement","лантма́н","«ან» ცხვირით"],["on","«он» в нос","non","нон","«ონ» ცხვირით"],["é","э","répéter","репете́","«ე»"],["u","ю","russe","рюс","როგორც რუსული [ю]"],["ch","ш","enchanté","аншанте́","«შ»"],["h","не читается","habite","аби́т","არ იკითხება"],["je, de, ne","короткое «ё»","je","жё","მოკლე რუსული [ё]"]];
const DIAL=[
{w:"L'employé",fr:"Bonjour Madame !",ru:"Здравствуйте!",p:.8,ka:"გამარჯობა!"},
{w:"Nino",fr:"Bonjour Monsieur !",ru:"Здравствуйте!",p:1.25,ka:"გამარჯობა!"},
{w:"L'employé",fr:"Comment vous appelez-vous ?",ru:"Как вас зовут?",p:.8,ka:"რა გქვიათ?"},
{w:"Nino",fr:"Je m'appelle Nino.",ru:"Меня зовут Нино.",p:1.25,ka:"მე მქვია ნინო."},
{w:"L'employé",fr:"Vous venez d'où ?",ru:"Откуда вы?",p:.8,ka:"საიდან ხართ?"},
{w:"Nino",fr:"Je viens de Géorgie.",ru:"Я из Грузии.",p:1.25,ka:"მე საქართველოდან ვარ."},
{w:"L'employé",fr:"Et vous habitez où ?",ru:"А где вы живёте?",p:.8,ka:"და სად ცხოვრობთ?"},
{w:"Nino",fr:"J'habite à Valence.",ru:"Я живу в Валансе.",p:1.25,ka:"მე ვცხოვრობ ვალანსში."},
{w:"L'employé",fr:"Merci Madame. Au revoir !",ru:"Спасибо. До свидания!",p:.8,ka:"გმადლობთ. ნახვამდის!"},
{w:"Nino",fr:"Au revoir Monsieur !",ru:"До свидания!",p:1.25,ka:"ნახვამდის!"}
];
/* The dialogue is built on these phrases: it comes as a session task once they are all met. */
const DIAL_ITEMS=["comment","appelle","venez","viens","habitez","habite"];
const DQ=[
{q:"Как зовут женщину?",a:"Нино",o:["Софи","Мари"],qKa:"რა ჰქვია ქალს?",aKa:"ნინო",oKa:["სოფი","მარი"]},
{q:"Откуда она?",a:"Из Грузии",o:["Из России","Из Франции"],qKa:"საიდანაა ის?",aKa:"საქართველოდან",oKa:["რუსეთიდან","საფრანგეთიდან"]},
{q:"Где она живёт?",a:"В Валансе",o:["В Париже","В Лионе"],qKa:"სად ცხოვრობს ის?",aKa:"ვალანსში",oKa:["პარიზში","ლიონში"]},
{q:"Что она говорит в конце?",a:"До свидания",o:["Спасибо","Добрый вечер"],qKa:"რას ამბობს ბოლოს?",aKa:"ნახვამდის",oKa:["გმადლობთ","საღამო მშვიდობისა"]}
];
const ABOUT=["Bonjour !","Je m'appelle {name}.","J'habite à Valence.","Je viens de Géorgie.","Je parle russe et géorgien."];
const OQ=[
{q:"Comment vous appelez-vous ?",item:"appelle",ru:"Как вас зовут?",a:"Je m'appelle {name}.",ka:"რა გქვიათ?"},
{q:"Vous habitez où ?",item:"habite",ru:"Где вы живёте?",a:"J'habite à Valence.",ka:"სად ცხოვრობთ?"},
{q:"Vous venez d'où ?",item:"viens",ru:"Откуда вы?",a:"Je viens de Géorgie.",ka:"საიდან ხართ?"},
{q:"Vous parlez quelles langues ?",item:"parle",ru:"На каких языках вы говорите?",a:"Je parle russe et géorgien.",ka:"რომელ ენებზე საუბრობთ?"}
];
const RULES=[
{n:1,ru:"Когда говорим о себе",ka:"როცა საკუთარ თავზე ვლაპარაკობთ",html:()=>T(`<p>По-русски можно сказать «Живу в Валансе», и так понятно, что ты говоришь о себе. По-французски, когда говоришь о себе, нужно сказать <b class="frc">je</b> [жё] или его короткую форму <b class="frc">j’</b>. Послушай два примера: <b class="frc">Je parle russe.</b> <b class="frc">J'habite à Valence.</b></p>`,`<p>ქართულად შეგიძლია თქვა „რუსულად ვლაპარაკობ“ და ისედაც გასაგებია, რომ საკუთარ თავზე ამბობ. ფრანგულად კი, როცა საკუთარ თავზე ლაპარაკობ, <b class="frc">je</b> [жё] ან მისი მოკლე ფორმა <b class="frc">j’</b> უნდა თქვა. მოუსმინე ამ ორ მაგალითს: <b class="frc">Je parle russe.</b> <b class="frc">J'habite à Valence.</b></p>`)+`${exl("Je parle russe.",T("Я говорю по-русски.","მე ვლაპარაკობ რუსულად."))}${exl("J'habite à Valence.",T("Я живу в Валансе.","მე ვცხოვრობ ვალანსში."))}`},
{n:2,ru:"Когда пишем je, а когда j'?",ka:"როდის ვწერთ je-ს და როდის — j'-ს?",html:()=>T(`<p>Посмотри на первую букву следующего слова. Перед начальной <b class="frc" lang="fr">A, E, I, O</b> или <b class="frc" lang="fr">U</b> обычно <b class="frc">je</b> теряет свою «e» и прилипает к слову: <b class="frc">j'</b>. Так легче произносить.</p><p>Например: <span lang="fr">je + aime → <b class="frc">j'aime</b></span> [жэм].</p><p>С буквой H запомни этот пример: <span lang="fr">je + habite → <b class="frc">j'habite</b></span>.</p>`,`<p>შეხედე შემდეგი სიტყვის პირველ ასოს. თუ ის არის <b class="frc" lang="fr">A, E, I, O</b> ან <b class="frc" lang="fr">U</b>, ჩვეულებრივ <b class="frc">je</b> კარგავს თავის ბოლო e-ს და ხდება <b class="frc">j'</b>.</p><p>მაგალითად: <span lang="fr">je + aime → <b class="frc">j'aime</b></span> [жэм].</p><p>H-ის შემთხვევაში დაიმახსოვრე ეს მაგალითი: <span lang="fr">je habite → <b class="frc">j'habite</b></span>. ასე უფრო ადვილია წარმოთქმა.</p>`)+`${exl("J'aime la France.",T("Я люблю Францию.","მე მიყვარს საფრანგეთი."))}<p class="frm"><span class="frc">je + habite</span> → <b class="frc">j'habite</b> [жаби́т]</p>${exl("J'habite à Valence.",T("Я живу в Валансе.","მე ვცხოვრობ ვალანსში."))}<p class="frm"><span class="frc">je + parle</span> → <b class="frc">je parle</b> [жё парль]</p><p>${T(`<b class="frc" lang="fr">p</b> — другая буква, поэтому <b class="frc">je</b> не меняется.`,`<b class="frc" lang="fr">p</b> სხვა ასოა, ამიტომ <b class="frc">je</b> არ იცვლება.`)}</p>${exl("Je parle russe.",T("Я говорю по-русски.","მე ვლაპარაკობ რუსულად."))}<p>${T("Так же делают другие маленькие слова:","ასევე იქცევა სხვა პატარა სიტყვებიც:")}</p><p class="frm"><span class="frc">me + appelle</span> → <b class="frc">m'appelle</b> [мапе́ль]</p><p class="frm"><span class="frc">de + où</span> → <b class="frc">d'où</b> [ду]</p><p>${T("В <b class=\"frc\">j'habite</b> буква H не читается: [жаби́т].","<b class=\"frc\">j'habite</b>-ში ასო H არ იკითხება: [жаби́т].")}</p>`},
{n:3,ru:"à — где, de — откуда",ka:"à — სად, de — საიდან",html:()=>T(`<p>Это маленькие слова, как русские «в» и «из». <b class="frc">à</b> ставим перед названием города.</p><p class="frm"><b class="frc">à Valence</b> = в Валансе · <b class="frc">de Géorgie</b> = из Грузии</p>`,`<p>ქართულად სიტყვის ბოლოს ვამატებთ «-ში» და «-დან»: ვალანსში, საქართველოდან. ფრანგულად კი სიტყვის წინ დგას პატარა სიტყვა. <b class="frc">à</b>-ს ვიყენებთ ქალაქის სახელის წინ.</p><p class="frm"><b class="frc">à Valence</b> = ვალანსში · <b class="frc">de Géorgie</b> = საქართველოდან</p>`)+`${exl("J'habite à Valence.",T("Я живу в Валансе. (где?)","მე ვცხოვრობ ვალანსში. (სად?)"))}${exl("Je viens de Géorgie.",T("Я из Грузии. (откуда?)","მე საქართველოდან ვარ. (საიდან?)"))}`},
{n:4,ru:"Мужчина и женщина",ka:"კაცი და ქალი",html:()=>T(`<p>По-русски мужчина говорит «рад», а женщина — «рада». Во французском похоже: мужчина пишет <b class="frc">Enchanté</b>, женщина — <b class="frc">Enchantée</b>. Женщина пишет в конце ещё одну e. На слух разницы нет.</p>`,`<p>რუსულად კაცი ამბობს <span lang="ru">«рад»</span>, ქალი კი — <span lang="ru">«рада»</span>. ფრანგულშიც მსგავსია: კაცი წერს <b class="frc">Enchanté</b>-ს, ქალი კი — <b class="frc">Enchantée</b>-ს. ქალი ბოლოში კიდევ ერთ e-ს წერს. ორივე ერთნაირად ჟღერს.</p>`)+`<div class="mf"><div><small>${T("Мужчина пишет","კაცი წერს")}</small><b class="frc" lang="fr">Enchanté !</b></div><div><small>${T("Женщина пишет","ქალი წერს")}</small><b class="frc" lang="fr">Enchantée !</b></div></div><p>${T(`К женщине обращаемся <b class="frc">Madame</b>, к мужчине — <b class="frc">Monsieur</b>.`,`ქალს მივმართავთ <b class="frc">Madame</b>, კაცს — <b class="frc">Monsieur</b>.`)}</p>`},
{n:5,ru:"Как читать",ka:"როგორ წავიკითხოთ",html:()=>`<p>${T("Французы пишут не так, как говорят. Эти сочетания букв есть почти в каждой фразе:","ფრანგები ისე არ წერენ, როგორც ლაპარაკობენ. ასოების ამ წყობას თითქმის ყველა ფრაზაში შეხვდები. კვადრატულ ფრჩხილებში [ ] — როგორ წავიკითხოთ, რუსული ასოებით:")}</p><div class="rd">${READ.map(r=>`<div class="rdr"><b class="frc">${esc(r[0])}</b><span>→ ${esc(KA()?r[4]:r[1])}</span>${sb(r[2],r[2]+" ["+r[3]+"]",false,"chip")}</div>`).join("")}</div>`+T(`<p><b>«В нос»:</b> скажи «ан» или «он» в нос, а «н» в конце отдельно не произноси. В записи (н) — только напоминание об этом звуке в нос.</p><p><b>Последняя буква часто молчит:</b> vous [ву], comment [кома́н], pas [па].</p><p>В конце слова или фразы голос часто звучит чуть сильнее. Послушай: merci [мэрси́], bonjour [бонжу́р].</p>`,`<p>ზოგიერთი ფრანგული ხმა ცხვირით წარმოითქმის. „ან“ და „ონ“ ცხვირით თქვი, ბოლო „ნ“ კი ცალკე არ წარმოთქვა. ჩანაწერში [(н)] მხოლოდ ცხვირით წარმოთქმას გახსენებს.</p><p>სიტყვის ბოლო ასო ხშირად არ იკითხება: vous [ву], comment [кома́н], pas [па].</p><p>ფრანგულში სიტყვის ან ფრაზის ბოლოს ხმა ხშირად უფრო გამოკვეთილად ისმის. მოუსმინე: merci [мэрси́], bonjour [бонжу́р].</p>`)+`<div class="row">${sb("Merci.","merci",false,"chip")}${sb("Bonjour !","bonjour",false,"chip")}</div>`+T(`<p><b>U</b> [ю] — только подсказка: такого звука в русском нет. Скажи «и», а губы округли, как для «у». Послушай разницу:</p>`,`<p><b>U</b> [ю] მხოლოდ მიახლოებითი მინიშნებაა: ასეთი ხმა ქართულში არ არის. თქვი „ი“, ტუჩები კი ისე დაამრგვალე, თითქოს „უ“-ს ამბობ. მოუსმინე განსხვავებას:</p>`)+`<div class="row">${sb("tu","tu [тю]",false,"chip")}${sb("tout","tout [ту]",false,"chip")}</div>`}
];
/* The first time one of these phrases is met, its rule card comes just before it. */
const RULE_FOR={madame:4,merci:5,appelle:1,habite:2,viens:3,enchante:4};
(window.LESSONS=window.LESSONS||[]).push({n:1,fr:"Bonjour !",ru:"Знакомство",ka:"გაცნობა",
med:{kind:"SMS",fr:["Bonsoir !","Je m'appelle Claire. Je suis votre voisine.","Enchantée !"],items:["appelle","enchante"],pts:[{ru:"Это пишет Клэр, наша соседка.",ka:"ჩვენი მეზობელი კლერი გვწერს."},{ru:"Она с нами знакомится: «Очень приятно!»",ka:"ის გვეცნობა და გვწერს: „სასიამოვნოა თქვენი გაცნობა!“"}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:DIAL_ITEMS,dq:DQ,about:ABOUT,oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Диалог в мэрии",ka:"დიალოგი მერიაში",scene:"Нино пришла в мэрию. Послушай разговор 2–3 раза. Сначала без текста, как на экзамене.",sceneKa:"ნინო მერიაში მივიდა. მოუსმინე საუბარს 2–3‑ჯერ. ჯერ ტექსტის გარეშე, როგორც გამოცდაზე."},
place:"Представь, что ты в мэрии или на экзамене.",placeKa:"წარმოიდგინე, რომ მერიაში ან გამოცდაზე ხარ.",
frame:["Bonjour !","Je m'appelle …","J'habite à …","Je viens de …","Je parle … et …"]});
})();
