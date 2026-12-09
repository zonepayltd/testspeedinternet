import type { Locale } from "../config";

// Android app: download page (/app) + the Android-only "Get the app" banner.
const en = {
  meta: {
    title: "Speed Test App for Android: Free Internet Speed Test",
    description: "Download the free TestSpeedInternet app for Android. Test download, upload, ping and jitter in seconds, keep your test history and check your IP. No sign-up, no clutter.",
    keywords: ["speed test app android", "internet speed test app", "wifi speed test app", "speed test apk", "free speed test app", "ping test app android"],
  },
  hero: {
    eyebrow: "Free Android app",
    title: "Your internet speed test,",
    highlight: "now in your pocket",
    subtitle: "A fast, native Android app: test download, upload, ping and jitter in seconds, keep every result in your history and check your IP anywhere.",
    download: "Download for Android",
    meta: "Version {v} · about {size} MB · Android {min} or newer",
    web: "Or test in your browser",
    free: "Free, no account needed",
  },
  phone: { status: "Testing download", unit: "Mbps", download: "Download", upload: "Upload", ping: "Ping", server: "Nearest server" },
  features: {
    title: "Everything you love about the website, built for your phone",
    intro: "Designed as a real Android app, not a website in a box: smooth, quick to open and light on battery.",
    items: [
      { title: "Fast, accurate test", desc: "Download, upload, ping and jitter measured with several parallel connections, like the web test." },
      { title: "Test history", desc: "Every result is saved on your phone, so you can compare WiFi rooms, times of day and providers." },
      { title: "IP and network tools", desc: "See your public IP, provider and location in one tap." },
      { title: "No sign-up", desc: "Open and test. No account, no email, no personal data collected." },
      { title: "Guides and tips", desc: "Read our articles on WiFi, gaming ping and buffering right in the app." },
      { title: "5 languages", desc: "English, French, Spanish, Arabic and Russian, following your phone's language." },
    ],
  },
  install: {
    title: "How to install the app",
    intro: "The app is installed directly from our website as an APK file. It takes less than a minute.",
    steps: [
      { title: "Download the APK", desc: "Tap \"Download for Android\" on your phone. The file is about {size} MB." },
      { title: "Open the file", desc: "Tap the downloaded file in your notifications or in the Downloads folder." },
      { title: "Allow the install", desc: "If Android asks, allow your browser to install apps (Settings, then \"Install unknown apps\"). You only do this once." },
      { title: "Open and test", desc: "Tap Install, then Open. Press Start to run your first speed test." },
    ],
    note: "Updates: the app tells you when a new version is available, and you install it the same way.",
  },
  faq: {
    title: "Android app FAQ",
    items: [
      { q: "Is the TestSpeedInternet app free?", a: "Yes. The app is completely free to download and use, with no subscription and no account." },
      { q: "Is it safe to install an APK from your website?", a: "Yes. The APK is built and signed by TestSpeedInternet and served only from testspeedinternet.com. Android checks the signature on install and on every update." },
      { q: "Which phones does the app support?", a: "Any phone or tablet running Android 7.0 or newer." },
      { q: "Does the app collect personal data?", a: "No. We only count anonymous usage, such as app opens and completed tests, to improve the app. No name, email or contacts are collected." },
      { q: "Is the app result the same as the website?", a: "Yes. The app uses the same test servers and method as the website, so results are directly comparable." },
    ],
  },
  cta: { title: "Ready to test on the go?", text: "Get the free app and check your speed anywhere in seconds." },
  banner: { title: "TestSpeedInternet for Android", text: "Faster tests, history and more. Free.", get: "Get", close: "Close" },
};
export type AppPageMessages = typeof en;

