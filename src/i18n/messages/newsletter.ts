import type { Locale } from "../config";

// Footer newsletter sign-up + unsubscribe page + welcome email.
const en = {
  title: "Get new speed guides in your inbox",
  text: "New articles on WiFi, speed and providers, about twice a month. No spam, unsubscribe anytime.",
  label: "Email address",
  placeholder: "you@example.com",
  button: "Subscribe",
  sending: "Subscribing…",
  consent: "By subscribing you agree to our {privacy}.",
  privacy: "Privacy Policy",
  success: "You're subscribed! New guides will land in your inbox.",
  already: "You're already subscribed, thanks for reading!",
  errors: {
    email: "Please enter a valid email address.",
    tooMany: "Too many attempts. Please try again in a few minutes.",
    generic: "Something went wrong. Please try again.",
  },
  unsub: {
    metaTitle: "Unsubscribe",
    okTitle: "You're unsubscribed",
    okText: "You won't receive our newsletter anymore. You can subscribe again anytime from the footer of any page.",
    badTitle: "Link not valid",
    badText: "This unsubscribe link is invalid or has already been used. If you still get our emails, reply to one of them and we'll remove you.",
    home: "Back to the homepage",
  },
  mail: {
    subject: "Welcome to the TestSpeedInternet newsletter",
    title: "You're subscribed",
    intro: "Thanks for subscribing! About twice a month we'll send you our newest guides on WiFi, internet speed and providers.",
    button: "Read the latest articles",
    unsubscribe: "Don't want these emails? Unsubscribe",
  },
};
export type NewsletterMessages = typeof en;

const fr: NewsletterMessages = {
  title: "Recevez nos nouveaux guides par e-mail",
  text: "Nouveaux articles sur le Wi-Fi, le débit et les fournisseurs, environ deux fois par mois. Pas de spam, désinscription à tout moment.",
  label: "Adresse e-mail",
  placeholder: "vous@exemple.com",
  button: "S'abonner",
  sending: "Inscription…",
  consent: "En vous abonnant, vous acceptez notre {privacy}.",
  privacy: "Politique de confidentialité",
  success: "Vous êtes abonné ! Nos nouveaux guides arriveront dans votre boîte mail.",
  already: "Vous êtes déjà abonné, merci de nous lire !",
  errors: {
    email: "Veuillez saisir une adresse e-mail valide.",
    tooMany: "Trop de tentatives. Réessayez dans quelques minutes.",
    generic: "Une erreur est survenue. Veuillez réessayer.",
  },
  unsub: {
    metaTitle: "Désinscription",
    okTitle: "Vous êtes désinscrit",
    okText: "Vous ne recevrez plus notre newsletter. Vous pouvez vous réabonner à tout moment depuis le bas de chaque page.",
    badTitle: "Lien non valide",
    badText: "Ce lien de désinscription est invalide ou a déjà été utilisé. Si vous recevez encore nos e-mails, répondez à l'un d'eux et nous vous retirerons.",
    home: "Retour à l'accueil",
  },
  mail: {
    subject: "Bienvenue dans la newsletter TestSpeedInternet",
    title: "Vous êtes abonné",
    intro: "Merci pour votre inscription ! Environ deux fois par mois, nous vous enverrons nos nouveaux guides sur le Wi-Fi, le débit et les fournisseurs.",
    button: "Lire les derniers articles",
    unsubscribe: "Vous ne souhaitez plus ces e-mails ? Se désinscrire",
  },
};

const es: NewsletterMessages = {
  title: "Recibe nuestras nuevas guías por correo",
  text: "Nuevos artículos sobre WiFi, velocidad y proveedores, unas dos veces al mes. Sin spam, date de baja cuando quieras.",
  label: "Correo electrónico",
  placeholder: "tu@ejemplo.com",
  button: "Suscribirme",
  sending: "Suscribiendo…",
  consent: "Al suscribirte aceptas nuestra {privacy}.",
  privacy: "Política de privacidad",
  success: "¡Ya estás suscrito! Las nuevas guías llegarán a tu bandeja de entrada.",
  already: "Ya estás suscrito, ¡gracias por leernos!",
  errors: {
    email: "Introduce un correo electrónico válido.",
    tooMany: "Demasiados intentos. Inténtalo de nuevo en unos minutos.",
    generic: "Algo salió mal. Inténtalo de nuevo.",
  },
  unsub: {
    metaTitle: "Darse de baja",
    okTitle: "Te has dado de baja",
    okText: "Ya no recibirás nuestro boletín. Puedes volver a suscribirte cuando quieras desde el pie de cualquier página.",
    badTitle: "Enlace no válido",
    badText: "Este enlace para darse de baja no es válido o ya se usó. Si sigues recibiendo nuestros correos, responde a uno y te daremos de baja.",
    home: "Volver al inicio",
  },
  mail: {
    subject: "Bienvenido al boletín de TestSpeedInternet",
    title: "Ya estás suscrito",
    intro: "¡Gracias por suscribirte! Unas dos veces al mes te enviaremos nuestras nuevas guías sobre WiFi, velocidad de internet y proveedores.",
    button: "Leer los últimos artículos",
    unsubscribe: "¿No quieres estos correos? Darse de baja",
  },
};

