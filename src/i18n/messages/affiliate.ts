import type { Locale } from "../config";

// Partner offers (Surfshark): after-test pop-up, results card, ad-space banners, blog boxes.
// Facts used (checked Dec 2026 on surfshark.com): 4,500+ RAM-only servers in 100 countries,
// unlimited devices, independent no-logs audits (Deloitte), 30-day money-back guarantee.
// Never promise faster speeds: a VPN usually adds a little overhead.
type RailInfo = { badge: string; points: Record<"vpn" | "antivirus" | "adblock" | "antiscam", string[]> };
type Offer = { title: string; text: string; cta: string; short: string };

const en = {
  sponsored: "Sponsored",
  disclosure: "Ad · We earn a commission if you buy through our link, at no extra cost to you.",
  popup: {
    eyebrow: "Privacy check",
    title: "Your IP address is visible to every site you visit",
    titleCountry: "Browsing from {country}? Every site you visit can see this",
    text: "Websites, advertisers and your provider can see the details below. A VPN hides your IP address and encrypts your connection.",
    ip: "IP address",
    isp: "Provider",
    location: "Location",
    visible: "Visible",
    headroom: "Your {speed} Mbps connection has plenty of headroom for a VPN.",
    bullets: [
      "Hides your IP and encrypts your traffic, even on public WiFi",
      "4,500+ servers in 100 countries",
      "Unlimited devices on one subscription",
      "30-day money-back guarantee",
    ],
    cta: "Get Surfshark VPN",
    later: "Not now",
    close: "Close",
  },
  card: {
    title: "Protect every device you test on",
    text: "Surfshark brings a VPN, antivirus, ad blocker and scam protection together.",
    see: "See offer",
  },
  guide: { eyebrow: "Speed + privacy", title: "Fast connection? Keep it private and safe", text: "Speed is only half of a good connection. Protect what travels over it, on every device in your home." },
  rail: { badge: "30-day money-back guarantee", points: { vpn: ["Hides your IP address", "Encrypts traffic on public Wi-Fi", "Unlimited devices"], antivirus: ["Real-time malware scanning", "Windows, macOS and Android", "Certified by AV-TEST"], adblock: ["Blocks ads and trackers", "Removes cookie pop-ups", "Works in your browser"], antiscam: ["Checks suspicious texts and calls", "Blocks scam websites", "Email scam checker"] } } as RailInfo,
  offers: {
    vpn: { title: "Keep your browsing private with Surfshark VPN", text: "Hide your IP on every device. 30-day money-back guarantee.", cta: "Get Surfshark VPN", short: "Private, encrypted browsing" },
    antivirus: { title: "Real-time virus protection from Surfshark", text: "Antivirus for Windows, macOS and Android that scans in the background.", cta: "Protect my device", short: "Real-time malware protection" },
    adblock: { title: "Browse without ads and trackers", text: "Surfshark's ad blocker removes ads, trackers and cookie pop-ups.", cta: "Block ads", short: "Blocks ads and trackers" },
    antiscam: { title: "Stop scam texts, calls and fake sites", text: "Surfshark Scam Protection warns you before you get tricked.", cta: "Get protected", short: "Flags scam texts and sites" },
  } as Record<"vpn" | "antivirus" | "adblock" | "antiscam", Offer>,
};
export type AffiliateMessages = typeof en;

