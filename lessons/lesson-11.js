/* Lesson 11: Inviter et répondre. Keep phrase ids permanent. See docs/lessons/lesson-11.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Приглашение",fr:"Inviter",ka:"მოწვევა"},
{id:2,ru:"Согласие",fr:"Accepter",ka:"დათანხმება"},
{id:3,ru:"Вежливый отказ",fr:"Refuser poliment",ka:"თავაზიანი უარი"},
{id:4,ru:"Другой вариант",fr:"Proposer un autre plan",ka:"სხვა შეთავაზება"},
{id:5,ru:"Поблагодарить и извиниться",fr:"Remercier et s’excuser",ka:"მადლობა და ბოდიში"},
{id:6,ru:"Подтверждение",fr:"Confirmer",ka:"დადასტურება"}
];
const ITEMS=[
{id:"l11_invite",b:1,fr:"Tu veux venir dîner samedi ?",ph:"тю вё вёнир динэ самди",ru:"Хочешь прийти поужинать в субботу?",ka:"შაბათს ვახშამზე ხომ არ მოხვალ?",note:"Tu veux venir… ? — так можно пригласить знакомого.",noteKa:"Tu veux venir… ? ასე შეგიძლია ნაცნობი მოიწვიო.",tiles:["Tu","veux","venir","dîner","samedi ?"]},
{id:"l11_ensemble",b:1,fr:"Ça te dit de venir avec nous ?",ph:"са тё ди дё вёнир авэк ну",ru:"Хочешь пойти с нами?",ka:"გინდა, ჩვენთან ერთად წამოხვიდე?",note:"Ça te dit… ? — предложение, как «хочешь?».",noteKa:"Ça te dit… ? შეთავაზებაა, დაახლოებით „გინდა?“.",tiles:["Ça","te","dit","de","venir","avec","nous ?"]},
{id:"l11_quand",b:1,fr:"On se retrouve à quelle heure ?",ph:"он сё рётрув а кэль ёр",ru:"Во сколько встречаемся?",ka:"რომელ საათზე შევხვდეთ?",note:"On se retrouve здесь значит «мы встретимся».",noteKa:"On se retrouve აქ ნიშნავს „შევხვდებით“.",tiles:["On","se","retrouve","à","quelle","heure ?"]},
{id:"l11_chez",b:1,fr:"On se retrouve chez moi.",ph:"он сё рётрув шэ муа",ru:"Встретимся у меня дома.",ka:"ჩემთან შევხვდეთ.",note:"Chez moi — у меня дома; chez toi — у тебя.",noteKa:"Chez moi ჩემთან სახლშია, chez toi — შენთან.",tiles:["On","se","retrouve","chez","moi."]},
{id:"l11_plaisir",b:2,fr:"Avec plaisir, je viendrai.",ph:"авэк плэзир жё вьендрэ",ru:"С удовольствием приду.",ka:"სიამოვნებით მოვალ.",note:"Avec plaisir — тёплый ответ на приглашение.",noteKa:"Avec plaisir მოწვევაზე თბილი თანხმობაა.",tiles:["Avec","plaisir,","je","viendrai."]},
{id:"l11_bien",b:2,fr:"Samedi, ça me va très bien.",ph:"самди са мё ва трэ бьен",ru:"Суббота мне отлично подходит.",ka:"შაბათი ძალიან მაწყობს.",note:"Ça me va — мне подходит. Здесь речь о дне.",noteKa:"Ça me va ნიშნავს „მაწყობს“. აქ დღეზეა საუბარი.",tiles:["Samedi,","ça","me","va","très","bien."]},
{id:"l11_apporte",b:2,fr:"Je peux apporter un dessert.",ph:"жё пё апортэ эн дэсэр",ru:"Я могу принести десерт.",ka:"შემიძლია დესერტი მოვიტანო.",note:"Apporter здесь — взять с собой и принести.",noteKa:"Apporter აქ ნიშნავს, რომ რამეს თან მოიტან.",tiles:["Je","peux","apporter","un","dessert."]},
{id:"l11_merci",b:2,fr:"Merci de m’avoir {invité|invitée}.",ph:"мэрси дё мавуар энвитэ",ru:"Спасибо за приглашение.",ka:"გმადლობ მოწვევისთვის.",note:"Invité и invitée здесь слышатся одинаково.",noteKa:"Invité და invitée აქ ერთნაირად ჟღერს.",tiles:["Merci","de","m’avoir","{invité|invitée}."]},
{id:"l11_indispo",b:3,fr:"Je ne suis pas libre ce soir.",ph:"жё нё сюи па либр сё суар",ru:"Сегодня вечером у меня нет времени.",ka:"დღეს საღამოს თავისუფალი არ ვარ.",note:"Libre — есть время. Pas libre — нет времени.",noteKa:"Libre ნიშნავს, რომ დრო გაქვს. Pas libre — დრო არ გაქვს.",tiles:["Je","ne","suis","pas","libre","ce","soir."]},
{id:"l11_travaille",b:3,fr:"Je ne peux pas venir, je travaille.",ph:"жё нё пё па вёнир жё травай",ru:"Не могу прийти, я работаю.",ka:"ვერ მოვალ, ვმუშაობ.",note:"Назови причину после короткого отказа.",noteKa:"უარის შემდეგ მოკლედ თქვი მიზეზი.",tiles:["Je","ne","peux","pas","venir,","je","travaille."]},
{id:"l11_desole",b:3,fr:"Je suis {désolé|désolée} de ne pas pouvoir venir.",ph:"жё сюи дэзолэ дё нё па пувуар вёнир",ru:"Мне жаль, что не получается прийти.",ka:"ვწუხვარ, რომ ვერ მოვალ.",note:"Je suis désolé — жаль. Женщина пишет désolée.",noteKa:"Je suis désolé ნიშნავს „ვწუხვარ“. ქალი წერს désolée-ს.",tiles:["Je","suis","{désolé|désolée}","de","ne","pas","pouvoir","venir."]},
{id:"l11_fois",b:3,fr:"Une autre fois, avec plaisir.",ph:"юн отр фуа авэк плэзир",ru:"В другой раз с удовольствием.",ka:"სხვა დროს სიამოვნებით.",note:"Так можно сказать, что сейчас не получается, но в другой раз встреча тебе подходит.",noteKa:"ასე შეგიძლია თქვა, რომ ახლა ვერ ახერხებ, მაგრამ სხვა დროს სიამოვნებით შეხვდები.",tiles:["Une","autre","fois,","avec","plaisir."]},
{id:"l11_dimanche",b:4,fr:"Et dimanche, ça te va ?",ph:"э диманш са тё ва",ru:"А в воскресенье тебе подходит?",ka:"კვირას გაწყობს?",note:"Ça te va ? — подходит тебе? С незнакомым: Ça vous va ?",noteKa:"Ça te va ? ნიშნავს „გაწყობს?“. უცნობთან თქვი Ça vous va ?",tiles:["Et","dimanche,","ça","te","va ?"]},
{id:"l11_plutot",b:4,fr:"On pourrait se voir plus tôt.",ph:"он пурэ сё вуар плю то",ru:"Можно было бы встретиться пораньше.",ka:"შეგვიძლია უფრო ადრე შევხვდეთ.",note:"On pourrait — «можно было бы», так предлагают один из вариантов. Plus tôt — «пораньше».",noteKa:"On pourrait-ით შეგიძლია ერთი ვარიანტი შესთავაზო. Plus tôt ნიშნავს „უფრო ადრე“.",tiles:["On","pourrait","se","voir","plus","tôt."]},
{id:"l11_autre",b:4,fr:"Je te propose de venir à midi.",ph:"жё тё пропоз дё вёнир а миди",ru:"Предлагаю тебе прийти в полдень.",ka:"გთავაზობ, შუადღისას მოხვიდე.",note:"Je te propose de… — «предлагаю тебе…».",noteKa:"Je te propose de… ნიშნავს „გთავაზობ…“.",tiles:["Je","te","propose","de","venir","à","midi."]},
{id:"l11_si",b:4,fr:"Si tu préfères, on peut prendre un café.",ph:"си тю прэфэр он пё прандр эн кафэ",ru:"Если тебе так удобнее, можем выпить кофе.",ka:"თუ გირჩევნია, ყავა დავლიოთ.",note:"Si tu préfères — если больше нравится этот вариант.",noteKa:"Si tu préfères — „თუ ეს ვარიანტი გირჩევნია“.",tiles:["Si","tu","préfères,","on","peut","prendre","un","café."]},
{id:"l11_soiree",b:5,fr:"Merci pour cette belle soirée.",ph:"мэрси пур сэт бэль суарэ",ru:"Спасибо за чудесный вечер.",ka:"გმადლობ ამ მშვენიერი საღამოსთვის.",note:"Merci pour + то, за что говоришь спасибо.",noteKa:"Merci pour-ს შემდეგ თქვი, რისთვის იხდი მადლობას.",tiles:["Merci","pour","cette","belle","soirée."]},
{id:"l11_retard",b:5,fr:"Excuse-moi pour mon retard.",ph:"экскюз-муа пур мон рётар",ru:"Извини за опоздание.",ka:"დაგვიანებისთვის ბოდიში.",note:"Excuse-moi — близкому. Excusez-moi — незнакомому.",noteKa:"Excuse-moi ახლობელს უთხარი, Excusez-moi — უცნობს.",tiles:["Excuse-moi","pour","mon","retard."]},
{id:"l11_bravo",b:5,fr:"Bravo pour ta réussite !",ph:"браво пур та рэюсит",ru:"Поздравляю с успехом!",ka:"გილოცავ წარმატებას!",note:"Bravo pour… — так можно поздравить с успехом.",noteKa:"Bravo pour… — ასე შეგიძლია ადამიანს წარმატება მიულოცო.",tiles:["Bravo","pour","ta","réussite !"]},
{id:"l11_anniversaire",b:5,fr:"Joyeux anniversaire !",ph:"жуа-йё занивэрсэр",ru:"С днём рождения!",ka:"გილოცავ დაბადების დღეს!",note:"Говорят при личной встрече или в сообщении.",noteKa:"ასე შეგიძლია პირადად ან შეტყობინებით მიულოცო.",tiles:["Joyeux","anniversaire !"]},
{id:"l11_adresse",b:6,fr:"Tu peux m’envoyer l’adresse ?",ph:"тю пё манвуайе ладрэс",ru:"Можешь прислать мне адрес?",ka:"შეგიძლია მისამართი გამომიგზავნო?",note:"M’envoyer — прислать мне. T’envoyer — прислать тебе.",noteKa:"M’envoyer ჩემთვის გამოგზავნაა, t’envoyer — შენთვის გამოგზავნა.",tiles:["Tu","peux","m’envoyer","l’adresse ?"]},
{id:"l11_confirme",b:6,fr:"Je te confirme pour dimanche.",ph:"жё тё конфирм пур диманш",ru:"Подтверждаю, что в воскресенье я приду.",ka:"გიდასტურებ, რომ კვირას მოვალ.",note:"Je te confirme pour dimanche — так можно подтвердить, что воскресенье тебе подходит.",noteKa:"Je te confirme pour dimanche — ასე შეგიძლია დაუდასტურო, რომ კვირა გაწყობს.",tiles:["Je","te","confirme","pour","dimanche."]},
{id:"l11_reponds",b:6,fr:"Dis-moi si ça te convient.",ph:"ди-муа си са тё конвьен",ru:"Скажи, подходит ли тебе это.",ka:"მითხარი, ეს გაწყობს თუ არა.",note:"Ça te convient — тебе подходит. Dis-moi — скажи мне.",noteKa:"Ça te convient ნიშნავს „გაწყობს“, dis-moi — „მითხარი“.",tiles:["Dis-moi","si","ça","te","convient."]},
{id:"l11_bientot",b:6,fr:"À très bientôt !",ph:"а трэ бьенто",ru:"До скорой встречи!",ka:"მალე შევხვდებით!",note:"Подходит для завершения дружеского сообщения.",noteKa:"შეგიძლია მეგობრული შეტყობინება ასე დაასრულო.",tiles:["À","très","bientôt !"]}
];
const GAPS=[
{item:"l11_invite",t:"Tu veux venir dîner ___ ?",ru:"Хочешь прийти поужинать в субботу?",a:"samedi",o:["venir","retrouve"],ka:"შაბათს ვახშამზე ხომ არ მოხვალ?"},
{item:"l11_ensemble",t:"Ça te dit de ___ avec nous ?",ru:"Хочешь пойти с нами?",a:"venir",o:["samedi","retrouve"],ka:"გინდა, ჩვენთან ერთად წამოხვიდე?"},
{item:"l11_quand",t:"On se ___ à quelle heure ?",ru:"Во сколько встречаемся?",a:"retrouve",o:["samedi","venir"],ka:"რომელ საათზე შევხვდეთ?"},
{item:"l11_chez",t:"On se ___ chez moi.",ru:"Встретимся у меня дома.",a:"retrouve",o:["samedi","venir"],ka:"ჩემთან შევხვდეთ."},
{item:"l11_plaisir",t:"Avec plaisir, je ___.",ru:"С удовольствием приду.",a:"viendrai",o:["Samedi","apporter"],ka:"სიამოვნებით მოვალ."},
{item:"l11_bien",t:"___, ça me va très bien.",ru:"Суббота мне отлично подходит.",a:"Samedi",o:["viendrai","apporter"],ka:"შაბათი ძალიან მაწყობს."},
{item:"l11_apporte",t:"Je peux ___ un dessert.",ru:"Я могу принести десерт.",a:"apporter",o:["viendrai","Samedi"],ka:"შემიძლია დესერტი მოვიტანო."},
{item:"l11_merci",t:"Merci de ___ {invité|invitée}.",ru:"Спасибо за приглашение.",a:"m’avoir",o:["viendrai","Samedi"],ka:"გმადლობ მოწვევისთვის."},
{item:"l11_indispo",t:"Je ne suis pas ___ ce soir.",ru:"Сегодня вечером у меня нет времени.",a:"libre",o:["travaille","pouvoir"],ka:"დღეს საღამოს თავისუფალი არ ვარ."},
{item:"l11_travaille",t:"Je ne peux pas venir, je ___.",ru:"Не могу прийти, я работаю.",a:"travaille",o:["libre","pouvoir"],ka:"ვერ მოვალ, ვმუშაობ."},
{item:"l11_desole",t:"Je suis {désolé|désolée} de ne pas ___ venir.",ru:"Мне жаль, что не получается прийти.",a:"pouvoir",o:["libre","travaille"],ka:"ვწუხვარ, რომ ვერ მოვალ."},
{item:"l11_fois",t:"Une autre fois, avec ___.",ru:"В другой раз с удовольствием.",a:"plaisir",o:["libre","travaille"],ka:"სხვა დროს სიამოვნებით."},
{item:"l11_dimanche",t:"Et ___, ça te va ?",ru:"А в воскресенье тебе подходит?",a:"dimanche",o:["pourrait","propose"],ka:"კვირას გაწყობს?"},
{item:"l11_plutot",t:"On ___ se voir plus tôt.",ru:"Можно было бы встретиться пораньше.",a:"pourrait",o:["dimanche","propose"],ka:"შეგვიძლია უფრო ადრე შევხვდეთ."},
{item:"l11_autre",t:"Je te ___ de venir à midi.",ru:"Предлагаю тебе прийти в полдень.",a:"propose",o:["dimanche","pourrait"],ka:"გთავაზობ, შუადღისას მოხვიდე."},
{item:"l11_si",t:"Si tu ___, on peut prendre un café.",ru:"Если тебе так удобнее, можем выпить кофе.",a:"préfères",o:["dimanche","pourrait"],ka:"თუ გირჩევნია, ყავა დავლიოთ."},
{item:"l11_soiree",t:"Merci pour cette belle ___.",ru:"Спасибо за чудесный вечер.",a:"soirée",o:["Excuse-moi","réussite"],ka:"გმადლობ ამ მშვენიერი საღამოსთვის."},
{item:"l11_retard",t:"___ pour mon retard.",ru:"Извини за опоздание.",a:"Excuse-moi",o:["soirée","réussite"],ka:"დაგვიანებისთვის ბოდიში."},
{item:"l11_bravo",t:"Bravo pour ta ___ !",ru:"Поздравляю с успехом!",a:"réussite",o:["soirée","Excuse-moi"],ka:"გილოცავ წარმატებას!"},
{item:"l11_anniversaire",t:"Joyeux ___ !",ru:"С днём рождения!",a:"anniversaire",o:["soirée","Excuse-moi"],ka:"გილოცავ დაბადების დღეს!"},
{item:"l11_adresse",t:"Tu peux ___ l’adresse ?",ru:"Можешь прислать мне адрес?",a:"m’envoyer",o:["confirme","convient"],ka:"შეგიძლია მისამართი გამომიგზავნო?"},
{item:"l11_confirme",t:"Je te ___ pour dimanche.",ru:"Подтверждаю, что в воскресенье я приду.",a:"confirme",o:["m’envoyer","convient"],ka:"გიდასტურებ, რომ კვირას მოვალ."},
{item:"l11_reponds",t:"Dis-moi si ça te ___.",ru:"Скажи, подходит ли тебе это.",a:"convient",o:["m’envoyer","confirme"],ka:"მითხარი, ეს გაწყობს თუ არა."},
{item:"l11_bientot",t:"À très ___ !",ru:"До скорой встречи!",a:"bientôt",o:["m’envoyer","confirme"],ka:"მალე შევხვდებით!"}
];
const SIT=[
{item:"l11_invite",sc:"Скажи по-французски: «Хочешь прийти поужинать в субботу?»",a:"Tu veux venir dîner samedi ?",o:["Ça te dit de venir avec nous ?","On se retrouve à quelle heure ?"],ex:"Tu veux venir… ? — так можно пригласить знакомого.",scKa:"თქვი ფრანგულად: „შაბათს ვახშამზე ხომ არ მოხვალ?“",exKa:"Tu veux venir… ? ასე შეგიძლია ნაცნობი მოიწვიო."},
{item:"l11_ensemble",sc:"Скажи по-французски: «Хочешь пойти с нами?»",a:"Ça te dit de venir avec nous ?",o:["Tu veux venir dîner samedi ?","On se retrouve à quelle heure ?"],ex:"Ça te dit… ? — предложение, как «хочешь?».",scKa:"თქვი ფრანგულად: „გინდა, ჩვენთან ერთად წამოხვიდე?“",exKa:"Ça te dit… ? შეთავაზებაა, დაახლოებით „გინდა?“."},
{item:"l11_quand",sc:"Скажи по-французски: «Во сколько встречаемся?»",a:"On se retrouve à quelle heure ?",o:["Tu veux venir dîner samedi ?","Ça te dit de venir avec nous ?"],ex:"On se retrouve здесь значит «мы встретимся».",scKa:"თქვი ფრანგულად: „რომელ საათზე შევხვდეთ?“",exKa:"On se retrouve აქ ნიშნავს „შევხვდებით“."},
{item:"l11_chez",sc:"Скажи по-французски: «Встретимся у меня дома.»",a:"On se retrouve chez moi.",o:["Tu veux venir dîner samedi ?","Ça te dit de venir avec nous ?"],ex:"Chez moi — у меня дома; chez toi — у тебя.",scKa:"თქვი ფრანგულად: „ჩემთან შევხვდეთ.“",exKa:"Chez moi ჩემთან სახლშია, chez toi — შენთან."},
{item:"l11_plaisir",sc:"Скажи по-французски: «С удовольствием приду.»",a:"Avec plaisir, je viendrai.",o:["Samedi, ça me va très bien.","Je peux apporter un dessert."],ex:"Avec plaisir — тёплый ответ на приглашение.",scKa:"თქვი ფრანგულად: „სიამოვნებით მოვალ.“",exKa:"Avec plaisir მოწვევაზე თბილი თანხმობაა."},
{item:"l11_bien",sc:"Скажи по-французски: «Суббота мне отлично подходит.»",a:"Samedi, ça me va très bien.",o:["Avec plaisir, je viendrai.","Je peux apporter un dessert."],ex:"Ça me va — мне подходит. Здесь речь о дне.",scKa:"თქვი ფრანგულად: „შაბათი ძალიან მაწყობს.“",exKa:"Ça me va ნიშნავს „მაწყობს“. აქ დღეზეა საუბარი."},
{item:"l11_apporte",sc:"Скажи по-французски: «Я могу принести десерт.»",a:"Je peux apporter un dessert.",o:["Avec plaisir, je viendrai.","Samedi, ça me va très bien."],ex:"Apporter здесь — взять с собой и принести.",scKa:"თქვი ფრანგულად: „შემიძლია დესერტი მოვიტანო.“",exKa:"Apporter აქ ნიშნავს, რომ რამეს თან მოიტან."},
{item:"l11_merci",sc:"Скажи по-французски: «Спасибо за приглашение.»",a:"Merci de m’avoir {invité|invitée}.",o:["Avec plaisir, je viendrai.","Samedi, ça me va très bien."],ex:"Invité и invitée здесь слышатся одинаково.",scKa:"თქვი ფრანგულად: „გმადლობ მოწვევისთვის.“",exKa:"Invité და invitée აქ ერთნაირად ჟღერს."},
{item:"l11_indispo",sc:"Скажи по-французски: «Сегодня вечером у меня нет времени.»",a:"Je ne suis pas libre ce soir.",o:["Je ne peux pas venir, je travaille.","Je suis {désolé|désolée} de ne pas pouvoir venir."],ex:"Libre — есть время. Pas libre — нет времени.",scKa:"თქვი ფრანგულად: „დღეს საღამოს თავისუფალი არ ვარ.“",exKa:"Libre ნიშნავს, რომ დრო გაქვს. Pas libre — დრო არ გაქვს."},
{item:"l11_travaille",sc:"Скажи по-французски: «Не могу прийти, я работаю.»",a:"Je ne peux pas venir, je travaille.",o:["Je ne suis pas libre ce soir.","Je suis {désolé|désolée} de ne pas pouvoir venir."],ex:"Назови причину после короткого отказа.",scKa:"თქვი ფრანგულად: „ვერ მოვალ, ვმუშაობ.“",exKa:"უარის შემდეგ მოკლედ თქვი მიზეზი."},
{item:"l11_desole",sc:"Скажи по-французски: «Мне жаль, что не получается прийти.»",a:"Je suis {désolé|désolée} de ne pas pouvoir venir.",o:["Je ne suis pas libre ce soir.","Je ne peux pas venir, je travaille."],ex:"Je suis désolé — жаль. Женщина пишет désolée.",scKa:"თქვი ფრანგულად: „ვწუხვარ, რომ ვერ მოვალ.“",exKa:"Je suis désolé ნიშნავს „ვწუხვარ“. ქალი წერს désolée-ს."},
{item:"l11_fois",sc:"Скажи по-французски: «В другой раз с удовольствием.»",a:"Une autre fois, avec plaisir.",o:["Je ne suis pas libre ce soir.","Je ne peux pas venir, je travaille."],ex:"Так можно сказать, что сейчас не получается, но в другой раз встреча тебе подходит.",scKa:"თქვი ფრანგულად: „სხვა დროს სიამოვნებით.“",exKa:"ასე შეგიძლია თქვა, რომ ახლა ვერ ახერხებ, მაგრამ სხვა დროს სიამოვნებით შეხვდები."},
{item:"l11_dimanche",sc:"Скажи по-французски: «А в воскресенье тебе подходит?»",a:"Et dimanche, ça te va ?",o:["On pourrait se voir plus tôt.","Je te propose de venir à midi."],ex:"Ça te va ? — подходит тебе? С незнакомым: Ça vous va ?",scKa:"თქვი ფრანგულად: „კვირას გაწყობს?“",exKa:"Ça te va ? ნიშნავს „გაწყობს?“. უცნობთან თქვი Ça vous va ?"},
{item:"l11_plutot",sc:"Скажи по-французски: «Можно было бы встретиться пораньше.»",a:"On pourrait se voir plus tôt.",o:["Et dimanche, ça te va ?","Je te propose de venir à midi."],ex:"On pourrait — «можно было бы», так предлагают один из вариантов. Plus tôt — «пораньше».",scKa:"თქვი ფრანგულად: „შეგვიძლია უფრო ადრე შევხვდეთ.“",exKa:"On pourrait-ით შეგიძლია ერთი ვარიანტი შესთავაზო. Plus tôt ნიშნავს „უფრო ადრე“."},
{item:"l11_autre",sc:"Скажи по-французски: «Предлагаю тебе прийти в полдень.»",a:"Je te propose de venir à midi.",o:["Et dimanche, ça te va ?","On pourrait se voir plus tôt."],ex:"Je te propose de… — «предлагаю тебе…».",scKa:"თქვი ფრანგულად: „გთავაზობ, შუადღისას მოხვიდე.“",exKa:"Je te propose de… ნიშნავს „გთავაზობ…“."},
{item:"l11_si",sc:"Скажи по-французски: «Если тебе так удобнее, можем выпить кофе.»",a:"Si tu préfères, on peut prendre un café.",o:["Et dimanche, ça te va ?","On pourrait se voir plus tôt."],ex:"Si tu préfères — если больше нравится этот вариант.",scKa:"თქვი ფრანგულად: „თუ გირჩევნია, ყავა დავლიოთ.“",exKa:"Si tu préfères — „თუ ეს ვარიანტი გირჩევნია“."},
{item:"l11_soiree",sc:"Скажи по-французски: «Спасибо за чудесный вечер.»",a:"Merci pour cette belle soirée.",o:["Excuse-moi pour mon retard.","Bravo pour ta réussite !"],ex:"Merci pour + то, за что говоришь спасибо.",scKa:"თქვი ფრანგულად: „გმადლობ ამ მშვენიერი საღამოსთვის.“",exKa:"Merci pour-ს შემდეგ თქვი, რისთვის იხდი მადლობას."},
{item:"l11_retard",sc:"Скажи по-французски: «Извини за опоздание.»",a:"Excuse-moi pour mon retard.",o:["Merci pour cette belle soirée.","Bravo pour ta réussite !"],ex:"Excuse-moi — близкому. Excusez-moi — незнакомому.",scKa:"თქვი ფრანგულად: „დაგვიანებისთვის ბოდიში.“",exKa:"Excuse-moi ახლობელს უთხარი, Excusez-moi — უცნობს."},
{item:"l11_bravo",sc:"Скажи по-французски: «Поздравляю с успехом!»",a:"Bravo pour ta réussite !",o:["Merci pour cette belle soirée.","Excuse-moi pour mon retard."],ex:"Bravo pour… — так можно поздравить с успехом.",scKa:"თქვი ფრანგულად: „გილოცავ წარმატებას!“",exKa:"Bravo pour… — ასე შეგიძლია ადამიანს წარმატება მიულოცო."},
{item:"l11_anniversaire",sc:"Скажи по-французски: «С днём рождения!»",a:"Joyeux anniversaire !",o:["Merci pour cette belle soirée.","Excuse-moi pour mon retard."],ex:"Говорят при личной встрече или в сообщении.",scKa:"თქვი ფრანგულად: „გილოცავ დაბადების დღეს!“",exKa:"ასე შეგიძლია პირადად ან შეტყობინებით მიულოცო."},
{item:"l11_adresse",sc:"Скажи по-французски: «Можешь прислать мне адрес?»",a:"Tu peux m’envoyer l’adresse ?",o:["Je te confirme pour dimanche.","Dis-moi si ça te convient."],ex:"M’envoyer — прислать мне. T’envoyer — прислать тебе.",scKa:"თქვი ფრანგულად: „შეგიძლია მისამართი გამომიგზავნო?“",exKa:"M’envoyer ჩემთვის გამოგზავნაა, t’envoyer — შენთვის გამოგზავნა."},
{item:"l11_confirme",sc:"Скажи по-французски: «Подтверждаю, что в воскресенье я приду.»",a:"Je te confirme pour dimanche.",o:["Tu peux m’envoyer l’adresse ?","Dis-moi si ça te convient."],ex:"Je te confirme pour dimanche — так можно подтвердить, что воскресенье тебе подходит.",scKa:"თქვი ფრანგულად: „გიდასტურებ, რომ კვირას მოვალ.“",exKa:"Je te confirme pour dimanche — ასე შეგიძლია დაუდასტურო, რომ კვირა გაწყობს."},
{item:"l11_reponds",sc:"Скажи по-французски: «Скажи, подходит ли тебе это.»",a:"Dis-moi si ça te convient.",o:["Tu peux m’envoyer l’adresse ?","Je te confirme pour dimanche."],ex:"Ça te convient — тебе подходит. Dis-moi — скажи мне.",scKa:"თქვი ფრანგულად: „მითხარი, ეს გაწყობს თუ არა.“",exKa:"Ça te convient ნიშნავს „გაწყობს“, dis-moi — „მითხარი“."},
{item:"l11_bientot",sc:"Скажи по-французски: «До скорой встречи!»",a:"À très bientôt !",o:["Tu peux m’envoyer l’adresse ?","Je te confirme pour dimanche."],ex:"Подходит для завершения дружеского сообщения.",scKa:"თქვი ფრანგულად: „მალე შევხვდებით!“",exKa:"შეგიძლია მეგობრული შეტყობინება ასე დაასრულო."}
];
const TYPE=[
{item:"l11_invite",fr:"Tu veux venir dîner samedi ?",ph:"тю вё вёнир динэ самди",ru:"Хочешь прийти поужинать в субботу?",ka:"შაბათს ვახშამზე ხომ არ მოხვალ?"},
{item:"l11_ensemble",fr:"Ça te dit de venir avec nous ?",ph:"са тё ди дё вёнир авэк ну",ru:"Хочешь пойти с нами?",ka:"გინდა, ჩვენთან ერთად წამოხვიდე?"},
{item:"l11_quand",fr:"On se retrouve à quelle heure ?",ph:"он сё рётрув а кэль ёр",ru:"Во сколько встречаемся?",ka:"რომელ საათზე შევხვდეთ?"},
{item:"l11_chez",fr:"On se retrouve chez moi.",ph:"он сё рётрув шэ муа",ru:"Встретимся у меня дома.",ka:"ჩემთან შევხვდეთ."},
{item:"l11_plaisir",fr:"Avec plaisir, je viendrai.",ph:"авэк плэзир жё вьендрэ",ru:"С удовольствием приду.",ka:"სიამოვნებით მოვალ."},
{item:"l11_bien",fr:"Samedi, ça me va très bien.",ph:"самди са мё ва трэ бьен",ru:"Суббота мне отлично подходит.",ka:"შაბათი ძალიან მაწყობს."},
{item:"l11_apporte",fr:"Je peux apporter un dessert.",ph:"жё пё апортэ эн дэсэр",ru:"Я могу принести десерт.",ka:"შემიძლია დესერტი მოვიტანო."},
{item:"l11_merci",fr:"Merci de m’avoir {invité|invitée}.",ph:"мэрси дё мавуар энвитэ",ru:"Спасибо за приглашение.",ka:"გმადლობ მოწვევისთვის."},
{item:"l11_indispo",fr:"Je ne suis pas libre ce soir.",ph:"жё нё сюи па либр сё суар",ru:"Сегодня вечером у меня нет времени.",ka:"დღეს საღამოს თავისუფალი არ ვარ."},
{item:"l11_travaille",fr:"Je ne peux pas venir, je travaille.",ph:"жё нё пё па вёнир жё травай",ru:"Не могу прийти, я работаю.",ka:"ვერ მოვალ, ვმუშაობ."},
{item:"l11_desole",fr:"Je suis {désolé|désolée} de ne pas pouvoir venir.",ph:"жё сюи дэзолэ дё нё па пувуар вёнир",ru:"Мне жаль, что не получается прийти.",ka:"ვწუხვარ, რომ ვერ მოვალ."},
{item:"l11_fois",fr:"Une autre fois, avec plaisir.",ph:"юн отр фуа авэк плэзир",ru:"В другой раз с удовольствием.",ka:"სხვა დროს სიამოვნებით."},
{item:"l11_dimanche",fr:"Et dimanche, ça te va ?",ph:"э диманш са тё ва",ru:"А в воскресенье тебе подходит?",ka:"კვირას გაწყობს?"},
{item:"l11_plutot",fr:"On pourrait se voir plus tôt.",ph:"он пурэ сё вуар плю то",ru:"Можно было бы встретиться пораньше.",ka:"შეგვიძლია უფრო ადრე შევხვდეთ."},
{item:"l11_autre",fr:"Je te propose de venir à midi.",ph:"жё тё пропоз дё вёнир а миди",ru:"Предлагаю тебе прийти в полдень.",ka:"გთავაზობ, შუადღისას მოხვიდე."},
{item:"l11_si",fr:"Si tu préfères, on peut prendre un café.",ph:"си тю прэфэр он пё прандр эн кафэ",ru:"Если тебе так удобнее, можем выпить кофе.",ka:"თუ გირჩევნია, ყავა დავლიოთ."},
{item:"l11_soiree",fr:"Merci pour cette belle soirée.",ph:"мэрси пур сэт бэль суарэ",ru:"Спасибо за чудесный вечер.",ka:"გმადლობ ამ მშვენიერი საღამოსთვის."},
{item:"l11_retard",fr:"Excuse-moi pour mon retard.",ph:"экскюз-муа пур мон рётар",ru:"Извини за опоздание.",ka:"დაგვიანებისთვის ბოდიში."},
{item:"l11_bravo",fr:"Bravo pour ta réussite !",ph:"браво пур та рэюсит",ru:"Поздравляю с успехом!",ka:"გილოცავ წარმატებას!"},
{item:"l11_anniversaire",fr:"Joyeux anniversaire !",ph:"жуа-йё занивэрсэр",ru:"С днём рождения!",ka:"გილოცავ დაბადების დღეს!"},
{item:"l11_adresse",fr:"Tu peux m’envoyer l’adresse ?",ph:"тю пё манвуайе ладрэс",ru:"Можешь прислать мне адрес?",ka:"შეგიძლია მისამართი გამომიგზავნო?"},
{item:"l11_confirme",fr:"Je te confirme pour dimanche.",ph:"жё тё конфирм пур диманш",ru:"Подтверждаю, что в воскресенье я приду.",ka:"გიდასტურებ, რომ კვირას მოვალ."},
{item:"l11_reponds",fr:"Dis-moi si ça te convient.",ph:"ди-муа си са тё конвьен",ru:"Скажи, подходит ли тебе это.",ka:"მითხარი, ეს გაწყობს თუ არა."},
{item:"l11_bientot",fr:"À très bientôt !",ph:"а трэ бьенто",ru:"До скорой встречи!",ka:"მალე შევხვდებით!"}
];
const DIAL=[
{w:"Lou",fr:"Tu veux venir dîner samedi à sept heures ?",ru:"Хочешь прийти поужинать в субботу в семь?",p:1.17,ka:"შაბათს შვიდ საათზე ვახშამზე ხომ არ მოხვალ?"},
{w:"Nora",fr:"Avec plaisir, mais je travaille jusqu’à sept heures. On peut se voir à huit heures ?",ru:"С удовольствием, но я работаю до семи. Можно в восемь?",p:0.85,ka:"სიამოვნებით, მაგრამ შვიდამდე ვმუშაობ. რვაზე შეიძლება?"},
{w:"Lou",fr:"D’accord, huit heures chez moi. Tu peux apporter un dessert ?",ru:"Хорошо, в восемь у меня. Можешь принести десерт?",p:1.17,ka:"კარგი, რვაზე ჩემთან. შეგიძლია დესერტი მოიტანო?"},
{w:"Nora",fr:"Oui. Merci de m’avoir invitée !",ru:"Да. Спасибо за приглашение!",p:0.85,ka:"დიახ. მადლობა, რომ მომიწვიე!"}
];
const DQ=[
{q:"Куда зовут Нору?",a:"На ужин",o:["На концерт","В музей"],qKa:"სად იწვევენ ნორას?",aKa:"ვახშამზე",oKa:["კონცერტზე","მუზეუმში"]},
{q:"Почему семь не подходит?",a:"Работает до семи",o:["Едет на поезде","Уезжает в субботу"],qKa:"შვიდი საათი რატომ არ აწყობს?",aKa:"შვიდამდე მუშაობს",oKa:["მატარებლით მიდის","შაბათს მიემგზავრება"]},
{q:"Что надо принести?",a:"Десерт",o:["Цветы","Письмо"],qKa:"რა უნდა მოიტანოს?",aKa:"დესერტი",oKa:["ყვავილები","წერილი"]}
];
const OQ=[
{q:"Tu veux venir dîner samedi ?",item:"l11_invite",ru:"Хочешь прийти на ужин в субботу?",a:"Avec plaisir ! À quelle heure ?",ka:"შაბათს ვახშამზე ხომ არ მოხვალ?"},
{q:"On se retrouve à sept heures ?",item:"l11_travaille",ru:"Встретимся в семь?",a:"Je travaille jusqu’à sept heures. Huit heures, ça te va ?",ka:"შვიდზე შევხვდეთ?"},
{q:"Alors, on se retrouve quand et où ?",item:"l11_confirme",ru:"Так когда и где встречаемся?",a:"Je confirme : samedi à huit heures chez toi.",ka:"მაშ, როდის და სად შევხვდებით?"}
];
const RULES=[
{n:1,ru:"Приглашение",ka:"მოწვევა",html:()=>"<p>"+esc(T("Tu veux venir… ? — так можно пригласить знакомого.","Tu veux venir… ? ასე შეგიძლია ნაცნობი მოიწვიო."))+"</p>"+exl("Tu veux venir dîner samedi ?",T("Хочешь прийти поужинать в субботу?","შაბათს ვახშამზე ხომ არ მოხვალ?"))+exl("Ça te dit de venir avec nous ?",T("Хочешь пойти с нами?","გინდა, ჩვენთან ერთად წამოხვიდე?"))},
{n:2,ru:"Согласие",ka:"დათანხმება",html:()=>"<p>"+esc(T("Avec plaisir — тёплый ответ на приглашение.","Avec plaisir მოწვევაზე თბილი თანხმობაა."))+"</p>"+exl("Avec plaisir, je viendrai.",T("С удовольствием приду.","სიამოვნებით მოვალ."))+exl("Samedi, ça me va très bien.",T("Суббота мне отлично подходит.","შაბათი ძალიან მაწყობს."))},
{n:3,ru:"Вежливый отказ",ka:"თავაზიანი უარი",html:()=>"<p>"+esc(T("Ce soir, je suis libre: сегодня вечером у меня есть время. Je ne suis pas libre: времени нет.","Ce soir, je suis libre: დღეს საღამოს დრო მაქვს. Je ne suis pas libre: დრო არ მაქვს."))+"</p>"+exl("Je ne suis pas libre ce soir.",T("Сегодня вечером у меня нет времени.","დღეს საღამოს თავისუფალი არ ვარ."))+exl("Je ne peux pas venir, je travaille.",T("Не могу прийти, я работаю.","ვერ მოვალ, ვმუშაობ."))},
{n:4,ru:"Другой вариант",ka:"სხვა შეთავაზება",html:()=>"<p>"+esc(T("Ça te va ? — подходит тебе? С незнакомым: Ça vous va ?","Ça te va ? ნიშნავს „გაწყობს?“. უცნობთან თქვი Ça vous va ?"))+"</p>"+exl("Et dimanche, ça te va ?",T("А в воскресенье тебе подходит?","კვირას გაწყობს?"))+exl("On pourrait se voir plus tôt.",T("Можно было бы встретиться пораньше.","შეგვიძლია უფრო ადრე შევხვდეთ."))},
{n:5,ru:"Поблагодарить и извиниться",ka:"მადლობა და ბოდიში",html:()=>"<p>"+esc(T("Merci pour + то, за что говоришь спасибо.","Merci pour-ს შემდეგ თქვი, რისთვის იხდი მადლობას."))+"</p>"+exl("Merci pour cette belle soirée.",T("Спасибо за чудесный вечер.","გმადლობ ამ მშვენიერი საღამოსთვის."))+exl("Excuse-moi pour mon retard.",T("Извини за опоздание.","დაგვიანებისთვის ბოდიში."))},
{n:6,ru:"Подтверждение",ka:"დადასტურება",html:()=>"<p>"+esc(T("M’envoyer — прислать мне. T’envoyer — прислать тебе.","M’envoyer ჩემთვის გამოგზავნაა, t’envoyer — შენთვის გამოგზავნა."))+"</p>"+exl("Tu peux m’envoyer l’adresse ?",T("Можешь прислать мне адрес?","შეგიძლია მისამართი გამომიგზავნო?"))+exl("Je te confirme pour dimanche.",T("Подтверждаю, что в воскресенье я приду.","გიდასტურებ, რომ კვირას მოვალ."))}
];
const RULE_FOR={l11_invite:1,l11_plaisir:2,l11_indispo:3,l11_dimanche:4,l11_soiree:5,l11_adresse:6};
(window.LESSONS=window.LESSONS||[]).push({n:11,fr:"Inviter et répondre",ru:"Приглашения и ответы",ka:"მოწვევა და პასუხი",
med:{kind:"SMS",fr:["Vous voulez venir dîner samedi ?","On se retrouve chez moi à vingt heures.","Dites-moi si ça vous convient.","Nina"],items:["l11_invite","l11_reponds"],pts:[{ru:"Нина приглашает нас на ужин в субботу.",ka:"ნინა შაბათს ვახშამზე გვეპატიჟება."},{ru:"У неё дома, в 20:00.",ka:"მასთან სახლში, 20:00-ზე."},{ru:"Она просит ответить, подходит ли нам.",ka:"გვთხოვს, ვუთხრათ, გვაწყობს თუ არა."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l11_invite","l11_travaille","l11_confirme"],dq:DQ,about:["Salut ! Merci pour ton invitation.","Je travaille jusqu’à sept heures, alors je ne peux pas venir à l’heure prévue.","Est-ce que huit heures te convient ? Je peux apporter un dessert.","Dis-moi si ça te va. À bientôt !"],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Поменять время встречи",ka:"მოწვევის დროის შეცვლა",scene:"Один зовёт на ужин, второй предлагает другое время. Найди итоговое решение.",sceneKa:"ერთი ვახშამზე იწვევს, მეორე სხვა დროს სთავაზობს. გაიგე, რაზე შეთანხმდნენ."},place:"Напиши другу: поблагодари, объясни, почему время не подходит, и предложи другое.",placeKa:"მისწერე მეგობარს. მადლობა გადაუხადე, აუხსენი, რატომ არ გაწყობს დრო და სხვა შესთავაზე.",frame:["Salut ! Merci pour …","Je ne peux pas … parce que …","Est-ce que … ? Je peux apporter …","Dis-moi … À … !"],
packs:[
[
{fr:"une invitation",ru:"приглашение",ka:"მოწვევა"},
{fr:"un goûter",ru:"полдник",ka:"სამხარი"},
{fr:"un dîner",ru:"ужин",ka:"ვახშამი"},
{fr:"une fête",ru:"праздник",ka:"დღესასწაული"},
{fr:"un anniversaire",ru:"день рождения",ka:"დაბადების დღე"},
{fr:"un repas",ru:"приём пищи",ka:"საჭმელი, ტრაპეზი"},
{fr:"un cadeau",ru:"подарок",ka:"საჩუქარი"},
{fr:"une surprise",ru:"сюрприз",ka:"სიურპრიზი"},
{fr:"un invité",ru:"гость",ka:"სტუმარი"},
{fr:"un dessert",ru:"десерт",ka:"დესერტი"}
],
[
{fr:"une réponse",ru:"ответ",ka:"პასუხი"},
{fr:"une excuse",ru:"извинение",ka:"ბოდიში"},
{fr:"un empêchement",ru:"помеха, из-за которой не получится прийти",ka:"მიზეზი, რის გამოც ვერ მიხვალ"},
{fr:"une autre fois",ru:"в другой раз",ka:"სხვა დროს"},
{fr:"une proposition",ru:"предложение",ka:"შეთავაზება"},
{fr:"un remerciement",ru:"благодарность",ka:"მადლობა"},
{fr:"une confirmation",ru:"подтверждение",ka:"დადასტურება"},
{fr:"l’adresse",ru:"адрес",ka:"მისამართი"},
{fr:"à tout à l’heure",ru:"до встречи чуть позже",ka:"ცოტა ხანში შევხვდებით"},
{fr:"bien cordialement",ru:"с уважением",ka:"პატივისცემით"}
]
]});
})();