const ar: NewsletterMessages = {
  title: "احصل على أدلّة السرعة الجديدة في بريدك",
  text: "مقالات جديدة عن الواي فاي والسرعة والمزوّدين, نحو مرتين في الشهر. بلا رسائل مزعجة، ويمكنك إلغاء الاشتراك في أي وقت.",
  label: "البريد الإلكتروني",
  placeholder: "you@example.com",
  button: "اشترك",
  sending: "جارٍ الاشتراك…",
  consent: "باشتراكك فإنك توافق على {privacy}.",
  privacy: "سياسة الخصوصية",
  success: "تم اشتراكك! ستصلك الأدلّة الجديدة إلى بريدك.",
  already: "أنت مشترك بالفعل, شكرًا لمتابعتك!",
  errors: {
    email: "يرجى إدخال بريد إلكتروني صحيح.",
    tooMany: "محاولات كثيرة. حاول مرة أخرى بعد بضع دقائق.",
    generic: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
  },
  unsub: {
    metaTitle: "إلغاء الاشتراك",
    okTitle: "تم إلغاء اشتراكك",
    okText: "لن تصلك نشرتنا بعد الآن. يمكنك الاشتراك مجددًا في أي وقت من أسفل أي صفحة.",
    badTitle: "الرابط غير صالح",
    badText: "رابط إلغاء الاشتراك هذا غير صالح أو استُخدم من قبل. إذا كانت رسائلنا لا تزال تصلك، فرُدّ على إحداها وسنزيلك.",
    home: "العودة إلى الصفحة الرئيسية",
  },
  mail: {
    subject: "مرحبًا بك في نشرة TestSpeedInternet",
    title: "تم اشتراكك",
    intro: "شكرًا لاشتراكك! سنرسل إليك نحو مرتين في الشهر أحدث أدلّتنا عن الواي فاي وسرعة الإنترنت والمزوّدين.",
    button: "اقرأ أحدث المقالات",
    unsubscribe: "لا تريد هذه الرسائل؟ إلغاء الاشتراك",
  },
};

const ru: NewsletterMessages = {
  title: "Новые гайды о скорости, на вашу почту",
  text: "Новые статьи о Wi-Fi, скорости и провайдерах, примерно дважды в месяц. Без спама, отписаться можно в любой момент.",
  label: "Электронная почта",
  placeholder: "you@example.com",
  button: "Подписаться",
  sending: "Подписываем…",
  consent: "Подписываясь, вы соглашаетесь с нашей {privacy}.",
  privacy: "Политикой конфиденциальности",
  success: "Вы подписаны! Новые гайды будут приходить на вашу почту.",
  already: "Вы уже подписаны: спасибо, что читаете нас!",
  errors: {
    email: "Введите корректный адрес электронной почты.",
    tooMany: "Слишком много попыток. Попробуйте через несколько минут.",
    generic: "Что-то пошло не так. Попробуйте ещё раз.",
  },
  unsub: {
    metaTitle: "Отписка",
    okTitle: "Вы отписались",
    okText: "Вы больше не будете получать нашу рассылку. Подписаться снова можно в любой момент внизу любой страницы.",
    badTitle: "Ссылка недействительна",
    badText: "Эта ссылка для отписки недействительна или уже использована. Если письма всё ещё приходят, ответьте на одно из них, и мы вас удалим.",
    home: "На главную",
  },
  mail: {
    subject: "Добро пожаловать в рассылку TestSpeedInternet",
    title: "Вы подписаны",
    intro: "Спасибо за подписку! Примерно дважды в месяц мы будем присылать новые гайды о Wi-Fi, скорости интернета и провайдерах.",
    button: "Читать новые статьи",
    unsubscribe: "Не хотите получать эти письма? Отписаться",
  },
};