const fr: AppPageMessages = {
  meta: {
    title: "Application test de débit Android : test de vitesse gratuit",
    description: "Téléchargez l'application gratuite TestSpeedInternet pour Android. Mesurez débit descendant, montant, ping et gigue en quelques secondes, gardez votre historique et vérifiez votre IP.",
    keywords: ["application test de débit android", "test de vitesse internet application", "test wifi application", "speed test apk", "application speedtest gratuite"],
  },
  hero: {
    eyebrow: "Application Android gratuite",
    title: "Votre test de débit,",
    highlight: "maintenant dans votre poche",
    subtitle: "Une vraie application Android, rapide : mesurez débit descendant, montant, ping et gigue en quelques secondes, gardez chaque résultat et vérifiez votre IP partout.",
    download: "Télécharger pour Android",
    meta: "Version {v} · environ {size} Mo · Android {min} ou plus récent",
    web: "Ou testez dans votre navigateur",
    free: "Gratuit, sans compte",
  },
  phone: { status: "Test du débit descendant", unit: "Mbps", download: "Descendant", upload: "Montant", ping: "Ping", server: "Serveur le plus proche" },
  features: {
    title: "Tout ce que vous aimez sur le site, pensé pour votre téléphone",
    intro: "Une vraie application Android, pas un site dans une boîte : fluide, rapide à ouvrir et légère pour la batterie.",
    items: [
      { title: "Test rapide et précis", desc: "Débit descendant, montant, ping et gigue mesurés avec plusieurs connexions en parallèle, comme le test web." },
      { title: "Historique des tests", desc: "Chaque résultat est enregistré sur votre téléphone pour comparer les pièces, les heures et les fournisseurs." },
      { title: "Outils IP et réseau", desc: "Votre IP publique, votre fournisseur et votre position en un geste." },
      { title: "Sans inscription", desc: "Ouvrez et testez. Pas de compte, pas d'e-mail, aucune donnée personnelle collectée." },
      { title: "Guides et conseils", desc: "Lisez nos articles sur le Wi-Fi, le ping en jeu et la mise en mémoire tampon dans l'application." },
      { title: "5 langues", desc: "Anglais, français, espagnol, arabe et russe, selon la langue de votre téléphone." },
    ],
  },
  install: {
    title: "Comment installer l'application",
    intro: "L'application s'installe directement depuis notre site sous forme de fichier APK. Cela prend moins d'une minute.",
    steps: [
      { title: "Téléchargez l'APK", desc: "Touchez « Télécharger pour Android » sur votre téléphone. Le fichier fait environ {size} Mo." },
      { title: "Ouvrez le fichier", desc: "Touchez le fichier téléchargé dans vos notifications ou dans le dossier Téléchargements." },
      { title: "Autorisez l'installation", desc: "Si Android le demande, autorisez votre navigateur à installer des applications (Paramètres, puis « Installer des applis inconnues »). Une seule fois suffit." },
      { title: "Ouvrez et testez", desc: "Touchez Installer, puis Ouvrir. Appuyez sur Démarrer pour lancer votre premier test." },
    ],
    note: "Mises à jour : l'application vous prévient quand une nouvelle version est disponible, et vous l'installez de la même façon.",
  },
  faq: {
    title: "FAQ de l'application Android",
    items: [
      { q: "L'application TestSpeedInternet est-elle gratuite ?", a: "Oui. L'application est entièrement gratuite, sans abonnement et sans compte." },
      { q: "Est-ce sûr d'installer un APK depuis votre site ?", a: "Oui. L'APK est créé et signé par TestSpeedInternet et distribué uniquement depuis testspeedinternet.com. Android vérifie la signature à l'installation et à chaque mise à jour." },
      { q: "Quels téléphones sont compatibles ?", a: "Tout téléphone ou tablette sous Android 7.0 ou plus récent." },
      { q: "L'application collecte-t-elle des données personnelles ?", a: "Non. Nous comptons seulement l'utilisation anonyme, comme les ouvertures et les tests terminés, pour améliorer l'application. Aucun nom, e-mail ni contact n'est collecté." },
      { q: "Le résultat est-il le même que sur le site ?", a: "Oui. L'application utilise les mêmes serveurs et la même méthode que le site, les résultats sont donc comparables." },
    ],
  },
  cta: { title: "Prêt à tester partout ?", text: "Installez l'application gratuite et vérifiez votre débit en quelques secondes." },
  banner: { title: "TestSpeedInternet pour Android", text: "Tests plus rapides, historique et plus. Gratuit.", get: "Obtenir", close: "Fermer" },
};

