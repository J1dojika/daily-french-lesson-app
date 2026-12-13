/* Lesson 6: Les papiers et les services. Keep phrase ids permanent. See docs/lessons/lesson-06.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Нужное окно",fr:"Le bon service",ka:"საჭირო განყოფილება"},
{id:2,ru:"Документы",fr:"Les documents",ka:"საბუთები"},
{id:3,ru:"Заполнить бланк",fr:"Remplir la fiche",ka:"ბლანკის შევსება"},
{id:4,ru:"Прочитать письмо",fr:"Lire l’avis",ka:"წერილის წაკითხვა"},
{id:5,ru:"Перенести приём",fr:"Changer l’heure",ka:"მიღების დროის შეცვლა"},
{id:6,ru:"Следующий шаг",fr:"La prochaine démarche",ka:"შემდეგი მოქმედება"}
];
const ITEMS=[
{id:"l6_service",b:1,fr:"Où se trouve le service des inscriptions ?",ph:"у сё трув лё сэрвис дэз энскрипсьон",ru:"Где находится отдел регистрации?",ka:"სად არის რეგისტრაციის განყოფილება?",note:"Où se trouve… ? — где находится…? Назови нужное место.",noteKa:"Où se trouve… ? ნიშნავს „სად არის…?“. შემდეგ თქვი, რას ეძებ.",tiles:["Où","se","trouve","le","service","des","inscriptions ?"]},
{id:"l6_etage",b:1,fr:"C’est au premier étage.",ph:"сэ то прёмьер эта́ж",ru:"Это на первом этаже.",ka:"პირველ სართულზეა.",note:"Во Франции этаж, где вход, — это 0 (rez-de-chaussée). Premier étage — следующий, по-нашему второй.",noteKa:"საფრანგეთში შესასვლელის სართული 0-ია (rez-de-chaussée). Premier étage მის ზემოთაა, ჩვენებურად მეორე სართული.",tiles:["C’est","au","premier","étage."]},
{id:"l6_numero",b:1,fr:"Prenez un numéro à l’entrée.",ph:"прёнэ эн нюмэро а лантрэ",ru:"Возьмите номерок у входа.",ka:"შესასვლელში აიღეთ რიგის ნომერი.",note:"Prenez un numéro — возьмите талон и дождитесь своей очереди.",noteKa:"Prenez un numéro — აიღეთ ნომერი და რიგს დაელოდეთ.",tiles:["Prenez","un","numéro","à","l’entrée."]},
{id:"l6_ferme",b:1,fr:"Le service est fermé le lundi.",ph:"лё сэрвис э фэрмэ лё лэнди",ru:"Отдел закрыт по понедельникам.",ka:"განყოფილება ორშაბათობით დაკეტილია.",note:"Le lundi здесь значит «каждый понедельник».",noteKa:"Le lundi აქ ნიშნავს „ყოველ ორშაბათს“.",tiles:["Le","service","est","fermé","le","lundi."]},
{id:"l6_papiers",b:2,fr:"Quels documents faut-il apporter ?",ph:"кэль докюман фо-тиль апортэ",ru:"Какие документы нужно принести?",ka:"რომელი საბუთები უნდა მოვიტანო?",note:"Quels documents ? — какие документы? Apporter — принести.",noteKa:"Quels documents ? — „რომელი საბუთები?“. Apporter — მოტანა.",tiles:["Quels","documents","faut-il","apporter ?"]},
{id:"l6_piece",b:2,fr:"J’ai une pièce d’identité.",ph:"жэ юн пьэс диданти́тэ",ru:"У меня есть документ, удостоверяющий личность.",ka:"პირადობის დამადასტურებელი საბუთი მაქვს.",note:"Une pièce d’identité подтверждает, кто ты. Например, паспорт.",noteKa:"Une pièce d’identité ადასტურებს, ვინ ხარ. მაგალითად პასპორტი.",tiles:["J’ai","une","pièce","d’identité."]},
{id:"l6_preuve",b:2,fr:"Il manque un justificatif de domicile.",ph:"иль манк эн жюстификатиф дё домисиль",ru:"Не хватает подтверждения адреса.",ka:"მისამართის დამადასტურებელი საბუთი აკლია.",note:"Un justificatif de domicile — документ, подтверждающий, где ты живёшь.",noteKa:"Un justificatif de domicile საბუთია, რომელიც ადასტურებს, სად ცხოვრობ.",tiles:["Il","manque","un","justificatif","de","domicile."]},
{id:"l6_photocopie",b:2,fr:"Une photocopie suffit ?",ph:"юн фотокопи сюфи",ru:"Достаточно ксерокопии?",ka:"ქსეროასლი საკმარისია?",note:"Une photocopie — копия листа. L’original — сам документ.",noteKa:"Une photocopie ფურცლის ასლია, l’original კი დედანი.",tiles:["Une","photocopie","suffit ?"]},
{id:"l6_case",b:3,fr:"Écrivez votre nom dans cette case.",ph:"экривэ вотр нон дан сэт каз",ru:"Впишите фамилию в это поле.",ka:"ამ უჯრაში ჩაწერეთ თქვენი გვარი.",note:"Une case — отдельное поле на бланке. Le nom — фамилия.",noteKa:"Une case ბლანკზე ცალკე უჯრაა. Le nom გვარს ნიშნავს.",tiles:["Écrivez","votre","nom","dans","cette","case."]},
{id:"l6_date",b:3,fr:"Il faut indiquer la date de naissance.",ph:"иль фо эндикэ ла дат дё нэсанс",ru:"Нужно указать дату рождения.",ka:"დაბადების თარიღი უნდა ჩაწერო.",note:"La date de naissance — день, месяц и год рождения.",noteKa:"La date de naissance დაბადების დღე, თვე და წელია.",tiles:["Il","faut","indiquer","la","date","de","naissance."]},
{id:"l6_forme",b:3,fr:"Où faut-il signer ?",ph:"у фо-тиль синье",ru:"Где нужно поставить подпись?",ka:"სად უნდა მოვაწერო ხელი?",note:"Signer — поставить подпись. Cherche «signature» sur la fiche.",noteKa:"Signer ხელის მოწერაა. ბლანკზე მოძებნე «signature».",tiles:["Où","faut-il","signer ?"]},
{id:"l6_manque",b:3,fr:"Cette case est encore vide.",ph:"сэт каз э танкор вид",ru:"Это поле ещё пустое.",ka:"ეს უჯრა ჯერ ცარიელია.",note:"Vide — пустой. Encore здесь значит «ещё».",noteKa:"Vide ცარიელს ნიშნავს, encore კი აქ „ჯერ კიდევ“-ს.",tiles:["Cette","case","est","encore","vide."]},
{id:"l6_lettre",b:4,fr:"J’ai reçu une lettre du service.",ph:"жэ рёсю юн лэтр дю сэрвис",ru:"Мне пришло письмо из отдела.",ka:"განყოფილებიდან წერილი მივიღე.",note:"J’ai reçu — «я {получил|получила}»: письмо уже пришло.",noteKa:"J’ai reçu ნიშნავს „მე მივიღე“ — წერილი უკვე მოვიდა.",tiles:["J’ai","reçu","une","lettre","du","service."]},
{id:"l6_objet",b:4,fr:"L’objet est en haut de la lettre.",ph:"ложэ э тан о дё ла лэтр",ru:"Тема указана вверху письма.",ka:"წერილის თემა ზემოთ წერია.",note:"L’objet письма — коротко, о чём оно.",noteKa:"წერილში l’objet მოკლედ ამბობს, რას ეხება წერილი.",tiles:["L’objet","est","en","haut","de","la","lettre."]},
{id:"l6_jour",b:4,fr:"Le rendez-vous est prévu pour vendredi.",ph:"лё рандэ-ву э прэвю пур вандрёди",ru:"Приём назначен на пятницу.",ka:"მიღება პარასკევს არის დანიშნული.",note:"Prévu pour… — «назначено на…». Vendredi — пятница.",noteKa:"Prévu pour… ნიშნავს „დანიშნულია …-სთვის“. Vendredi პარასკევია.",tiles:["Le","rendez-vous","est","prévu","pour","vendredi."]},
{id:"l6_avant",b:4,fr:"Répondez avant le douze mai.",ph:"рэпондэ аван лё дуз мэ",ru:"Ответьте до двенадцатого мая.",ka:"თორმეტ მაისამდე უპასუხეთ.",note:"Avant le douze mai — раньше 12 мая. Двенадцатого уже поздно.",noteKa:"Avant le douze mai ნიშნავს, რომ 12 მაისს უკვე გვიანაა და მანამდე უნდა უპასუხო.",tiles:["Répondez","avant","le","douze","mai."]},
{id:"l6_deplacer",b:5,fr:"Je voudrais déplacer mon rendez-vous.",ph:"жё вудрэ дэпласэ мон рандэ-ву",ru:"Я {хотел бы|хотела бы} перенести приём.",ka:"მინდა, ჩაწერის დრო შევცვალო.",note:"Déplacer — изменить время или день уже назначенного приёма.",noteKa:"Déplacer ნიშნავს უკვე დანიშნული მიღების დროის ან დღის შეცვლას.",tiles:["Je","voudrais","déplacer","mon","rendez-vous."]},
{id:"l6_autre",b:5,fr:"Vous avez un autre créneau ?",ph:"ву завэ эн нотр крэно",ru:"У вас есть другое свободное время?",ka:"სხვა თავისუფალი დრო გაქვთ?",note:"Un créneau — свободный промежуток для записи.",noteKa:"Un créneau ჩასაწერად თავისუფალი დროის მონაკვეთია.",tiles:["Vous","avez","un","autre","créneau ?"]},
{id:"l6_annuler",b:5,fr:"Je dois annuler le rendez-vous.",ph:"жё дуа анюлэ лё рандэ-ву",ru:"Мне нужно отменить приём.",ka:"მიღება უნდა გავაუქმო.",note:"Annuler — отменить. Déplacer — перенести на другую дату.",noteKa:"Annuler გაუქმებაა, déplacer — სხვა დროზე გადატანა.",tiles:["Je","dois","annuler","le","rendez-vous."]},
{id:"l6_confirmer",b:5,fr:"Je confirme pour jeudi à onze heures.",ph:"жё конфирм пур жёди а онз ёр",ru:"Подтверждаю четверг, одиннадцать часов.",ka:"ვადასტურებ ხუთშაბათს, თერთმეტ საათზე.",note:"Je confirme — говорю, что это время мне подходит.",noteKa:"Je confirme ნიშნავს, რომ ამ დროს ნამდვილად ეთანხმები.",tiles:["Je","confirme","pour","jeudi","à","onze","heures."]},
{id:"l6_apporter",b:6,fr:"Je vais apporter les deux documents.",ph:"жё вэ запортэ ле дё докюман",ru:"Я принесу оба документа.",ka:"ორივე საბუთს მოვიტან.",note:"Je vais apporter — «я принесу», это намерение.",noteKa:"Je vais apporter ნიშნავს „მოვიტან“ — ეს შენი გეგმაა.",tiles:["Je","vais","apporter","les","deux","documents."]},
{id:"l6_recup",b:6,fr:"Je peux récupérer ma carte quand ?",ph:"жё пё рэкюпэрэ ма карт кан",ru:"Когда я могу забрать свою карту?",ka:"როდის შემიძლია ჩემი ბარათის გამოტანა?",note:"Récupérer здесь «забрать готовое». Quand — «когда?».",noteKa:"Récupérer აქ მზა საბუთის გამოტანაა. Quand — „როდის?“.",tiles:["Je","peux","récupérer","ma","carte","quand ?"]},
{id:"l6_envoyer",b:6,fr:"Je peux l’envoyer par courrier ?",ph:"жё пё ланвуайе пар курье",ru:"Можно это отправить по почте?",ka:"შეიძლება ფოსტით გავაგზავნო?",note:"Par courrier — бумажным письмом. Par e-mail — по электронной почте.",noteKa:"Par courrier ფოსტით გაგზავნაა, par e-mail კი ელექტრონული ფოსტით.",tiles:["Je","peux","l’envoyer","par","courrier ?"]},
{id:"l6_preuve2",b:6,fr:"Gardez une copie pour vous.",ph:"гардэ юн копи пур ву",ru:"Оставьте копию себе.",ka:"ერთი ასლი თქვენთვის შეინახეთ.",note:"Gardez… — «сохраните, оставьте у себя».",noteKa:"Gardez… ნიშნავს „შეინახეთ“ ან „თქვენთან დაიტოვეთ“.",tiles:["Gardez","une","copie","pour","vous."]}
];
const GAPS=[
{item:"l6_service",t:"Où se trouve le service des ___ ?",ru:"Где находится отдел регистрации?",a:"inscriptions",o:["premier","l’entrée"],ka:"სად არის რეგისტრაციის განყოფილება?"},
{item:"l6_etage",t:"C’est au ___ étage.",ru:"Это на первом этаже.",a:"premier",o:["inscriptions","l’entrée"],ka:"პირველ სართულზეა."},
{item:"l6_numero",t:"Prenez un numéro à ___.",ru:"Возьмите номерок у входа.",a:"l’entrée",o:["inscriptions","premier"],ka:"შესასვლელში აიღეთ რიგის ნომერი."},
{item:"l6_ferme",t:"Le ___ est fermé le lundi.",ru:"Отдел закрыт по понедельникам.",a:"service",o:["inscriptions","premier"],ka:"განყოფილება ორშაბათობით დაკეტილია."},
{item:"l6_papiers",t:"Quels ___ faut-il apporter ?",ru:"Какие документы нужно принести?",a:"documents",o:["d’identité","justificatif"],ka:"რომელი საბუთები უნდა მოვიტანო?"},
{item:"l6_piece",t:"J’ai une pièce ___.",ru:"У меня есть документ, удостоверяющий личность.",a:"d’identité",o:["documents","justificatif"],ka:"პირადობის დამადასტურებელი საბუთი მაქვს."},
{item:"l6_preuve",t:"Il manque un ___ de domicile.",ru:"Не хватает подтверждения адреса.",a:"justificatif",o:["documents","d’identité"],ka:"მისამართის დამადასტურებელი საბუთი აკლია."},
{item:"l6_photocopie",t:"Une ___ suffit ?",ru:"Достаточно ксерокопии?",a:"photocopie",o:["documents","d’identité"],ka:"ქსეროასლი საკმარისია?"},
{item:"l6_case",t:"___ votre nom dans cette case.",ru:"Впишите фамилию в это поле.",a:"Écrivez",o:["naissance","faut-il"],ka:"ამ უჯრაში ჩაწერეთ თქვენი გვარი."},
{item:"l6_date",t:"Il faut indiquer la date de ___.",ru:"Нужно указать дату рождения.",a:"naissance",o:["Écrivez","faut-il"],ka:"დაბადების თარიღი უნდა ჩაწერო."},
{item:"l6_forme",t:"Où ___ signer ?",ru:"Где нужно поставить подпись?",a:"faut-il",o:["Écrivez","naissance"],ka:"სად უნდა მოვაწერო ხელი?"},
{item:"l6_manque",t:"Cette case est ___ vide.",ru:"Это поле ещё пустое.",a:"encore",o:["Écrivez","naissance"],ka:"ეს უჯრა ჯერ ცარიელია."},
{item:"l6_lettre",t:"J’ai reçu une lettre du ___.",ru:"Мне пришло письмо из отдела.",a:"service",o:["L’objet","rendez-vous"],ka:"განყოფილებიდან წერილი მივიღე."},
{item:"l6_objet",t:"___ est en haut de la lettre.",ru:"Тема указана вверху письма.",a:"L’objet",o:["service","rendez-vous"],ka:"წერილის თემა ზემოთ წერია."},
{item:"l6_jour",t:"Le ___ est prévu pour vendredi.",ru:"Приём назначен на пятницу.",a:"rendez-vous",o:["service","L’objet"],ka:"მიღება პარასკევს არის დანიშნული."},
{item:"l6_avant",t:"___ avant le douze mai.",ru:"Ответьте до двенадцатого мая.",a:"Répondez",o:["service","L’objet"],ka:"თორმეტ მაისამდე უპასუხეთ."},
{item:"l6_deplacer",t:"Je voudrais déplacer mon ___.",ru:"Я {хотел бы|хотела бы} перенести приём.",a:"rendez-vous",o:["créneau","annuler"],ka:"მინდა, ჩაწერის დრო შევცვალო."},
{item:"l6_autre",t:"Vous avez un autre ___ ?",ru:"У вас есть другое свободное время?",a:"créneau",o:["rendez-vous","annuler"],ka:"სხვა თავისუფალი დრო გაქვთ?"},
{item:"l6_annuler",t:"Je dois annuler le ___.",ru:"Мне нужно отменить приём.",a:"rendez-vous",o:["voudrais","créneau"],ka:"მიღება უნდა გავაუქმო."},
{item:"l6_confirmer",t:"Je ___ pour jeudi à onze heures.",ru:"Подтверждаю четверг, одиннадцать часов.",a:"confirme",o:["rendez-vous","créneau"],ka:"ვადასტურებ ხუთშაბათს, თერთმეტ საათზე."},
{item:"l6_apporter",t:"Je vais apporter les deux ___.",ru:"Я принесу оба документа.",a:"documents",o:["récupérer","l’envoyer"],ka:"ორივე საბუთს მოვიტან."},
{item:"l6_recup",t:"Je peux ___ ma carte quand ?",ru:"Когда я могу забрать свою карту?",a:"récupérer",o:["documents","l’envoyer"],ka:"როდის შემიძლია ჩემი ბარათის გამოტანა?"},
{item:"l6_envoyer",t:"Je peux ___ par courrier ?",ru:"Можно это отправить по почте?",a:"l’envoyer",o:["documents","récupérer"],ka:"შეიძლება ფოსტით გავაგზავნო?"},
{item:"l6_preuve2",t:"___ une copie pour vous.",ru:"Оставьте копию себе.",a:"Gardez",o:["documents","récupérer"],ka:"ერთი ასლი თქვენთვის შეინახეთ."}
];
const SIT=[
{item:"l6_service",sc:"Скажи по-французски: «Где находится отдел регистрации?»",a:"Où se trouve le service des inscriptions ?",o:["C’est au premier étage.","Prenez un numéro à l’entrée."],ex:"Où se trouve… ? — где находится…? Назови нужное место.",scKa:"თქვი ფრანგულად: „სად არის რეგისტრაციის განყოფილება?“",exKa:"Où se trouve… ? ნიშნავს „სად არის…?“. შემდეგ თქვი, რას ეძებ."},
{item:"l6_etage",sc:"Скажи по-французски: «Это на первом этаже.»",a:"C’est au premier étage.",o:["Où se trouve le service des inscriptions ?","Prenez un numéro à l’entrée."],ex:"Во Франции этаж, где вход, — это 0 (rez-de-chaussée). Premier étage — следующий, по-нашему второй.",scKa:"თქვი ფრანგულად: „პირველ სართულზეა.“",exKa:"საფრანგეთში შესასვლელის სართული 0-ია (rez-de-chaussée). Premier étage მის ზემოთაა, ჩვენებურად მეორე სართული."},
{item:"l6_numero",sc:"Скажи по-французски: «Возьмите номерок у входа.»",a:"Prenez un numéro à l’entrée.",o:["Où se trouve le service des inscriptions ?","C’est au premier étage."],ex:"Prenez un numéro — возьмите талон и дождитесь своей очереди.",scKa:"თქვი ფრანგულად: „შესასვლელში აიღეთ რიგის ნომერი.“",exKa:"Prenez un numéro — აიღეთ ნომერი და რიგს დაელოდეთ."},
{item:"l6_ferme",sc:"Скажи по-французски: «Отдел закрыт по понедельникам.»",a:"Le service est fermé le lundi.",o:["Où se trouve le service des inscriptions ?","C’est au premier étage."],ex:"Le lundi здесь значит «каждый понедельник».",scKa:"თქვი ფრანგულად: „განყოფილება ორშაბათობით დაკეტილია.“",exKa:"Le lundi აქ ნიშნავს „ყოველ ორშაბათს“."},
{item:"l6_papiers",sc:"Скажи по-французски: «Какие документы нужно принести?»",a:"Quels documents faut-il apporter ?",o:["J’ai une pièce d’identité.","Il manque un justificatif de domicile."],ex:"Quels documents ? — какие документы? Apporter — принести.",scKa:"თქვი ფრანგულად: „რომელი საბუთები უნდა მოვიტანო?“",exKa:"Quels documents ? — „რომელი საბუთები?“. Apporter — მოტანა."},
{item:"l6_piece",sc:"Скажи по-французски: «У меня есть документ, удостоверяющий личность.»",a:"J’ai une pièce d’identité.",o:["Quels documents faut-il apporter ?","Il manque un justificatif de domicile."],ex:"Une pièce d’identité подтверждает, кто ты. Например, паспорт.",scKa:"თქვი ფრანგულად: „პირადობის დამადასტურებელი საბუთი მაქვს.“",exKa:"Une pièce d’identité ადასტურებს, ვინ ხარ. მაგალითად პასპორტი."},
{item:"l6_preuve",sc:"Скажи по-французски: «Не хватает подтверждения адреса.»",a:"Il manque un justificatif de domicile.",o:["Quels documents faut-il apporter ?","J’ai une pièce d’identité."],ex:"Un justificatif de domicile — документ, подтверждающий, где ты живёшь.",scKa:"თქვი ფრანგულად: „მისამართის დამადასტურებელი საბუთი აკლია.“",exKa:"Un justificatif de domicile საბუთია, რომელიც ადასტურებს, სად ცხოვრობ."},
{item:"l6_photocopie",sc:"Скажи по-французски: «Достаточно ксерокопии?»",a:"Une photocopie suffit ?",o:["Quels documents faut-il apporter ?","J’ai une pièce d’identité."],ex:"Une photocopie — копия листа. L’original — сам документ.",scKa:"თქვი ფრანგულად: „ქსეროასლი საკმარისია?“",exKa:"Une photocopie ფურცლის ასლია, l’original კი დედანი."},
{item:"l6_case",sc:"Скажи по-французски: «Впишите фамилию в это поле.»",a:"Écrivez votre nom dans cette case.",o:["Il faut indiquer la date de naissance.","Où faut-il signer ?"],ex:"Une case — отдельное поле на бланке. Le nom — фамилия.",scKa:"თქვი ფრანგულად: „ამ უჯრაში ჩაწერეთ თქვენი გვარი.“",exKa:"Une case ბლანკზე ცალკე უჯრაა. Le nom გვარს ნიშნავს."},
{item:"l6_date",sc:"Скажи по-французски: «Нужно указать дату рождения.»",a:"Il faut indiquer la date de naissance.",o:["Écrivez votre nom dans cette case.","Où faut-il signer ?"],ex:"La date de naissance — день, месяц и год рождения.",scKa:"თქვი ფრანგულად: „დაბადების თარიღი უნდა ჩაწერო.“",exKa:"La date de naissance დაბადების დღე, თვე და წელია."},
{item:"l6_forme",sc:"Скажи по-французски: «Где нужно поставить подпись?»",a:"Où faut-il signer ?",o:["Écrivez votre nom dans cette case.","Il faut indiquer la date de naissance."],ex:"Signer — поставить подпись. Cherche «signature» sur la fiche.",scKa:"თქვი ფრანგულად: „სად უნდა მოვაწერო ხელი?“",exKa:"Signer ხელის მოწერაა. ბლანკზე მოძებნე «signature»."},
{item:"l6_manque",sc:"Скажи по-французски: «Это поле ещё пустое.»",a:"Cette case est encore vide.",o:["Écrivez votre nom dans cette case.","Il faut indiquer la date de naissance."],ex:"Vide — пустой. Encore здесь значит «ещё».",scKa:"თქვი ფრანგულად: „ეს უჯრა ჯერ ცარიელია.“",exKa:"Vide ცარიელს ნიშნავს, encore კი აქ „ჯერ კიდევ“-ს."},
{item:"l6_lettre",sc:"Скажи по-французски: «Мне пришло письмо из отдела.»",a:"J’ai reçu une lettre du service.",o:["L’objet est en haut de la lettre.","Le rendez-vous est prévu pour vendredi."],ex:"J’ai reçu — «я {получил|получила}»: письмо уже пришло.",scKa:"თქვი ფრანგულად: „განყოფილებიდან წერილი მივიღე.“",exKa:"J’ai reçu ნიშნავს „მე მივიღე“ — წერილი უკვე მოვიდა."},
{item:"l6_objet",sc:"Скажи по-французски: «Тема указана вверху письма.»",a:"L’objet est en haut de la lettre.",o:["J’ai reçu une lettre du service.","Le rendez-vous est prévu pour vendredi."],ex:"L’objet письма — коротко, о чём оно.",scKa:"თქვი ფრანგულად: „წერილის თემა ზემოთ წერია.“",exKa:"წერილში l’objet მოკლედ ამბობს, რას ეხება წერილი."},
{item:"l6_jour",sc:"Скажи по-французски: «Приём назначен на пятницу.»",a:"Le rendez-vous est prévu pour vendredi.",o:["J’ai reçu une lettre du service.","L’objet est en haut de la lettre."],ex:"Prévu pour… — «назначено на…». Vendredi — пятница.",scKa:"თქვი ფრანგულად: „მიღება პარასკევს არის დანიშნული.“",exKa:"Prévu pour… ნიშნავს „დანიშნულია …-სთვის“. Vendredi პარასკევია."},
{item:"l6_avant",sc:"Скажи по-французски: «Ответьте до двенадцатого мая.»",a:"Répondez avant le douze mai.",o:["J’ai reçu une lettre du service.","L’objet est en haut de la lettre."],ex:"Avant le douze mai — раньше 12 мая. Двенадцатого уже поздно.",scKa:"თქვი ფრანგულად: „თორმეტ მაისამდე უპასუხეთ.“",exKa:"Avant le douze mai ნიშნავს, რომ 12 მაისს უკვე გვიანაა და მანამდე უნდა უპასუხო."},
{item:"l6_deplacer",sc:"Скажи по-французски: «Я {хотел бы|хотела бы} перенести приём.»",a:"Je voudrais déplacer mon rendez-vous.",o:["Vous avez un autre créneau ?","Je dois annuler le rendez-vous."],ex:"Déplacer — изменить время или день уже назначенного приёма.",scKa:"თქვი ფრანგულად: „მინდა, ჩაწერის დრო შევცვალო.“",exKa:"Déplacer ნიშნავს უკვე დანიშნული მიღების დროის ან დღის შეცვლას."},
{item:"l6_autre",sc:"Скажи по-французски: «У вас есть другое свободное время?»",a:"Vous avez un autre créneau ?",o:["Je voudrais déplacer mon rendez-vous.","Je dois annuler le rendez-vous."],ex:"Un créneau — свободный промежуток для записи.",scKa:"თქვი ფრანგულად: „სხვა თავისუფალი დრო გაქვთ?“",exKa:"Un créneau ჩასაწერად თავისუფალი დროის მონაკვეთია."},
{item:"l6_annuler",sc:"Скажи по-французски: «Мне нужно отменить приём.»",a:"Je dois annuler le rendez-vous.",o:["Je voudrais déplacer mon rendez-vous.","Vous avez un autre créneau ?"],ex:"Annuler — отменить. Déplacer — перенести на другую дату.",scKa:"თქვი ფრანგულად: „მიღება უნდა გავაუქმო.“",exKa:"Annuler გაუქმებაა, déplacer — სხვა დროზე გადატანა."},
{item:"l6_confirmer",sc:"Скажи по-французски: «Подтверждаю четверг, одиннадцать часов.»",a:"Je confirme pour jeudi à onze heures.",o:["Je voudrais déplacer mon rendez-vous.","Vous avez un autre créneau ?"],ex:"Je confirme — говорю, что это время мне подходит.",scKa:"თქვი ფრანგულად: „ვადასტურებ ხუთშაბათს, თერთმეტ საათზე.“",exKa:"Je confirme ნიშნავს, რომ ამ დროს ნამდვილად ეთანხმები."},
{item:"l6_apporter",sc:"Скажи по-французски: «Я принесу оба документа.»",a:"Je vais apporter les deux documents.",o:["Je peux récupérer ma carte quand ?","Je peux l’envoyer par courrier ?"],ex:"Je vais apporter — «я принесу», это намерение.",scKa:"თქვი ფრანგულად: „ორივე საბუთს მოვიტან.“",exKa:"Je vais apporter ნიშნავს „მოვიტან“ — ეს შენი გეგმაა."},
{item:"l6_recup",sc:"Скажи по-французски: «Когда я могу забрать свою карту?»",a:"Je peux récupérer ma carte quand ?",o:["Je vais apporter les deux documents.","Je peux l’envoyer par courrier ?"],ex:"Récupérer здесь «забрать готовое». Quand — «когда?».",scKa:"თქვი ფრანგულად: „როდის შემიძლია ჩემი ბარათის გამოტანა?“",exKa:"Récupérer აქ მზა საბუთის გამოტანაა. Quand — „როდის?“."},
{item:"l6_envoyer",sc:"Скажи по-французски: «Можно это отправить по почте?»",a:"Je peux l’envoyer par courrier ?",o:["Je vais apporter les deux documents.","Je peux récupérer ma carte quand ?"],ex:"Par courrier — бумажным письмом. Par e-mail — по электронной почте.",scKa:"თქვი ფრანგულად: „შეიძლება ფოსტით გავაგზავნო?“",exKa:"Par courrier ფოსტით გაგზავნაა, par e-mail კი ელექტრონული ფოსტით."},
{item:"l6_preuve2",sc:"Скажи по-французски: «Оставьте копию себе.»",a:"Gardez une copie pour vous.",o:["Je vais apporter les deux documents.","Je peux récupérer ma carte quand ?"],ex:"Gardez… — «сохраните, оставьте у себя».",scKa:"თქვი ფრანგულად: „ერთი ასლი თქვენთვის შეინახეთ.“",exKa:"Gardez… ნიშნავს „შეინახეთ“ ან „თქვენთან დაიტოვეთ“."}
];
const TYPE=[
{item:"l6_service",fr:"Où se trouve le service des inscriptions ?",ph:"у сё трув лё сэрвис дэз энскрипсьон",ru:"Где находится отдел регистрации?",ka:"სად არის რეგისტრაციის განყოფილება?"},
{item:"l6_etage",fr:"C’est au premier étage.",ph:"сэ то прёмьер эта́ж",ru:"Это на первом этаже.",ka:"პირველ სართულზეა."},
{item:"l6_numero",fr:"Prenez un numéro à l’entrée.",ph:"прёнэ эн нюмэро а лантрэ",ru:"Возьмите номерок у входа.",ka:"შესასვლელში აიღეთ რიგის ნომერი."},
{item:"l6_ferme",fr:"Le service est fermé le lundi.",ph:"лё сэрвис э фэрмэ лё лэнди",ru:"Отдел закрыт по понедельникам.",ka:"განყოფილება ორშაბათობით დაკეტილია."},
{item:"l6_papiers",fr:"Quels documents faut-il apporter ?",ph:"кэль докюман фо-тиль апортэ",ru:"Какие документы нужно принести?",ka:"რომელი საბუთები უნდა მოვიტანო?"},
{item:"l6_piece",fr:"J’ai une pièce d’identité.",ph:"жэ юн пьэс диданти́тэ",ru:"У меня есть документ, удостоверяющий личность.",ka:"პირადობის დამადასტურებელი საბუთი მაქვს."},
{item:"l6_preuve",fr:"Il manque un justificatif de domicile.",ph:"иль манк эн жюстификатиф дё домисиль",ru:"Не хватает подтверждения адреса.",ka:"მისამართის დამადასტურებელი საბუთი აკლია."},
{item:"l6_photocopie",fr:"Une photocopie suffit ?",ph:"юн фотокопи сюфи",ru:"Достаточно ксерокопии?",ka:"ქსეროასლი საკმარისია?"},
{item:"l6_case",fr:"Écrivez votre nom dans cette case.",ph:"экривэ вотр нон дан сэт каз",ru:"Впишите фамилию в это поле.",ka:"ამ უჯრაში ჩაწერეთ თქვენი გვარი."},
{item:"l6_date",fr:"Il faut indiquer la date de naissance.",ph:"иль фо эндикэ ла дат дё нэсанс",ru:"Нужно указать дату рождения.",ka:"დაბადების თარიღი უნდა ჩაწერო."},
{item:"l6_forme",fr:"Où faut-il signer ?",ph:"у фо-тиль синье",ru:"Где нужно поставить подпись?",ka:"სად უნდა მოვაწერო ხელი?"},
{item:"l6_manque",fr:"Cette case est encore vide.",ph:"сэт каз э танкор вид",ru:"Это поле ещё пустое.",ka:"ეს უჯრა ჯერ ცარიელია."},
{item:"l6_lettre",fr:"J’ai reçu une lettre du service.",ph:"жэ рёсю юн лэтр дю сэрвис",ru:"Мне пришло письмо из отдела.",ka:"განყოფილებიდან წერილი მივიღე."},
{item:"l6_objet",fr:"L’objet est en haut de la lettre.",ph:"ложэ э тан о дё ла лэтр",ru:"Тема указана вверху письма.",ka:"წერილის თემა ზემოთ წერია."},
{item:"l6_jour",fr:"Le rendez-vous est prévu pour vendredi.",ph:"лё рандэ-ву э прэвю пур вандрёди",ru:"Приём назначен на пятницу.",ka:"მიღება პარასკევს არის დანიშნული."},
{item:"l6_avant",fr:"Répondez avant le douze mai.",ph:"рэпондэ аван лё дуз мэ",ru:"Ответьте до двенадцатого мая.",ka:"თორმეტ მაისამდე უპასუხეთ."},
{item:"l6_deplacer",fr:"Je voudrais déplacer mon rendez-vous.",ph:"жё вудрэ дэпласэ мон рандэ-ву",ru:"Я {хотел бы|хотела бы} перенести приём.",ka:"მინდა, ჩაწერის დრო შევცვალო."},
{item:"l6_autre",fr:"Vous avez un autre créneau ?",ph:"ву завэ эн нотр крэно",ru:"У вас есть другое свободное время?",ka:"სხვა თავისუფალი დრო გაქვთ?"},
{item:"l6_annuler",fr:"Je dois annuler le rendez-vous.",ph:"жё дуа анюлэ лё рандэ-ву",ru:"Мне нужно отменить приём.",ka:"მიღება უნდა გავაუქმო."},
{item:"l6_confirmer",fr:"Je confirme pour jeudi à onze heures.",ph:"жё конфирм пур жёди а онз ёр",ru:"Подтверждаю четверг, одиннадцать часов.",ka:"ვადასტურებ ხუთშაბათს, თერთმეტ საათზე."},
{item:"l6_apporter",fr:"Je vais apporter les deux documents.",ph:"жё вэ запортэ ле дё докюман",ru:"Я принесу оба документа.",ka:"ორივე საბუთს მოვიტან."},
{item:"l6_recup",fr:"Je peux récupérer ma carte quand ?",ph:"жё пё рэкюпэрэ ма карт кан",ru:"Когда я могу забрать свою карту?",ka:"როდის შემიძლია ჩემი ბარათის გამოტანა?"},
{item:"l6_envoyer",fr:"Je peux l’envoyer par courrier ?",ph:"жё пё ланвуайе пар курье",ru:"Можно это отправить по почте?",ka:"შეიძლება ფოსტით გავაგზავნო?"},
{item:"l6_preuve2",fr:"Gardez une copie pour vous.",ph:"гардэ юн копи пур ву",ru:"Оставьте копию себе.",ka:"ერთი ასლი თქვენთვის შეინახეთ."}
];
const DIAL=[
{w:"Visiteuse",fr:"Bonjour. Quels documents faut-il apporter ?",ru:"Здравствуйте. Какие документы нужно принести?",p:1.17,ka:"გამარჯობა. რომელი საბუთები უნდა მოვიტანო?"},
{w:"Agent",fr:"Votre pièce d’identité et une facture récente, s’il vous plaît.",ru:"Возьмите с собой документ, удостоверяющий личность, и недавний счёт.",p:0.85,ka:"პირადობის დამადასტურებელი საბუთი და ახლახან მიღებული ქვითარი მოიტანეთ, თუ შეიძლება."},
{w:"Visiteuse",fr:"Je n’ai pas de facture à mon nom. Une attestation suffit ?",ru:"На моё имя счёта нет. Подойдёт справка?",p:1.17,ka:"ჩემს სახელზე ქვითარი არ მაქვს. ცნობა საკმარისია?"},
{w:"Agent",fr:"Oui, une attestation de domicile et sa photocopie.",ru:"Да, подтверждение адреса и его копия.",p:0.85,ka:"დიახ, მისამართის დამადასტურებელი ცნობა და მისი ასლი."},
{w:"Visiteuse",fr:"Très bien. Je vais apporter les deux documents.",ru:"Хорошо. Я принесу оба документа.",p:1.17,ka:"კარგი. ორივე საბუთს მოვიტან."}
];
const DQ=[
{q:"Какой документ нужен вместе со счётом?",a:"Удостоверение личности",o:["Билет","Рецепт"],qKa:"ქვითართან ერთად კიდევ რა საბუთია საჭირო?",aKa:"პირადობის დამადასტურებელი საბუთი",oKa:["ბილეთი","რეცეპტი"]},
{q:"Чего нет на её имя?",a:"Счёта",o:["Копии паспорта","Записи на приём"],qKa:"რა არ აქვს თავის სახელზე?",aKa:"ქვითარი",oKa:["პასპორტის ასლი","მიღებაზე ჩაწერა"]},
{q:"Что заменит счёт?",a:"Подтверждение адреса с копией",o:["Только конверт","Справка от врача"],qKa:"რომელი საბუთი შეიძლება წარადგინოს ქვითრის ნაცვლად?",aKa:"მისამართის დამადასტურებელი ცნობა და მისი ასლი",oKa:["მხოლოდ კონვერტი","ექიმის ცნობა"]}
];
const OQ=[
{q:"Quels documents avez-vous ?",item:"l6_papiers",ru:"Какие документы у вас есть?",a:"J’ai ma pièce d’identité et la photocopie.",ka:"რა საბუთები გაქვთ?"},
{q:"Vous avez l’original ?",item:"l6_photocopie",ru:"У вас есть оригинал?",a:"Oui. Est-ce qu’une photocopie suffit ?",ka:"დედანი გაქვთ?"},
{q:"Vendredi à quatorze heures, ça vous va ?",item:"l6_deplacer",ru:"В пятницу в два часа дня вам удобно?",a:"Je ne peux pas vendredi. Vous avez un autre créneau ?",ka:"პარასკევს 14:00-ზე გაწყობთ?"}
];
const RULES=[
{n:1,ru:"Нужное окно",ka:"საჭირო განყოფილება",html:()=>"<p>"+esc(T("Où se trouve… ? — где находится…? Назови нужное место.","Où se trouve… ? ნიშნავს „სად არის…?“. შემდეგ თქვი, რას ეძებ."))+"</p>"+exl("Où se trouve le service des inscriptions ?",T("Где находится отдел регистрации?","სად არის რეგისტრაციის განყოფილება?"))+exl("C’est au premier étage.",T("Это на первом этаже.","პირველ სართულზეა."))},
{n:2,ru:"Документы",ka:"საბუთები",html:()=>"<p>"+esc(T("Quels documents ? — какие документы? Apporter — принести.","Quels documents ? — „რომელი საბუთები?“. Apporter — მოტანა."))+"</p>"+exl("Quels documents faut-il apporter ?",T("Какие документы нужно принести?","რომელი საბუთები უნდა მოვიტანო?"))+exl("J’ai une pièce d’identité.",T("У меня есть документ, удостоверяющий личность.","პირადობის დამადასტურებელი საბუთი მაქვს."))},
{n:3,ru:"Заполнить бланк",ka:"ბლანკის შევსება",html:()=>"<p>"+esc(T("Une case — отдельное поле на бланке. Le nom — фамилия.","Une case ბლანკზე ცალკე უჯრაა. Le nom გვარს ნიშნავს."))+"</p>"+exl("Écrivez votre nom dans cette case.",T("Впишите фамилию в это поле.","ამ უჯრაში ჩაწერეთ თქვენი გვარი."))+exl("Il faut indiquer la date de naissance.",T("Нужно указать дату рождения.","დაბადების თარიღი უნდა ჩაწერო."))},
{n:4,ru:"Прочитать письмо",ka:"წერილის წაკითხვა",html:()=>"<p>"+esc(T("J’ai reçu une lettre — «мне пришло письмо».","J’ai reçu une lettre ნიშნავს „წერილი მივიღე“."))+"</p>"+exl("J’ai reçu une lettre du service.",T("Мне пришло письмо из отдела.","განყოფილებიდან წერილი მივიღე."))+exl("L’objet est en haut de la lettre.",T("Тема указана вверху письма.","წერილის თემა ზემოთ წერია."))},
{n:5,ru:"Перенести приём",ka:"მიღების დროის შეცვლა",html:()=>"<p>"+esc(T("Déplacer — изменить время или день уже назначенного приёма.","Déplacer ნიშნავს უკვე დანიშნული მიღების დროის ან დღის შეცვლას."))+"</p>"+exl("Je voudrais déplacer mon rendez-vous.",T("Я хочу перенести свой приём.","ჩემი მიღების გადატანა მინდა."))+exl("Vous avez un autre créneau ?",T("У вас есть другое свободное время?","სხვა თავისუფალი დრო გაქვთ?"))},
{n:6,ru:"Следующий шаг",ka:"შემდეგი მოქმედება",html:()=>"<p>"+esc(T("Je vais apporter — «я принесу», это намерение.","Je vais apporter ნიშნავს „მოვიტან“ — ეს შენი გეგმაა."))+"</p>"+exl("Je vais apporter les deux documents.",T("Я принесу оба документа.","ორივე საბუთს მოვიტან."))+exl("Je peux récupérer ma carte quand ?",T("Когда я могу забрать свою карту?","როდის შემიძლია ჩემი ბარათის გამოტანა?"))}
];
const RULE_FOR={l6_service:1,l6_papiers:2,l6_case:3,l6_lettre:4,l6_deplacer:5,l6_apporter:6};
(window.LESSONS=window.LESSONS||[]).push({n:6,fr:"Les papiers et les services",ru:"Документы и учреждения",ka:"საბუთები და მომსახურება",
med:{kind:"Lettre",fr:["Votre rendez-vous est prévu pour vendredi à dix heures.","Il manque un justificatif de domicile.","Apportez une photocopie."],items:["l6_jour","l6_preuve"],pts:[{ru:"Приём назначен на пятницу в 10:00.",ka:"მიღება პარასკევს, 10:00-ზეა დანიშნული."},{ru:"Не хватает документа, подтверждающего наш адрес.",ka:"აკლია ჩვენი მისამართის დამადასტურებელი საბუთი."},{ru:"Нужно принести ксерокопию.",ka:"ქსეროასლი უნდა მივიტანოთ."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l6_papiers","l6_photocopie","l6_deplacer"],dq:DQ,about:["Bonjour,","Je voudrais déplacer mon rendez-vous de mardi.","Je peux venir jeudi à onze heures. Quels documents faut-il apporter ?","Merci pour votre réponse."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Не хватает документа",ka:"საბუთი აკლია",scene:"Послушай и узнай, какой документ может заменить счёт.",sceneKa:"მოუსმინე და გაიგე, რა საბუთი შეიძლება წარადგინო ქვითრის ნაცვლად."},place:"Напиши в отдел: попроси другое время и уточни, какие документы принести.",placeKa:"მისწერე განყოფილებას. სხვა დრო ითხოვე და დააზუსტე, რა საბუთები უნდა მიიტანო.",frame:["Bonjour, …","Je voudrais …","Je peux venir … Quels … ?","Merci et …"],
packs:[
[
{fr:"un bureau",ru:"кабинет, отдел",ka:"კაბინეტი, განყოფილება"},
{fr:"le guichet",ru:"окно обслуживания",ka:"მომსახურების ფანჯარა"},
{fr:"un dossier",ru:"комплект документов",ka:"საბუთების ერთობლიობა"},
{fr:"la mairie",ru:"мэрия",ka:"მერია"},
{fr:"une attestation",ru:"справка",ka:"ცნობა"},
{fr:"une facture",ru:"счёт",ka:"გადასახდელი თანხის ქვითარი"},
{fr:"un passeport",ru:"паспорт",ka:"პასპორტი"},
{fr:"une pièce d’identité",ru:"удостоверение личности",ka:"პირადობის დამადასტურებელი საბუთი"},
{fr:"un original",ru:"оригинал",ka:"დედანი"},
{fr:"une photocopie",ru:"копия",ka:"ასლი"}
],
[
{fr:"un créneau",ru:"свободное время для записи",ka:"ჩასაწერი დრო"},
{fr:"un retard",ru:"опоздание",ka:"დაგვიანება"},
{fr:"une convocation",ru:"вызов, приглашение на приём",ka:"დანიშნულ შეხვედრაზე მოწვევა"},
{fr:"une demande",ru:"заявление, просьба",ka:"განცხადება, თხოვნა"},
{fr:"une réponse",ru:"ответ",ka:"პასუხი"},
{fr:"la date limite",ru:"крайний срок",ka:"ბოლო ვადა"},
{fr:"une enveloppe",ru:"конверт",ka:"კონვერტი"},
{fr:"un timbre",ru:"марка",ka:"მარკა"},
{fr:"une pièce jointe",ru:"вложение",ka:"დანართი"},
{fr:"la réception",ru:"получение",ka:"მიღება"}
]
]});
})();