const de: NewsletterMessages = {
  title: "Neue Speed-Ratgeber direkt in Ihr Postfach",
  text: "Neue Artikel zu WLAN, Geschwindigkeit und Anbietern, etwa zweimal im Monat. Kein Spam, jederzeit abbestellbar.",
  label: "E-Mail-Adresse",
  placeholder: "sie@beispiel.de",
  button: "Abonnieren",
  sending: "Wird abonniert…",
  consent: "Mit dem Abonnement stimmen Sie unserer {privacy} zu.",
  privacy: "Datenschutzerklärung",
  success: "Sie haben abonniert! Neue Ratgeber landen ab jetzt in Ihrem Postfach.",
  already: "Sie haben bereits abonniert – danke fürs Lesen!",
  errors: {
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    tooMany: "Zu viele Versuche. Bitte versuchen Sie es in ein paar Minuten erneut.",
    generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
  },
  unsub: {
    metaTitle: "Abmelden",
    okTitle: "Sie wurden abgemeldet",
    okText: "Sie erhalten unseren Newsletter nicht mehr. Sie können sich jederzeit über die Fußzeile jeder Seite wieder anmelden.",
    badTitle: "Link ungültig",
    badText: "Dieser Abmeldelink ist ungültig oder wurde bereits verwendet. Falls Sie weiterhin E-Mails von uns erhalten, antworten Sie einfach auf eine davon und wir tragen Sie aus.",
    home: "Zurück zur Startseite",
  },
  mail: {
    subject: "Willkommen beim TestSpeedInternet-Newsletter",
    title: "Sie haben abonniert",
    intro: "Danke für Ihr Abonnement! Etwa zweimal im Monat senden wir Ihnen unsere neuesten Ratgeber zu WLAN, Internetgeschwindigkeit und Anbietern.",
    button: "Neueste Artikel lesen",
    unsubscribe: "Keine E-Mails mehr erhalten? Abmelden",
  },
};

const tr: NewsletterMessages = {
  title: "Yeni hız rehberleri e-posta kutunuza gelsin",
  text: "WiFi, internet hızı ve sağlayıcılar hakkında yeni yazılar, ayda yaklaşık iki kez. Spam yok, istediğiniz zaman abonelikten çıkabilirsiniz.",
  label: "E-posta adresi",
  placeholder: "siz@ornek.com",
  button: "Abone ol",
  sending: "Abone olunuyor…",
  consent: "Abone olarak {privacy} metnimizi kabul etmiş olursunuz.",
  privacy: "Gizlilik Politikası",
  success: "Abone oldunuz! Yeni rehberler e-posta kutunuza gelecek.",
  already: "Zaten abonesiniz, okuduğunuz için teşekkürler!",
  errors: {
    email: "Lütfen geçerli bir e-posta adresi girin.",
    tooMany: "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.",
    generic: "Bir şeyler ters gitti. Lütfen tekrar deneyin.",
  },
  unsub: {
    metaTitle: "Abonelikten çık",
    okTitle: "Abonelikten çıktınız",
    okText: "Artık bültenimizi almayacaksınız. Dilediğiniz zaman herhangi bir sayfanın alt kısmından yeniden abone olabilirsiniz.",
    badTitle: "Bağlantı geçersiz",
    badText: "Bu abonelikten çıkma bağlantısı geçersiz veya daha önce kullanılmış. E-postalarımızı almaya devam ediyorsanız birini yanıtlayın, sizi listeden çıkaralım.",
    home: "Ana sayfaya dön",
  },
  mail: {
    subject: "TestSpeedInternet bültenine hoş geldiniz",
    title: "Abone oldunuz",
    intro: "Abone olduğunuz için teşekkürler! Ayda yaklaşık iki kez WiFi, internet hızı ve sağlayıcılar hakkındaki en yeni rehberlerimizi göndereceğiz.",
    button: "En yeni yazıları okuyun",
    unsubscribe: "Bu e-postaları istemiyor musunuz? Abonelikten çıkın",
  },
};

export const newsletterMessages: Record<Locale, NewsletterMessages> = { en, fr, es, de, tr, ar, ru };
