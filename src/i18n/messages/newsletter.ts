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

export const newsletterMessages: Record<Locale, NewsletterMessages> = { en, fr, es, ar, ru };
