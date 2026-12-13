/* Lesson 14: Les loisirs et les sorties. Keep phrase ids permanent. See docs/lessons/lesson-14.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Выбрать занятие",fr:"Choisir une activité",ka:"არჩევა, რას გააკეთებ"},
{id:2,ru:"Объяснить предпочтение",fr:"Expliquer son choix",ka:"არჩევანის ახსნა"},
{id:3,ru:"Сравнить варианты",fr:"Comparer et décider",ka:"ვარიანტების შედარება"},
{id:4,ru:"Договориться о встрече",fr:"Fixer le rendez-vous",ka:"შეხვედრაზე შეთანხმება"},
{id:5,ru:"Рассказать впечатление",fr:"Dire comment c’était",ka:"შთაბეჭდილების მოყოლა"}
];
const ITEMS=[
{id:"l14_marche",b:1,fr:"J’aime me promener au parc.",ph:"жэм мё промёнэ о парк",ru:"Я люблю гулять в парке.",ka:"მე პარკში სეირნობა მიყვარს.",note:"Me promener — гулять без спешки.",noteKa:"Me promener მშვიდად სეირნობას ნიშნავს.",tiles:["J’aime","me","promener","au","parc."]},
{id:"l14_cinema",b:1,fr:"Je vais au cinéma une fois par mois.",ph:"жё вэ о синэма юн фуа пар муа",ru:"Я хожу в кино раз в месяц.",ka:"მე კინოში თვეში ერთხელ დავდივარ.",note:"Une fois par mois — один раз каждый месяц.",noteKa:"Une fois par mois ნიშნავს „თვეში ერთხელ“.",tiles:["Je","vais","au","cinéma","une","fois","par","mois."]},
{id:"l14_concert",b:1,fr:"Il y a un concert sur la place.",ph:"иль я эн консэр сюр ла пляс",ru:"На площади концерт.",ka:"მოედანზე კონცერტია.",note:"Sur la place — на площади, а не в здании.",noteKa:"Sur la place მოედანზე ნიშნავს, ღია სივრცეში.",tiles:["Il","y","a","un","concert","sur","la","place."]},
{id:"l14_expo",b:1,fr:"L’exposition est ouverte le dimanche.",ph:"лэкспозисьон э тувэрт лё диманш",ru:"Выставка открыта по воскресеньям.",ka:"გამოფენა კვირაობით ღიაა.",note:"Le dimanche здесь говорит о каждом воскресенье.",noteKa:"Le dimanche აქ ყოველ კვირა დღეს ნიშნავს.",tiles:["L’exposition","est","ouverte","le","dimanche."]},
{id:"l14_prefere",b:2,fr:"Je préfère le théâtre au cinéma.",ph:"жё прэфэр лё тэатр о синэма",ru:"Я больше люблю театр, чем кино.",ka:"მე კინოს თეატრი მირჩევნია.",note:"Je préfère le théâtre au cinéma — театр мне нравится больше, чем кино.",noteKa:"Je préfère le théâtre au cinéma — თეატრი კინოზე მეტად მომწონს.",tiles:["Je","préfère","le","théâtre","au","cinéma."]},
{id:"l14_raison",b:2,fr:"J’aime cette sortie parce qu’elle est gratuite.",ph:"жэм сэт сорти парс кэль э гратюит",ru:"Мне нравится этот вариант, потому что он бесплатный.",ka:"ეს ვარიანტი მომწონს, რადგან უფასოა.",note:"Parce que — «потому что». После него назови причину.",noteKa:"Parce que ნიშნავს „რადგან“. მის შემდეგ მიზეზი თქვი.",tiles:["J’aime","cette","sortie","parce","qu’elle","est","gratuite."]},
{id:"l14_bruit",b:2,fr:"Je n’aime pas les endroits bruyants.",ph:"жё нэм па лэз андруа брюиян",ru:"Я не люблю шумные места.",ka:"მე ხმაურიანი ადგილები არ მიყვარს.",note:"Bruyant — шумный. Calme — тихий.",noteKa:"Bruyant ხმაურიანია, calme — მშვიდი.",tiles:["Je","n’aime","pas","les","endroits","bruyants."]},
{id:"l14_interesse",b:2,fr:"Cette visite m’intéresse.",ph:"сэт визит ментэрэс",ru:"Мне интересна эта экскурсия.",ka:"ეს ექსკურსია მაინტერესებს.",note:"M’intéresse — мне интересно узнать или увидеть это.",noteKa:"M’intéresse ნიშნავს, რომ ამის გაგება ან ნახვა გაინტერესებს.",tiles:["Cette","visite","m’intéresse."]},
{id:"l14_moins",b:3,fr:"Le musée est moins cher le matin.",ph:"лё мюзэ э муэн шэр лё матэн",ru:"Утром вход в музей дешевле.",ka:"დილით მუზეუმში შესვლა უფრო იაფია.",note:"Moins cher — стоит меньше.",noteKa:"Moins cher ნიშნავს, რომ ნაკლები ღირს.",tiles:["Le","musée","est","moins","cher","le","matin."]},
{id:"l14_place",b:3,fr:"Il reste encore deux places.",ph:"иль рэст анкор дё пляс",ru:"Осталось ещё два места.",ka:"კიდევ ორი ადგილია დარჩენილი.",note:"Une place здесь место на мероприятии.",noteKa:"Une place აქ ღონისძიებაზე თავისუფალი ადგილია.",tiles:["Il","reste","encore","deux","places."]},
{id:"l14_ou",b:3,fr:"On choisit le parc ou le musée ?",ph:"он шуази лё парк у лё мюзэ",ru:"Выбираем парк или музей?",ka:"პარკს ვირჩევთ თუ მუზეუმს?",note:"Le parc ou le musée ? — «Парк или музей?». Où est le musée ? — «Где музей?».",noteKa:"Le parc ou le musée ? — „პარკი თუ მუზეუმი?“ Où est le musée ? — „სად არის მუზეუმი?“",tiles:["On","choisit","le","parc","ou","le","musée ?"]},
{id:"l14_reserve",b:3,fr:"Il faut réserver avant jeudi.",ph:"иль фо рэзэрвэ аван жёди",ru:"Нужно забронировать до четверга.",ka:"ხუთშაბათამდე უნდა დაჯავშნო.",note:"Avant jeudi — раньше четверга. В четверг уже поздно.",noteKa:"Avant jeudi ნიშნავს, რომ ხუთშაბათს უკვე გვიანაა და მანამდე უნდა დაჯავშნო.",tiles:["Il","faut","réserver","avant","jeudi."]},
{id:"l14_retrouve",b:4,fr:"On se retrouve devant le musée.",ph:"он сё рётрув дёван лё мюзэ",ru:"Встретимся перед музеем.",ka:"მუზეუმის წინ შევხვდეთ.",note:"Devant le musée — «перед музеем».",noteKa:"Devant le musée ნიშნავს „მუზეუმის წინ“.",tiles:["On","se","retrouve","devant","le","musée."]},
{id:"l14_heure",b:4,fr:"Le spectacle commence à dix-neuf heures.",ph:"лё спэктакль команс а диз-нёв ёр",ru:"Спектакль начинается в семь вечера.",ka:"სპექტაკლი საღამოს შვიდზე იწყება.",note:"Dix-neuf heures = 19:00.",noteKa:"Dix-neuf heures 19:00-ს ნიშნავს.",tiles:["Le","spectacle","commence","à","dix-neuf","heures."]},
{id:"l14_pluie",b:4,fr:"S’il pleut, on ira au cinéma.",ph:"силь плё он нира о синэма",ru:"Если пойдёт дождь, пойдём в кино.",ka:"თუ იწვიმებს, კინოში წავალთ.",note:"S’il pleut — если будет дождь.",noteKa:"S’il pleut ნიშნავს „თუ იწვიმებს“.",tiles:["S’il","pleut,","on","ira","au","cinéma."]},
{id:"l14_avant",b:4,fr:"Je t’attends un peu avant l’ouverture.",ph:"жё татан эн пё аван лувэртюр",ru:"Я буду ждать тебя незадолго до открытия.",ka:"გახსნამდე ცოტა ხნით ადრე დაგელოდები.",note:"Avant l’ouverture — до того, как откроют.",noteKa:"Avant l’ouverture ნიშნავს „გახსნამდე“.",tiles:["Je","t’attends","un","peu","avant","l’ouverture."]},
{id:"l14_ambiance",b:5,fr:"L’ambiance était très agréable.",ph:"ламбьянс этэ трэ загрэабль",ru:"Атмосфера была очень приятной.",ka:"ძალიან სასიამოვნო გარემო იყო.",note:"L’ambiance — то, как там себя чувствовали люди.",noteKa:"L’ambiance იქაურ ატმოსფეროს, განწყობას ნიშნავს.",tiles:["L’ambiance","était","très","agréable."]},
{id:"l14_plu",b:5,fr:"La visite m’a beaucoup plu.",ph:"ла визит ма боку плю",ru:"Экскурсия мне очень понравилась.",ka:"ექსკურსია ძალიან მომეწონა.",note:"M’a plu — понравилось. Beaucoup — очень, сильно.",noteKa:"M’a plu ნიშნავს „მომეწონა“, beaucoup — „ძალიან“.",tiles:["La","visite","m’a","beaucoup","plu."]},
{id:"l14_cher",b:5,fr:"J’ai trouvé le billet un peu cher.",ph:"жэ трувэ лё бийэ эн пё шэр",ru:"Билет показался мне дороговатым.",ka:"ბილეთი ცოტა ძვირი მომეჩვენა.",note:"J’ai trouvé… un peu cher — так говорят о своём впечатлении от цены.",noteKa:"J’ai trouvé… un peu cher ნიშნავს, რომ ფასი ცოტა მაღალი მოგეჩვენა.",tiles:["J’ai","trouvé","le","billet","un","peu","cher."]},
{id:"l14_conseille",b:5,fr:"Je conseille cette exposition à mes amis.",ph:"жё консэй сэт экспозисьон а мэз ами",ru:"Я рекомендую эту выставку друзьям.",ka:"მეგობრებს ამ გამოფენას ვურჩევ.",note:"Conseiller — говорить, что стоит попробовать или посмотреть.",noteKa:"Conseiller ნიშნავს რჩევის მიცემას, რომ რაღაც სცადო ან ნახო.",tiles:["Je","conseille","cette","exposition","à","mes","amis."]}
];
const GAPS=[
{item:"l14_marche",t:"J’aime me ___ au parc.",ru:"Я люблю гулять в парке.",a:"promener",o:["cinéma","concert"],ka:"მე პარკში სეირნობა მიყვარს."},
{item:"l14_cinema",t:"Je vais au ___ une fois par mois.",ru:"Я хожу в кино раз в месяц.",a:"cinéma",o:["promener","concert"],ka:"მე კინოში თვეში ერთხელ დავდივარ."},
{item:"l14_concert",t:"Il y a un ___ sur la place.",ru:"На площади концерт.",a:"concert",o:["promener","cinéma"],ka:"მოედანზე კონცერტია."},
{item:"l14_expo",t:"___ est ouverte le dimanche.",ru:"Выставка открыта по воскресеньям.",a:"L’exposition",o:["promener","cinéma"],ka:"გამოფენა კვირაობით ღიაა."},
{item:"l14_prefere",t:"Je ___ le théâtre au cinéma.",ru:"Я больше люблю театр, чем кино.",a:"préfère",o:["gratuite","endroits"],ka:"მე კინოს თეატრი მირჩევნია."},
{item:"l14_raison",t:"J’aime cette sortie parce qu’elle est ___.",ru:"Мне нравится этот вариант, потому что он бесплатный.",a:"gratuite",o:["préfère","endroits"],ka:"ეს ვარიანტი მომწონს, რადგან უფასოა."},
{item:"l14_bruit",t:"Je n’aime pas les ___ bruyants.",ru:"Я не люблю шумные места.",a:"endroits",o:["préfère","gratuite"],ka:"მე ხმაურიანი ადგილები არ მიყვარს."},
{item:"l14_interesse",t:"Cette visite ___.",ru:"Мне интересна эта экскурсия.",a:"m’intéresse",o:["préfère","gratuite"],ka:"ეს ექსკურსია მაინტერესებს."},
{item:"l14_moins",t:"Le ___ est moins cher le matin.",ru:"Утром вход в музей дешевле.",a:"musée",o:["encore","choisit"],ka:"დილით მუზეუმში შესვლა უფრო იაფია."},
{item:"l14_place",t:"Il reste ___ deux places.",ru:"Осталось ещё два места.",a:"encore",o:["musée","choisit"],ka:"კიდევ ორი ადგილია დარჩენილი."},
{item:"l14_ou",t:"On ___ le parc ou le musée ?",ru:"Выбираем парк или музей?",a:"choisit",o:["musée","encore"],ka:"პარკს ვირჩევთ თუ მუზეუმს?"},
{item:"l14_reserve",t:"Il faut ___ avant jeudi.",ru:"Нужно забронировать до четверга.",a:"réserver",o:["musée","encore"],ka:"ხუთშაბათამდე უნდა დაჯავშნო."},
{item:"l14_retrouve",t:"On se ___ devant le musée.",ru:"Встретимся перед музеем.",a:"retrouve",o:["spectacle","cinéma"],ka:"მუზეუმის წინ შევხვდეთ."},
{item:"l14_heure",t:"Le ___ commence à dix-neuf heures.",ru:"Спектакль начинается в семь вечера.",a:"spectacle",o:["retrouve","cinéma"],ka:"სპექტაკლი საღამოს შვიდზე იწყება."},
{item:"l14_pluie",t:"S’il pleut, on ira au ___.",ru:"Если пойдёт дождь, пойдём в кино.",a:"cinéma",o:["retrouve","spectacle"],ka:"თუ იწვიმებს, კინოში წავალთ."},
{item:"l14_avant",t:"Je t’attends un peu avant ___.",ru:"Я буду ждать тебя незадолго до открытия.",a:"l’ouverture",o:["retrouve","spectacle"],ka:"გახსნამდე ცოტა ხნით ადრე დაგელოდები."},
{item:"l14_ambiance",t:"___ était très agréable.",ru:"Атмосфера была очень приятной.",a:"L’ambiance",o:["beaucoup","trouvé"],ka:"ძალიან სასიამოვნო გარემო იყო."},
{item:"l14_plu",t:"La visite m’a ___ plu.",ru:"Экскурсия мне очень понравилась.",a:"beaucoup",o:["L’ambiance","trouvé"],ka:"ექსკურსია ძალიან მომეწონა."},
{item:"l14_cher",t:"J’ai ___ le billet un peu cher.",ru:"Билет показался мне дороговатым.",a:"trouvé",o:["L’ambiance","beaucoup"],ka:"ბილეთი ცოტა ძვირი მომეჩვენა."},
{item:"l14_conseille",t:"Je conseille cette ___ à mes amis.",ru:"Я рекомендую эту выставку друзьям.",a:"exposition",o:["L’ambiance","beaucoup"],ka:"მეგობრებს ამ გამოფენას ვურჩევ."}
];
const SIT=[
{item:"l14_marche",sc:"Скажи по-французски: «Я люблю гулять в парке.»",a:"J’aime me promener au parc.",o:["Je vais au cinéma une fois par mois.","Il y a un concert sur la place."],ex:"Me promener — гулять без спешки.",scKa:"თქვი ფრანგულად: „მე პარკში სეირნობა მიყვარს.“",exKa:"Me promener მშვიდად სეირნობას ნიშნავს."},
{item:"l14_cinema",sc:"Скажи по-французски: «Я хожу в кино раз в месяц.»",a:"Je vais au cinéma une fois par mois.",o:["J’aime me promener au parc.","Il y a un concert sur la place."],ex:"Une fois par mois — один раз каждый месяц.",scKa:"თქვი ფრანგულად: „მე კინოში თვეში ერთხელ დავდივარ.“",exKa:"Une fois par mois ნიშნავს „თვეში ერთხელ“."},
{item:"l14_concert",sc:"Скажи по-французски: «На площади концерт.»",a:"Il y a un concert sur la place.",o:["J’aime me promener au parc.","Je vais au cinéma une fois par mois."],ex:"Sur la place — на площади, а не в здании.",scKa:"თქვი ფრანგულად: „მოედანზე კონცერტია.“",exKa:"Sur la place მოედანზე ნიშნავს, ღია სივრცეში."},
{item:"l14_expo",sc:"Скажи по-французски: «Выставка открыта по воскресеньям.»",a:"L’exposition est ouverte le dimanche.",o:["J’aime me promener au parc.","Je vais au cinéma une fois par mois."],ex:"Le dimanche здесь говорит о каждом воскресенье.",scKa:"თქვი ფრანგულად: „გამოფენა კვირაობით ღიაა.“",exKa:"Le dimanche აქ ყოველ კვირა დღეს ნიშნავს."},
{item:"l14_prefere",sc:"Скажи по-французски: «Я больше люблю театр, чем кино.»",a:"Je préfère le théâtre au cinéma.",o:["J’aime cette sortie parce qu’elle est gratuite.","Je n’aime pas les endroits bruyants."],ex:"Je préfère le théâtre au cinéma — театр мне нравится больше, чем кино.",scKa:"თქვი ფრანგულად: „მე კინოს თეატრი მირჩევნია.“",exKa:"Je préfère le théâtre au cinéma — თეატრი კინოზე მეტად მომწონს."},
{item:"l14_raison",sc:"Скажи по-французски: «Мне нравится этот вариант, потому что он бесплатный.»",a:"J’aime cette sortie parce qu’elle est gratuite.",o:["Je préfère le théâtre au cinéma.","Je n’aime pas les endroits bruyants."],ex:"Parce que — «потому что». После него назови причину.",scKa:"თქვი ფრანგულად: „ეს ვარიანტი მომწონს, რადგან უფასოა.“",exKa:"Parce que ნიშნავს „რადგან“. მის შემდეგ მიზეზი თქვი."},
{item:"l14_bruit",sc:"Скажи по-французски: «Я не люблю шумные места.»",a:"Je n’aime pas les endroits bruyants.",o:["Je préfère le théâtre au cinéma.","J’aime cette sortie parce qu’elle est gratuite."],ex:"Bruyant — шумный. Calme — тихий.",scKa:"თქვი ფრანგულად: „მე ხმაურიანი ადგილები არ მიყვარს.“",exKa:"Bruyant ხმაურიანია, calme — მშვიდი."},
{item:"l14_interesse",sc:"Скажи по-французски: «Мне интересна эта экскурсия.»",a:"Cette visite m’intéresse.",o:["Je préfère le théâtre au cinéma.","J’aime cette sortie parce qu’elle est gratuite."],ex:"M’intéresse — мне интересно узнать или увидеть это.",scKa:"თქვი ფრანგულად: „ეს ექსკურსია მაინტერესებს.“",exKa:"M’intéresse ნიშნავს, რომ ამის გაგება ან ნახვა გაინტერესებს."},
{item:"l14_moins",sc:"Скажи по-французски: «Утром вход в музей дешевле.»",a:"Le musée est moins cher le matin.",o:["Il reste encore deux places.","On choisit le parc ou le musée ?"],ex:"Moins cher — стоит меньше.",scKa:"თქვი ფრანგულად: „დილით მუზეუმში შესვლა უფრო იაფია.“",exKa:"Moins cher ნიშნავს, რომ ნაკლები ღირს."},
{item:"l14_place",sc:"Скажи по-французски: «Осталось ещё два места.»",a:"Il reste encore deux places.",o:["Le musée est moins cher le matin.","On choisit le parc ou le musée ?"],ex:"Une place здесь место на мероприятии.",scKa:"თქვი ფრანგულად: „კიდევ ორი ადგილია დარჩენილი.“",exKa:"Une place აქ ღონისძიებაზე თავისუფალი ადგილია."},
{item:"l14_ou",sc:"Скажи по-французски: «Выбираем парк или музей?»",a:"On choisit le parc ou le musée ?",o:["Le musée est moins cher le matin.","Il reste encore deux places."],ex:"Le parc ou le musée ? — «Парк или музей?». Où est le musée ? — «Где музей?».",scKa:"თქვი ფრანგულად: „პარკს ვირჩევთ თუ მუზეუმს?“",exKa:"Le parc ou le musée ? — „პარკი თუ მუზეუმი?“ Où est le musée ? — „სად არის მუზეუმი?“"},
{item:"l14_reserve",sc:"Скажи по-французски: «Нужно забронировать до четверга.»",a:"Il faut réserver avant jeudi.",o:["Le musée est moins cher le matin.","Il reste encore deux places."],ex:"Avant jeudi — раньше четверга. В четверг уже поздно.",scKa:"თქვი ფრანგულად: „ხუთშაბათამდე უნდა დაჯავშნო.“",exKa:"Avant jeudi ნიშნავს, რომ ხუთშაბათს უკვე გვიანაა და მანამდე უნდა დაჯავშნო."},
{item:"l14_retrouve",sc:"Скажи по-французски: «Встретимся перед музеем.»",a:"On se retrouve devant le musée.",o:["Le spectacle commence à dix-neuf heures.","S’il pleut, on ira au cinéma."],ex:"Devant le musée — «перед музеем».",scKa:"თქვი ფრანგულად: „მუზეუმის წინ შევხვდეთ.“",exKa:"Devant le musée ნიშნავს „მუზეუმის წინ“."},
{item:"l14_heure",sc:"Скажи по-французски: «Спектакль начинается в семь вечера.»",a:"Le spectacle commence à dix-neuf heures.",o:["On se retrouve devant le musée.","S’il pleut, on ira au cinéma."],ex:"Dix-neuf heures = 19:00.",scKa:"თქვი ფრანგულად: „სპექტაკლი საღამოს შვიდზე იწყება.“",exKa:"Dix-neuf heures 19:00-ს ნიშნავს."},
{item:"l14_pluie",sc:"Скажи по-французски: «Если пойдёт дождь, пойдём в кино.»",a:"S’il pleut, on ira au cinéma.",o:["On se retrouve devant le musée.","Le spectacle commence à dix-neuf heures."],ex:"S’il pleut — если будет дождь.",scKa:"თქვი ფრანგულად: „თუ იწვიმებს, კინოში წავალთ.“",exKa:"S’il pleut ნიშნავს „თუ იწვიმებს“."},
{item:"l14_avant",sc:"Скажи по-французски: «Я буду ждать тебя незадолго до открытия.»",a:"Je t’attends un peu avant l’ouverture.",o:["On se retrouve devant le musée.","Le spectacle commence à dix-neuf heures."],ex:"Avant l’ouverture — до того, как откроют.",scKa:"თქვი ფრანგულად: „გახსნამდე ცოტა ხნით ადრე დაგელოდები.“",exKa:"Avant l’ouverture ნიშნავს „გახსნამდე“."},
{item:"l14_ambiance",sc:"Скажи по-французски: «Атмосфера была очень приятной.»",a:"L’ambiance était très agréable.",o:["La visite m’a beaucoup plu.","J’ai trouvé le billet un peu cher."],ex:"L’ambiance — то, как там себя чувствовали люди.",scKa:"თქვი ფრანგულად: „ძალიან სასიამოვნო გარემო იყო.“",exKa:"L’ambiance იქაურ ატმოსფეროს, განწყობას ნიშნავს."},
{item:"l14_plu",sc:"Скажи по-французски: «Экскурсия мне очень понравилась.»",a:"La visite m’a beaucoup plu.",o:["L’ambiance était très agréable.","J’ai trouvé le billet un peu cher."],ex:"M’a plu — понравилось. Beaucoup — очень, сильно.",scKa:"თქვი ფრანგულად: „ექსკურსია ძალიან მომეწონა.“",exKa:"M’a plu ნიშნავს „მომეწონა“, beaucoup — „ძალიან“."},
{item:"l14_cher",sc:"Скажи по-французски: «Билет показался мне дороговатым.»",a:"J’ai trouvé le billet un peu cher.",o:["L’ambiance était très agréable.","La visite m’a beaucoup plu."],ex:"J’ai trouvé… un peu cher — так говорят о своём впечатлении от цены.",scKa:"თქვი ფრანგულად: „ბილეთი ცოტა ძვირი მომეჩვენა.“",exKa:"J’ai trouvé… un peu cher ნიშნავს, რომ ფასი ცოტა მაღალი მოგეჩვენა."},
{item:"l14_conseille",sc:"Скажи по-французски: «Я рекомендую эту выставку друзьям.»",a:"Je conseille cette exposition à mes amis.",o:["L’ambiance était très agréable.","La visite m’a beaucoup plu."],ex:"Conseiller — говорить, что стоит попробовать или посмотреть.",scKa:"თქვი ფრანგულად: „მეგობრებს ამ გამოფენას ვურჩევ.“",exKa:"Conseiller ნიშნავს რჩევის მიცემას, რომ რაღაც სცადო ან ნახო."}
];
const TYPE=[
{item:"l14_marche",fr:"J’aime me promener au parc.",ph:"жэм мё промёнэ о парк",ru:"Я люблю гулять в парке.",ka:"მე პარკში სეირნობა მიყვარს."},
{item:"l14_cinema",fr:"Je vais au cinéma une fois par mois.",ph:"жё вэ о синэма юн фуа пар муа",ru:"Я хожу в кино раз в месяц.",ka:"მე კინოში თვეში ერთხელ დავდივარ."},
{item:"l14_concert",fr:"Il y a un concert sur la place.",ph:"иль я эн консэр сюр ла пляс",ru:"На площади концерт.",ka:"მოედანზე კონცერტია."},
{item:"l14_expo",fr:"L’exposition est ouverte le dimanche.",ph:"лэкспозисьон э тувэрт лё диманш",ru:"Выставка открыта по воскресеньям.",ka:"გამოფენა კვირაობით ღიაა."},
{item:"l14_prefere",fr:"Je préfère le théâtre au cinéma.",ph:"жё прэфэр лё тэатр о синэма",ru:"Я больше люблю театр, чем кино.",ka:"მე კინოს თეატრი მირჩევნია."},
{item:"l14_raison",fr:"J’aime cette sortie parce qu’elle est gratuite.",ph:"жэм сэт сорти парс кэль э гратюит",ru:"Мне нравится этот вариант, потому что он бесплатный.",ka:"ეს ვარიანტი მომწონს, რადგან უფასოა."},
{item:"l14_bruit",fr:"Je n’aime pas les endroits bruyants.",ph:"жё нэм па лэз андруа брюиян",ru:"Я не люблю шумные места.",ka:"მე ხმაურიანი ადგილები არ მიყვარს."},
{item:"l14_interesse",fr:"Cette visite m’intéresse.",ph:"сэт визит ментэрэс",ru:"Мне интересна эта экскурсия.",ka:"ეს ექსკურსია მაინტერესებს."},
{item:"l14_moins",fr:"Le musée est moins cher le matin.",ph:"лё мюзэ э муэн шэр лё матэн",ru:"Утром вход в музей дешевле.",ka:"დილით მუზეუმში შესვლა უფრო იაფია."},
{item:"l14_place",fr:"Il reste encore deux places.",ph:"иль рэст анкор дё пляс",ru:"Осталось ещё два места.",ka:"კიდევ ორი ადგილია დარჩენილი."},
{item:"l14_ou",fr:"On choisit le parc ou le musée ?",ph:"он шуази лё парк у лё мюзэ",ru:"Выбираем парк или музей?",ka:"პარკს ვირჩევთ თუ მუზეუმს?"},
{item:"l14_reserve",fr:"Il faut réserver avant jeudi.",ph:"иль фо рэзэрвэ аван жёди",ru:"Нужно забронировать до четверга.",ka:"ხუთშაბათამდე უნდა დაჯავშნო."},
{item:"l14_retrouve",fr:"On se retrouve devant le musée.",ph:"он сё рётрув дёван лё мюзэ",ru:"Встретимся перед музеем.",ka:"მუზეუმის წინ შევხვდეთ."},
{item:"l14_heure",fr:"Le spectacle commence à dix-neuf heures.",ph:"лё спэктакль команс а диз-нёв ёр",ru:"Спектакль начинается в семь вечера.",ka:"სპექტაკლი საღამოს შვიდზე იწყება."},
{item:"l14_pluie",fr:"S’il pleut, on ira au cinéma.",ph:"силь плё он нира о синэма",ru:"Если пойдёт дождь, пойдём в кино.",ka:"თუ იწვიმებს, კინოში წავალთ."},
{item:"l14_avant",fr:"Je t’attends un peu avant l’ouverture.",ph:"жё татан эн пё аван лувэртюр",ru:"Я буду ждать тебя незадолго до открытия.",ka:"გახსნამდე ცოტა ხნით ადრე დაგელოდები."},
{item:"l14_ambiance",fr:"L’ambiance était très agréable.",ph:"ламбьянс этэ трэ загрэабль",ru:"Атмосфера была очень приятной.",ka:"ძალიან სასიამოვნო გარემო იყო."},
{item:"l14_plu",fr:"La visite m’a beaucoup plu.",ph:"ла визит ма боку плю",ru:"Экскурсия мне очень понравилась.",ka:"ექსკურსია ძალიან მომეწონა."},
{item:"l14_cher",fr:"J’ai trouvé le billet un peu cher.",ph:"жэ трувэ лё бийэ эн пё шэр",ru:"Билет показался мне дороговатым.",ka:"ბილეთი ცოტა ძვირი მომეჩვენა."},
{item:"l14_conseille",fr:"Je conseille cette exposition à mes amis.",ph:"жё консэй сэт экспозисьон а мэз ами",ru:"Я рекомендую эту выставку друзьям.",ka:"მეგობრებს ამ გამოფენას ვურჩევ."}
];
const DIAL=[
{w:"Inès",fr:"Tu veux aller au spectacle vendredi ?",ru:"Хочешь пойти на спектакль в пятницу?",p:1.17,ka:"პარასკევს სპექტაკლზე წასვლა გინდა?"},
{w:"Noé",fr:"La séance du soir est complète. On choisit le parc ou le musée ?",ru:"На вечерний сеанс мест нет. Выбираем парк или музей?",p:0.85,ka:"საღამოს სეანსზე ადგილი აღარ არის. პარკს ვირჩევთ თუ მუზეუმს?"},
{w:"Inès",fr:"Je préfère le musée parce que l’entrée est gratuite vendredi.",ru:"Я предпочитаю музей, потому что в пятницу вход бесплатный.",p:1.17,ka:"მუზეუმი მირჩევნია, რადგან პარასკევს შესვლა უფასოა."},
{w:"Noé",fr:"D’accord. On se retrouve devant le musée à dix heures.",ru:"Хорошо. Встретимся перед музеем в десять.",p:0.85,ka:"კარგი. ათ საათზე მუზეუმის წინ შევხვდეთ."}
];
const DQ=[
{q:"На какой сеанс уже нет мест?",a:"На вечерний",o:["На утренний","На дневной"],qKa:"რომელ სეანსზე აღარ არის ადგილები?",aKa:"საღამოს სეანსზე",oKa:["დილის სეანსზე","დღის სეანსზე"]},
{q:"Почему выбирают музей?",a:"Вход бесплатный",o:["Музей рядом с вокзалом","В музее концерт"],qKa:"მუზეუმს რატომ ირჩევენ?",aKa:"შესვლა უფასოა",oKa:["მუზეუმი სადგურთანაა","მუზეუმში კონცერტია"]},
{q:"Где и когда они встретятся?",a:"Перед музеем в десять",o:["У парка в полдень","В театре вечером"],qKa:"სად და როდის შეხვდებიან?",aKa:"ათ საათზე მუზეუმის წინ",oKa:["პარკთან შუადღისას","თეატრში საღამოს"]}
];
const OQ=[
{q:"Vous préférez le théâtre ou le cinéma ?",item:"l14_prefere",ru:"Вы предпочитаете театр или кино?",a:"Je préfère le théâtre parce que j’aime les spectacles.",ka:"თეატრი გირჩევნიათ თუ კინო?"},
{q:"Faut-il réserver ?",item:"l14_reserve",ru:"Нужно бронировать?",a:"Oui, il faut réserver avant jeudi.",ka:"დაჯავშნა საჭიროა?"},
{q:"Qu’est-ce qui vous a plu ?",item:"l14_plu",ru:"Что вам понравилось?",a:"L’ambiance était agréable et la visite m’a beaucoup plu.",ka:"რა მოგეწონათ?"}
];
const RULES=[
{n:1,ru:"Выбрать занятие",ka:"არჩევა, რას გააკეთებ",html:()=>"<p>"+esc(T("Me promener — гулять без спешки.","Me promener მშვიდად სეირნობას ნიშნავს."))+"</p>"+exl("J’aime me promener au parc.",T("Я люблю гулять в парке.","მე პარკში სეირნობა მიყვარს."))+exl("Je vais au cinéma une fois par mois.",T("Я хожу в кино раз в месяц.","მე კინოში თვეში ერთხელ დავდივარ."))},
{n:2,ru:"Объяснить предпочтение",ka:"არჩევანის ახსნა",html:()=>"<p>"+esc(T("Je préfère le théâtre au cinéma — театр мне нравится больше, чем кино.","Je préfère le théâtre au cinéma — თეატრი კინოზე მეტად მომწონს."))+"</p>"+exl("Je préfère le théâtre au cinéma.",T("Я больше люблю театр, чем кино.","მე კინოს თეატრი მირჩევნია."))+exl("J’aime cette sortie parce qu’elle est gratuite.",T("Мне нравится этот вариант, потому что он бесплатный.","ეს ვარიანტი მომწონს, რადგან უფასოა."))},
{n:3,ru:"Сравнить варианты",ka:"ვარიანტების შედარება",html:()=>"<p>"+esc(T("Moins cher — стоит меньше.","Moins cher ნიშნავს, რომ ნაკლები ღირს."))+"</p>"+exl("Le musée est moins cher le matin.",T("Утром вход в музей дешевле.","დილით მუზეუმში შესვლა უფრო იაფია."))+exl("Il reste encore deux places.",T("Осталось ещё два места.","კიდევ ორი ადგილია დარჩენილი."))},
{n:4,ru:"Договориться о встрече",ka:"შეხვედრაზე შეთანხმება",html:()=>"<p>"+esc(T("Devant le musée — перед музеем. Например, можно встретиться у входа.","Devant le musée ნიშნავს „მუზეუმის წინ“. შეიძლება, მაგალითად, შესასვლელთან შეხვდეთ."))+"</p>"+exl("On se retrouve devant le musée.",T("Встретимся перед музеем.","მუზეუმის წინ შევხვდეთ."))+exl("Le spectacle commence à dix-neuf heures.",T("Спектакль начинается в семь вечера.","სპექტაკლი საღამოს შვიდზე იწყება."))},
{n:5,ru:"Рассказать впечатление",ka:"შთაბეჭდილების მოყოლა",html:()=>"<p>"+esc(T("L’ambiance — то, как там себя чувствовали люди.","L’ambiance იქაურ ატმოსფეროს, განწყობას ნიშნავს."))+"</p>"+exl("L’ambiance était très agréable.",T("Атмосфера была очень приятной.","ძალიან სასიამოვნო გარემო იყო."))+exl("La visite m’a beaucoup plu.",T("Экскурсия мне очень понравилась.","ექსკურსია ძალიან მომეწონა."))}
];
const RULE_FOR={l14_marche:1,l14_prefere:2,l14_moins:3,l14_retrouve:4,l14_ambiance:5};
(window.LESSONS=window.LESSONS||[]).push({n:14,fr:"Les loisirs et les sorties",ru:"Свободное время и развлечения",ka:"თავისუფალი დრო და გართობა",
med:{kind:"Affiche",fr:["Concert sur la place samedi à dix-neuf heures.","Entrée gratuite.","S’il pleut, le concert sera dans la salle des fêtes."],items:["l14_concert","l14_pluie"],pts:[{ru:"В субботу в 19:00 концерт на площади.",ka:"შაბათს, 19:00-ზე, მოედანზე კონცერტია."},{ru:"Вход бесплатный.",ka:"შესვლა უფასოა."},{ru:"Если будет дождь, концерт будет в зале для мероприятий (salle des fêtes).",ka:"თუ იწვიმებს, კონცერტი ღონისძიებების დარბაზში (salle des fêtes) გაიმართება."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l14_prefere","l14_reserve","l14_plu"],dq:DQ,about:["Samedi, j’ai visité un musée avec une amie.","L’entrée était gratuite, mais il fallait réserver.","J’ai beaucoup aimé les photos de la ville.","Je conseille cette visite."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Выбрать, куда сходить",ka:"გასვლის არჩევა",scene:"Послушай, почему они меняют планы и о чём договариваются.",sceneKa:"მოუსმინე და გაიგე, რატომ ცვლიან გეგმას და რაზე თანხმდებიან."},place:"Расскажи о том, где удалось побывать и что тебе понравилось.",placeKa:"მოყევი, სად წახვედი და რა მოგეწონა.",frame:["Samedi, j’ai … avec …","L’entrée était … mais …","J’ai aimé … parce que …","Je conseille …"],
packs:[
[
{fr:"une balade",ru:"прогулка",ka:"გასეირნება"},
{fr:"une exposition",ru:"выставка",ka:"გამოფენა"},
{fr:"une séance",ru:"сеанс",ka:"სეანსი"},
{fr:"un spectacle",ru:"представление",ka:"სპექტაკლი"},
{fr:"un atelier",ru:"мастер-класс",ka:"სახელოსნო, პრაქტიკული მეცადინეობა"},
{fr:"un terrain de sport",ru:"спортивная площадка",ka:"სპორტული მოედანი"},
{fr:"une piscine",ru:"бассейн",ka:"აუზი"},
{fr:"un jardin public",ru:"городской сад",ka:"ქალაქის ბაღი"}
],
[
{fr:"une entrée gratuite",ru:"бесплатный вход",ka:"უფასო შესვლა"},
{fr:"une réservation",ru:"бронирование",ka:"ჯავშანი"},
{fr:"un tarif réduit",ru:"льготная цена",ka:"შეღავათიანი ფასი"},
{fr:"une place disponible",ru:"свободное место",ka:"თავისუფალი ადგილი"},
{fr:"une animation",ru:"организованное развлечение",ka:"გასართობი ღონისძიება"},
{fr:"une ambiance calme",ru:"спокойная обстановка",ka:"მშვიდი გარემო"},
{fr:"un événement complet",ru:"мероприятие без свободных мест",ka:"ღონისძიება, სადაც ადგილი აღარ არის"},
{fr:"un avis",ru:"отзыв",ka:"შეფასება"}
]
]});
})();