const es: AppPageMessages = {
  meta: {
    title: "App de test de velocidad para Android: prueba gratis tu internet",
    description: "Descarga gratis la app TestSpeedInternet para Android. Mide descarga, subida, ping y jitter en segundos, guarda tu historial y consulta tu IP. Sin registro.",
    keywords: ["app test de velocidad android", "app para medir velocidad de internet", "test wifi app", "speed test apk", "app speedtest gratis"],
  },
  hero: {
    eyebrow: "App gratis para Android",
    title: "Tu test de velocidad,",
    highlight: "ahora en tu bolsillo",
    subtitle: "Una app Android nativa y rápida: mide descarga, subida, ping y jitter en segundos, guarda cada resultado en tu historial y consulta tu IP en cualquier lugar.",
    download: "Descargar para Android",
    meta: "Versión {v} · unos {size} MB · Android {min} o superior",
    web: "O haz el test en tu navegador",
    free: "Gratis, sin cuenta",
  },
  phone: { status: "Midiendo descarga", unit: "Mbps", download: "Descarga", upload: "Subida", ping: "Ping", server: "Servidor más cercano" },
  features: {
    title: "Todo lo que te gusta de la web, pensado para tu móvil",
    intro: "Una app Android de verdad, no una web dentro de una caja: fluida, rápida al abrir y ligera con la batería.",
    items: [
      { title: "Test rápido y preciso", desc: "Descarga, subida, ping y jitter medidos con varias conexiones en paralelo, como el test web." },
      { title: "Historial de tests", desc: "Cada resultado se guarda en tu móvil para comparar habitaciones, horas del día y proveedores." },
      { title: "Herramientas de IP y red", desc: "Tu IP pública, proveedor y ubicación con un toque." },
      { title: "Sin registro", desc: "Abre y mide. Sin cuenta, sin correo y sin recopilar datos personales." },
      { title: "Guías y consejos", desc: "Lee nuestros artículos sobre WiFi, ping para juegos y buffering dentro de la app." },
      { title: "5 idiomas", desc: "Inglés, francés, español, árabe y ruso, según el idioma de tu móvil." },
    ],
  },
  install: {
    title: "Cómo instalar la app",
    intro: "La app se instala directamente desde nuestra web como archivo APK. Tarda menos de un minuto.",
    steps: [
      { title: "Descarga el APK", desc: "Toca «Descargar para Android» en tu móvil. El archivo pesa unos {size} MB." },
      { title: "Abre el archivo", desc: "Toca el archivo descargado en las notificaciones o en la carpeta Descargas." },
      { title: "Permite la instalación", desc: "Si Android lo pide, permite que tu navegador instale apps (Ajustes y luego «Instalar apps desconocidas»). Solo se hace una vez." },
      { title: "Abre y mide", desc: "Toca Instalar y luego Abrir. Pulsa Empezar para tu primer test de velocidad." },
    ],
    note: "Actualizaciones: la app te avisa cuando hay una versión nueva y se instala de la misma forma.",
  },
  faq: {
    title: "Preguntas frecuentes de la app Android",
    items: [
      { q: "¿La app TestSpeedInternet es gratis?", a: "Sí. La app es totalmente gratis, sin suscripción y sin cuenta." },
      { q: "¿Es seguro instalar un APK desde vuestra web?", a: "Sí. El APK lo crea y firma TestSpeedInternet y solo se distribuye desde testspeedinternet.com. Android comprueba la firma al instalar y en cada actualización." },
      { q: "¿Qué móviles son compatibles?", a: "Cualquier móvil o tablet con Android 7.0 o superior." },
      { q: "¿La app recopila datos personales?", a: "No. Solo contamos el uso anónimo, como aperturas y tests completados, para mejorar la app. No se recopila nombre, correo ni contactos." },
      { q: "¿El resultado es igual que en la web?", a: "Sí. La app usa los mismos servidores y el mismo método que la web, así que los resultados son comparables." },
    ],
  },
  cta: { title: "¿Listo para medir en cualquier lugar?", text: "Consigue la app gratis y comprueba tu velocidad en segundos." },
  banner: { title: "TestSpeedInternet para Android", text: "Tests más rápidos, historial y más. Gratis.", get: "Obtener", close: "Cerrar" },
};