const fr: AffiliateMessages = {
  sponsored: "Sponsorisé",
  disclosure: "Publicité · Nous touchons une commission si vous achetez via notre lien, sans frais pour vous.",
  popup: {
    eyebrow: "Vérification de confidentialité",
    title: "Votre adresse IP est visible par tous les sites que vous visitez",
    titleCountry: "Vous naviguez depuis {country} ? Tous les sites peuvent voir ceci",
    text: "Les sites, les annonceurs et votre fournisseur voient les informations ci-dessous. Un VPN masque votre adresse IP et chiffre votre connexion.",
    ip: "Adresse IP",
    isp: "Fournisseur",
    location: "Localisation",
    visible: "Visible",
    headroom: "Votre connexion de {speed} Mbit/s a largement la marge nécessaire pour un VPN.",
    bullets: [
      "Masque votre IP et chiffre votre trafic, même sur un WiFi public",
      "Plus de 4 500 serveurs dans 100 pays",
      "Appareils illimités avec un seul abonnement",
      "Satisfait ou remboursé pendant 30 jours",
    ],
    cta: "Obtenir Surfshark VPN",
    later: "Plus tard",
    close: "Fermer",
  },
  card: {
    title: "Protégez tous les appareils que vous testez",
    text: "Surfshark réunit VPN, antivirus, bloqueur de pubs et protection contre les arnaques.",
    see: "Voir l’offre",
  },
  guide: { eyebrow: "Débit + confidentialité", title: "Bonne connexion ? Gardez-la privée et sûre", text: "Le débit ne fait pas tout. Protégez ce qui circule sur votre connexion, sur tous les appareils de la maison." },
  rail: { badge: "Satisfait ou remboursé 30 jours", points: { vpn: ["Masque votre adresse IP", "Chiffre le trafic sur le Wi-Fi public", "Appareils illimités"], antivirus: ["Analyse anti-malware en temps réel", "Windows, macOS et Android", "Certifié par AV-TEST"], adblock: ["Bloque pubs et traqueurs", "Supprime les bandeaux cookies", "Fonctionne dans votre navigateur"], antiscam: ["Vérifie SMS et appels suspects", "Bloque les sites frauduleux", "Détecte les e-mails frauduleux"] } },
  offers: {
    vpn: { title: "Naviguez en privé avec Surfshark VPN", text: "Masquez votre IP sur tous vos appareils. Satisfait ou remboursé 30 jours.", cta: "Obtenir Surfshark VPN", short: "Navigation privée et chiffrée" },
    antivirus: { title: "Protection antivirus en temps réel par Surfshark", text: "Antivirus pour Windows, macOS et Android qui analyse en arrière-plan.", cta: "Protéger mon appareil", short: "Protection contre les malwares" },
    adblock: { title: "Naviguez sans pubs ni traqueurs", text: "Le bloqueur de Surfshark supprime pubs, traqueurs et bandeaux cookies.", cta: "Bloquer les pubs", short: "Bloque pubs et traqueurs" },
    antiscam: { title: "Stoppez SMS, appels et faux sites frauduleux", text: "La protection anti-arnaque de Surfshark vous alerte avant que vous soyez piégé.", cta: "Me protéger", short: "Signale SMS et sites frauduleux" },
  },
};

const es: AffiliateMessages = {
  sponsored: "Patrocinado",
  disclosure: "Anuncio · Ganamos una comisión si compras con nuestro enlace, sin coste extra para ti.",
  popup: {
    eyebrow: "Revisión de privacidad",
    title: "Tu dirección IP es visible para todas las webs que visitas",
    titleCountry: "¿Navegas desde {country}? Todas las webs pueden ver esto",
    text: "Las webs, los anunciantes y tu proveedor ven los datos de abajo. Una VPN oculta tu IP y cifra tu conexión.",
    ip: "Dirección IP",
    isp: "Proveedor",
    location: "Ubicación",
    visible: "Visible",
    headroom: "Tu conexión de {speed} Mbps tiene margen de sobra para usar una VPN.",
    bullets: [
      "Oculta tu IP y cifra tu tráfico, incluso en WiFi públicas",
      "Más de 4.500 servidores en 100 países",
      "Dispositivos ilimitados con una sola suscripción",
      "Garantía de devolución de 30 días",
    ],
    cta: "Conseguir Surfshark VPN",
    later: "Ahora no",
    close: "Cerrar",
  },
  card: {
    title: "Protege todos los dispositivos en los que haces el test",
    text: "Surfshark reúne VPN, antivirus, bloqueador de anuncios y protección contra estafas.",
    see: "Ver oferta",
  },
  guide: { eyebrow: "Velocidad + privacidad", title: "¿Buena conexión? Mantenla privada y segura", text: "La velocidad es solo la mitad de una buena conexión. Protege lo que viaja por ella en todos los dispositivos de tu casa." },
  rail: { badge: "Garantía de reembolso de 30 días", points: { vpn: ["Oculta tu dirección IP", "Cifra el tráfico en Wi-Fi público", "Dispositivos ilimitados"], antivirus: ["Análisis de malware en tiempo real", "Windows, macOS y Android", "Certificado por AV-TEST"], adblock: ["Bloquea anuncios y rastreadores", "Elimina los avisos de cookies", "Funciona en tu navegador"], antiscam: ["Revisa SMS y llamadas sospechosas", "Bloquea webs fraudulentas", "Detecta correos de estafa"] } },
  offers: {
    vpn: { title: "Navega en privado con Surfshark VPN", text: "Oculta tu IP en todos tus dispositivos. Garantía de devolución de 30 días.", cta: "Conseguir Surfshark VPN", short: "Navegación privada y cifrada" },
    antivirus: { title: "Protección antivirus en tiempo real de Surfshark", text: "Antivirus para Windows, macOS y Android que analiza en segundo plano.", cta: "Proteger mi dispositivo", short: "Protección contra malware" },
    adblock: { title: "Navega sin anuncios ni rastreadores", text: "El bloqueador de Surfshark elimina anuncios, rastreadores y avisos de cookies.", cta: "Bloquear anuncios", short: "Bloquea anuncios y rastreadores" },
    antiscam: { title: "Frena SMS, llamadas y webs fraudulentas", text: "La protección contra estafas de Surfshark te avisa antes de que caigas.", cta: "Protegerme", short: "Detecta SMS y webs fraudulentas" },
  },
};

