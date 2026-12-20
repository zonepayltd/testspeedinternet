import type { Locale } from "../config";

// "Is my speed good?" quick answers on the speed guide (answers the many
// "is X mbps good" searches). Also used in the page's FAQPage structured data.
const en = {
  toc: "Is my speed good?",
  eyebrow: "Quick answers",
  title: "Is my internet speed good?",
  intro: "Type your download speed for an instant answer, or find your speed below.",
  inputLabel: "Your download speed",
  check: "Check",
  question: "Is {n} Mbps good?",
  verdict: "Verdict",
  testCta: "Test my speed",
  speeds: [
    { mbps: 5, a: "Only for light use. 5 Mbps handles email, browsing and one SD video for one person, but HD video, video calls and several devices will struggle." },
    { mbps: 10, a: "It's basic. 10 Mbps is enough for one person browsing, music and one HD stream, but too slow for 4K, big downloads or a busy household." },
    { mbps: 25, a: "Yes, for 1 to 2 people. 25 Mbps handles HD streaming, video calls and browsing at the same time, or one 4K stream on its own." },
    { mbps: 50, a: "Yes. 50 Mbps is good for a small household: two HD streams or one 4K stream, video calls and online gaming without buffering." },
    { mbps: 100, a: "Yes, 100 Mbps is fast for most homes. It comfortably runs several 4K streams, gaming and work-from-home calls for a family of 3 to 4." },
    { mbps: 200, a: "Very good. 200 Mbps handles a busy home of 4 to 6 people with several 4K TVs, gaming, cloud backups and quick game downloads." },
    { mbps: 300, a: "Yes, it's fast. 300 Mbps suits large households and heavy users: many 4K streams at once and big downloads in minutes." },
    { mbps: 500, a: "Very fast. 500 Mbps is more than most homes need; it's great for creators, large families and downloading huge games quickly." },
    { mbps: 1000, a: "It's the top tier for homes. Gigabit fiber downloads a 100 GB game in about 15 minutes; you'll only feel the difference with many users or huge files." },
  ],
  more: [
    { q: "What is a good WiFi speed?", a: "On WiFi, 50 to 100 Mbps where you usually sit is good for most homes. WiFi is often 30 to 50% slower than a wired connection, so test in the rooms you use most." },
    { q: "What is a good ping for gaming?", a: "Under 20 ms is excellent, 20 to 50 ms is good, 50 to 100 ms is fine for casual games, and above 100 ms you will notice lag." },
    { q: "What is a good download speed for gaming?", a: "25 Mbps is enough to play online; 50 to 100 Mbps makes game downloads and updates fast. A low, stable ping matters more than raw speed." },
    { q: "How many Mbps do I need?", a: "Add up what your household does at the same time: about 25 Mbps per 4K stream, 5 to 8 per HD stream, 4 per video call, plus 25% headroom. Most families land between 50 and 200 Mbps." },
  ],
};
export type GuideQuickMessages = typeof en;