const ar: AppPageMessages = {
  meta: {
    title: "تطبيق اختبار سرعة الإنترنت لأندرويد مجانًا",
    description: "حمّل تطبيق TestSpeedInternet المجاني لأندرويد. اختبر سرعة التنزيل والرفع والبنج والتذبذب في ثوانٍ، واحتفظ بسجل اختباراتك وتحقق من عنوان IP. بدون تسجيل.",
    keywords: ["تطبيق اختبار سرعة الانترنت", "تطبيق قياس سرعة النت للاندرويد", "تطبيق اختبار سرعة الواي فاي", "speed test apk", "تطبيق سبيد تست مجاني"],
  },
  hero: {
    eyebrow: "تطبيق أندرويد مجاني",
    title: "اختبار سرعة الإنترنت،",
    highlight: "الآن في جيبك",
    subtitle: "تطبيق أندرويد أصلي وسريع: اختبر التنزيل والرفع والبنج والتذبذب في ثوانٍ، واحفظ كل نتيجة في سجلك وتحقق من عنوان IP أينما كنت.",
    download: "تنزيل لأندرويد",
    meta: "الإصدار {v} · حوالي {size} ميجابايت · أندرويد {min} أو أحدث",
    web: "أو اختبر في المتصفح",
    free: "مجاني، بدون حساب",
  },
  phone: { status: "جارٍ اختبار التنزيل", unit: "Mbps", download: "التنزيل", upload: "الرفع", ping: "البنج", server: "أقرب خادم" },
  features: {
    title: "كل ما تحبه في الموقع، مصمم لهاتفك",
    intro: "تطبيق أندرويد حقيقي وليس موقعًا داخل إطار: سلس وسريع الفتح وخفيف على البطارية.",
    items: [
      { title: "اختبار سريع ودقيق", desc: "قياس التنزيل والرفع والبنج والتذبذب عبر عدة اتصالات متوازية، مثل اختبار الموقع." },
      { title: "سجل الاختبارات", desc: "تُحفظ كل نتيجة على هاتفك لتقارن بين الغرف وأوقات اليوم والمزودين." },
      { title: "أدوات IP والشبكة", desc: "عنوان IP العام ومزود الخدمة والموقع بلمسة واحدة." },
      { title: "بدون تسجيل", desc: "افتح واختبر. لا حساب ولا بريد إلكتروني ولا جمع لبيانات شخصية." },
      { title: "أدلة ونصائح", desc: "اقرأ مقالاتنا عن الواي فاي والبنج في الألعاب والتقطيع داخل التطبيق." },
      { title: "5 لغات", desc: "الإنجليزية والفرنسية والإسبانية والعربية والروسية، حسب لغة هاتفك." },
    ],
  },
  install: {
    title: "كيفية تثبيت التطبيق",
    intro: "يُثبت التطبيق مباشرة من موقعنا كملف APK. يستغرق الأمر أقل من دقيقة.",
    steps: [
      { title: "نزّل ملف APK", desc: "اضغط \"تنزيل لأندرويد\" من هاتفك. حجم الملف حوالي {size} ميجابايت." },
      { title: "افتح الملف", desc: "اضغط على الملف الذي تم تنزيله من الإشعارات أو من مجلد التنزيلات." },
      { title: "اسمح بالتثبيت", desc: "إذا طلب أندرويد ذلك، اسمح للمتصفح بتثبيت التطبيقات (الإعدادات ثم \"تثبيت التطبيقات غير المعروفة\"). تفعل ذلك مرة واحدة فقط." },
      { title: "افتح واختبر", desc: "اضغط تثبيت ثم فتح. اضغط ابدأ لإجراء أول اختبار سرعة." },
    ],
    note: "التحديثات: يخبرك التطبيق عند توفر إصدار جديد، وتثبته بالطريقة نفسها.",
  },
  faq: {
    title: "الأسئلة الشائعة عن تطبيق أندرويد",
    items: [
      { q: "هل تطبيق TestSpeedInternet مجاني؟", a: "نعم. التطبيق مجاني بالكامل، بدون اشتراك وبدون حساب." },
      { q: "هل تثبيت ملف APK من موقعكم آمن؟", a: "نعم. ملف APK مبني وموقّع من TestSpeedInternet ويُوزّع فقط من testspeedinternet.com. يتحقق أندرويد من التوقيع عند التثبيت وعند كل تحديث." },
      { q: "ما الهواتف المدعومة؟", a: "أي هاتف أو جهاز لوحي يعمل بنظام أندرويد 7.0 أو أحدث." },
      { q: "هل يجمع التطبيق بيانات شخصية؟", a: "لا. نحسب فقط الاستخدام المجهول، مثل مرات الفتح والاختبارات المكتملة، لتحسين التطبيق. لا نجمع اسمًا أو بريدًا أو جهات اتصال." },
      { q: "هل نتيجة التطبيق مثل نتيجة الموقع؟", a: "نعم. يستخدم التطبيق الخوادم والطريقة نفسها التي يستخدمها الموقع، لذا النتائج قابلة للمقارنة." },
    ],
  },
  cta: { title: "مستعد للاختبار أينما كنت؟", text: "احصل على التطبيق المجاني وتحقق من سرعتك في ثوانٍ." },
  banner: { title: "TestSpeedInternet لأندرويد", text: "اختبارات أسرع وسجل والمزيد. مجانًا.", get: "تثبيت", close: "إغلاق" },
};

