/* Lesson 5: Les courses et le marché. Keep phrase ids permanent. See docs/lessons/lesson-05.md. */
(function(){
const T=(ru,ka)=>window.LH.T(ru,ka),esc=s=>window.LH.esc(s),exl=(fr,meaning)=>window.LH.exl(fr,meaning);
const BLOCKS=[
{id:1,ru:"Попросить товар",fr:"Demander un produit",ka:"მოითხოვე პროდუქტი"},
{id:2,ru:"Попросить нужное количество",fr:"Demander une quantité",ka:"მოითხოვე სასურველი რაოდენობა"},
{id:3,ru:"Сравнить и выбрать",fr:"Comparer et choisir",ka:"შეადარე და აირჩიე"},
{id:4,ru:"Заплатить и проверить",fr:"Payer et vérifier",ka:"გადაიხადე და გადაამოწმე"},
{id:5,ru:"Обменять покупку",fr:"Échanger un achat",ka:"გამოცვალე ნაყიდი ნივთი"}
];
const ITEMS=[
{id:"l5_pain",b:1,fr:"Je voudrais un pain complet.",ph:"жё вудрэ эн пэн комплэ",ru:"Мне, пожалуйста, цельнозерновой хлеб.",ka:"მთლიანი მარცვლის ფქვილის პური მინდა, თუ შეიძლება.",note:"Un pain complet — цельнозерновой хлеб. Начни с Je voudrais.",noteKa:"Un pain complet მთლიანი მარცვლის ფქვილის პურია. თხოვნა დაიწყე სიტყვებით Je voudrais.",tiles:["Je","voudrais","un","pain","complet."]},
{id:"l5_cherche",b:1,fr:"Je cherche des pommes.",ph:"жё шэрш дэ пом",ru:"Я ищу яблоки.",ka:"მე ვაშლს ვეძებ.",note:"Une pomme — одно яблоко, des pommes — несколько.",noteKa:"Une pomme ერთი ვაშლია, des pommes — რამდენიმე.",tiles:["Je","cherche","des","pommes."]},
{id:"l5_reste",b:1,fr:"Il vous reste du lait ?",ph:"иль ву рэст дю лэ",ru:"У вас ещё осталось молоко?",ka:"რძე კიდევ გაქვთ?",note:"Il vous reste… ? — вопрос, есть ли ещё что-то в наличии.",noteKa:"Il vous reste… ? ასე იკითხავ, აქვთ თუ არა კიდევ ის, რასაც ეძებ.",tiles:["Il","vous","reste","du","lait ?"]},
{id:"l5_sacs",b:1,fr:"Vous avez des sacs ?",ph:"ву завэ дэ сак",ru:"У вас есть пакеты?",ka:"პარკები გაქვთ?",note:"Un sac — пакет или сумка. Здесь спрашиваем на кассе.",noteKa:"Un sac პარკიც შეიძლება იყოს და ჩანთაც. აქ სალაროსთან ვკითხულობთ.",tiles:["Vous","avez","des","sacs ?"]},
{id:"l5_kilo",b:2,fr:"Un kilo de tomates, s’il vous plaît.",ph:"эн кило дё томат силь ву плэ",ru:"Килограмм помидоров, пожалуйста.",ka:"ერთი კილო პომიდორი, თუ შეიძლება.",note:"После un kilo для продукта добавь de: un kilo de tomates.",noteKa:"პროდუქტის დასახელებამდე un kilo-ს დაუმატე de: un kilo de tomates.",tiles:["Un","kilo","de","tomates,","s’il","vous","plaît."]},
{id:"l5_tranches",b:2,fr:"Je voudrais deux tranches de fromage.",ph:"жё вудрэ дё транш дё фромаж",ru:"Мне два ломтика сыра, пожалуйста.",ka:"ორი ნაჭერი ყველი მინდა, თუ შეიძლება.",note:"Une tranche de fromage — один ломтик сыра. Deux tranches — два ломтика.",noteKa:"Une tranche de fromage ერთი ნაჭერი ყველია, deux tranches კი ორი ნაჭერი.",tiles:["Je","voudrais","deux","tranches","de","fromage."]},
{id:"l5_peu",b:2,fr:"Un peu moins, s’il vous plaît.",ph:"эн пё муэн силь ву плэ",ru:"Немного меньше, пожалуйста.",ka:"ცოტა ნაკლები, თუ შეიძლება.",note:"Moins — меньше; plus — больше. Ici: un peu moins.",noteKa:"Moins ნიშნავს „ნაკლებს“, plus — „მეტს“. აქ un peu moins გვაქვს.",tiles:["Un","peu","moins,","s’il","vous","plaît."]},
{id:"l5_suffit",b:2,fr:"Ça suffit, merci.",ph:"са сюфи мэрси",ru:"Достаточно, спасибо.",ka:"საკმარისია, გმადლობთ.",note:"Скажи, когда уже положили столько, сколько ты хочешь.",noteKa:"ასე თქვი, როცა სასურველი რაოდენობა უკვე მოგცეს.",tiles:["Ça","suffit,","merci."]},
{id:"l5_cher",b:3,fr:"Celui-ci est moins cher.",ph:"сёлюи-си э муэн шэр",ru:"Этот дешевле.",ka:"ეს უფრო იაფია.",note:"Moins cher — «дешевле». Сравни: cinq euros — moins cher que dix euros.",noteKa:"Moins cher ნიშნავს „უფრო იაფს“: cinq euros უფრო იაფია, ვიდრე dix euros.",tiles:["Celui-ci","est","moins","cher."]},
{id:"l5_frais",b:3,fr:"Ces tomates sont plus fraîches.",ph:"сэ томат сон плю фрэш",ru:"Эти помидоры свежее.",ka:"ეს პომიდვრები უფრო ახალია.",note:"Plus fraîches — свежее. Ces tomates — эти помидоры.",noteKa:"Plus fraîches ნიშნავს „უფრო ახალს“, ces tomates — „ამ პომიდვრებს“.",tiles:["Ces","tomates","sont","plus","fraîches."]},
{id:"l5_celui",b:3,fr:"Je prends celui de droite.",ph:"жё пран сёлюи дё друат",ru:"Я возьму тот, что справа.",ka:"მარჯვენას ავიღებ.",note:"Celui de droite: вместо названия предмета показываем, с какой он стороны.",noteKa:"Celui de droite: ნივთის დასახელების ნაცვლად ვამბობთ, რომელ მხარესაა.",tiles:["Je","prends","celui","de","droite."]},
{id:"l5_regarder",b:3,fr:"Je regarde seulement, merci.",ph:"жё рёгард сёльман мэрси",ru:"Я только смотрю, спасибо.",ka:"მხოლოდ ვათვალიერებ, გმადლობთ.",note:"Seulement — только. Так вежливо отвечают продавцу.",noteKa:"Seulement ნიშნავს „მხოლოდ“. ასე თავაზიანად უპასუხებ გამყიდველს.",tiles:["Je","regarde","seulement,","merci."]},
{id:"l5_carte",b:4,fr:"Je peux payer par carte ?",ph:"жё пё пэйе пар карт",ru:"Можно заплатить картой?",ka:"ბარათით გადახდა შეიძლება?",note:"Par carte — картой. En espèces — наличными.",noteKa:"Par carte ბარათით გადახდაა, en espèces — ნაღდი ფულით.",tiles:["Je","peux","payer","par","carte ?"]},
{id:"l5_especes",b:4,fr:"Je paie en espèces.",ph:"жё пэ ан эспэс",ru:"Я плачу наличными.",ka:"ნაღდი ფულით გადავიხდი.",note:"En espèces — не картой, а монетами или купюрами.",noteKa:"En espèces ნიშნავს მონეტებით ან ქაღალდის ფულით გადახდას.",tiles:["Je","paie","en","espèces."]},
{id:"l5_ticket",b:4,fr:"Je peux avoir le ticket ?",ph:"жё пё авуар лё тикэ",ru:"Можно мне чек?",ka:"შეგიძლიათ ჩეკი მომცეთ?",note:"Le ticket здесь чек после покупки. У билета на поезд тоже может быть это слово.",noteKa:"Le ticket აქ მაღაზიის ჩეკია. ეს სიტყვა შეიძლება მატარებლის ბილეთსაც ნიშნავდეს.",tiles:["Je","peux","avoir","le","ticket ?"]},
{id:"l5_monnaie",b:4,fr:"Gardez la monnaie.",ph:"гардэ ла монэ",ru:"Сдачи не надо.",ka:"ხურდა დაიტოვეთ.",note:"La monnaie здесь то, что возвращают, если дали больше нужного.",noteKa:"La monnaie აქ ხურდაა, რომელსაც ზედმეტი თანხის გადახდისას გიბრუნებენ.",tiles:["Gardez","la","monnaie."]},
{id:"l5_achete",b:5,fr:"J’ai acheté ce pull hier.",ph:"жэ аштэ сё пюль йэр",ru:"Я {купил|купила} этот свитер вчера.",ka:"მე ეს სვიტერი გუშინ ვიყიდე.",note:"J’ai acheté — «я {купил|купила}». Hier — «вчера».",noteKa:"J’ai acheté ნიშნავს „მე ვიყიდე“, hier კი „გუშინ“.",tiles:["J’ai","acheté","ce","pull","hier."]},
{id:"l5_taille",b:5,fr:"La taille ne me va pas.",ph:"ла тай нё мё ва па",ru:"Размер мне не подходит.",ka:"ზომა არ მერგება.",note:"Ne me va pas — мне не подходит, например по размеру.",noteKa:"Ne me va pas აქ ნიშნავს, რომ ზომა არ გერგება.",tiles:["La","taille","ne","me","va","pas."]},
{id:"l5_echange",b:5,fr:"Est-ce que je peux l’échanger ?",ph:"эс кё жё пё лэшанжэ",ru:"Можно это обменять?",ka:"ამის გამოცვლა შეიძლება?",note:"Échanger — отдать вещь и выбрать замену.",noteKa:"Échanger ნიშნავს, რომ ნივთს აბრუნებ და სხვას იღებ.",tiles:["Est-ce","que","je","peux","l’échanger ?"]},
{id:"l5_rembourse",b:5,fr:"Je voudrais un remboursement.",ph:"жё вудрэ эн рамбурсман",ru:"Мне хотелось бы вернуть деньги за покупку.",ka:"მინდა, ამ შენაძენის თანხა დამიბრუნონ.",note:"Un remboursement — возврат денег за покупку.",noteKa:"Un remboursement ნიშნავს, რომ შენაძენში გადახდილ თანხას უკან გიბრუნებენ.",tiles:["Je","voudrais","un","remboursement."]}
];
const GAPS=[
{item:"l5_pain",t:"Je ___ un pain complet.",ru:"Мне, пожалуйста, цельнозерновой хлеб.",a:"voudrais",o:["cherche","reste"],ka:"მთლიანი მარცვლის ფქვილის პური მინდა, თუ შეიძლება."},
{item:"l5_cherche",t:"Je ___ des pommes.",ru:"Я ищу яблоки.",a:"cherche",o:["voudrais","reste"],ka:"მე ვაშლს ვეძებ."},
{item:"l5_reste",t:"Il vous ___ du lait ?",ru:"У вас ещё осталось молоко?",a:"reste",o:["voudrais","cherche"],ka:"რძე კიდევ გაქვთ?"},
{item:"l5_sacs",t:"___ avez des sacs ?",ru:"У вас есть пакеты?",a:"Vous",o:["voudrais","cherche"],ka:"პარკები გაქვთ?"},
{item:"l5_kilo",t:"Un kilo de ___, s’il vous plaît.",ru:"Килограмм помидоров, пожалуйста.",a:"tomates",o:["voudrais","moins"],ka:"ერთი კილო პომიდორი, თუ შეიძლება."},
{item:"l5_tranches",t:"Je ___ deux tranches de fromage.",ru:"Мне два ломтика сыра, пожалуйста.",a:"voudrais",o:["tomates","moins"],ka:"ორი ნაჭერი ყველი მინდა, თუ შეიძლება."},
{item:"l5_peu",t:"Un peu ___, s’il vous plaît.",ru:"Немного меньше, пожалуйста.",a:"moins",o:["tomates","voudrais"],ka:"ცოტა ნაკლები, თუ შეიძლება."},
{item:"l5_suffit",t:"Ça ___, merci.",ru:"Достаточно, спасибо.",a:"suffit",o:["tomates","voudrais"],ka:"საკმარისია, გმადლობთ."},
{item:"l5_cher",t:"___ est moins cher.",ru:"Этот дешевле.",a:"Celui-ci",o:["fraîches","prends"],ka:"ეს უფრო იაფია."},
{item:"l5_frais",t:"Ces tomates sont plus ___.",ru:"Эти помидоры свежее.",a:"fraîches",o:["Celui-ci","prends"],ka:"ეს პომიდვრები უფრო ახალია."},
{item:"l5_celui",t:"Je ___ celui de droite.",ru:"Я возьму тот, что справа.",a:"prends",o:["Celui-ci","fraîches"],ka:"მარჯვენას ავიღებ."},
{item:"l5_regarder",t:"Je regarde ___, merci.",ru:"Я только смотрю, спасибо.",a:"seulement",o:["Celui-ci","fraîches"],ka:"მხოლოდ ვათვალიერებ, გმადლობთ."},
{item:"l5_carte",t:"Je peux ___ par carte ?",ru:"Можно заплатить картой?",a:"payer",o:["espèces","ticket"],ka:"ბარათით გადახდა შეიძლება?"},
{item:"l5_especes",t:"Je paie en ___.",ru:"Я плачу наличными.",a:"espèces",o:["payer","ticket"],ka:"ნაღდი ფულით გადავიხდი."},
{item:"l5_ticket",t:"Je peux avoir le ___ ?",ru:"Можно мне чек?",a:"ticket",o:["payer","espèces"],ka:"შეგიძლიათ ჩეკი მომცეთ?"},
{item:"l5_monnaie",t:"Gardez la ___.",ru:"Сдачи не надо.",a:"monnaie",o:["payer","espèces"],ka:"ხურდა დაიტოვეთ."},
{item:"l5_achete",t:"J’ai ___ ce pull hier.",ru:"Я {купил|купила} этот свитер вчера.",a:"acheté",o:["taille","l’échanger"],ka:"მე ეს სვიტერი გუშინ ვიყიდე."},
{item:"l5_taille",t:"La ___ ne me va pas.",ru:"Размер мне не подходит.",a:"taille",o:["acheté","l’échanger"],ka:"ზომა არ მერგება."},
{item:"l5_echange",t:"Est-ce que je peux ___ ?",ru:"Можно это обменять?",a:"l’échanger",o:["acheté","taille"],ka:"ამის გამოცვლა შეიძლება?"},
{item:"l5_rembourse",t:"Je voudrais un ___.",ru:"Мне хотелось бы вернуть деньги за покупку.",a:"remboursement",o:["acheté","taille"],ka:"მინდა, ამ შენაძენის თანხა დამიბრუნონ."}
];
const SIT=[
{item:"l5_pain",sc:"Скажи по-французски: «Мне, пожалуйста, цельнозерновой хлеб.»",a:"Je voudrais un pain complet.",o:["Je cherche des pommes.","Il vous reste du lait ?"],ex:"Un pain complet — цельнозерновой хлеб. Начни с Je voudrais.",scKa:"თქვი ფრანგულად: „მთლიანი მარცვლის ფქვილის პური მინდა, თუ შეიძლება.“",exKa:"Un pain complet მთლიანი მარცვლის ფქვილის პურია. თხოვნა დაიწყე სიტყვებით Je voudrais."},
{item:"l5_cherche",sc:"Скажи по-французски: «Я ищу яблоки.»",a:"Je cherche des pommes.",o:["Je voudrais un pain complet.","Il vous reste du lait ?"],ex:"Une pomme — одно яблоко, des pommes — несколько.",scKa:"თქვი ფრანგულად: „მე ვაშლს ვეძებ.“",exKa:"Une pomme ერთი ვაშლია, des pommes — რამდენიმე."},
{item:"l5_reste",sc:"Скажи по-французски: «У вас ещё осталось молоко?»",a:"Il vous reste du lait ?",o:["Je voudrais un pain complet.","Je cherche des pommes."],ex:"Il vous reste… ? — вопрос, есть ли ещё что-то в наличии.",scKa:"თქვი ფრანგულად: „რძე კიდევ გაქვთ?“",exKa:"Il vous reste… ? ასე იკითხავ, აქვთ თუ არა კიდევ ის, რასაც ეძებ."},
{item:"l5_sacs",sc:"Скажи по-французски: «У вас есть пакеты?»",a:"Vous avez des sacs ?",o:["Je voudrais un pain complet.","Je cherche des pommes."],ex:"Un sac — пакет или сумка. Здесь спрашиваем на кассе.",scKa:"თქვი ფრანგულად: „პარკები გაქვთ?“",exKa:"Un sac პარკიც შეიძლება იყოს და ჩანთაც. აქ სალაროსთან ვკითხულობთ."},
{item:"l5_kilo",sc:"Скажи по-французски: «Килограмм помидоров, пожалуйста.»",a:"Un kilo de tomates, s’il vous plaît.",o:["Je voudrais deux tranches de fromage.","Un peu moins, s’il vous plaît."],ex:"После un kilo для продукта добавь de: un kilo de tomates.",scKa:"თქვი ფრანგულად: „ერთი კილო პომიდორი, თუ შეიძლება.“",exKa:"პროდუქტის დასახელებამდე un kilo-ს დაუმატე de: un kilo de tomates."},
{item:"l5_tranches",sc:"Скажи по-французски: «Мне два ломтика сыра, пожалуйста.»",a:"Je voudrais deux tranches de fromage.",o:["Un kilo de tomates, s’il vous plaît.","Un peu moins, s’il vous plaît."],ex:"Une tranche de fromage — один ломтик сыра. Deux tranches — два ломтика.",scKa:"თქვი ფრანგულად: „ორი ნაჭერი ყველი მინდა, თუ შეიძლება.“",exKa:"Une tranche de fromage ერთი ნაჭერი ყველია, deux tranches კი ორი ნაჭერი."},
{item:"l5_peu",sc:"Скажи по-французски: «Немного меньше, пожалуйста.»",a:"Un peu moins, s’il vous plaît.",o:["Un kilo de tomates, s’il vous plaît.","Je voudrais deux tranches de fromage."],ex:"Moins — меньше; plus — больше. Ici: un peu moins.",scKa:"თქვი ფრანგულად: „ცოტა ნაკლები, თუ შეიძლება.“",exKa:"Moins ნიშნავს „ნაკლებს“, plus — „მეტს“. აქ un peu moins გვაქვს."},
{item:"l5_suffit",sc:"Скажи по-французски: «Достаточно, спасибо.»",a:"Ça suffit, merci.",o:["Un kilo de tomates, s’il vous plaît.","Je voudrais deux tranches de fromage."],ex:"Скажи, когда уже положили столько, сколько ты хочешь.",scKa:"თქვი ფრანგულად: „საკმარისია, გმადლობთ.“",exKa:"ასე თქვი, როცა სასურველი რაოდენობა უკვე მოგცეს."},
{item:"l5_cher",sc:"Скажи по-французски: «Этот дешевле.»",a:"Celui-ci est moins cher.",o:["Ces tomates sont plus fraîches.","Je prends celui de droite."],ex:"Moins cher — «дешевле». Сравни: cinq euros — moins cher que dix euros.",scKa:"თქვი ფრანგულად: „ეს უფრო იაფია.“",exKa:"Moins cher ნიშნავს „უფრო იაფს“: cinq euros უფრო იაფია, ვიდრე dix euros."},
{item:"l5_frais",sc:"Скажи по-французски: «Эти помидоры свежее.»",a:"Ces tomates sont plus fraîches.",o:["Celui-ci est moins cher.","Je prends celui de droite."],ex:"Plus fraîches — свежее. Ces tomates — эти помидоры.",scKa:"თქვი ფრანგულად: „ეს პომიდვრები უფრო ახალია.“",exKa:"Plus fraîches ნიშნავს „უფრო ახალს“, ces tomates — „ამ პომიდვრებს“."},
{item:"l5_celui",sc:"Скажи по-французски: «Я возьму тот, что справа.»",a:"Je prends celui de droite.",o:["Celui-ci est moins cher.","Ces tomates sont plus fraîches."],ex:"Celui de droite: вместо названия предмета показываем, с какой он стороны.",scKa:"თქვი ფრანგულად: „მარჯვენას ავიღებ.“",exKa:"Celui de droite: ნივთის დასახელების ნაცვლად ვამბობთ, რომელ მხარესაა."},
{item:"l5_regarder",sc:"Скажи по-французски: «Я только смотрю, спасибо.»",a:"Je regarde seulement, merci.",o:["Celui-ci est moins cher.","Ces tomates sont plus fraîches."],ex:"Seulement — только. Так вежливо отвечают продавцу.",scKa:"თქვი ფრანგულად: „მხოლოდ ვათვალიერებ, გმადლობთ.“",exKa:"Seulement ნიშნავს „მხოლოდ“. ასე თავაზიანად უპასუხებ გამყიდველს."},
{item:"l5_carte",sc:"Скажи по-французски: «Можно заплатить картой?»",a:"Je peux payer par carte ?",o:["Je paie en espèces.","Je peux avoir le ticket ?"],ex:"Par carte — картой. En espèces — наличными.",scKa:"თქვი ფრანგულად: „ბარათით გადახდა შეიძლება?“",exKa:"Par carte ბარათით გადახდაა, en espèces — ნაღდი ფულით."},
{item:"l5_especes",sc:"Скажи по-французски: «Я плачу наличными.»",a:"Je paie en espèces.",o:["Je peux payer par carte ?","Je peux avoir le ticket ?"],ex:"En espèces — не картой, а монетами или купюрами.",scKa:"თქვი ფრანგულად: „ნაღდი ფულით გადავიხდი.“",exKa:"En espèces ნიშნავს მონეტებით ან ქაღალდის ფულით გადახდას."},
{item:"l5_ticket",sc:"Скажи по-французски: «Можно мне чек?»",a:"Je peux avoir le ticket ?",o:["Je peux payer par carte ?","Je paie en espèces."],ex:"Le ticket здесь чек после покупки. У билета на поезд тоже может быть это слово.",scKa:"თქვი ფრანგულად: „შეგიძლიათ ჩეკი მომცეთ?“",exKa:"Le ticket აქ მაღაზიის ჩეკია. ეს სიტყვა შეიძლება მატარებლის ბილეთსაც ნიშნავდეს."},
{item:"l5_monnaie",sc:"Скажи по-французски: «Сдачи не надо.»",a:"Gardez la monnaie.",o:["Je peux payer par carte ?","Je paie en espèces."],ex:"La monnaie здесь то, что возвращают, если дали больше нужного.",scKa:"თქვი ფრანგულად: „ხურდა დაიტოვეთ.“",exKa:"La monnaie აქ ხურდაა, რომელსაც ზედმეტი თანხის გადახდისას გიბრუნებენ."},
{item:"l5_achete",sc:"Скажи по-французски: «Я {купил|купила} этот свитер вчера.»",a:"J’ai acheté ce pull hier.",o:["La taille ne me va pas.","Est-ce que je peux l’échanger ?"],ex:"J’ai acheté — «я {купил|купила}». Hier — «вчера».",scKa:"თქვი ფრანგულად: „მე ეს სვიტერი გუშინ ვიყიდე.“",exKa:"J’ai acheté ნიშნავს „მე ვიყიდე“, hier კი „გუშინ“."},
{item:"l5_taille",sc:"Скажи по-французски: «Размер мне не подходит.»",a:"La taille ne me va pas.",o:["J’ai acheté ce pull hier.","Est-ce que je peux l’échanger ?"],ex:"Ne me va pas — мне не подходит, например по размеру.",scKa:"თქვი ფრანგულად: „ზომა არ მერგება.“",exKa:"Ne me va pas აქ ნიშნავს, რომ ზომა არ გერგება."},
{item:"l5_echange",sc:"Скажи по-французски: «Можно это обменять?»",a:"Est-ce que je peux l’échanger ?",o:["J’ai acheté ce pull hier.","La taille ne me va pas."],ex:"Échanger — отдать вещь и выбрать замену.",scKa:"თქვი ფრანგულად: „ამის გამოცვლა შეიძლება?“",exKa:"Échanger ნიშნავს, რომ ნივთს აბრუნებ და სხვას იღებ."},
{item:"l5_rembourse",sc:"Скажи по-французски: «Мне хотелось бы вернуть деньги за покупку.»",a:"Je voudrais un remboursement.",o:["J’ai acheté ce pull hier.","La taille ne me va pas."],ex:"Un remboursement — возврат денег за покупку.",scKa:"თქვი ფრანგულად: „მინდა, ამ შენაძენის თანხა დამიბრუნონ.“",exKa:"Un remboursement ნიშნავს, რომ შენაძენში გადახდილ თანხას უკან გიბრუნებენ."}
];
const TYPE=[
{item:"l5_pain",fr:"Je voudrais un pain complet.",ph:"жё вудрэ эн пэн комплэ",ru:"Мне, пожалуйста, цельнозерновой хлеб.",ka:"მთლიანი მარცვლის ფქვილის პური მინდა, თუ შეიძლება."},
{item:"l5_cherche",fr:"Je cherche des pommes.",ph:"жё шэрш дэ пом",ru:"Я ищу яблоки.",ka:"მე ვაშლს ვეძებ."},
{item:"l5_reste",fr:"Il vous reste du lait ?",ph:"иль ву рэст дю лэ",ru:"У вас ещё осталось молоко?",ka:"რძე კიდევ გაქვთ?"},
{item:"l5_sacs",fr:"Vous avez des sacs ?",ph:"ву завэ дэ сак",ru:"У вас есть пакеты?",ka:"პარკები გაქვთ?"},
{item:"l5_kilo",fr:"Un kilo de tomates, s’il vous plaît.",ph:"эн кило дё томат силь ву плэ",ru:"Килограмм помидоров, пожалуйста.",ka:"ერთი კილო პომიდორი, თუ შეიძლება."},
{item:"l5_tranches",fr:"Je voudrais deux tranches de fromage.",ph:"жё вудрэ дё транш дё фромаж",ru:"Мне два ломтика сыра, пожалуйста.",ka:"ორი ნაჭერი ყველი მინდა, თუ შეიძლება."},
{item:"l5_peu",fr:"Un peu moins, s’il vous plaît.",ph:"эн пё муэн силь ву плэ",ru:"Немного меньше, пожалуйста.",ka:"ცოტა ნაკლები, თუ შეიძლება."},
{item:"l5_suffit",fr:"Ça suffit, merci.",ph:"са сюфи мэрси",ru:"Достаточно, спасибо.",ka:"საკმარისია, გმადლობთ."},
{item:"l5_cher",fr:"Celui-ci est moins cher.",ph:"сёлюи-си э муэн шэр",ru:"Этот дешевле.",ka:"ეს უფრო იაფია."},
{item:"l5_frais",fr:"Ces tomates sont plus fraîches.",ph:"сэ томат сон плю фрэш",ru:"Эти помидоры свежее.",ka:"ეს პომიდვრები უფრო ახალია."},
{item:"l5_celui",fr:"Je prends celui de droite.",ph:"жё пран сёлюи дё друат",ru:"Я возьму тот, что справа.",ka:"მარჯვენას ავიღებ."},
{item:"l5_regarder",fr:"Je regarde seulement, merci.",ph:"жё рёгард сёльман мэрси",ru:"Я только смотрю, спасибо.",ka:"მხოლოდ ვათვალიერებ, გმადლობთ."},
{item:"l5_carte",fr:"Je peux payer par carte ?",ph:"жё пё пэйе пар карт",ru:"Можно заплатить картой?",ka:"ბარათით გადახდა შეიძლება?"},
{item:"l5_especes",fr:"Je paie en espèces.",ph:"жё пэ ан эспэс",ru:"Я плачу наличными.",ka:"ნაღდი ფულით გადავიხდი."},
{item:"l5_ticket",fr:"Je peux avoir le ticket ?",ph:"жё пё авуар лё тикэ",ru:"Можно мне чек?",ka:"შეგიძლიათ ჩეკი მომცეთ?"},
{item:"l5_monnaie",fr:"Gardez la monnaie.",ph:"гардэ ла монэ",ru:"Сдачи не надо.",ka:"ხურდა დაიტოვეთ."},
{item:"l5_achete",fr:"J’ai acheté ce pull hier.",ph:"жэ аштэ сё пюль йэр",ru:"Я {купил|купила} этот свитер вчера.",ka:"მე ეს სვიტერი გუშინ ვიყიდე."},
{item:"l5_taille",fr:"La taille ne me va pas.",ph:"ла тай нё мё ва па",ru:"Размер мне не подходит.",ka:"ზომა არ მერგება."},
{item:"l5_echange",fr:"Est-ce que je peux l’échanger ?",ph:"эс кё жё пё лэшанжэ",ru:"Можно это обменять?",ka:"ამის გამოცვლა შეიძლება?"},
{item:"l5_rembourse",fr:"Je voudrais un remboursement.",ph:"жё вудрэ эн рамбурсман",ru:"Мне хотелось бы вернуть деньги за покупку.",ka:"მინდა, ამ შენაძენის თანხა დამიბრუნონ."}
];
const DIAL=[
{w:"Client",fr:"Bonjour. J’ai acheté ce pull hier. La taille ne me va pas.",ru:"Здравствуйте. Я вчера {купил|купила} этот свитер. Размер не подходит.",p:1.17,ka:"გამარჯობა. ეს სვიტერი გუშინ ვიყიდე. ზომა არ მერგება."},
{w:"Vendeuse",fr:"Bonjour. Vous avez le ticket ?",ru:"Здравствуйте. У вас есть чек?",p:0.85,ka:"გამარჯობა. ჩეკი გაქვთ?"},
{w:"Client",fr:"Oui, le voici. Est-ce que je peux l’échanger ?",ru:"Да, вот он. Можно обменять?",p:1.17,ka:"დიახ, აი ჩეკი. გამოცვლა შეიძლება?"},
{w:"Vendeuse",fr:"Bien sûr. Je n’ai pas de pull bleu en taille M, mais j’en ai un gris.",ru:"Конечно. Синего свитера размера M нет, но есть серый.",p:0.85,ka:"რა თქმა უნდა. ლურჯი სვიტერი M ზომაში არ მაქვს, მაგრამ ნაცრისფერი მაქვს."},
{w:"Client",fr:"Je prends le gris, merci.",ru:"Возьму серый, спасибо.",p:1.17,ka:"ნაცრისფერს ავიღებ, გმადლობთ."}
];
const DQ=[
{q:"Что купили вчера?",a:"Свитер",o:["Брюки","Куртку"],qKa:"გუშინ რა იყიდეს?",aKa:"სვიტერი",oKa:["შარვალი","ქურთუკი"]},
{q:"В чём проблема?",a:"Не подходит размер",o:["Не застёгивается","Свитер порван"],qKa:"რაშია პრობლემა?",aKa:"ზომა არ ერგება",oKa:["შესაკრავი არ იკეტება","სვიტერი გახეულია"]},
{q:"Что в итоге выбирает покупатель?",a:"Серый свитер",o:["Синий свитер","Возврат денег"],qKa:"ბოლოს რას ირჩევს მყიდველი?",aKa:"ნაცრისფერ სვიტერს",oKa:["ლურჯ სვიტერს","თანხის დაბრუნებას"]}
];
const OQ=[
{q:"Qu’est-ce que vous avez acheté ?",item:"l5_achete",ru:"Что вы купили?",a:"J’ai acheté un pull.",ka:"რა იყიდეთ?"},
{q:"Pourquoi vous revenez ?",item:"l5_taille",ru:"Почему вы возвращаетесь?",a:"La taille ne me va pas.",ka:"რატომ ბრუნდებით?"},
{q:"Comment voulez-vous payer ?",item:"l5_carte",ru:"Как вы хотите заплатить?",a:"Je voudrais payer par carte.",ka:"როგორ გსურთ გადახდა?"},
{q:"Vous voulez combien de tomates ?",item:"l5_kilo",ru:"Сколько помидоров вы хотите?",a:"Un kilo, s’il vous plaît.",ka:"რამდენი პომიდორი გინდათ?"}
];
const RULES=[
{n:1,ru:"Попросить товар",ka:"მოითხოვე პროდუქტი",html:()=>"<p>"+esc(T("Un pain complet — цельнозерновой хлеб. Начни с Je voudrais.","Un pain complet მთლიანი მარცვლის ფქვილის პურია. თხოვნა დაიწყე სიტყვებით Je voudrais."))+"</p>"+exl("Je voudrais un pain complet.",T("Мне, пожалуйста, цельнозерновой хлеб.","მთლიანი მარცვლის ფქვილის პური მინდა, თუ შეიძლება."))+exl("Je cherche des pommes.",T("Я ищу яблоки.","მე ვაშლს ვეძებ."))},
{n:2,ru:"Попросить нужное количество",ka:"მოითხოვე სასურველი რაოდენობა",html:()=>"<p>"+esc(T("После un kilo для продукта добавь de: un kilo de tomates.","პროდუქტის დასახელებამდე un kilo-ს დაუმატე de: un kilo de tomates."))+"</p>"+exl("Un kilo de tomates, s’il vous plaît.",T("Килограмм помидоров, пожалуйста.","ერთი კილო პომიდორი, თუ შეიძლება."))+exl("Je voudrais deux tranches de fromage.",T("Мне два ломтика сыра, пожалуйста.","ორი ნაჭერი ყველი მინდა, თუ შეიძლება."))},
{n:3,ru:"Сравнить и выбрать",ka:"შეადარე და აირჩიე",html:()=>"<p>"+esc(T("Moins cher — буквально «менее дорогой», то есть дешевле.","Moins cher სიტყვასიტყვით „ნაკლებად ძვირია“, ანუ უფრო იაფია."))+"</p>"+exl("Celui-ci est moins cher.",T("Этот дешевле.","ეს უფრო იაფია."))+exl("Ces tomates sont plus fraîches.",T("Эти помидоры свежее.","ეს პომიდვრები უფრო ახალია."))},
{n:4,ru:"Заплатить и проверить",ka:"გადაიხადე და გადაამოწმე",html:()=>"<p>"+esc(T("Par carte — картой. En espèces — наличными.","Par carte ბარათით გადახდაა, en espèces — ნაღდი ფულით."))+"</p>"+exl("Je peux payer par carte ?",T("Можно заплатить картой?","ბარათით გადახდა შეიძლება?"))+exl("Je paie en espèces.",T("Я плачу наличными.","ნაღდი ფულით გადავიხდი."))},
{n:5,ru:"Обменять покупку",ka:"გამოცვალე ნაყიდი ნივთი",html:()=>"<p>"+esc(T("J’ai acheté — так говорят о том, что уже купили. Hier значит «вчера».","J’ai acheté ასე ამბობ იმაზე, რაც უკვე იყიდე. Hier ნიშნავს „გუშინ“."))+"</p>"+exl("J’ai acheté ce pull hier.",T("Я {купил|купила} этот свитер вчера.","მე ეს სვიტერი გუშინ ვიყიდე."))+exl("La taille ne me va pas.",T("Размер мне не подходит.","ზომა არ მერგება."))}
];
const RULE_FOR={l5_pain:1,l5_kilo:2,l5_cher:3,l5_carte:4,l5_achete:5};
(window.LESSONS=window.LESSONS||[]).push({n:5,fr:"Les courses et le marché",ru:"В магазине и на рынке",ka:"მაღაზიაში და ბაზარში",
med:{kind:"Affiche",fr:["Paiement par carte à partir de dix euros.","Les sacs ne sont pas gratuits.","Pour un échange, gardez le ticket."],items:["l5_carte","l5_echange"],pts:[{ru:"Картой можно платить при покупке на 10 евро или больше.",ka:"ბარათით გადახდა შეიძლება, თუ შენაძენი 10 ევრო ან მეტი ღირს."},{ru:"Пакеты платные.",ka:"პარკები ფასიანია."},{ru:"Чтобы обменять вещь, нужно сохранить чек.",ka:"ნივთის გადასაცვლელად ჩეკი უნდა შევინახოთ."}]},blocks:BLOCKS,items:ITEMS,gaps:GAPS,sit:SIT,type:TYPE,dial:DIAL,dialItems:["l5_achete","l5_taille","l5_carte"],dq:DQ,about:["Bonjour,","J’ai acheté ce pull hier dans votre magasin.","La taille ne me va pas. Est-ce que je peux l’échanger ?","Merci et bonne journée."],oq:OQ,rules:RULES,ruleFor:RULE_FOR,
dialog:{ru:"Обменять свитер",ka:"სვიტერის გამოცვლა",scene:"Сначала послушай. Узнай, что купили, в чём проблема и что предлагает продавец.",sceneKa:"ჯერ მოუსმინე. გაიგე, რა იყიდეს, რაშია პრობლემა და რას სთავაზობს გამყიდველი."},place:"Представь, что пишешь в магазин: скажи, что куплено и почему нужен обмен.",placeKa:"წარმოიდგინე, რომ მაღაზიას სწერ. უთხარი, რა იყიდე და რატომ გინდა გამოცვლა.",frame:["Bonjour, …","J’ai acheté … dans votre magasin.","… Est-ce que je peux … ?","Merci et …"],
packs:[
[
{fr:"une pomme",ru:"яблоко",ka:"ვაშლი"},
{fr:"une poire",ru:"груша",ka:"მსხალი"},
{fr:"le pain complet",ru:"цельнозерновой хлеб",ka:"მთლიანი მარცვლის ფქვილის პური"},
{fr:"une tomate",ru:"помидор",ka:"პომიდორი"},
{fr:"le fromage",ru:"сыр",ka:"ყველი"},
{fr:"une barquette",ru:"лоток, упаковка",ka:"პატარა შეფუთვა"},
{fr:"une bouteille",ru:"бутылка",ka:"ბოთლი"},
{fr:"un demi-kilo",ru:"полкило",ka:"ნახევარი კილო"}
],
[
{fr:"la caisse",ru:"касса",ka:"სალარო"},
{fr:"un ticket de caisse",ru:"чек",ka:"სალაროს ჩეკი"},
{fr:"le code",ru:"код",ka:"კოდი"},
{fr:"le paiement sans contact",ru:"бесконтактная оплата",ka:"უკონტაქტო გადახდა"},
{fr:"une taille",ru:"размер одежды",ka:"ტანსაცმლის ზომა"},
{fr:"un échange",ru:"обмен",ka:"გამოცვლა"},
{fr:"un remboursement",ru:"возврат денег",ka:"თანხის დაბრუნება"},
{fr:"un avoir",ru:"сумма, которую можно потратить в том же магазине",ka:"თანხა, რომელსაც იმავე მაღაზიაში საყიდლებზე გამოიყენებ"}
]
]});
})();
