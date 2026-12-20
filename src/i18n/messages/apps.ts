import type { Locale } from "../config";

// Apps hub (/app), Windows app landing page (/app/windows) and the footer "Get our apps" block.
// The Android landing page (/app/android) uses ./app.ts.
const en = {
  hub: {
    meta: {
      title: "Free Speed Test Apps for Android and Windows",
      description: "Download the free TestSpeedInternet apps for Android phones and Windows PCs. The same accurate speed test, history and IP tools as the website, built for each device.",
      keywords: ["speed test app", "internet speed test app", "speed test for pc", "speed test app android", "speed test app windows", "wifi speed test app"],
    },
    crumb: "Apps",
    hero: {
      eyebrow: "Free apps",
      title: "Test your speed on",
      highlight: "every device",
      subtitle: "Get TestSpeedInternet on your Android phone and your Windows PC: the same accurate test as the website, your history and IP tools, one tap or click away.",
    },
    android: { name: "Android", tagline: "For phones and tablets", desc: "A native app: quick to open, light on battery, with your full test history.", meta: "Android {min}+ · about {size} MB", download: "Download APK", more: "See the Android app" },
    windows: { name: "Windows", tagline: "For PCs and laptops", desc: "A desktop app with a Start menu shortcut: test your connection in one click.", meta: "Windows 10 and 11 · about {size} MB", download: "Download for Windows", more: "See the Windows app" },
    why: {
      title: "Why use an app instead of the browser?",
      items: [
        { title: "One tap away", desc: "Open the test from your home screen, desktop or Start menu. No typing, no bookmarks." },
        { title: "Same trusted results", desc: "The apps use the same test servers and method as the website, so every result is comparable." },
        { title: "Your history, everywhere", desc: "Sign in to keep your results together on your phone, PC and the website." },
      ],
    },
    faq: {
      title: "Apps FAQ",
      items: [
        { q: "Are the TestSpeedInternet apps free?", a: "Yes. Both the Android and Windows apps are free, with no subscription and no account required." },
        { q: "Is there an app for iPhone or Mac?", a: "Not yet. On iPhone, iPad and Mac, the website works in any browser with exactly the same test." },
        { q: "Do the apps give the same result as the website?", a: "Yes. They use the same test servers and method, so you can compare results across devices." },
        { q: "Where do I download the apps safely?", a: "Only from testspeedinternet.com. The Android app is a signed APK and the Windows installer comes from our official release page." },
      ],
    },
  },
  windows: {
    meta: {
      title: "Speed Test App for Windows 10 and 11: Free Internet Speed Test",
      description: "Download the free TestSpeedInternet app for Windows 10 and 11. Test download, upload, ping and jitter in one click from your desktop, keep your history and check your IP.",
      keywords: ["speed test app windows", "internet speed test for pc", "speed test windows 11", "speed test windows 10", "wifi speed test pc", "download speed test app pc", "free speed test software"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "Free Windows app",
      title: "Your internet speed test,",
      highlight: "one click from your desktop",
      subtitle: "A desktop app for Windows 10 and 11: test download, upload, ping and jitter in seconds, keep your history and check your IP without opening a browser.",
      download: "Download for Windows",
      meta: "Version {v} · about {size} MB · Windows {min} and 11, 64-bit",
      web: "Or test in your browser",
      free: "Free, no subscription",
    },
    window: { status: "Testing download", download: "Download", upload: "Upload", ping: "Ping", jitter: "Jitter", server: "Nearest server", history: "Recent tests" },
    features: {
      title: "Built for your PC",
      intro: "Everything you use on the website, in a fast desktop app that is always one click away.",
      items: [
        { title: "Desktop and Start menu", desc: "The installer adds shortcuts, so the speed test opens in one click, like any Windows app." },
        { title: "Same accurate test", desc: "Download, upload, ping and jitter measured with several parallel connections, exactly like the website." },
        { title: "Account and history", desc: "Sign in to save every result and compare WiFi, Ethernet, times of day and providers." },
        { title: "IP and network tools", desc: "See your public IP, provider, location and IP risk score in seconds." },
        { title: "Remembers your window", desc: "Size and position are kept between sessions, and links to other sites open in your usual browser." },
        { title: "Update alerts", desc: "The app tells you when a new version is out, so you always have the latest improvements." },
      ],
    },
    requirements: {
      title: "System requirements",
      items: [
        { label: "Operating system", value: "Windows 10 or Windows 11, 64-bit" },
        { label: "Processor", value: "Any 64-bit (x64) PC. Windows 11 on ARM runs it through emulation" },
        { label: "Disk space", value: "About 320 MB after installation" },
        { label: "Administrator rights", value: "Not needed: the app installs for your user only" },
        { label: "Account", value: "Optional, only to keep your history" },
      ],
    },
    install: {
      title: "How to install",
      intro: "It takes less than a minute, with no setup questions.",
      steps: [
        { title: "Download the installer", desc: "Click \"Download for Windows\". The file TestSpeedInternet-Setup.exe is about {size} MB." },
        { title: "Open the file", desc: "Open it from your browser's downloads or your Downloads folder." },
        { title: "Allow it if Windows asks", desc: "If you see \"Windows protected your PC\", click More info, then Run anyway. This shows for new apps that are not yet widely downloaded." },
        { title: "Test in one click", desc: "The app installs and opens by itself. Press GO to run your first test." },
      ],
      note: "To uninstall, open Settings, Apps, Installed apps, then TestSpeedInternet.",
    },
    faq: {
      title: "Windows app FAQ",
      items: [
        { q: "Is the TestSpeedInternet Windows app free?", a: "Yes. The app is completely free, with no subscription, trial or account required." },
        { q: "Why does Windows show \"Windows protected your PC\"?", a: "Microsoft SmartScreen shows this for new apps until they have been downloaded by many people. The installer is built by TestSpeedInternet and served only from our website and our official release page. Click More info, then Run anyway to continue." },
        { q: "Does it work on Windows 10 and Windows 11?", a: "Yes, on 64-bit Windows 10 and Windows 11. Windows 11 PCs with ARM processors run it through Windows' built-in emulation." },
        { q: "Are results the same as on the website?", a: "Yes. The app uses the same test servers and method as the website, so results are directly comparable." },
        { q: "Is there a version for Mac or Linux?", a: "Not yet. On Mac and Linux, the website gives you exactly the same test in any browser." },
        { q: "How do I uninstall the app?", a: "Open Settings, Apps, Installed apps, find TestSpeedInternet and choose Uninstall. Your settings are removed with it." },
      ],
    },
    cta: { title: "Ready to test from your desktop?", text: "Get the free Windows app and check your speed in one click." },
    android: { text: "Also on your phone:", link: "get the Android app" },
  },
  footer: {
    eyebrow: "Get our apps",
    title: "TestSpeedInternet on every device",
    text: "Free apps for your phone and your PC: the same accurate test, your history and IP tools, one tap away.",
    android: { name: "Android", sub: "Phones and tablets", get: "Download" },
    windows: { name: "Windows", sub: "Windows 10 and 11", get: "Download" },
    details: "Details",
    all: "All apps",
  },
};
export type AppsMessages = typeof en;

const fr: AppsMessages = {
  hub: {
    meta: {
      title: "Applications de test de débit gratuites pour Android et Windows",
      description: "Téléchargez les applications gratuites TestSpeedInternet pour téléphones Android et PC Windows. Le même test de débit précis, l’historique et les outils IP que sur le site, conçus pour chaque appareil.",
      keywords: ["application test de débit", "test de vitesse internet application", "test de débit pc", "test de débit android", "test de débit windows", "test wifi application"],
    },
    crumb: "Applications",
    hero: {
      eyebrow: "Applications gratuites",
      title: "Testez votre débit sur",
      highlight: "tous vos appareils",
      subtitle: "Installez TestSpeedInternet sur votre téléphone Android et votre PC Windows : le même test précis que sur le site, votre historique et vos outils IP, à portée de main.",
    },
    android: { name: "Android", tagline: "Pour téléphones et tablettes", desc: "Une application native : rapide à ouvrir, économe en batterie, avec tout votre historique de tests.", meta: "Android {min}+ · environ {size} Mo", download: "Télécharger l’APK", more: "Voir l’application Android" },
    windows: { name: "Windows", tagline: "Pour PC et ordinateurs portables", desc: "Une application de bureau avec raccourci dans le menu Démarrer : testez votre connexion en un clic.", meta: "Windows 10 et 11 · environ {size} Mo", download: "Télécharger pour Windows", more: "Voir l’application Windows" },
    why: {
      title: "Pourquoi utiliser une application plutôt que le navigateur ?",
      items: [
        { title: "À portée de main", desc: "Ouvrez le test depuis l’écran d’accueil, le bureau ou le menu Démarrer. Rien à taper, aucun favori." },
        { title: "Les mêmes résultats fiables", desc: "Les applications utilisent les mêmes serveurs et la même méthode que le site : tous les résultats sont comparables." },
        { title: "Votre historique partout", desc: "Connectez-vous pour retrouver vos résultats sur votre téléphone, votre PC et le site." },
      ],
    },
    faq: {
      title: "FAQ des applications",
      items: [
        { q: "Les applications TestSpeedInternet sont-elles gratuites ?", a: "Oui. Les applications Android et Windows sont gratuites, sans abonnement et sans compte obligatoire." },
        { q: "Existe-t-il une application pour iPhone ou Mac ?", a: "Pas encore. Sur iPhone, iPad et Mac, le site fonctionne dans n’importe quel navigateur avec exactement le même test." },
        { q: "Les applications donnent-elles le même résultat que le site ?", a: "Oui. Elles utilisent les mêmes serveurs et la même méthode : vous pouvez comparer vos résultats d’un appareil à l’autre." },
        { q: "Où télécharger les applications en toute sécurité ?", a: "Uniquement sur testspeedinternet.com. L’application Android est un APK signé et l’installateur Windows provient de notre page de versions officielle." },
      ],
    },
  },
  windows: {
    meta: {
      title: "Application test de débit pour Windows 10 et 11 : gratuite",
      description: "Téléchargez l’application gratuite TestSpeedInternet pour Windows 10 et 11. Testez le téléchargement, l’envoi, le ping et la gigue en un clic depuis votre bureau, gardez votre historique et vérifiez votre IP.",
      keywords: ["test de débit windows", "test de vitesse internet pc", "test de débit windows 11", "test de débit windows 10", "test wifi pc", "logiciel test de débit gratuit"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "Application Windows gratuite",
      title: "Votre test de débit,",
      highlight: "à un clic de votre bureau",
      subtitle: "Une application de bureau pour Windows 10 et 11 : testez le téléchargement, l’envoi, le ping et la gigue en quelques secondes, gardez votre historique et vérifiez votre IP sans ouvrir de navigateur.",
      download: "Télécharger pour Windows",
      meta: "Version {v} · environ {size} Mo · Windows {min} et 11, 64 bits",
      web: "Ou testez dans votre navigateur",
      free: "Gratuit, sans abonnement",
    },
    window: { status: "Test du téléchargement", download: "Réception", upload: "Envoi", ping: "Ping", jitter: "Gigue", server: "Serveur le plus proche", history: "Tests récents" },
    features: {
      title: "Conçue pour votre PC",
      intro: "Tout ce que vous utilisez sur le site, dans une application de bureau rapide, toujours à un clic.",
      items: [
        { title: "Bureau et menu Démarrer", desc: "L’installateur ajoute des raccourcis : le test s’ouvre en un clic, comme toute application Windows." },
        { title: "Le même test précis", desc: "Téléchargement, envoi, ping et gigue mesurés avec plusieurs connexions parallèles, exactement comme sur le site." },
        { title: "Compte et historique", desc: "Connectez-vous pour enregistrer chaque résultat et comparer WiFi, Ethernet, heures de la journée et fournisseurs." },
        { title: "Outils IP et réseau", desc: "Affichez votre IP publique, votre fournisseur, votre localisation et votre score de risque IP en quelques secondes." },
        { title: "Se souvient de votre fenêtre", desc: "Taille et position sont conservées, et les liens vers d’autres sites s’ouvrent dans votre navigateur habituel." },
        { title: "Alertes de mise à jour", desc: "L’application vous prévient quand une nouvelle version sort, pour profiter des dernières améliorations." },
      ],
    },
    requirements: {
      title: "Configuration requise",
      items: [
        { label: "Système d’exploitation", value: "Windows 10 ou Windows 11, 64 bits" },
        { label: "Processeur", value: "Tout PC 64 bits (x64). Windows 11 sur ARM l’exécute par émulation" },
        { label: "Espace disque", value: "Environ 320 Mo après installation" },
        { label: "Droits administrateur", value: "Inutiles : l’application s’installe pour votre utilisateur uniquement" },
        { label: "Compte", value: "Facultatif, seulement pour garder votre historique" },
      ],
    },
    install: {
      title: "Comment installer",
      intro: "Moins d’une minute, sans aucune question de configuration.",
      steps: [
        { title: "Téléchargez l’installateur", desc: "Cliquez sur « Télécharger pour Windows ». Le fichier TestSpeedInternet-Setup.exe fait environ {size} Mo." },
        { title: "Ouvrez le fichier", desc: "Ouvrez-le depuis les téléchargements de votre navigateur ou votre dossier Téléchargements." },
        { title: "Autorisez-le si Windows le demande", desc: "Si « Windows a protégé votre ordinateur » s’affiche, cliquez sur Informations complémentaires, puis Exécuter quand même. Ce message apparaît pour les applications récentes encore peu téléchargées." },
        { title: "Testez en un clic", desc: "L’application s’installe et s’ouvre toute seule. Appuyez sur GO pour lancer votre premier test." },
      ],
      note: "Pour désinstaller : Paramètres, Applications, Applications installées, puis TestSpeedInternet.",
    },
    faq: {
      title: "FAQ de l’application Windows",
      items: [
        { q: "L’application Windows TestSpeedInternet est-elle gratuite ?", a: "Oui. L’application est entièrement gratuite, sans abonnement, sans essai et sans compte obligatoire." },
        { q: "Pourquoi Windows affiche-t-il « Windows a protégé votre ordinateur » ?", a: "Microsoft SmartScreen affiche ce message pour les nouvelles applications tant qu’elles n’ont pas été téléchargées par beaucoup de personnes. L’installateur est créé par TestSpeedInternet et distribué uniquement depuis notre site et notre page de versions officielle. Cliquez sur Informations complémentaires, puis Exécuter quand même." },
        { q: "Fonctionne-t-elle sur Windows 10 et Windows 11 ?", a: "Oui, sur Windows 10 et Windows 11 en 64 bits. Les PC Windows 11 à processeur ARM l’exécutent grâce à l’émulation intégrée de Windows." },
        { q: "Les résultats sont-ils les mêmes que sur le site ?", a: "Oui. L’application utilise les mêmes serveurs et la même méthode que le site : les résultats sont directement comparables." },
        { q: "Existe-t-il une version Mac ou Linux ?", a: "Pas encore. Sur Mac et Linux, le site propose exactement le même test dans n’importe quel navigateur." },
        { q: "Comment désinstaller l’application ?", a: "Ouvrez Paramètres, Applications, Applications installées, trouvez TestSpeedInternet et choisissez Désinstaller. Vos réglages sont supprimés avec elle." },
      ],
    },
    cta: { title: "Prêt à tester depuis votre bureau ?", text: "Installez l’application Windows gratuite et vérifiez votre débit en un clic." },
    android: { text: "Aussi sur votre téléphone :", link: "obtenez l’application Android" },
  },
  footer: {
    eyebrow: "Nos applications",
    title: "TestSpeedInternet sur tous vos appareils",
    text: "Des applications gratuites pour votre téléphone et votre PC : le même test précis, votre historique et vos outils IP, à portée de main.",
    android: { name: "Android", sub: "Téléphones et tablettes", get: "Télécharger" },
    windows: { name: "Windows", sub: "Windows 10 et 11", get: "Télécharger" },
    details: "Détails",
    all: "Toutes les applications",
  },
};

const es: AppsMessages = {
  hub: {
    meta: {
      title: "Apps gratis de test de velocidad para Android y Windows",
      description: "Descarga las apps gratuitas de TestSpeedInternet para móviles Android y PC con Windows. El mismo test de velocidad preciso, historial y herramientas de IP que la web, pensadas para cada dispositivo.",
      keywords: ["app test de velocidad", "test de velocidad internet app", "test de velocidad pc", "test de velocidad android", "test de velocidad windows", "test wifi app"],
    },
    crumb: "Apps",
    hero: {
      eyebrow: "Apps gratis",
      title: "Mide tu velocidad en",
      highlight: "todos tus dispositivos",
      subtitle: "Instala TestSpeedInternet en tu móvil Android y en tu PC con Windows: el mismo test preciso que la web, tu historial y herramientas de IP, a un toque o un clic.",
    },
    android: { name: "Android", tagline: "Para móviles y tablets", desc: "Una app nativa: abre rápido, consume poca batería y guarda todo tu historial de tests.", meta: "Android {min}+ · unos {size} MB", download: "Descargar APK", more: "Ver la app para Android" },
    windows: { name: "Windows", tagline: "Para PC y portátiles", desc: "Una app de escritorio con acceso en el menú Inicio: mide tu conexión con un clic.", meta: "Windows 10 y 11 · unos {size} MB", download: "Descargar para Windows", more: "Ver la app para Windows" },
    why: {
      title: "¿Por qué usar una app en lugar del navegador?",
      items: [
        { title: "Siempre a mano", desc: "Abre el test desde la pantalla de inicio, el escritorio o el menú Inicio. Sin escribir nada ni usar marcadores." },
        { title: "Los mismos resultados fiables", desc: "Las apps usan los mismos servidores y método que la web, así que todos los resultados son comparables." },
        { title: "Tu historial en todas partes", desc: "Inicia sesión para tener tus resultados juntos en el móvil, el PC y la web." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes sobre las apps",
      items: [
        { q: "¿Las apps de TestSpeedInternet son gratis?", a: "Sí. Las apps para Android y Windows son gratuitas, sin suscripción y sin cuenta obligatoria." },
        { q: "¿Hay app para iPhone o Mac?", a: "Todavía no. En iPhone, iPad y Mac, la web funciona en cualquier navegador con exactamente el mismo test." },
        { q: "¿Las apps dan el mismo resultado que la web?", a: "Sí. Usan los mismos servidores y método, así que puedes comparar resultados entre dispositivos." },
        { q: "¿Dónde descargo las apps de forma segura?", a: "Solo en testspeedinternet.com. La app de Android es un APK firmado y el instalador de Windows viene de nuestra página oficial de versiones." },
      ],
    },
  },
  windows: {
    meta: {
      title: "App de test de velocidad para Windows 10 y 11: gratis",
      description: "Descarga gratis la app de TestSpeedInternet para Windows 10 y 11. Mide descarga, subida, ping y jitter con un clic desde tu escritorio, guarda tu historial y consulta tu IP.",
      keywords: ["test de velocidad windows", "test de velocidad internet pc", "test de velocidad windows 11", "test de velocidad windows 10", "test wifi pc", "programa test de velocidad gratis"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "App gratis para Windows",
      title: "Tu test de velocidad,",
      highlight: "a un clic desde tu escritorio",
      subtitle: "Una app de escritorio para Windows 10 y 11: mide descarga, subida, ping y jitter en segundos, guarda tu historial y consulta tu IP sin abrir el navegador.",
      download: "Descargar para Windows",
      meta: "Versión {v} · unos {size} MB · Windows {min} y 11, 64 bits",
      web: "O mide en tu navegador",
      free: "Gratis, sin suscripción",
    },
    window: { status: "Midiendo descarga", download: "Descarga", upload: "Subida", ping: "Ping", jitter: "Jitter", server: "Servidor más cercano", history: "Tests recientes" },
    features: {
      title: "Hecha para tu PC",
      intro: "Todo lo que usas en la web, en una app de escritorio rápida y siempre a un clic.",
      items: [
        { title: "Escritorio y menú Inicio", desc: "El instalador crea accesos directos para abrir el test con un clic, como cualquier app de Windows." },
        { title: "El mismo test preciso", desc: "Descarga, subida, ping y jitter medidos con varias conexiones en paralelo, igual que en la web." },
        { title: "Cuenta e historial", desc: "Inicia sesión para guardar cada resultado y comparar WiFi, Ethernet, horas del día y proveedores." },
        { title: "Herramientas de IP y red", desc: "Consulta tu IP pública, proveedor, ubicación y riesgo de IP en segundos." },
        { title: "Recuerda tu ventana", desc: "Mantiene el tamaño y la posición, y los enlaces a otras webs se abren en tu navegador habitual." },
        { title: "Avisos de actualización", desc: "La app te avisa cuando sale una versión nueva para que siempre tengas las últimas mejoras." },
      ],
    },
    requirements: {
      title: "Requisitos del sistema",
      items: [
        { label: "Sistema operativo", value: "Windows 10 o Windows 11, 64 bits" },
        { label: "Procesador", value: "Cualquier PC de 64 bits (x64). Windows 11 en ARM la ejecuta mediante emulación" },
        { label: "Espacio en disco", value: "Unos 320 MB tras la instalación" },
        { label: "Permisos de administrador", value: "No hacen falta: la app se instala solo para tu usuario" },
        { label: "Cuenta", value: "Opcional, solo para guardar tu historial" },
      ],
    },
    install: {
      title: "Cómo instalarla",
      intro: "Menos de un minuto, sin preguntas de configuración.",
      steps: [
        { title: "Descarga el instalador", desc: "Haz clic en «Descargar para Windows». El archivo TestSpeedInternet-Setup.exe ocupa unos {size} MB." },
        { title: "Abre el archivo", desc: "Ábrelo desde las descargas del navegador o tu carpeta Descargas." },
        { title: "Permítelo si Windows pregunta", desc: "Si aparece «Windows protegió su PC», haz clic en Más información y luego en Ejecutar de todas formas. Sale con apps nuevas que aún tienen pocas descargas." },
        { title: "Mide con un clic", desc: "La app se instala y se abre sola. Pulsa GO para hacer tu primer test." },
      ],
      note: "Para desinstalar: Configuración, Aplicaciones, Aplicaciones instaladas y luego TestSpeedInternet.",
    },
    faq: {
      title: "Preguntas frecuentes sobre la app para Windows",
      items: [
        { q: "¿La app de TestSpeedInternet para Windows es gratis?", a: "Sí. La app es totalmente gratuita, sin suscripción, sin prueba y sin cuenta obligatoria." },
        { q: "¿Por qué Windows muestra «Windows protegió su PC»?", a: "Microsoft SmartScreen muestra este aviso con las apps nuevas hasta que mucha gente las ha descargado. El instalador lo crea TestSpeedInternet y solo se ofrece desde nuestra web y nuestra página oficial de versiones. Haz clic en Más información y luego en Ejecutar de todas formas." },
        { q: "¿Funciona en Windows 10 y Windows 11?", a: "Sí, en Windows 10 y Windows 11 de 64 bits. Los PC con Windows 11 y procesador ARM la ejecutan con la emulación integrada de Windows." },
        { q: "¿Los resultados son los mismos que en la web?", a: "Sí. La app usa los mismos servidores y método que la web, así que los resultados son directamente comparables." },
        { q: "¿Hay versión para Mac o Linux?", a: "Todavía no. En Mac y Linux, la web ofrece exactamente el mismo test en cualquier navegador." },
        { q: "¿Cómo desinstalo la app?", a: "Abre Configuración, Aplicaciones, Aplicaciones instaladas, busca TestSpeedInternet y elige Desinstalar. Tus ajustes se eliminan con ella." },
      ],
    },
    cta: { title: "¿Listo para medir desde tu escritorio?", text: "Descarga la app gratis para Windows y comprueba tu velocidad con un clic." },
    android: { text: "También en tu móvil:", link: "consigue la app para Android" },
  },
  footer: {
    eyebrow: "Nuestras apps",
    title: "TestSpeedInternet en todos tus dispositivos",
    text: "Apps gratis para tu móvil y tu PC: el mismo test preciso, tu historial y herramientas de IP, a un toque.",
    android: { name: "Android", sub: "Móviles y tablets", get: "Descargar" },
    windows: { name: "Windows", sub: "Windows 10 y 11", get: "Descargar" },
    details: "Detalles",
    all: "Todas las apps",
  },
};

const ar: AppsMessages = {
  hub: {
    meta: {
      title: "تطبيقات مجانية لاختبار سرعة الإنترنت على أندرويد وويندوز",
      description: "حمّل تطبيقات TestSpeedInternet المجانية لهواتف أندرويد وأجهزة ويندوز. نفس اختبار السرعة الدقيق والسجل وأدوات IP الموجودة في الموقع، مصممة لكل جهاز.",
      keywords: ["تطبيق اختبار السرعة", "تطبيق قياس سرعة الإنترنت", "اختبار سرعة الإنترنت للكمبيوتر", "اختبار السرعة أندرويد", "اختبار السرعة ويندوز", "تطبيق اختبار الواي فاي"],
    },
    crumb: "التطبيقات",
    hero: {
      eyebrow: "تطبيقات مجانية",
      title: "اختبر سرعتك على",
      highlight: "كل أجهزتك",
      subtitle: "ثبّت TestSpeedInternet على هاتف أندرويد وحاسوب ويندوز: نفس الاختبار الدقيق الموجود في الموقع، مع سجلك وأدوات IP، بلمسة أو نقرة واحدة.",
    },
    android: { name: "أندرويد", tagline: "للهواتف والأجهزة اللوحية", desc: "تطبيق أصلي: يفتح بسرعة، خفيف على البطارية، ويحفظ سجل اختباراتك كاملًا.", meta: "أندرويد {min}+ · حوالي {size} ميغابايت", download: "تنزيل APK", more: "تطبيق أندرويد" },
    windows: { name: "ويندوز", tagline: "لأجهزة الكمبيوتر والحواسيب المحمولة", desc: "تطبيق سطح مكتب مع اختصار في قائمة ابدأ: اختبر اتصالك بنقرة واحدة.", meta: "ويندوز 10 و11 · حوالي {size} ميغابايت", download: "تنزيل لويندوز", more: "تطبيق ويندوز" },
    why: {
      title: "لماذا تستخدم تطبيقًا بدل المتصفح؟",
      items: [
        { title: "دائمًا في متناولك", desc: "افتح الاختبار من الشاشة الرئيسية أو سطح المكتب أو قائمة ابدأ، دون كتابة أي شيء." },
        { title: "نفس النتائج الموثوقة", desc: "تستخدم التطبيقات نفس خوادم الاختبار وطريقة الموقع، لذا كل النتائج قابلة للمقارنة." },
        { title: "سجلك في كل مكان", desc: "سجّل الدخول لتجد نتائجك معًا على هاتفك وحاسوبك والموقع." },
      ],
    },
    faq: {
      title: "الأسئلة الشائعة حول التطبيقات",
      items: [
        { q: "هل تطبيقات TestSpeedInternet مجانية؟", a: "نعم. تطبيقا أندرويد وويندوز مجانيان، بدون اشتراك ودون الحاجة إلى حساب." },
        { q: "هل يوجد تطبيق لآيفون أو ماك؟", a: "ليس بعد. على آيفون وآيباد وماك، يعمل الموقع في أي متصفح بنفس الاختبار تمامًا." },
        { q: "هل تعطي التطبيقات نفس نتيجة الموقع؟", a: "نعم. تستخدم نفس خوادم الاختبار والطريقة، لذا يمكنك مقارنة النتائج بين الأجهزة." },
        { q: "من أين أحمّل التطبيقات بأمان؟", a: "فقط من testspeedinternet.com. تطبيق أندرويد ملف APK موقّع، ومثبّت ويندوز يأتي من صفحة الإصدارات الرسمية الخاصة بنا." },
      ],
    },
  },
  windows: {
    meta: {
      title: "تطبيق اختبار سرعة الإنترنت لويندوز 10 و11 مجانًا",
      description: "حمّل تطبيق TestSpeedInternet المجاني لويندوز 10 و11. اختبر سرعة التنزيل والرفع والبينغ والتذبذب بنقرة واحدة من سطح المكتب، واحتفظ بسجلك وتحقق من عنوان IP.",
      keywords: ["اختبار سرعة الإنترنت ويندوز", "برنامج قياس سرعة الإنترنت للكمبيوتر", "اختبار السرعة ويندوز 11", "اختبار السرعة ويندوز 10", "اختبار سرعة الواي فاي للكمبيوتر", "برنامج اختبار السرعة مجاني"],
    },
    crumb: "ويندوز",
    hero: {
      eyebrow: "تطبيق ويندوز مجاني",
      title: "اختبار سرعة الإنترنت،",
      highlight: "بنقرة واحدة من سطح المكتب",
      subtitle: "تطبيق سطح مكتب لويندوز 10 و11: اختبر التنزيل والرفع والبينغ والتذبذب في ثوانٍ، واحتفظ بسجلك وتحقق من عنوان IP دون فتح المتصفح.",
      download: "تنزيل لويندوز",
      meta: "الإصدار {v} · حوالي {size} ميغابايت · ويندوز {min} و11، 64 بت",
      web: "أو اختبر في المتصفح",
      free: "مجاني وبدون اشتراك",
    },
    window: { status: "جارٍ اختبار التنزيل", download: "التنزيل", upload: "الرفع", ping: "البينغ", jitter: "التذبذب", server: "أقرب خادم", history: "آخر الاختبارات" },
    features: {
      title: "مصمم لحاسوبك",
      intro: "كل ما تستخدمه في الموقع، في تطبيق سطح مكتب سريع ومتاح دائمًا بنقرة واحدة.",
      items: [
        { title: "سطح المكتب وقائمة ابدأ", desc: "يضيف المثبّت اختصارات لتفتح الاختبار بنقرة واحدة، مثل أي تطبيق ويندوز." },
        { title: "نفس الاختبار الدقيق", desc: "قياس التنزيل والرفع والبينغ والتذبذب عبر عدة اتصالات متوازية، تمامًا كما في الموقع." },
        { title: "الحساب والسجل", desc: "سجّل الدخول لحفظ كل نتيجة ومقارنة الواي فاي والكابل وأوقات اليوم ومزودي الخدمة." },
        { title: "أدوات IP والشبكة", desc: "اعرف عنوان IP العام ومزوّد الخدمة والموقع وتقييم مخاطر IP في ثوانٍ." },
        { title: "يتذكر نافذتك", desc: "يحتفظ بحجم النافذة وموضعها، وتفتح روابط المواقع الأخرى في متصفحك المعتاد." },
        { title: "تنبيهات التحديث", desc: "يخبرك التطبيق عند صدور إصدار جديد لتحصل دائمًا على أحدث التحسينات." },
      ],
    },
    requirements: {
      title: "متطلبات النظام",
      items: [
        { label: "نظام التشغيل", value: "ويندوز 10 أو ويندوز 11، 64 بت" },
        { label: "المعالج", value: "أي حاسوب 64 بت (x64). ويندوز 11 على معالجات ARM يشغّله عبر المحاكاة" },
        { label: "مساحة القرص", value: "حوالي 320 ميغابايت بعد التثبيت" },
        { label: "صلاحيات المسؤول", value: "غير مطلوبة: يُثبَّت التطبيق لمستخدمك فقط" },
        { label: "الحساب", value: "اختياري، فقط للاحتفاظ بسجلك" },
      ],
    },
    install: {
      title: "طريقة التثبيت",
      intro: "أقل من دقيقة، دون أي أسئلة إعداد.",
      steps: [
        { title: "نزّل المثبّت", desc: "انقر على «تنزيل لويندوز». حجم الملف TestSpeedInternet-Setup.exe حوالي {size} ميغابايت." },
        { title: "افتح الملف", desc: "افتحه من تنزيلات المتصفح أو من مجلد التنزيلات." },
        { title: "اسمح به إذا طلب ويندوز ذلك", desc: "إذا ظهرت رسالة «قام Windows بحماية الكمبيوتر» فانقر على «مزيد من المعلومات» ثم «تشغيل على أي حال». تظهر هذه الرسالة للتطبيقات الجديدة قليلة التنزيل." },
        { title: "اختبر بنقرة واحدة", desc: "يُثبَّت التطبيق ويفتح تلقائيًا. اضغط GO لبدء أول اختبار." },
      ],
      note: "لإلغاء التثبيت: الإعدادات، التطبيقات، التطبيقات المثبتة، ثم TestSpeedInternet.",
    },
    faq: {
      title: "الأسئلة الشائعة حول تطبيق ويندوز",
      items: [
        { q: "هل تطبيق TestSpeedInternet لويندوز مجاني؟", a: "نعم. التطبيق مجاني بالكامل، بدون اشتراك أو فترة تجريبية ودون الحاجة إلى حساب." },
        { q: "لماذا يعرض ويندوز رسالة «قام Windows بحماية الكمبيوتر»؟", a: "يعرض Microsoft SmartScreen هذه الرسالة للتطبيقات الجديدة حتى يحمّلها عدد كبير من الأشخاص. المثبّت من إنتاج TestSpeedInternet ويُقدَّم فقط من موقعنا ومن صفحة الإصدارات الرسمية. انقر على «مزيد من المعلومات» ثم «تشغيل على أي حال» للمتابعة." },
        { q: "هل يعمل على ويندوز 10 وويندوز 11؟", a: "نعم، على ويندوز 10 وويندوز 11 بنظام 64 بت. أجهزة ويندوز 11 بمعالجات ARM تشغّله عبر المحاكاة المدمجة في ويندوز." },
        { q: "هل النتائج مطابقة للموقع؟", a: "نعم. يستخدم التطبيق نفس خوادم الاختبار وطريقة الموقع، لذا النتائج قابلة للمقارنة مباشرة." },
        { q: "هل يوجد إصدار لماك أو لينكس؟", a: "ليس بعد. على ماك ولينكس، يقدّم الموقع نفس الاختبار تمامًا في أي متصفح." },
        { q: "كيف ألغي تثبيت التطبيق؟", a: "افتح الإعدادات، التطبيقات، التطبيقات المثبتة، ابحث عن TestSpeedInternet واختر إلغاء التثبيت. تُحذف إعداداتك معه." },
      ],
    },
    cta: { title: "جاهز للاختبار من سطح المكتب؟", text: "حمّل تطبيق ويندوز المجاني وتحقق من سرعتك بنقرة واحدة." },
    android: { text: "متوفر أيضًا على هاتفك:", link: "حمّل تطبيق أندرويد" },
  },
  footer: {
    eyebrow: "تطبيقاتنا",
    title: "TestSpeedInternet على كل أجهزتك",
    text: "تطبيقات مجانية لهاتفك وحاسوبك: نفس الاختبار الدقيق، مع سجلك وأدوات IP، بلمسة واحدة.",
    android: { name: "أندرويد", sub: "الهواتف والأجهزة اللوحية", get: "تنزيل" },
    windows: { name: "ويندوز", sub: "ويندوز 10 و11", get: "تنزيل" },
    details: "التفاصيل",
    all: "كل التطبيقات",
  },
};

const ru: AppsMessages = {
  hub: {
    meta: {
      title: "Бесплатные приложения для теста скорости на Android и Windows",
      description: "Скачайте бесплатные приложения TestSpeedInternet для телефонов на Android и компьютеров на Windows. Тот же точный тест скорости, история и IP-инструменты, что и на сайте, для каждого устройства.",
      keywords: ["приложение тест скорости", "тест скорости интернета приложение", "тест скорости интернета для пк", "тест скорости android", "тест скорости windows", "тест wifi приложение"],
    },
    crumb: "Приложения",
    hero: {
      eyebrow: "Бесплатные приложения",
      title: "Проверяйте скорость на",
      highlight: "любом устройстве",
      subtitle: "Установите TestSpeedInternet на телефон с Android и компьютер с Windows: тот же точный тест, что и на сайте, ваша история и IP-инструменты в одно касание или клик.",
    },
    android: { name: "Android", tagline: "Для телефонов и планшетов", desc: "Нативное приложение: быстро открывается, бережёт батарею и хранит всю историю тестов.", meta: "Android {min}+ · около {size} МБ", download: "Скачать APK", more: "Приложение для Android" },
    windows: { name: "Windows", tagline: "Для ПК и ноутбуков", desc: "Настольное приложение с ярлыком в меню «Пуск»: проверка соединения в один клик.", meta: "Windows 10 и 11 · около {size} МБ", download: "Скачать для Windows", more: "Приложение для Windows" },
    why: {
      title: "Зачем приложение, если есть браузер?",
      items: [
        { title: "Всегда под рукой", desc: "Открывайте тест с главного экрана, рабочего стола или из меню «Пуск». Ничего не нужно вводить." },
        { title: "Те же надёжные результаты", desc: "Приложения используют те же серверы и методику, что и сайт, поэтому все результаты сопоставимы." },
        { title: "История везде", desc: "Войдите в аккаунт, чтобы результаты с телефона, ПК и сайта хранились вместе." },
      ],
    },
    faq: {
      title: "Вопросы о приложениях",
      items: [
        { q: "Приложения TestSpeedInternet бесплатные?", a: "Да. Приложения для Android и Windows бесплатны, без подписки и без обязательного аккаунта." },
        { q: "Есть ли приложение для iPhone или Mac?", a: "Пока нет. На iPhone, iPad и Mac сайт работает в любом браузере с точно таким же тестом." },
        { q: "Совпадают ли результаты приложений и сайта?", a: "Да. Используются те же серверы и методика, так что результаты можно сравнивать между устройствами." },
        { q: "Где безопасно скачать приложения?", a: "Только на testspeedinternet.com. Приложение для Android — подписанный APK, а установщик для Windows загружается с нашей официальной страницы релизов." },
      ],
    },
  },
  windows: {
    meta: {
      title: "Приложение для теста скорости интернета на Windows 10 и 11 — бесплатно",
      description: "Скачайте бесплатное приложение TestSpeedInternet для Windows 10 и 11. Проверяйте загрузку, отдачу, пинг и джиттер в один клик с рабочего стола, храните историю и узнавайте свой IP.",
      keywords: ["тест скорости интернета windows", "тест скорости интернета для пк", "тест скорости windows 11", "тест скорости windows 10", "тест wifi на компьютере", "программа для теста скорости бесплатно"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "Бесплатное приложение для Windows",
      title: "Тест скорости интернета",
      highlight: "в один клик с рабочего стола",
      subtitle: "Настольное приложение для Windows 10 и 11: проверяйте загрузку, отдачу, пинг и джиттер за секунды, храните историю и узнавайте свой IP без браузера.",
      download: "Скачать для Windows",
      meta: "Версия {v} · около {size} МБ · Windows {min} и 11, 64 бит",
      web: "Или проверьте в браузере",
      free: "Бесплатно, без подписки",
    },
    window: { status: "Проверка загрузки", download: "Загрузка", upload: "Отдача", ping: "Пинг", jitter: "Джиттер", server: "Ближайший сервер", history: "Последние тесты" },
    features: {
      title: "Создано для вашего ПК",
      intro: "Всё, чем вы пользуетесь на сайте, в быстром настольном приложении, которое всегда в одном клике.",
      items: [
        { title: "Рабочий стол и меню «Пуск»", desc: "Установщик создаёт ярлыки, и тест открывается в один клик, как любое приложение Windows." },
        { title: "Тот же точный тест", desc: "Загрузка, отдача, пинг и джиттер измеряются через несколько параллельных соединений — как на сайте." },
        { title: "Аккаунт и история", desc: "Войдите, чтобы сохранять каждый результат и сравнивать WiFi, кабель, время суток и провайдеров." },
        { title: "IP и сетевые инструменты", desc: "Ваш публичный IP, провайдер, местоположение и оценка риска IP за секунды." },
        { title: "Запоминает окно", desc: "Размер и положение окна сохраняются, а ссылки на другие сайты открываются в вашем обычном браузере." },
        { title: "Уведомления об обновлениях", desc: "Приложение сообщает о выходе новой версии, чтобы у вас всегда были последние улучшения." },
      ],
    },
    requirements: {
      title: "Системные требования",
      items: [
        { label: "Операционная система", value: "Windows 10 или Windows 11, 64 бит" },
        { label: "Процессор", value: "Любой 64-битный ПК (x64). Windows 11 на ARM запускает его через эмуляцию" },
        { label: "Место на диске", value: "Около 320 МБ после установки" },
        { label: "Права администратора", value: "Не нужны: приложение устанавливается только для вашего пользователя" },
        { label: "Аккаунт", value: "Необязателен, только для хранения истории" },
      ],
    },
    install: {
      title: "Как установить",
      intro: "Меньше минуты, без лишних вопросов.",
      steps: [
        { title: "Скачайте установщик", desc: "Нажмите «Скачать для Windows». Файл TestSpeedInternet-Setup.exe весит около {size} МБ." },
        { title: "Откройте файл", desc: "Откройте его из загрузок браузера или из папки «Загрузки»." },
        { title: "Разрешите запуск, если Windows спросит", desc: "Если появится «Система Windows защитила ваш компьютер», нажмите «Подробнее», затем «Выполнить в любом случае». Так бывает с новыми приложениями, которые ещё мало скачивали." },
        { title: "Тест в один клик", desc: "Приложение установится и откроется само. Нажмите GO, чтобы запустить первый тест." },
      ],
      note: "Чтобы удалить: «Параметры» → «Приложения» → «Установленные приложения» → TestSpeedInternet.",
    },
    faq: {
      title: "Вопросы о приложении для Windows",
      items: [
        { q: "Приложение TestSpeedInternet для Windows бесплатное?", a: "Да. Приложение полностью бесплатное: без подписки, пробного периода и обязательного аккаунта." },
        { q: "Почему Windows пишет «Система Windows защитила ваш компьютер»?", a: "Microsoft SmartScreen показывает это для новых приложений, пока их не скачает много людей. Установщик создан TestSpeedInternet и распространяется только с нашего сайта и официальной страницы релизов. Нажмите «Подробнее», затем «Выполнить в любом случае»." },
        { q: "Работает ли оно на Windows 10 и Windows 11?", a: "Да, на 64-битных Windows 10 и Windows 11. ПК с Windows 11 на процессорах ARM запускают его через встроенную эмуляцию." },
        { q: "Результаты совпадают с сайтом?", a: "Да. Приложение использует те же серверы и методику, что и сайт, поэтому результаты напрямую сопоставимы." },
        { q: "Есть ли версия для Mac или Linux?", a: "Пока нет. На Mac и Linux сайт даёт точно такой же тест в любом браузере." },
        { q: "Как удалить приложение?", a: "Откройте «Параметры» → «Приложения» → «Установленные приложения», найдите TestSpeedInternet и выберите «Удалить». Настройки удаляются вместе с ним." },
      ],
    },
    cta: { title: "Готовы проверять скорость с рабочего стола?", text: "Установите бесплатное приложение для Windows и проверяйте скорость в один клик." },
    android: { text: "Также на телефоне:", link: "скачайте приложение для Android" },
  },
  footer: {
    eyebrow: "Наши приложения",
    title: "TestSpeedInternet на всех устройствах",
    text: "Бесплатные приложения для телефона и ПК: тот же точный тест, история и IP-инструменты в одно касание.",
    android: { name: "Android", sub: "Телефоны и планшеты", get: "Скачать" },
    windows: { name: "Windows", sub: "Windows 10 и 11", get: "Скачать" },
    details: "Подробнее",
    all: "Все приложения",
  },
};


const de: AppsMessages = {
  hub: {
    meta: {
      title: "Kostenlose Speedtest Apps für Android und Windows",
      description: "Laden Sie die kostenlosen TestSpeedInternet Apps für Android und Windows herunter: derselbe genaue Speedtest, Verlauf und IP-Tools wie auf der Website.",
      keywords: ["speedtest app", "internet speedtest app", "speedtest für pc", "speedtest app android", "speedtest app windows", "wlan speedtest app"],
    },
    crumb: "Apps",
    hero: {
      eyebrow: "Kostenlose Apps",
      title: "Testen Sie Ihre Geschwindigkeit auf",
      highlight: "jedem Gerät",
      subtitle: "Holen Sie sich TestSpeedInternet auf Ihr Android-Smartphone und Ihren Windows-PC: derselbe genaue Test wie auf der Website, Ihr Verlauf und IP-Tools, nur einen Tipp oder Klick entfernt.",
    },
    android: { name: "Android", tagline: "Für Smartphones und Tablets", desc: "Eine native App: schnell geöffnet, akkuschonend und mit Ihrem kompletten Testverlauf.", meta: "Android {min}+ · ca. {size} MB", download: "APK herunterladen", more: "Zur Android-App" },
    windows: { name: "Windows", tagline: "Für PCs und Laptops", desc: "Eine Desktop-App mit Verknüpfung im Startmenü: Testen Sie Ihre Verbindung mit einem Klick.", meta: "Windows 10 und 11 · ca. {size} MB", download: "Für Windows herunterladen", more: "Zur Windows-App" },
    why: {
      title: "Warum eine App statt des Browsers?",
      items: [
        { title: "Nur einen Tipp entfernt", desc: "Öffnen Sie den Test vom Startbildschirm, Desktop oder Startmenü aus. Kein Tippen, keine Lesezeichen." },
        { title: "Dieselben verlässlichen Ergebnisse", desc: "Die Apps nutzen dieselben Testserver und dieselbe Methode wie die Website, daher ist jedes Ergebnis vergleichbar." },
        { title: "Ihr Verlauf, überall", desc: "Melden Sie sich an, um Ihre Ergebnisse auf Smartphone, PC und Website zusammenzuhalten." },
      ],
    },
    faq: {
      title: "Häufige Fragen zu den Apps",
      items: [
        { q: "Sind die TestSpeedInternet Apps kostenlos?", a: "Ja. Sowohl die Android- als auch die Windows-App sind kostenlos, ohne Abo und ohne Konto." },
        { q: "Gibt es eine App für iPhone oder Mac?", a: "Noch nicht. Auf iPhone, iPad und Mac funktioniert die Website in jedem Browser mit genau demselben Test." },
        { q: "Liefern die Apps dasselbe Ergebnis wie die Website?", a: "Ja. Sie nutzen dieselben Testserver und dieselbe Methode, sodass Sie Ergebnisse geräteübergreifend vergleichen können." },
        { q: "Wo lade ich die Apps sicher herunter?", a: "Nur von testspeedinternet.com. Die Android-App ist eine signierte APK, und der Windows-Installer stammt von unserer offiziellen Release-Seite." },
      ],
    },
  },
  windows: {
    meta: {
      title: "Speedtest für Windows 10 und 11: kostenlose App",
      description: "Laden Sie die kostenlose TestSpeedInternet App für Windows 10 und 11 herunter. Testen Sie Download, Upload, Ping und Jitter per Klick, mit Verlauf und IP-Check.",
      keywords: ["speedtest für windows", "speedtest app windows", "internet speedtest pc", "speedtest windows 11", "speedtest windows 10", "wlan speedtest pc", "kostenlose speedtest software"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "Kostenlose Windows-App",
      title: "Ihr Internet-Speedtest,",
      highlight: "mit einem Klick vom Desktop",
      subtitle: "Eine Desktop-App für Windows 10 und 11: Testen Sie Download, Upload, Ping und Jitter in Sekunden, speichern Sie Ihren Verlauf und prüfen Sie Ihre IP, ohne einen Browser zu öffnen.",
      download: "Für Windows herunterladen",
      meta: "Version {v} · ca. {size} MB · Windows {min} und 11, 64-Bit",
      web: "Oder im Browser testen",
      free: "Kostenlos, ohne Abo",
    },
    window: { status: "Download wird getestet", download: "Download", upload: "Upload", ping: "Ping", jitter: "Jitter", server: "Nächster Server", history: "Letzte Tests" },
    features: {
      title: "Gemacht für Ihren PC",
      intro: "Alles, was Sie auf der Website nutzen, in einer schnellen Desktop-App, die immer nur einen Klick entfernt ist.",
      items: [
        { title: "Desktop und Startmenü", desc: "Der Installer legt Verknüpfungen an, sodass sich der Speedtest wie jede Windows-App mit einem Klick öffnet." },
        { title: "Derselbe genaue Test", desc: "Download, Upload, Ping und Jitter, gemessen über mehrere parallele Verbindungen – genau wie auf der Website." },
        { title: "Konto und Verlauf", desc: "Melden Sie sich an, um jedes Ergebnis zu speichern und WLAN, LAN, Tageszeiten und Anbieter zu vergleichen." },
        { title: "IP- und Netzwerk-Tools", desc: "Sehen Sie Ihre öffentliche IP, Ihren Anbieter, Standort und IP Risk Score in Sekunden." },
        { title: "Merkt sich Ihr Fenster", desc: "Größe und Position bleiben zwischen den Sitzungen erhalten, und Links zu anderen Websites öffnen sich in Ihrem gewohnten Browser." },
        { title: "Update-Hinweise", desc: "Die App informiert Sie, wenn eine neue Version erscheint, damit Sie immer die neuesten Verbesserungen haben." },
      ],
    },
    requirements: {
      title: "Systemanforderungen",
      items: [
        { label: "Betriebssystem", value: "Windows 10 oder Windows 11, 64-Bit" },
        { label: "Prozessor", value: "Jeder 64-Bit-PC (x64). Unter Windows 11 on ARM läuft die App per Emulation" },
        { label: "Speicherplatz", value: "Ca. 320 MB nach der Installation" },
        { label: "Administratorrechte", value: "Nicht nötig: Die App wird nur für Ihr Benutzerkonto installiert" },
        { label: "Konto", value: "Optional, nur zum Speichern Ihres Verlaufs" },
      ],
    },
    install: {
      title: "So installieren Sie die App",
      intro: "Es dauert weniger als eine Minute, ganz ohne Einrichtungsfragen.",
      steps: [
        { title: "Installer herunterladen", desc: "Klicken Sie auf „Für Windows herunterladen“. Die Datei TestSpeedInternet-Setup.exe ist ca. {size} MB groß." },
        { title: "Datei öffnen", desc: "Öffnen Sie sie über die Downloads Ihres Browsers oder Ihren Ordner „Downloads“." },
        { title: "Zulassen, falls Windows fragt", desc: "Wenn „Der Computer wurde durch Windows geschützt“ erscheint, klicken Sie auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“. Das wird bei neuen Apps angezeigt, die noch nicht oft heruntergeladen wurden." },
        { title: "Mit einem Klick testen", desc: "Die App installiert sich und öffnet sich von selbst. Drücken Sie GO, um Ihren ersten Test zu starten." },
      ],
      note: "Zum Deinstallieren öffnen Sie Einstellungen, Apps, Installierte Apps und dann TestSpeedInternet.",
    },
    faq: {
      title: "Häufige Fragen zur Windows-App",
      items: [
        { q: "Ist die TestSpeedInternet Windows-App kostenlos?", a: "Ja. Die App ist völlig kostenlos, ohne Abo, Testphase oder Konto." },
        { q: "Warum zeigt Windows „Der Computer wurde durch Windows geschützt“ an?", a: "Microsoft SmartScreen zeigt diesen Hinweis bei neuen Apps an, bis sie von vielen Menschen heruntergeladen wurden. Der Installer wird von TestSpeedInternet erstellt und nur über unsere Website und unsere offizielle Release-Seite bereitgestellt. Klicken Sie auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“, um fortzufahren." },
        { q: "Funktioniert sie unter Windows 10 und Windows 11?", a: "Ja, unter 64-Bit-Windows 10 und Windows 11. Windows-11-PCs mit ARM-Prozessoren führen sie über die integrierte Emulation von Windows aus." },
        { q: "Sind die Ergebnisse dieselben wie auf der Website?", a: "Ja. Die App nutzt dieselben Testserver und dieselbe Methode wie die Website, daher sind die Ergebnisse direkt vergleichbar." },
        { q: "Gibt es eine Version für Mac oder Linux?", a: "Noch nicht. Auf Mac und Linux bietet Ihnen die Website in jedem Browser genau denselben Test." },
        { q: "Wie deinstalliere ich die App?", a: "Öffnen Sie Einstellungen, Apps, Installierte Apps, suchen Sie TestSpeedInternet und wählen Sie Deinstallieren. Ihre Einstellungen werden dabei mit entfernt." },
      ],
    },
    cta: { title: "Bereit, vom Desktop aus zu testen?", text: "Holen Sie sich die kostenlose Windows-App und prüfen Sie Ihre Geschwindigkeit mit einem Klick." },
    android: { text: "Auch auf Ihrem Smartphone:", link: "Android-App holen" },
  },
  footer: {
    eyebrow: "Unsere Apps",
    title: "TestSpeedInternet auf jedem Gerät",
    text: "Kostenlose Apps für Smartphone und PC: derselbe genaue Test, Ihr Verlauf und IP-Tools, nur einen Tipp entfernt.",
    android: { name: "Android", sub: "Smartphones und Tablets", get: "Herunterladen" },
    windows: { name: "Windows", sub: "Windows 10 und 11", get: "Herunterladen" },
    details: "Details",
    all: "Alle Apps",
  },
};

const tr: AppsMessages = {
  hub: {
    meta: {
      title: "Android ve Windows için Ücretsiz Hız Testi Uygulaması",
      description: "Android telefonlar ve Windows bilgisayarlar için ücretsiz TestSpeedInternet uygulamalarını indirin. Sitedeki doğru hız testi, geçmiş ve IP araçları her cihazda.",
      keywords: ["hız testi uygulaması", "internet hız testi uygulaması", "bilgisayar için hız testi", "android hız testi uygulaması", "windows hız testi", "wifi hız testi uygulaması"],
    },
    crumb: "Uygulamalar",
    hero: {
      eyebrow: "Ücretsiz uygulamalar",
      title: "Hızınızı test edin,",
      highlight: "her cihazda",
      subtitle: "TestSpeedInternet'i Android telefonunuza ve Windows bilgisayarınıza yükleyin: sitedekiyle aynı doğru test, geçmişiniz ve IP araçları tek dokunuş ya da tek tık uzağınızda.",
    },
    android: { name: "Android", tagline: "Telefonlar ve tabletler için", desc: "Yerel bir uygulama: hızlı açılır, pili yormaz ve tüm test geçmişinizi içerir.", meta: "Android {min}+ · yaklaşık {size} MB", download: "APK indir", more: "Android uygulamasını gör" },
    windows: { name: "Windows", tagline: "Bilgisayarlar ve dizüstüler için", desc: "Başlat menüsü kısayoluna sahip bir masaüstü uygulaması: bağlantınızı tek tıkla test edin.", meta: "Windows 10 ve 11 · yaklaşık {size} MB", download: "Windows için indir", more: "Windows uygulamasını gör" },
    why: {
      title: "Neden tarayıcı yerine uygulama?",
      items: [
        { title: "Tek dokunuş uzağınızda", desc: "Testi ana ekranınızdan, masaüstünüzden veya Başlat menüsünden açın. Yazmak yok, yer imi yok." },
        { title: "Aynı güvenilir sonuçlar", desc: "Uygulamalar siteyle aynı test sunucularını ve yöntemi kullanır, bu yüzden tüm sonuçlar karşılaştırılabilir." },
        { title: "Geçmişiniz her yerde", desc: "Sonuçlarınızı telefonunuzda, bilgisayarınızda ve sitede bir arada tutmak için giriş yapın." },
      ],
    },
    faq: {
      title: "Uygulamalar hakkında SSS",
      items: [
        { q: "TestSpeedInternet uygulamaları ücretsiz mi?", a: "Evet. Hem Android hem Windows uygulaması ücretsizdir; abonelik ve hesap gerekmez." },
        { q: "iPhone veya Mac için uygulama var mı?", a: "Henüz yok. iPhone, iPad ve Mac'te site, her tarayıcıda tamamen aynı testle çalışır." },
        { q: "Uygulamalar siteyle aynı sonucu veriyor mu?", a: "Evet. Aynı test sunucularını ve yöntemi kullanırlar, böylece sonuçları cihazlar arasında karşılaştırabilirsiniz." },
        { q: "Uygulamaları güvenli şekilde nereden indirebilirim?", a: "Yalnızca testspeedinternet.com adresinden. Android uygulaması imzalı bir APK'dır, Windows yükleyicisi ise resmi sürüm sayfamızdan gelir." },
      ],
    },
  },
  windows: {
    meta: {
      title: "Windows 10 ve 11 Hız Testi: Ücretsiz Uygulama",
      description: "Windows 10 ve 11 için ücretsiz TestSpeedInternet uygulamasını indirin. Masaüstünüzden tek tıkla indirme, yükleme, ping ve jitter testi yapın, IP'nizi kontrol edin.",
      keywords: ["windows hız testi", "bilgisayar internet hız testi", "windows 11 hız testi", "windows 10 hız testi", "pc wifi hız testi", "hız testi programı indir", "ücretsiz hız testi programı"],
    },
    crumb: "Windows",
    hero: {
      eyebrow: "Ücretsiz Windows uygulaması",
      title: "İnternet hız testiniz,",
      highlight: "masaüstünüzden tek tıkla",
      subtitle: "Windows 10 ve 11 için bir masaüstü uygulaması: indirme, yükleme, ping ve jitter değerlerini saniyeler içinde test edin, geçmişinizi saklayın ve tarayıcı açmadan IP'nizi kontrol edin.",
      download: "Windows için indir",
      meta: "Sürüm {v} · yaklaşık {size} MB · Windows {min} ve 11, 64 bit",
      web: "Ya da tarayıcınızda test edin",
      free: "Ücretsiz, abonelik yok",
    },
    window: { status: "İndirme test ediliyor", download: "İndirme", upload: "Yükleme", ping: "Ping", jitter: "Jitter", server: "En yakın sunucu", history: "Son testler" },
    features: {
      title: "Bilgisayarınız için tasarlandı",
      intro: "Sitede kullandığınız her şey, her zaman tek tık uzağınızdaki hızlı bir masaüstü uygulamasında.",
      items: [
        { title: "Masaüstü ve Başlat menüsü", desc: "Yükleyici kısayollar ekler; böylece hız testi her Windows uygulaması gibi tek tıkla açılır." },
        { title: "Aynı doğru test", desc: "İndirme, yükleme, ping ve jitter, tıpkı sitedeki gibi birden fazla paralel bağlantıyla ölçülür." },
        { title: "Hesap ve geçmiş", desc: "Her sonucu kaydetmek ve Wi-Fi, Ethernet, günün saatleri ve sağlayıcıları karşılaştırmak için giriş yapın." },
        { title: "IP ve ağ araçları", desc: "Genel IP adresinizi, sağlayıcınızı, konumunuzu ve IP risk skorunuzu saniyeler içinde görün." },
        { title: "Pencerenizi hatırlar", desc: "Boyut ve konum oturumlar arasında korunur; diğer sitelere giden bağlantılar her zamanki tarayıcınızda açılır." },
        { title: "Güncelleme bildirimleri", desc: "Yeni bir sürüm çıktığında uygulama sizi bilgilendirir, böylece en son iyileştirmelere her zaman sahip olursunuz." },
      ],
    },
    requirements: {
      title: "Sistem gereksinimleri",
      items: [
        { label: "İşletim sistemi", value: "Windows 10 veya Windows 11, 64 bit" },
        { label: "İşlemci", value: "Herhangi bir 64 bit (x64) bilgisayar. ARM üzerinde Windows 11 emülasyonla çalıştırır" },
        { label: "Disk alanı", value: "Kurulumdan sonra yaklaşık 320 MB" },
        { label: "Yönetici hakları", value: "Gerekmez: uygulama yalnızca sizin kullanıcı hesabınıza kurulur" },
        { label: "Hesap", value: "İsteğe bağlı, yalnızca geçmişinizi saklamak için" },
      ],
    },
    install: {
      title: "Nasıl kurulur",
      intro: "Kurulum soruları olmadan bir dakikadan kısa sürer.",
      steps: [
        { title: "Yükleyiciyi indirin", desc: "\"Windows için indir\" düğmesine tıklayın. TestSpeedInternet-Setup.exe dosyası yaklaşık {size} MB'tır." },
        { title: "Dosyayı açın", desc: "Tarayıcınızın indirilenler listesinden veya İndirilenler klasörünüzden açın." },
        { title: "Windows sorarsa izin verin", desc: "\"Windows bilgisayarınızı korudu\" uyarısını görürseniz Daha fazla bilgi'ye, ardından Yine de çalıştır'a tıklayın. Bu uyarı, henüz çok indirilmemiş yeni uygulamalarda görünür." },
        { title: "Tek tıkla test edin", desc: "Uygulama kendiliğinden kurulur ve açılır. İlk testinizi başlatmak için GO'ya basın." },
      ],
      note: "Kaldırmak için Ayarlar, Uygulamalar, Yüklü uygulamalar'ı açıp TestSpeedInternet'i seçin.",
    },
    faq: {
      title: "Windows uygulaması SSS",
      items: [
        { q: "TestSpeedInternet Windows uygulaması ücretsiz mi?", a: "Evet. Uygulama tamamen ücretsizdir; abonelik, deneme süresi veya hesap gerekmez." },
        { q: "Windows neden \"Windows bilgisayarınızı korudu\" uyarısı gösteriyor?", a: "Microsoft SmartScreen, yeni uygulamalar çok sayıda kişi tarafından indirilene kadar bu uyarıyı gösterir. Yükleyici TestSpeedInternet tarafından hazırlanır ve yalnızca sitemizden ve resmi sürüm sayfamızdan sunulur. Devam etmek için Daha fazla bilgi'ye, ardından Yine de çalıştır'a tıklayın." },
        { q: "Windows 10 ve Windows 11'de çalışıyor mu?", a: "Evet, 64 bit Windows 10 ve Windows 11'de çalışır. ARM işlemcili Windows 11 bilgisayarlar uygulamayı Windows'un yerleşik emülasyonuyla çalıştırır." },
        { q: "Sonuçlar sitedekiyle aynı mı?", a: "Evet. Uygulama siteyle aynı test sunucularını ve yöntemi kullanır, bu yüzden sonuçlar doğrudan karşılaştırılabilir." },
        { q: "Mac veya Linux sürümü var mı?", a: "Henüz yok. Mac ve Linux'ta site, her tarayıcıda size tamamen aynı testi sunar." },
        { q: "Uygulamayı nasıl kaldırırım?", a: "Ayarlar, Uygulamalar, Yüklü uygulamalar'ı açın, TestSpeedInternet'i bulun ve Kaldır'ı seçin. Ayarlarınız da onunla birlikte silinir." },
      ],
    },
    cta: { title: "Masaüstünüzden test etmeye hazır mısınız?", text: "Ücretsiz Windows uygulamasını edinin ve hızınızı tek tıkla kontrol edin." },
    android: { text: "Telefonunuzda da:", link: "Android uygulamasını edinin" },
  },
  footer: {
    eyebrow: "Uygulamalarımızı edinin",
    title: "Her cihazda TestSpeedInternet",
    text: "Telefonunuz ve bilgisayarınız için ücretsiz uygulamalar: aynı doğru test, geçmişiniz ve IP araçları tek dokunuş uzağınızda.",
    android: { name: "Android", sub: "Telefonlar ve tabletler", get: "İndir" },
    windows: { name: "Windows", sub: "Windows 10 ve 11", get: "İndir" },
    details: "Ayrıntılar",
    all: "Tüm uygulamalar",
  },
};

export const appsMessages: Record<Locale, AppsMessages> = { en, fr, es, de, tr, ar, ru };