// TRANSLATIONS:fr
const fr: GuideQuickMessages = {
  toc: "Ma vitesse est-elle bonne ?",
  eyebrow: "Réponses rapides",
  title: "Ma vitesse internet est-elle bonne ?",
  intro: "Saisissez votre débit descendant pour une réponse immédiate, ou trouvez votre vitesse ci-dessous.",
  inputLabel: "Votre débit descendant",
  check: "Vérifier",
  question: "Est-ce que {n} Mbps c'est bien ?",
  verdict: "Verdict",
  testCta: "Tester mon débit",
  speeds: [
    { mbps: 5, a: "Seulement pour un usage léger. 5 Mbps suffit pour les e-mails, la navigation et une vidéo en SD pour une personne, mais la vidéo HD, les appels vidéo et plusieurs appareils vont ramer." },
    { mbps: 10, a: "C'est le minimum. 10 Mbps suffit à une personne pour naviguer, écouter de la musique et regarder un flux HD, mais c'est trop lent pour la 4K, les gros téléchargements ou un foyer connecté." },
    { mbps: 25, a: "Oui, pour 1 ou 2 personnes. 25 Mbps permet le streaming HD, les appels vidéo et la navigation en même temps, ou un seul flux 4K." },
    { mbps: 50, a: "Oui. 50 Mbps convient bien à un petit foyer : deux flux HD ou un flux 4K, des appels vidéo et du jeu en ligne sans coupure." },
    { mbps: 100, a: "Oui, 100 Mbps est rapide pour la plupart des foyers. Ce débit gère sans peine plusieurs flux 4K, le jeu en ligne et le télétravail pour une famille de 3 ou 4 personnes." },
    { mbps: 200, a: "Très bien. 200 Mbps convient à un foyer de 4 à 6 personnes avec plusieurs TV 4K, du jeu en ligne, des sauvegardes cloud et des téléchargements de jeux rapides." },
    { mbps: 300, a: "Oui, c'est rapide. 300 Mbps convient aux grands foyers et aux gros utilisateurs : de nombreux flux 4K en simultané et de gros téléchargements en quelques minutes." },
    { mbps: 500, a: "Très rapide. 500 Mbps dépasse les besoins de la plupart des foyers ; idéal pour les créateurs de contenu, les familles nombreuses et le téléchargement rapide de très gros jeux." },
    { mbps: 1000, a: "C'est le meilleur niveau pour un particulier. La fibre 1 Gbit/s télécharge un jeu de 100 Go en 15 minutes environ ; la différence ne se ressent qu'avec beaucoup d'utilisateurs ou de très gros fichiers." },
  ],
  more: [
    { q: "Quelle est une bonne vitesse WiFi ?", a: "En WiFi, 50 à 100 Mbps là où vous êtes habituellement suffit pour la plupart des foyers. Le WiFi est souvent 30 à 50 % plus lent qu'une connexion filaire, alors testez dans les pièces que vous utilisez le plus." },
    { q: "Quel est un bon ping pour jouer en ligne ?", a: "Moins de 20 ms est excellent, de 20 à 50 ms c'est bien, de 50 à 100 ms ça passe pour les jeux occasionnels, et au-delà de 100 ms vous sentirez du lag." },
    { q: "Quel débit faut-il pour jouer en ligne ?", a: "25 Mbps suffit pour jouer en ligne ; 50 à 100 Mbps rend les téléchargements et mises à jour de jeux rapides. Un ping bas et stable compte plus que le débit brut." },
    { q: "De combien de Mbps ai-je besoin ?", a: "Additionnez ce que votre foyer fait en même temps : environ 25 Mbps par flux 4K, 5 à 8 par flux HD, 4 par appel vidéo, plus 25 % de marge. La plupart des familles ont besoin de 50 à 200 Mbps." },
  ],
};
// TRANSLATIONS:es
const es: GuideQuickMessages = {
  toc: "¿Mi velocidad es buena?",
  eyebrow: "Respuestas rápidas",
  title: "¿Mi velocidad de internet es buena?",
  intro: "Escribe tu velocidad de descarga para obtener una respuesta al instante, o busca tu velocidad más abajo.",
  inputLabel: "Tu velocidad de descarga",
  check: "Comprobar",
  question: "¿{n} Mbps es buena velocidad?",
  verdict: "Veredicto",
  testCta: "Medir mi velocidad",
  speeds: [
    { mbps: 5, a: "Solo para un uso ligero. 5 Mbps alcanza para correo, navegar y un video en SD para una persona, pero el video HD, las videollamadas y varios dispositivos tendrán problemas." },
    { mbps: 10, a: "Es lo básico. 10 Mbps basta para que una persona navegue, escuche música y vea un stream en HD, pero es lento para 4K, descargas grandes o un hogar con mucho uso." },
    { mbps: 25, a: "Sí, para 1 o 2 personas. 25 Mbps permite streaming en HD, videollamadas y navegación al mismo tiempo, o un solo stream en 4K." },
    { mbps: 50, a: "Sí. 50 Mbps es buena velocidad para un hogar pequeño: dos streams en HD o uno en 4K, videollamadas y juegos en línea sin cortes." },
    { mbps: 100, a: "Sí, 100 Mbps es rápido para la mayoría de los hogares. Soporta sin problema varios streams en 4K, juegos y teletrabajo para una familia de 3 o 4 personas." },
    { mbps: 200, a: "Muy buena. 200 Mbps soporta un hogar de 4 a 6 personas con varias teles 4K, juegos, copias de seguridad en la nube y descargas de juegos rápidas." },
    { mbps: 300, a: "Sí, es rápido. 300 Mbps es ideal para hogares grandes y usuarios intensivos: muchos streams en 4K a la vez y descargas grandes en minutos." },
    { mbps: 500, a: "Muy rápido. 500 Mbps es más de lo que necesita la mayoría de los hogares; es ideal para creadores de contenido, familias numerosas y descargar juegos enormes rápidamente." },
    { mbps: 1000, a: "Es el nivel más alto para un hogar. La fibra de 1 Gbps descarga un juego de 100 GB en unos 15 minutos; solo notarás la diferencia con muchos usuarios o archivos muy pesados." },
  ],
  more: [
    { q: "¿Cuál es una buena velocidad de WiFi?", a: "Por WiFi, entre 50 y 100 Mbps en el lugar donde sueles estar es buena velocidad para la mayoría de los hogares. El WiFi suele ser entre un 30 y un 50 % más lento que una conexión por cable, así que haz la prueba en las habitaciones que más usas." },
    { q: "¿Cuál es un buen ping para jugar?", a: "Menos de 20 ms es excelente, de 20 a 50 ms es bueno, de 50 a 100 ms está bien para juegos casuales y por encima de 100 ms notarás lag." },
    { q: "¿Qué velocidad de descarga necesito para jugar?", a: "25 Mbps basta para jugar en línea; con 50 a 100 Mbps las descargas y actualizaciones de juegos son rápidas. Un ping bajo y estable importa más que la velocidad bruta." },
    { q: "¿Cuántos Mbps necesito?", a: "Suma lo que se hace en tu hogar al mismo tiempo: unos 25 Mbps por stream en 4K, de 5 a 8 por stream en HD, 4 por videollamada, más un 25 % de margen. La mayoría de las familias necesitan entre 50 y 200 Mbps." },
  ],
};
// TRANSLATIONS:ar
const ar: GuideQuickMessages = {
  toc: "هل سرعتي جيدة؟",
  eyebrow: "إجابات سريعة",
  title: "هل سرعة الإنترنت لديك جيدة؟",
  intro: "اكتب سرعة التنزيل لديك لتحصل على إجابة فورية، أو ابحث عن سرعتك في القائمة أدناه.",
  inputLabel: "سرعة التنزيل لديك",
  check: "تحقق",
  question: "هل سرعة {n} ميجابت جيدة؟",
  verdict: "الحكم",
  testCta: "اختبر سرعتي",
  speeds: [
    { mbps: 5, a: "للاستخدام الخفيف فقط. سرعة 5 ميجابت تكفي للبريد الإلكتروني والتصفح وفيديو واحد بجودة SD لشخص واحد، لكن فيديو HD ومكالمات الفيديو وتعدد الأجهزة ستواجه صعوبة." },
    { mbps: 10, a: "سرعة أساسية. 10 ميجابت تكفي لشخص واحد للتصفح والموسيقى ومشاهدة بث واحد بجودة HD، لكنها بطيئة على 4K والتنزيلات الكبيرة والمنازل المزدحمة." },
    { mbps: 25, a: "نعم، لشخص أو شخصين. سرعة 25 ميجابت تتيح بث HD ومكالمات الفيديو والتصفح في الوقت نفسه، أو بثًا واحدًا بجودة 4K وحده." },
    { mbps: 50, a: "نعم. سرعة 50 ميجابت جيدة لمنزل صغير: بثّان بجودة HD أو بث واحد بجودة 4K، مع مكالمات الفيديو والألعاب عبر الإنترنت دون تقطيع." },
    { mbps: 100, a: "نعم، سرعة 100 ميجابت سريعة لمعظم المنازل. تشغّل بسهولة عدة بثوث بجودة 4K والألعاب ومكالمات العمل من المنزل لعائلة من 3 أو 4 أفراد." },
    { mbps: 200, a: "جيدة جدًا. سرعة 200 ميجابت تناسب منزلًا مزدحمًا من 4 إلى 6 أفراد مع عدة شاشات 4K والألعاب والنسخ الاحتياطي السحابي وتنزيل الألعاب بسرعة." },
    { mbps: 300, a: "نعم، إنها سريعة. سرعة 300 ميجابت تناسب العائلات الكبيرة والمستخدمين المكثفين: عدة بثوث بجودة 4K في وقت واحد وتنزيلات كبيرة خلال دقائق." },
    { mbps: 500, a: "سريعة جدًا. سرعة 500 ميجابت تفوق حاجة معظم المنازل؛ وهي ممتازة لصنّاع المحتوى والعائلات الكبيرة وتنزيل الألعاب الضخمة بسرعة." },
    { mbps: 1000, a: "إنها أعلى فئة للمنازل. ألياف 1 جيجابت تنزّل لعبة بحجم 100 جيجابايت في نحو 15 دقيقة؛ ولن تشعر بالفرق إلا مع عدد كبير من المستخدمين أو ملفات ضخمة." },
  ],
  more: [
    { q: "ما هي سرعة الواي فاي الجيدة؟", a: "على الواي فاي، سرعة من 50 إلى 100 ميجابت في المكان الذي تجلس فيه عادة جيدة لمعظم المنازل. غالبًا ما يكون الواي فاي أبطأ بنسبة 30 إلى 50% من الاتصال السلكي، لذا اختبر السرعة في الغرف التي تستخدمها أكثر." },
    { q: "ما هو البينغ الجيد للألعاب؟", a: "أقل من 20 ms ممتاز، ومن 20 إلى 50 ms جيد، ومن 50 إلى 100 ms مقبول للألعاب الخفيفة، وفوق 100 ms ستلاحظ تأخيرًا (لاغ)." },
    { q: "ما هي سرعة التنزيل الجيدة للألعاب؟", a: "سرعة 25 ميجابت تكفي للعب عبر الإنترنت؛ ومن 50 إلى 100 ميجابت تصبح تنزيلات الألعاب وتحديثاتها سريعة. البينغ المنخفض والمستقر أهم من السرعة وحدها." },
    { q: "كم ميجابت أحتاج؟", a: "اجمع ما يفعله أفراد منزلك في الوقت نفسه: نحو 25 ميجابت لكل بث بجودة 4K، ومن 5 إلى 8 لكل بث بجودة HD، و4 لكل مكالمة فيديو، مع هامش إضافي بنسبة 25%. تحتاج معظم العائلات إلى سرعة بين 50 و200 ميجابت." },
  ],
};
// TRANSLATIONS:ru
const ru: GuideQuickMessages = {
  toc: "Хорошая ли у меня скорость?",
  eyebrow: "Быстрые ответы",
  title: "Хорошая ли у вас скорость интернета?",
  intro: "Введите скорость загрузки, чтобы сразу получить ответ, или найдите свою скорость ниже.",
  inputLabel: "Ваша скорость загрузки",
  check: "Проверить",
  question: "{n} Мбит/с это хорошо?",
  verdict: "Вердикт",
  testCta: "Проверить скорость",
  speeds: [
    { mbps: 5, a: "Только для простых задач. 5 Мбит/с хватит одному человеку на почту, сайты и одно видео в SD, но HD-видео, видеозвонки и несколько устройств будут тормозить." },
    { mbps: 10, a: "Это базовый уровень. 10 Мбит/с хватит одному человеку для сайтов, музыки и одного HD-видео, но для 4K, больших загрузок или большой семьи этого мало." },
    { mbps: 25, a: "Да, для 1 или 2 человек. 25 Мбит/с тянут HD-видео, видеозвонки и интернет одновременно или одно видео в 4K." },
    { mbps: 50, a: "Да. 50 Мбит/с хорошо подходят небольшой семье: два HD-видео или одно 4K, видеозвонки и онлайн-игры без подвисаний." },
    { mbps: 100, a: "Да, 100 Мбит/с это быстро для большинства домов. Этого с запасом хватит на несколько 4K-видео, игры и удаленную работу для семьи из 3 или 4 человек." },
    { mbps: 200, a: "Очень хорошо. 200 Мбит/с справятся с семьей из 4-6 человек: несколько 4K-телевизоров, игры, облачные бэкапы и быстрая загрузка игр." },
    { mbps: 300, a: "Да, это быстро. 300 Мбит/с подходят большим семьям и активным пользователям: много 4K-видео одновременно и большие файлы за считаные минуты." },
    { mbps: 500, a: "Очень быстро. 500 Мбит/с больше, чем нужно большинству домов; отлично для авторов контента, больших семей и быстрой загрузки огромных игр." },
    { mbps: 1000, a: "Это максимальный тариф для дома. Гигабитное оптоволокно скачивает игру на 100 ГБ примерно за 15 минут; разницу вы почувствуете только при большом числе пользователей или огромных файлах." },
  ],
  more: [
    { q: "Какая скорость WiFi считается хорошей?", a: "По WiFi скорость от 50 до 100 Мбит/с там, где вы обычно находитесь, хороша для большинства домов. WiFi часто на 30-50% медленнее проводного подключения, поэтому проверяйте скорость в комнатах, где вы бываете чаще всего." },
    { q: "Какой пинг хороший для игр?", a: "Меньше 20 мс отлично, от 20 до 50 мс хорошо, от 50 до 100 мс подойдет для казуальных игр, а выше 100 мс вы заметите лаги." },
    { q: "Какая скорость загрузки нужна для игр?", a: "25 Мбит/с хватит для онлайн-игр; при скорости от 50 до 100 Мбит/с игры и обновления скачиваются быстро. Низкий и стабильный пинг важнее, чем сама скорость." },
    { q: "Сколько Мбит/с мне нужно?", a: "Сложите, что ваша семья делает одновременно: около 25 Мбит/с на каждое 4K-видео, от 5 до 8 на HD-видео, 4 на видеозвонок, плюс 25% запаса. Большинству семей нужно от 50 до 200 Мбит/с." },
  ],
};