const ar: AffiliateMessages = {
  sponsored: "محتوى مموَّل",
  disclosure: "إعلان · نحصل على عمولة إذا اشتريت عبر رابطنا، دون أي تكلفة إضافية عليك.",
  popup: {
    eyebrow: "فحص الخصوصية",
    title: "عنوان IP الخاص بك مرئي لكل موقع تزوره",
    titleCountry: "تتصفح من {country}؟ كل موقع تزوره يرى هذه المعلومات",
    text: "المواقع والمعلنون ومزوّد الإنترنت يرون المعلومات أدناه. شبكة VPN تُخفي عنوان IP وتشفّر اتصالك.",
    ip: "عنوان IP",
    isp: "مزوّد الخدمة",
    location: "الموقع",
    visible: "مرئي",
    headroom: "اتصالك بسرعة {speed} ميغابت/ث يكفي بسهولة لاستخدام VPN.",
    bullets: [
      "يُخفي عنوان IP ويشفّر بياناتك، حتى على شبكات WiFi العامة",
      "أكثر من 4500 خادم في 100 دولة",
      "عدد غير محدود من الأجهزة باشتراك واحد",
      "ضمان استرداد المال خلال 30 يومًا",
    ],
    cta: "احصل على Surfshark VPN",
    later: "ليس الآن",
    close: "إغلاق",
  },
  card: {
    title: "احمِ كل جهاز تختبر عليه",
    text: "يجمع Surfshark بين VPN ومضاد فيروسات ومانع إعلانات والحماية من الاحتيال.",
    see: "عرض العرض",
  },
  guide: { eyebrow: "السرعة + الخصوصية", title: "اتصال سريع؟ حافظ على خصوصيته وأمانه", text: "السرعة نصف الاتصال الجيد فقط. احمِ ما ينتقل عبره على كل أجهزة منزلك." },
  rail: { badge: "ضمان استرداد الأموال 30 يومًا", points: { vpn: ["يخفي عنوان IP الخاص بك", "يشفّر اتصالك على شبكات Wi-Fi العامة", "عدد غير محدود من الأجهزة"], antivirus: ["فحص فوري للبرمجيات الخبيثة", "Windows وmacOS وAndroid", "معتمد من AV-TEST"], adblock: ["يحجب الإعلانات والمتتبعات", "يزيل نوافذ ملفات الارتباط", "يعمل داخل متصفحك"], antiscam: ["يفحص الرسائل والمكالمات المشبوهة", "يحجب مواقع الاحتيال", "يكشف رسائل البريد الاحتيالية"] } },
  offers: {
    vpn: { title: "تصفّح بخصوصية مع Surfshark VPN", text: "أخفِ عنوان IP على كل أجهزتك. ضمان استرداد المال 30 يومًا.", cta: "احصل على Surfshark VPN", short: "تصفّح خاص ومشفّر" },
    antivirus: { title: "حماية فورية من الفيروسات من Surfshark", text: "مضاد فيروسات لويندوز وماك وأندرويد يفحص في الخلفية.", cta: "احمِ جهازي", short: "حماية فورية من البرمجيات الخبيثة" },
    adblock: { title: "تصفّح بلا إعلانات ولا متتبعات", text: "مانع الإعلانات من Surfshark يزيل الإعلانات والمتتبعات ونوافذ ملفات تعريف الارتباط.", cta: "احجب الإعلانات", short: "يحجب الإعلانات والمتتبعات" },
    antiscam: { title: "أوقف رسائل ومكالمات ومواقع الاحتيال", text: "حماية Surfshark من الاحتيال تنبّهك قبل أن تقع في الفخ.", cta: "احمِ نفسك", short: "ينبّه من رسائل ومواقع الاحتيال" },
  },
};

