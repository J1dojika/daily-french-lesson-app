/* Lesson 15: Au restaurant. Keep phrase ids permanent. See docs/lessons/lesson-15.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Прочитать меню",fr:"Lire la carte",ka:"მენიუს წაკითხვა"},
{id:2,ru:"Уточнить состав блюда",fr:"Vérifier les ingrédients",ka:"კერძის შემადგენლობის გარკვევა"},
{id:3,ru:"Сделать заказ",fr:"Commander",ka:"შეკვეთა"},
{id:4,ru:"Когда блюда больше нет",fr:"Si le plat n’est plus disponible",ka:"როცა კერძი აღარ არის"},
{id:5,ru:"Оплатить счёт",fr:"Payer l’addition",ka:"ანგარიშის გადახდა"}
];
const ITEMS=[
{id:"l15_carte",b:1,fr:"Je peux voir la carte, s’il vous plaît ?",ph:"жё пё вуар ла карт силь ву плэ",ru:"Можно посмотреть меню, пожалуйста?",ka:"თუ შეიძლება, მენიუ მაჩვენეთ.",note:"La carte — это список блюд, которые можно заказать по отдельности.",noteKa:"La carte არის კერძების ჩამონათვალი, საიდანაც თითოეულ კერძს ცალ-ცალკე უკვეთავ.",tiles:["Je","peux","voir","la","carte,","s’il","vous","plaît ?"]},
{id:"l15_jour",b:1,fr:"Quel est le plat du jour ?",ph:"кэль э лё пля дю жур",ru:"Какое у вас сегодня блюдо дня?",ka:"დღის კერძი რომელია?",note:"Le plat du jour — блюдо, которое ресторан предлагает именно сегодня.",noteKa:"Le plat du jour ის კერძია, რომელსაც რესტორანი დღეს გთავაზობს.",tiles:["Quel","est","le","plat","du","jour ?"]},
{id:"l15_formule",b:1,fr:"La formule comprend un plat et un dessert.",ph:"ла формюль компран эн пля э эн дэсэр",ru:"В комплексное меню входят блюдо и десерт.",ka:"შეთავაზებაში ერთი კერძი და დესერტი შედის.",note:"Comprend здесь «включает в цену».",noteKa:"Comprend აქ ნიშნავს, რომ ფასში შედის.",tiles:["La","formule","comprend","un","plat","et","un","dessert."]},
{id:"l15_prix",b:1,fr:"Le menu coûte dix-neuf euros.",ph:"лё мёню кут диз-нёф ёро",ru:"Комплексное меню стоит девятнадцать евро.",ka:"კერძების ნაკრები ცხრამეტი ევრო ღირს.",note:"Le menu здесь набор блюд за одну цену.",noteKa:"Le menu აქ კერძების ნაკრებია, ერთ ფასად.",tiles:["Le","menu","coûte","dix-neuf","euros."]},
{id:"l15_contient",b:2,fr:"Est-ce que ce plat contient des noix ?",ph:"эс кё сё пля контьен дэ нуа",ru:"В этом блюде есть грецкие орехи?",ka:"ამ კერძში კაკალია?",note:"Des noix здесь — грецкие орехи. Contient des noix — «содержит грецкие орехи».",noteKa:"Des noix აქ კაკალს ნიშნავს. Contient des noix — „კაკალს შეიცავს“.",tiles:["Est-ce","que","ce","plat","contient","des","noix ?"]},
{id:"l15_sans",b:2,fr:"Je voudrais la soupe sans crème.",ph:"жё вудрэ ла суп сан крэм",ru:"Мне суп без сливок, пожалуйста.",ka:"სუპი მინდა, ნაღების გარეშე, თუ შეიძლება.",note:"Sans — без. Avec — с.",noteKa:"Sans ნიშნავს „გარეშე“, avec — „თან ერთად“.",tiles:["Je","voudrais","la","soupe","sans","crème."]},
{id:"l15_poisson",b:2,fr:"Il y a du poisson dans cette soupe ?",ph:"иль я дю пуасон дан сэт суп",ru:"В этом супе есть рыба?",ka:"ამ სუპში თევზია?",note:"Dans cette soupe — в этом супе.",noteKa:"Dans cette soupe ნიშნავს „ამ სუპში“.",tiles:["Il","y","a","du","poisson","dans","cette","soupe ?"]},
{id:"l15_allergie",b:2,fr:"Je suis allergique aux noix.",ph:"жё сюи залэржик о нуа",ru:"У меня аллергия на грецкие орехи.",ka:"კაკალზე ალერგია მაქვს.",note:"Je suis allergique aux noix — так можно сказать об аллергии на грецкие орехи.",noteKa:"Je suis allergique aux noix — ასე შეგიძლია თქვა, რომ კაკალზე ალერგია გაქვს.",tiles:["Je","suis","allergique","aux","noix."]},
{id:"l15_prends",b:3,fr:"Je vais prendre le poulet.",ph:"жё вэ прандр лё пулэ",ru:"Я возьму курицу.",ka:"ქათმის კერძს ავიღებ.",note:"Je vais prendre… — удобно начать заказ.",noteKa:"Je vais prendre… შეკვეთის დასაწყისში გამოგადგება.",tiles:["Je","vais","prendre","le","poulet."]},
{id:"l15_eau",b:3,fr:"Une carafe d’eau, s’il vous plaît.",ph:"юн караф до силь ву плэ",ru:"Графин воды, пожалуйста.",ka:"ერთი დოქი წყალი, თუ შეიძლება.",note:"Une carafe d’eau — графин воды на стол.",noteKa:"Une carafe d’eau სუფრაზე დასადგმელი წყლის დოქია.",tiles:["Une","carafe","d’eau,","s’il","vous","plaît."]},
{id:"l15_deux",b:3,fr:"On prendra deux soupes.",ph:"он прандра дё суп",ru:"Мы возьмём два супа.",ka:"ორ სუპს ავიღებთ.",note:"On prendra… — «мы возьмём…», когда заказываешь за двоих.",noteKa:"On prendra… ნიშნავს „ავიღებთ“, როცა ორისთვის უკვეთავ.",tiles:["On","prendra","deux","soupes."]},
{id:"l15_commander",b:3,fr:"Vous pouvez prendre notre commande ?",ph:"ву пувэ прандр нотр команд",ru:"Можете принять наш заказ?",ka:"შეგიძლიათ ჩვენი შეკვეთა ჩაიწეროთ?",note:"Notre commande — заказ от нас, от нашего стола.",noteKa:"Notre commande ჩვენი მაგიდის შეკვეთაა.",tiles:["Vous","pouvez","prendre","notre","commande ?"]},
{id:"l15_reste",b:4,fr:"Il ne reste plus de poisson.",ph:"иль нё рэст плю дё пуасон",ru:"Рыбы больше не осталось.",ka:"თევზი აღარ დარჩა.",note:"Ne reste plus — больше нет в наличии.",noteKa:"Ne reste plus ნიშნავს, რომ ის, რასაც ეძებ, აღარ დარჩა.",tiles:["Il","ne","reste","plus","de","poisson."]},
{id:"l15_autre",b:4,fr:"Qu’est-ce que vous avez à la place ?",ph:"кэс кё ву завэ а ла пляс",ru:"Что у вас есть взамен?",ka:"ამის ნაცვლად რა გაქვთ?",note:"À la place здесь «вместо этого».",noteKa:"À la place აქ ნიშნავს „ამის ნაცვლად“.",tiles:["Qu’est-ce","que","vous","avez","à","la","place ?"]},
{id:"l15_choix",b:4,fr:"Alors, je choisis la salade.",ph:"алор жё шуази ла салад",ru:"Тогда я выберу салат.",ka:"მაშინ სალათს ავირჩევ.",note:"Alors здесь значит «тогда»: так можно ответить, когда меняешь заказ.",noteKa:"Alors აქ ნიშნავს „მაშინ“. ასე შეგიძლია შეცვალო შეკვეთა.",tiles:["Alors,","je","choisis","la","salade."]},
{id:"l15_pourmoi",b:4,fr:"Pour moi, ce sera la soupe.",ph:"пур муа сё сёра ла суп",ru:"Мне, пожалуйста, суп.",ka:"მე სუპს ავიღებ.",note:"Pour moi… помогает сказать, что заказываешь именно себе.",noteKa:"Pour moi… თქვი, როცა გინდა დააზუსტო, რას უკვეთავ შენთვის.",tiles:["Pour","moi,","ce","sera","la","soupe."]},
{id:"l15_addition",b:5,fr:"L’addition, s’il vous plaît.",ph:"ладисьон силь ву плэ",ru:"Счёт, пожалуйста.",ka:"ანგარიში, თუ შეიძლება.",note:"L’addition — счёт в ресторане.",noteKa:"L’addition რესტორნის ანგარიშია.",tiles:["L’addition,","s’il","vous","plaît."]},
{id:"l15_ensemble",b:5,fr:"On paie séparément.",ph:"он пэ сэпарэман",ru:"Мы заплатим раздельно.",ka:"ცალ-ცალკე გადავიხდით.",note:"Séparément: каждый платит за себя. Ensemble: платите вместе.",noteKa:"Séparément: თითოეული თავისას იხდის. Ensemble: ერთად იხდით.",tiles:["On","paie","séparément."]},
{id:"l15_erreur",b:5,fr:"Il y a une erreur sur l’addition.",ph:"иль я юн эрёр сюр ладисьон",ru:"В счёте ошибка.",ka:"ანგარიშში შეცდომაა.",note:"Sur l’addition — «в счёте».",noteKa:"Sur l’addition ნიშნავს „ანგარიშში“.",tiles:["Il","y","a","une","erreur","sur","l’addition."]},
{id:"l15_verifier",b:5,fr:"Vous pouvez vérifier le total ?",ph:"ву пувэ вэрифье лё тоталь",ru:"Можете проверить итоговую сумму?",ka:"შეგიძლიათ გადაამოწმოთ, სულ რამდენი გამოვიდა?",note:"Le total — сумма всех позиций вместе.",noteKa:"Le total ის თანხაა, რომელიც ყველაფერში ერთად უნდა გადაიხადო.",tiles:["Vous","pouvez","vérifier","le","total ?"]}
];
const GAPS=[
{item:"l15_carte",t:"Je peux voir la ___, s’il vous plaît ?",ru:"Можно посмотреть меню, пожалуйста?",a:"carte",o:["Quel","comprend"],ka:"თუ შეიძლება, მენიუ მაჩვენეთ."},
{item:"l15_jour",t:"___ est le plat du jour ?",ru:"Какое у вас сегодня блюдо дня?",a:"Quel",o:["carte","comprend"],ka:"დღის კერძი რომელია?"},
{item:"l15_formule",t:"La formule ___ un plat et un dessert.",ru:"В комплексное меню входят блюдо и десерт.",a:"comprend",o:["carte","Quel"],ka:"შეთავაზებაში ერთი კერძი და დესერტი შედის."},
{item:"l15_prix",t:"Le menu coûte ___ euros.",ru:"Комплексное меню стоит девятнадцать евро.",a:"dix-neuf",o:["carte","Quel"],ka:"კერძების ნაკრები ცხრამეტი ევრო ღირს."},
{item:"l15_contient",t:"Est-ce que ce plat ___ des noix ?",ru:"В этом блюде есть грецкие орехи?",a:"contient",o:["voudrais","poisson"],ka:"ამ კერძში კაკალია?"},
{item:"l15_sans",t:"Je ___ la soupe sans crème.",ru:"Мне суп без сливок, пожалуйста.",a:"voudrais",o:["contient","poisson"],ka:"სუპი მინდა, ნაღების გარეშე, თუ შეიძლება."},
{item:"l15_poisson",t:"Il y a du ___ dans cette soupe ?",ru:"В этом супе есть рыба?",a:"poisson",o:["contient","voudrais"],ka:"ამ სუპში თევზია?"},
{item:"l15_allergie",t:"Je suis ___ aux noix.",ru:"У меня аллергия на грецкие орехи.",a:"allergique",o:["contient","voudrais"],ka:"კაკალზე ალერგია მაქვს."},
{item:"l15_prends",t:"Je vais ___ le poulet.",ru:"Я возьму курицу.",a:"prendre",o:["carafe","prendra"],ka:"ქათმის კერძს ავიღებ."},
{item:"l15_eau",t:"Une ___ d’eau, s’il vous plaît.",ru:"Графин воды, пожалуйста.",a:"carafe",o:["prendre","prendra"],ka:"ერთი დოქი წყალი, თუ შეიძლება."},
{item:"l15_deux",t:"On ___ deux soupes.",ru:"Мы возьмём два супа.",a:"prendra",o:["prendre","carafe"],ka:"ორ სუპს ავიღებთ."},
{item:"l15_commander",t:"Vous pouvez prendre notre ___ ?",ru:"Можете принять наш заказ?",a:"commande",o:["prendre","carafe"],ka:"შეგიძლიათ ჩვენი შეკვეთა ჩაიწეროთ?"},
{item:"l15_reste",t:"Il ne reste plus de ___.",ru:"Рыбы больше не осталось.",a:"poisson",o:["Qu’est-ce","choisis"],ka:"თევზი აღარ დარჩა."},
{item:"l15_autre",t:"___ que vous avez à la place ?",ru:"Что у вас есть взамен?",a:"Qu’est-ce",o:["poisson","choisis"],ka:"ამის ნაცვლად რა გაქვთ?"},
{item:"l15_choix",t:"Alors, je ___ la salade.",ru:"Тогда я выберу салат.",a:"choisis",o:["poisson","Qu’est-ce"],ka:"მაშინ სალათს ავირჩევ."},
{item:"l15_pourmoi",t:"Pour moi, ce sera la ___.",ru:"Мне, пожалуйста, суп.",a:"soupe",o:["poisson","Qu’est-ce"],ka:"მე სუპს ავიღებ."},
{item:"l15_addition",t:"___, s’il vous plaît.",ru:"Счёт, пожалуйста.",a:"L’addition",o:["séparément","erreur"],ka:"ანგარიში, თუ შეიძლება."},
{item:"l15_ensemble",t:"On paie ___.",ru:"Мы заплатим раздельно.",a:"séparément",o:["ensemble","d’avance"],ka:"ცალ-ცალკე გადავიხდით."},
{item:"l15_erreur",t:"Il y a une erreur sur ___.",ru:"В счёте ошибка.",a:"l’addition",o:["plaît","séparément"],ka:"ანგარიშში შეცდომაა."},
{item:"l15_verifier",t:"Vous pouvez ___ le total ?",ru:"Можете проверить итоговую сумму?",a:"vérifier",o:["L’addition","séparément"],ka:"შეგიძლიათ გადაამოწმოთ, სულ რამდენი გამოვიდა?"}
];
const SIT=[
{item:"l15_carte",sc:"Скажи по-французски: «Можно посмотреть меню, пожалуйста?»",a:"Je peux voir la carte, s’il vous plaît ?",o:["Quel est le plat du jour ?","La formule comprend un plat et un dessert."],ex:"La carte — это список блюд, которые можно заказать по отдельности.",scKa:"თქვი ფრანგულად: „თუ შეიძლება, მენიუ მაჩვენეთ.“",exKa:"La carte არის კერძების ჩამონათვალი, საიდანაც თითოეულ კერძს ცალ-ცალკე უკვეთავ."},
{item:"l15_jour",sc:"Скажи по-французски: «Какое у вас сегодня блюдо дня?»",a:"Quel est le plat du jour ?",o:["Je peux voir la carte, s’il vous plaît ?","La formule comprend un plat et un dessert."],ex:"Le plat du jour — блюдо, которое ресторан предлагает именно сегодня.",scKa:"თქვი ფრანგულად: „დღის კერძი რომელია?“",exKa:"Le plat du jour ის კერძია, რომელსაც რესტორანი დღეს გთავაზობს."},
{item:"l15_formule",sc:"Скажи по-французски: «В комплексное меню входят блюдо и десерт.»",a:"La formule comprend un plat et un dessert.",o:["Je peux voir la carte, s’il vous plaît ?","Quel est le plat du jour ?"],ex:"Comprend здесь «включает в цену».",scKa:"თქვი ფრანგულად: „შეთავაზებაში ერთი კერძი და დესერტი შედის.“",exKa:"Comprend აქ ნიშნავს, რომ ფასში შედის."},
{item:"l15_prix",sc:"Скажи по-французски: «Комплексное меню стоит девятнадцать евро.»",a:"Le menu coûte dix-neuf euros.",o:["Je peux voir la carte, s’il vous plaît ?","Quel est le plat du jour ?"],ex:"Le menu здесь набор блюд за одну цену.",scKa:"თქვი ფრანგულად: „კერძების ნაკრები ცხრამეტი ევრო ღირს.“",exKa:"Le menu აქ კერძების ნაკრებია, ერთ ფასად."},
{item:"l15_contient",sc:"Скажи по-французски: «В этом блюде есть грецкие орехи?»",a:"Est-ce que ce plat contient des noix ?",o:["Je voudrais la soupe sans crème.","Il y a du poisson dans cette soupe ?"],ex:"Des noix здесь — грецкие орехи. Contient des noix — «содержит грецкие орехи».",scKa:"თქვი ფრანგულად: „ამ კერძში კაკალია?“",exKa:"Des noix აქ კაკალს ნიშნავს. Contient des noix — „კაკალს შეიცავს“."},
{item:"l15_sans",sc:"Скажи по-французски: «Мне суп без сливок, пожалуйста.»",a:"Je voudrais la soupe sans crème.",o:["Est-ce que ce plat contient des noix ?","Il y a du poisson dans cette soupe ?"],ex:"Sans — без. Avec — с.",scKa:"თქვი ფრანგულად: „სუპი მინდა, ნაღების გარეშე, თუ შეიძლება.“",exKa:"Sans ნიშნავს „გარეშე“, avec — „თან ერთად“."},
{item:"l15_poisson",sc:"Скажи по-французски: «В этом супе есть рыба?»",a:"Il y a du poisson dans cette soupe ?",o:["Est-ce que ce plat contient des noix ?","Je voudrais la soupe sans crème."],ex:"Dans cette soupe — в этом супе.",scKa:"თქვი ფრანგულად: „ამ სუპში თევზია?“",exKa:"Dans cette soupe ნიშნავს „ამ სუპში“."},
{item:"l15_allergie",sc:"Скажи по-французски: «У меня аллергия на грецкие орехи.»",a:"Je suis allergique aux noix.",o:["Est-ce que ce plat contient des noix ?","Je voudrais la soupe sans crème."],ex:"Je suis allergique aux noix — так можно сказать об аллергии на грецкие орехи.",scKa:"თქვი ფრანგულად: „კაკალზე ალერგია მაქვს.“",exKa:"Je suis allergique aux noix — ასე შეგიძლია თქვა, რომ კაკალზე ალერგია გაქვს."},
{item:"l15_prends",sc:"Скажи по-французски: «Я возьму курицу.»",a:"Je vais prendre le poulet.",o:["Une carafe d’eau, s’il vous plaît.","On prendra deux soupes."],ex:"Je vais prendre… — удобно начать заказ.",scKa:"თქვი ფრანგულად: „ქათმის კერძს ავიღებ.“",exKa:"Je vais prendre… შეკვეთის დასაწყისში გამოგადგება."},
{item:"l15_eau",sc:"Скажи по-французски: «Графин воды, пожалуйста.»",a:"Une carafe d’eau, s’il vous plaît.",o:["Je vais prendre le poulet.","On prendra deux soupes."],ex:"Une carafe d’eau — графин воды на стол.",scKa:"თქვი ფრანგულად: „ერთი დოქი წყალი, თუ შეიძლება.“",exKa:"Une carafe d’eau სუფრაზე დასადგმელი წყლის დოქია."},
{item:"l15_deux",sc:"Скажи по-французски: «Мы возьмём два супа.»",a:"On prendra deux soupes.",o:["Je vais prendre le poulet.","Une carafe d’eau, s’il vous plaît."],ex:"On prendra… — «мы возьмём…», когда заказываешь за двоих.",scKa:"თქვი ფრანგულად: „ორ სუპს ავიღებთ.“",exKa:"On prendra… ნიშნავს „ავიღებთ“, როცა ორისთვის უკვეთავ."},
{item:"l15_commander",sc:"Скажи по-французски: «Можете принять наш заказ?»",a:"Vous pouvez prendre notre commande ?",o:["Je vais prendre le poulet.","Une carafe d’eau, s’il vous plaît."],ex:"Notre commande — заказ от нас, от нашего стола.",scKa:"თქვი ფრანგულად: „შეგიძლიათ ჩვენი შეკვეთა ჩაიწეროთ?“",exKa:"Notre commande ჩვენი მაგიდის შეკვეთაა."},
{item:"l15_reste",sc:"Скажи по-французски: «Рыбы больше не осталось.»",a:"Il ne reste plus de poisson.",o:["Qu’est-ce que vous avez à la place ?","Alors, je choisis la salade."],ex:"Ne reste plus — больше нет в наличии.",scKa:"თქვი ფრანგულად: „თევზი აღარ დარჩა.“",exKa:"Ne reste plus ნიშნავს, რომ ის, რასაც ეძებ, აღარ დარჩა."},
{item:"l15_autre",sc:"Скажи по-французски: «Что у вас есть взамен?»",a:"Qu’est-ce que vous avez à la place ?",o:["Il ne reste plus de poisson.","Alors, je choisis la salade."],ex:"À la place здесь «вместо этого».",scKa:"თქვი ფრანგულად: „ამის ნაცვლად რა გაქვთ?“",exKa:"À la place აქ ნიშნავს „ამის ნაცვლად“."},
{item:"l15_choix",sc:"Скажи по-французски: «Тогда я выберу салат.»",a:"Alors, je choisis la salade.",o:["Il ne reste plus de poisson.","Qu’est-ce que vous avez à la place ?"],ex:"Alors здесь значит «тогда»: так можно ответить, когда меняешь заказ.",scKa:"თქვი ფრანგულად: „მაშინ სალათს ავირჩევ.“",exKa:"Alors აქ ნიშნავს „მაშინ“. ასე შეგიძლია შეცვალო შეკვეთა."},
{item:"l15_pourmoi",sc:"Скажи по-французски: «Мне, пожалуйста, суп.»",a:"Pour moi, ce sera la soupe.",o:["Il ne reste plus de poisson.","Qu’est-ce que vous avez à la place ?"],ex:"Pour moi… помогает сказать, что заказываешь именно себе.",scKa:"თქვი ფრანგულად: „მე სუპს ავიღებ.“",exKa:"Pour moi… თქვი, როცა გინდა დააზუსტო, რას უკვეთავ შენთვის."},
{item:"l15_addition",sc:"Скажи по-французски: «Счёт, пожалуйста.»",a:"L’addition, s’il vous plaît.",o:["On paie séparément.","Il y a une erreur sur l’addition."],ex:"L’addition — счёт в ресторане.",scKa:"თქვი ფრანგულად: „ანგარიში, თუ შეიძლება.“",exKa:"L’addition რესტორნის ანგარიშია."},
{item:"l15_ensemble",sc:"Скажи по-французски: «Мы заплатим раздельно.»",a:"On paie séparément.",o:["L’addition, s’il vous plaît.","Il y a une erreur sur l’addition."],ex:"Séparément: каждый платит за себя. Ensemble: платите вместе.",scKa:"თქვი ფრანგულად: „ცალ-ცალკე გადავიხდით.“",exKa:"Séparément: თითოეული თავისას იხდის. Ensemble: ერთად იხდით."},
{item:"l15_erreur",sc:"Скажи по-французски: «В счёте ошибка.»",a:"Il y a une erreur sur l’addition.",o:["L’addition, s’il vous plaît.","On paie séparément."],ex:"Sur l’addition — «в счёте».",scKa:"თქვი ფრანგულად: „ანგარიშში შეცდომაა.“",exKa:"Sur l’addition ნიშნავს „ანგარიშში“."},
{item:"l15_verifier",sc:"Скажи по-французски: «Можете проверить итоговую сумму?»",a:"Vous pouvez vérifier le total ?",o:["L’addition, s’il vous plaît.","On paie séparément."],ex:"Le total — сумма всех позиций вместе.",scKa:"თქვი ფრანგულად: „შეგიძლიათ გადაამოწმოთ, სულ რამდენი გამოვიდა?“",exKa:"Le total ის თანხაა, რომელიც ყველაფერში ერთად უნდა გადაიხადო."}
];
const TYPE=[
{item:"l15_carte",fr:"Je peux voir la carte, s’il vous plaît ?",ph:"жё пё вуар ла карт силь ву плэ",ru:"Можно посмотреть меню, пожалуйста?",ka:"თუ შეიძლება, მენიუ მაჩვენეთ."},
{item:"l15_jour",fr:"Quel est le plat du jour ?",ph:"кэль э лё пля дю жур",ru:"Какое у вас сегодня блюдо дня?",ka:"დღის კერძი რომელია?"},
{item:"l15_formule",fr:"La formule comprend un plat et un dessert.",ph:"ла формюль компран эн пля э эн дэсэр",ru:"В комплексное меню входят блюдо и десерт.",ka:"შეთავაზებაში ერთი კერძი და დესერტი შედის."},
{item:"l15_prix",fr:"Le menu coûte dix-neuf euros.",ph:"лё мёню кут диз-нёф ёро",ru:"Комплексное меню стоит девятнадцать евро.",ka:"კერძების ნაკრები ცხრამეტი ევრო ღირს."},
{item:"l15_contient",fr:"Est-ce que ce plat contient des noix ?",ph:"эс кё сё пля контьен дэ нуа",ru:"В этом блюде есть грецкие орехи?",ka:"ამ კერძში კაკალია?"},
{item:"l15_sans",fr:"Je voudrais la soupe sans crème.",ph:"жё вудрэ ла суп сан крэм",ru:"Мне суп без сливок, пожалуйста.",ka:"სუპი მინდა, ნაღების გარეშე, თუ შეიძლება."},
{item:"l15_poisson",fr:"Il y a du poisson dans cette soupe ?",ph:"иль я дю пуасон дан сэт суп",ru:"В этом супе есть рыба?",ka:"ამ სუპში თევზია?"},
{item:"l15_allergie",fr:"Je suis allergique aux noix.",ph:"жё сюи залэржик о нуа",ru:"У меня аллергия на грецкие орехи.",ka:"კაკალზე ალერგია მაქვს."},
{item:"l15_prends",fr:"Je vais prendre le poulet.",ph:"жё вэ прандр лё пулэ",ru:"Я возьму курицу.",ka:"ქათმის კერძს ავიღებ."},
{item:"l15_eau",fr:"Une carafe d’eau, s’il vous plaît.",ph:"юн караф до силь ву плэ",ru:"Графин воды, пожалуйста.",ka:"ერთი დოქი წყალი, თუ შეიძლება."},
{item:"l15_deux",fr:"On prendra deux soupes.",ph:"он прандра дё суп",ru:"Мы возьмём два супа.",ka:"ორ სუპს ავიღებთ."},
{item:"l15_commander",fr:"Vous pouvez prendre notre commande ?",ph:"ву пувэ прандр нотр команд",ru:"Можете принять наш заказ?",ka:"შეგიძლიათ ჩვენი შეკვეთა ჩაიწეროთ?"},
{item:"l15_reste",fr:"Il ne reste plus de poisson.",ph:"иль нё рэст плю дё пуасон",ru:"Рыбы больше не осталось.",ka:"თევზი აღარ დარჩა."},
{item:"l15_autre",fr:"Qu’est-ce que vous avez à la place ?",ph:"кэс кё ву завэ а ла пляс",ru:"Что у вас есть взамен?",ka:"ამის ნაცვლად რა გაქვთ?"},
{item:"l15_choix",fr:"Alors, je choisis la salade.",ph:"алор жё шуази ла салад",ru:"Тогда я выберу салат.",ka:"მაშინ სალათს ავირჩევ."},
{item:"l15_pourmoi",fr:"Pour moi, ce sera la soupe.",ph:"пур муа сё сёра ла суп",ru:"Мне, пожалуйста, суп.",ka:"მე სუპს ავიღებ."},
{item:"l15_addition",fr:"L’addition, s’il vous plaît.",ph:"ладисьон силь ву плэ",ru:"Счёт, пожалуйста.",ka:"ანგარიში, თუ შეიძლება."},
{item:"l15_ensemble",fr:"On paie séparément.",ph:"он пэ сэпарэман",ru:"Мы заплатим раздельно.",ka:"ცალ-ცალკე გადავიხდით."},
{item:"l15_erreur",fr:"Il y a une erreur sur l’addition.",ph:"иль я юн эрёр сюр ладисьон",ru:"В счёте ошибка.",ka:"ანგარიშში შეცდომაა."},
{item:"l15_verifier",fr:"Vous pouvez vérifier le total ?",ph:"ву пувэ вэрифье лё тоталь",ru:"Можете проверить итоговую сумму?",ka:"შეგიძლიათ გადაამოწმოთ, სულ რამდენი გამოვიდა?"}
];
const DIAL=[
{w:"Cliente",fr:"Bonjour, je vais prendre le poisson du jour.",ru:"Здравствуйте. Я возьму сегодняшнее рыбное блюдо.",p:1.17,ka:"გამარჯობა, დღის თევზის კერძს ავიღებ."},
{w:"Serveur",fr:"Désolé, il ne reste plus de poisson. Nous avons de la soupe et du poulet.",ru:"Извините, рыбы больше нет. Есть суп и курица.",p:0.85,ka:"ბოდიში, თევზი აღარ დარჩა. სუპი და ქათამი გვაქვს."},
{w:"Cliente",fr:"Alors, je prends la soupe sans crème. Et une carafe d’eau, s’il vous plaît.",ru:"Тогда мне суп без сливок. И графин воды, пожалуйста.",p:1.17,ka:"მაშინ სუპს ნაღების გარეშე ავიღებ. წყლის დოქიც, თუ შეიძლება."},
{w:"Serveur",fr:"Très bien. Vous paierez ensemble ?",ru:"Хорошо. Будете платить вместе?",p:0.85,ka:"კარგი. ერთად გადაიხდით?"},
{w:"Cliente",fr:"Non, on paie séparément, merci.",ru:"Нет, мы заплатим раздельно, спасибо.",p:1.17,ka:"არა, ცალ-ცალკე გადავიხდით, გმადლობთ."}
];
const DQ=[
{q:"Какого блюда больше нет?",a:"Рыбы",o:["Супа","Курицы"],qKa:"რომელი კერძი აღარ არის?",aKa:"თევზი",oKa:["სუპი","ქათამი"]},
{q:"Какое блюдо заказала клиентка?",a:"Суп без сливок",o:["Жареную рыбу","Курицу"],qKa:"რომელი კერძი შეუკვეთა კლიენტმა?",aKa:"სუპი ნაღების გარეშე",oKa:["შემწვარი თევზი","ქათამი"]},
{q:"Как заплатят?",a:"Раздельно",o:["Вместе","Заранее"],qKa:"როგორ გადაიხდიან?",aKa:"ცალ-ცალკე",oKa:["ერთად","წინასწარ"]}
];
const OQ=[
{q:"Quel plat voulez-vous ?",item:"l15_jour",ru:"Какое блюдо хотите?",a:"Je voudrais le plat du jour, s’il vous plaît.",ka:"რომელი კერძი გინდათ?"},
{q:"Il y a quelque chose que vous ne pouvez pas manger ?",item:"l15_contient",ru:"Есть ли то, что вы не можете есть?",a:"Oui, je suis allergique aux noix. Est-ce que ce plat contient des noix ?",ka:"არის რამე, რისი ჭამაც არ შეგიძლიათ?"},
{q:"Vous avez une question sur l’addition ?",item:"l15_erreur",ru:"У вас вопрос по счёту?",a:"Oui, vous pouvez vérifier le total ?",ka:"ანგარიშთან დაკავშირებით შეკითხვა გაქვთ?"}
];
const RULES=[
{n:1,ru:"Прочитать меню",ka:"მენიუს წაკითხვა",html:()=>"<p>"+esc(T("La carte — это список блюд, которые можно заказать по отдельности.","La carte არის კერძების ჩამონათვალი, საიდანაც თითოეულ კერძს ცალ-ცალკე უკვეთავ."))+"</p>"+exl("Je peux voir la carte, s’il vous plaît ?",T("Можно посмотреть меню, пожалуйста?","თუ შეიძლება, მენიუ მაჩვენეთ."))+exl("Quel est le plat du jour ?",T("Какое у вас сегодня блюдо дня?","დღის კერძი რომელია?"))},
{n:2,ru:"Уточнить состав блюда",ka:"კერძის შემადგენლობის გარკვევა",html:()=>"<p>"+esc(T("Ce plat contient des noix — «в этом блюде есть грецкие орехи».","Ce plat contient des noix ნიშნავს „ამ კერძში კაკალია“."))+"</p>"+exl("Est-ce que ce plat contient des noix ?",T("В этом блюде есть грецкие орехи?","ამ კერძში კაკალია?"))+exl("Je voudrais la soupe sans crème.",T("Мне суп без сливок, пожалуйста.","სუპი მინდა, ნაღების გარეშე, თუ შეიძლება."))},
{n:3,ru:"Сделать заказ",ka:"შეკვეთა",html:()=>"<p>"+esc(T("Je vais prendre… — удобно начать заказ.","Je vais prendre… შეკვეთის დასაწყისში გამოგადგება."))+"</p>"+exl("Je vais prendre le poulet.",T("Я возьму курицу.","ქათმის კერძს ავიღებ."))+exl("Une carafe d’eau, s’il vous plaît.",T("Графин воды, пожалуйста.","ერთი დოქი წყალი, თუ შეიძლება."))},
{n:4,ru:"Когда блюда больше нет",ka:"როცა კერძი აღარ არის",html:()=>"<p>"+esc(T("Il ne reste plus de poisson — «рыбы больше не осталось».","Il ne reste plus de poisson ნიშნავს, რომ თევზი აღარ დარჩა."))+"</p>"+exl("Il ne reste plus de poisson.",T("Рыбы больше не осталось.","თევზი აღარ დარჩა."))+exl("Qu’est-ce que vous avez à la place ?",T("Что у вас есть взамен?","ამის ნაცვლად რა გაქვთ?"))},
{n:5,ru:"Оплатить счёт",ka:"ანგარიშის გადახდა",html:()=>"<p>"+esc(T("L’addition — счёт в ресторане.","L’addition რესტორნის ანგარიშია."))+"</p>"+exl("L’addition, s’il vous plaît.",T("Счёт, пожалуйста.","ანგარიში, თუ შეიძლება."))+exl("On paie séparément.",T("Мы заплатим раздельно.","ცალ-ცალკე გადავიხდით."))}
];
const RULE_FOR={l15_carte:1,l15_contient:2,l15_prends:3,l15_reste:4,l15_addition:5};
(window.LESSONS=window.LESSONS||[]).push({n:15,fr:"Au restaurant",ru:"В ресторане",ka:"რესტორანში",
med:{kind:"Menu",fr:["Plat du jour : poulet avec salade.","Formule plat et dessert : dix-neuf euros.","Il ne reste plus de poisson."],items:["l15_jour","l15_reste"],pts:[{ru:"Блюдо дня — курица с салатом.",ka:"დღის კერძია ქათამი სალათთან ერთად."},{ru:"Блюдо и десерт вместе стоят 19 евро.",ka:"კერძი და დესერტი ერთად 19 ევრო ღირს."},{ru:"Рыбы больше нет.",ka:"თევზი აღარ არის."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l15_jour","l15_contient","l15_erreur"],dq:DQ,about:["Salut, tu veux déjeuner avec moi dimanche ?","Je propose le café près du parc parce qu’il y a un plat sans viande.","On pourrait se retrouver à midi devant le café.","Dis-moi si ça te va. À bientôt !"],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Рыбы больше нет",ka:"თევზი აღარ დარჩა",scene:"Узнай, что заказали вместо рыбы и как будут платить.",sceneKa:"გაიგე, თევზის ნაცვლად რა შეუკვეთეს და როგორ გადაიხდიან."},place:"Представь, что ты в ресторане: выбери блюдо, уточни его состав и попроси проверить счёт.",placeKa:"წარმოიდგინე, რომ რესტორანში ხარ: აირჩიე კერძი, გაარკვიე, რა შედის მასში და სთხოვე მიმტანს, ანგარიში გადაამოწმოს.",frame:["Salut, tu veux … ?","Je propose … parce que …","On pourrait …","Dis-moi … À … !"],
packs:[
[
{fr:"une entrée",ru:"закуска",ka:"წასახემსებელი"},
{fr:"un plat",ru:"блюдо",ka:"კერძი"},
{fr:"un dessert",ru:"десерт",ka:"დესერტი"},
{fr:"une soupe",ru:"суп",ka:"სუპი"},
{fr:"le poulet",ru:"курица",ka:"ქათამი"},
{fr:"le poisson",ru:"рыба",ka:"თევზი"},
{fr:"la crème",ru:"сливки",ka:"ნაღები"},
{fr:"une noix",ru:"грецкий орех",ka:"კაკალი"}
],
[
{fr:"une carafe",ru:"графин",ka:"დოქი"},
{fr:"une commande",ru:"заказ",ka:"შეკვეთა"},
{fr:"une formule",ru:"комплексное предложение",ka:"შეთავაზება"},
{fr:"un supplément",ru:"доплата",ka:"დამატებითი საფასური"},
{fr:"un plat végétarien",ru:"вегетарианское блюдо",ka:"ვეგეტარიანული კერძი"},
{fr:"l’addition",ru:"счёт в ресторане",ka:"რესტორნის ანგარიში"},
{fr:"le total",ru:"итого",ka:"ჯამი"},
{fr:"un pourboire",ru:"чаевые",ka:"მომსახურებისთვის დატოვებული თანხა (ჩაის ფული)"}
]
]});
})();