// TRANSLATIONS:de
const de: GuideQuickMessages = {
  toc: "Ist meine Geschwindigkeit gut?",
  eyebrow: "Schnelle Antworten",
  title: "Ist meine Internetgeschwindigkeit gut?",
  intro: "Geben Sie Ihre Download-Geschwindigkeit ein und erhalten Sie sofort eine Antwort – oder finden Sie Ihren Wert unten.",
  inputLabel: "Ihre Download-Geschwindigkeit",
  check: "Prüfen",
  question: "Sind {n} Mbit/s gut?",
  verdict: "Fazit",
  testCta: "Geschwindigkeit testen",
  speeds: [
    { mbps: 5, a: "Nur für leichte Nutzung. 5 Mbit/s reichen für E-Mails, Surfen und ein SD-Video für eine Person, aber HD-Videos, Videoanrufe und mehrere Geräte stoßen schnell an Grenzen." },
    { mbps: 10, a: "Das ist die Grundversorgung. 10 Mbit/s reichen für eine Person zum Surfen, Musikhören und für einen HD-Stream, sind aber zu langsam für 4K, große Downloads oder einen vollen Haushalt." },
    { mbps: 25, a: "Ja, für 1 bis 2 Personen. 25 Mbit/s schaffen HD-Streaming, Videoanrufe und Surfen gleichzeitig oder einen einzelnen 4K-Stream." },
    { mbps: 50, a: "Ja. 50 Mbit/s sind gut für einen kleinen Haushalt: zwei HD-Streams oder ein 4K-Stream, Videoanrufe und Online-Gaming ohne Puffern." },
    { mbps: 100, a: "Ja, 100 Mbit/s sind für die meisten Haushalte schnell. Damit laufen mehrere 4K-Streams, Gaming und Homeoffice-Anrufe für eine Familie mit 3 bis 4 Personen problemlos." },
    { mbps: 200, a: "Sehr gut. 200 Mbit/s reichen für einen vollen Haushalt mit 4 bis 6 Personen, mehreren 4K-Fernsehern, Gaming, Cloud-Backups und schnellen Spiele-Downloads." },
    { mbps: 300, a: "Ja, das ist schnell. 300 Mbit/s eignen sich für große Haushalte und Vielnutzer: viele 4K-Streams gleichzeitig und große Downloads in wenigen Minuten." },
    { mbps: 500, a: "Sehr schnell. 500 Mbit/s sind mehr, als die meisten Haushalte brauchen – ideal für Content-Creator, große Familien und das schnelle Herunterladen riesiger Spiele." },
    { mbps: 1000, a: "Das ist die Spitzenklasse für Privathaushalte. Mit Gigabit-Glasfaser laden Sie ein 100-GB-Spiel in etwa 15 Minuten herunter; den Unterschied merken Sie nur bei vielen Nutzern oder sehr großen Dateien." },
  ],
  more: [
    { q: "Was ist eine gute WLAN-Geschwindigkeit?", a: "Im WLAN sind 50 bis 100 Mbit/s an Ihrem üblichen Platz für die meisten Haushalte gut. WLAN ist oft 30 bis 50 % langsamer als eine Kabelverbindung, testen Sie also in den Räumen, die Sie am meisten nutzen." },
    { q: "Welcher Ping ist gut fürs Gaming?", a: "Unter 20 ms ist hervorragend, 20 bis 50 ms gut, 50 bis 100 ms reichen für Gelegenheitsspiele, und über 100 ms bemerken Sie Lag." },
    { q: "Welche Download-Geschwindigkeit ist gut fürs Gaming?", a: "25 Mbit/s reichen zum Online-Spielen; mit 50 bis 100 Mbit/s gehen Spiele-Downloads und Updates schnell. Ein niedriger, stabiler Ping ist wichtiger als die reine Geschwindigkeit." },
    { q: "Wie viel Mbit/s brauche ich?", a: "Zählen Sie zusammen, was Ihr Haushalt gleichzeitig nutzt: etwa 25 Mbit/s pro 4K-Stream, 5 bis 8 pro HD-Stream, 4 pro Videoanruf, plus 25 % Reserve. Die meisten Familien landen zwischen 50 und 200 Mbit/s." },
  ],
};