const ru: AffiliateMessages = {
  sponsored: "Реклама",
  disclosure: "Реклама · Мы получаем комиссию, если вы купите по нашей ссылке, для вас это бесплатно.",
  popup: {
    eyebrow: "Проверка конфиденциальности",
    title: "Ваш IP-адрес видит каждый сайт, который вы открываете",
    titleCountry: "Вы в {country}? Каждый сайт видит эти данные",
    text: "Сайты, рекламодатели и ваш провайдер видят данные ниже. VPN скрывает ваш IP-адрес и шифрует соединение.",
    ip: "IP-адрес",
    isp: "Провайдер",
    location: "Местоположение",
    visible: "Видно",
    headroom: "Вашего соединения {speed} Мбит/с с запасом хватит для VPN.",
    bullets: [
      "Скрывает IP и шифрует трафик, даже в публичном WiFi",
      "Более 4500 серверов в 100 странах",
      "Неограниченное число устройств в одной подписке",
      "30 дней на возврат денег",
    ],
    cta: "Получить Surfshark VPN",
    later: "Не сейчас",
    close: "Закрыть",
  },
  card: {
    title: "Защитите каждое устройство, которое вы проверяете",
    text: "Surfshark объединяет VPN, антивирус, блокировщик рекламы и защиту от мошенников.",
    see: "Смотреть",
  },
  guide: { eyebrow: "Скорость + приватность", title: "Быстрый интернет? Сделайте его приватным и безопасным", text: "Скорость — лишь половина хорошего подключения. Защитите то, что по нему передаётся, на всех устройствах дома." },
  rail: { badge: "30 дней гарантии возврата денег", points: { vpn: ["Скрывает ваш IP-адрес", "Шифрует трафик в публичных Wi-Fi", "Неограниченное число устройств"], antivirus: ["Защита от вирусов в реальном времени", "Windows, macOS и Android", "Сертифицирован AV-TEST"], adblock: ["Блокирует рекламу и трекеры", "Убирает окна cookie", "Работает в браузере"], antiscam: ["Проверяет подозрительные SMS и звонки", "Блокирует мошеннические сайты", "Проверка писем на мошенничество"] } },
  offers: {
    vpn: { title: "Конфиденциальный интернет с Surfshark VPN", text: "Скрывайте IP на всех устройствах. 30 дней на возврат денег.", cta: "Получить Surfshark VPN", short: "Приватный зашифрованный интернет" },
    antivirus: { title: "Антивирус Surfshark с защитой в реальном времени", text: "Антивирус для Windows, macOS и Android, работающий в фоне.", cta: "Защитить устройство", short: "Защита от вредоносных программ" },
    adblock: { title: "Интернет без рекламы и трекеров", text: "Блокировщик Surfshark убирает рекламу, трекеры и окна cookie.", cta: "Блокировать рекламу", short: "Блокирует рекламу и трекеры" },
    antiscam: { title: "Остановите мошеннические SMS, звонки и сайты", text: "Защита Surfshark от мошенников предупредит вас заранее.", cta: "Защититься", short: "Предупреждает о мошенниках" },
  },
};

export const affiliateMessages: Record<Locale, AffiliateMessages> = { en, fr, es, ar, ru };