const ru: AppPageMessages = {
  meta: {
    title: "Приложение для проверки скорости интернета на Android бесплатно",
    description: "Скачайте бесплатное приложение TestSpeedInternet для Android. Проверяйте скорость загрузки, отдачи, пинг и джиттер за секунды, храните историю тестов и узнавайте свой IP. Без регистрации.",
    keywords: ["приложение проверка скорости интернета android", "спидтест приложение", "тест скорости wifi приложение", "speed test apk", "бесплатный спидтест на телефон"],
  },
  hero: {
    eyebrow: "Бесплатное приложение для Android",
    title: "Проверка скорости интернета,",
    highlight: "теперь в вашем кармане",
    subtitle: "Быстрое нативное приложение для Android: загрузка, отдача, пинг и джиттер за секунды, история всех результатов и ваш IP в любом месте.",
    download: "Скачать для Android",
    meta: "Версия {v} · около {size} МБ · Android {min} или новее",
    web: "Или проверьте в браузере",
    free: "Бесплатно, без аккаунта",
  },
  phone: { status: "Проверка загрузки", unit: "Мбит/с", download: "Загрузка", upload: "Отдача", ping: "Пинг", server: "Ближайший сервер" },
  features: {
    title: "Всё, что вам нравится на сайте, теперь в телефоне",
    intro: "Настоящее приложение для Android, а не сайт в обёртке: плавное, быстро открывается и бережёт батарею.",
    items: [
      { title: "Быстрый и точный тест", desc: "Загрузка, отдача, пинг и джиттер через несколько параллельных соединений, как в веб-тесте." },
      { title: "История тестов", desc: "Каждый результат сохраняется на телефоне: сравнивайте комнаты, время суток и провайдеров." },
      { title: "Инструменты IP и сети", desc: "Ваш внешний IP, провайдер и местоположение в одно касание." },
      { title: "Без регистрации", desc: "Открыли и проверили. Без аккаунта, почты и сбора личных данных." },
      { title: "Статьи и советы", desc: "Читайте наши статьи о Wi-Fi, пинге в играх и буферизации прямо в приложении." },
      { title: "5 языков", desc: "Английский, французский, испанский, арабский и русский, по языку телефона." },
    ],
  },
  install: {
    title: "Как установить приложение",
    intro: "Приложение устанавливается прямо с нашего сайта в виде APK-файла. Это занимает меньше минуты.",
    steps: [
      { title: "Скачайте APK", desc: "Нажмите «Скачать для Android» на телефоне. Размер файла около {size} МБ." },
      { title: "Откройте файл", desc: "Нажмите на скачанный файл в уведомлениях или в папке «Загрузки»." },
      { title: "Разрешите установку", desc: "Если Android попросит, разрешите браузеру устанавливать приложения (Настройки, затем «Установка неизвестных приложений»). Это нужно сделать один раз." },
      { title: "Откройте и проверьте", desc: "Нажмите «Установить», затем «Открыть». Нажмите «Старт» для первого теста." },
    ],
    note: "Обновления: приложение сообщит о новой версии, и вы установите её так же.",
  },
  faq: {
    title: "Вопросы о приложении для Android",
    items: [
      { q: "Приложение TestSpeedInternet бесплатное?", a: "Да. Приложение полностью бесплатное, без подписки и без аккаунта." },
      { q: "Безопасно ли устанавливать APK с вашего сайта?", a: "Да. APK собран и подписан TestSpeedInternet и распространяется только с testspeedinternet.com. Android проверяет подпись при установке и каждом обновлении." },
      { q: "Какие телефоны поддерживаются?", a: "Любой телефон или планшет на Android 7.0 или новее." },
      { q: "Собирает ли приложение личные данные?", a: "Нет. Мы считаем только анонимное использование, например запуски и завершённые тесты, чтобы улучшать приложение. Имя, почта и контакты не собираются." },
      { q: "Результат в приложении такой же, как на сайте?", a: "Да. Приложение использует те же серверы и тот же метод, что и сайт, поэтому результаты сопоставимы." },
    ],
  },
  cta: { title: "Готовы проверять скорость где угодно?", text: "Установите бесплатное приложение и узнайте скорость за секунды." },
  banner: { title: "TestSpeedInternet для Android", text: "Быстрые тесты, история и многое другое. Бесплатно.", get: "Скачать", close: "Закрыть" },
};

export const appPageMessages: Record<Locale, AppPageMessages> = { en, fr, es, ar, ru };