// TRANSLATIONS:tr
const tr: GuideQuickMessages = {
  toc: "Hızım iyi mi?",
  eyebrow: "Hızlı yanıtlar",
  title: "İnternet hızım iyi mi?",
  intro: "Anında yanıt almak için indirme hızınızı yazın veya hızınızı aşağıda bulun.",
  inputLabel: "İndirme hızınız",
  check: "Kontrol et",
  question: "{n} Mbps iyi mi?",
  verdict: "Sonuç",
  testCta: "Hızımı test et",
  speeds: [
    { mbps: 5, a: "Yalnızca hafif kullanım için. 5 Mbps tek kişi için e-posta, gezinme ve bir SD videoyu kaldırır; ancak HD video, görüntülü aramalar ve birden fazla cihaz zorlanır." },
    { mbps: 10, a: "Temel seviyede. 10 Mbps tek kişinin gezinmesi, müzik dinlemesi ve bir HD yayın için yeterlidir; ancak 4K, büyük indirmeler veya kalabalık bir ev için yavaştır." },
    { mbps: 25, a: "Evet, 1-2 kişi için. 25 Mbps aynı anda HD yayın, görüntülü arama ve gezinmeyi ya da tek başına bir 4K yayını kaldırır." },
    { mbps: 50, a: "Evet. 50 Mbps küçük bir hane için iyidir: iki HD yayın veya bir 4K yayın, görüntülü aramalar ve takılmadan online oyun." },
    { mbps: 100, a: "Evet, 100 Mbps çoğu ev için hızlıdır. 3-4 kişilik bir aile için birden fazla 4K yayını, oyunu ve evden çalışma aramalarını rahatça kaldırır." },
    { mbps: 200, a: "Çok iyi. 200 Mbps; birkaç 4K televizyon, oyun, bulut yedekleme ve hızlı oyun indirmeleriyle 4-6 kişilik kalabalık bir evi rahatça idare eder." },
    { mbps: 300, a: "Evet, hızlı. 300 Mbps büyük haneler ve yoğun kullanıcılar için uygundur: aynı anda çok sayıda 4K yayın ve dakikalar içinde büyük indirmeler." },
    { mbps: 500, a: "Çok hızlı. 500 Mbps çoğu evin ihtiyacından fazladır; içerik üreticileri, kalabalık aileler ve büyük oyunları hızla indirmek için idealdir." },
    { mbps: 1000, a: "Ev kullanımı için en üst seviye. Gigabit fiber ile 100 GB'lık bir oyunu yaklaşık 15 dakikada indirirsiniz; farkı yalnızca çok sayıda kullanıcıda veya çok büyük dosyalarda hissedersiniz." },
  ],
  more: [
    { q: "İyi bir WiFi hızı ne kadardır?", a: "WiFi'de genellikle oturduğunuz yerde 50-100 Mbps çoğu ev için iyidir. WiFi çoğu zaman kablolu bağlantıdan %30-50 daha yavaştır, bu yüzden en çok kullandığınız odalarda test edin." },
    { q: "Oyun için iyi ping kaç olmalı?", a: "20 ms altı mükemmel, 20-50 ms iyi, 50-100 ms sıradan oyunlar için yeterlidir; 100 ms üzerinde gecikmeyi (lag) hissedersiniz." },
    { q: "Oyun için iyi bir indirme hızı ne kadardır?", a: "Online oynamak için 25 Mbps yeterlidir; 50-100 Mbps oyun indirmelerini ve güncellemeleri hızlandırır. Düşük ve stabil ping, ham hızdan daha önemlidir." },
    { q: "Kaç Mbps'ye ihtiyacım var?", a: "Evinizde aynı anda yapılanları toplayın: 4K yayın başına yaklaşık 25 Mbps, HD yayın başına 5-8, görüntülü arama başına 4, üzerine %25 pay. Çoğu aile 50 ile 200 Mbps arasında bir yere denk gelir." },
  ],
};

export const guideQuickMessages: Record<Locale, GuideQuickMessages> = { en, fr, es, de, tr, ar, ru };
