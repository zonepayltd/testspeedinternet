import type { Locale } from "../config";

// Built-in "Advertise with us" house ad (banner + side-rail versions).
const en = {
  eyebrow: "Ad space available",
  titleLead: "Promote",
  titleHighlight: "your brand here",
  text: "Reach thousands of people testing their internet every month.",
  chips: ["Desktop & mobile", "5 languages", "Live stats"],
  cta: "Advertise with us",
  railTitle: "Your brand here",
  railText: "Reach people who care about fast internet.",
  railPoints: ["Real, engaged visitors", "Banners, cards & native ads", "Clear monthly reports"],
  interstitial: { label: "Advertisement", close: "Close ad", continue: "Continue to site" },
  product: {
    eyebrow: "Featured product spot",
    titleLead: "Add",
    titleHighlight: "your product here",
    text: "Show your product to people comparing internet speeds, routers and providers.",
    chips: ["Native placement", "Desktop & mobile", "Clicks & reports"],
    cta: "Feature my product",
    railTitle: "Your product here",
    railText: "Put your product in front of tech-savvy buyers.",
    railPoints: ["Seen while people test", "Image, title & button", "Pay per month, no surprises"],
  },
};
export type PromoAdMessages = typeof en;

const fr: PromoAdMessages = {
  eyebrow: "Espace publicitaire disponible",
  titleLead: "Faites connaître",
  titleHighlight: "votre marque ici",
  text: "Touchez chaque mois des milliers de personnes qui testent leur connexion Internet.",
  chips: ["Ordinateur & mobile", "5 langues", "Statistiques en direct"],
  cta: "Annoncez chez nous",
  railTitle: "Votre marque ici",
  railText: "Touchez des internautes exigeants sur la vitesse.",
  railPoints: ["Visiteurs réels et engagés", "Bannières, cartes et natif", "Rapports mensuels clairs"],
  interstitial: { label: "Publicité", close: "Fermer la publicité", continue: "Continuer vers le site" },
  product: {
    eyebrow: "Emplacement produit",
    titleLead: "Ajoutez",
    titleHighlight: "votre produit ici",
    text: "Montrez votre produit aux internautes qui comparent débits, box et fournisseurs.",
    chips: ["Format natif", "Ordinateur & mobile", "Clics & rapports"],
    cta: "Mettre mon produit en avant",
    railTitle: "Votre produit ici",
    railText: "Votre produit devant des acheteurs connectés.",
    railPoints: ["Vu pendant les tests", "Image, titre et bouton", "Prix mensuel, sans surprise"],
  },
};

const es: PromoAdMessages = {
  eyebrow: "Espacio publicitario disponible",
  titleLead: "Promociona",
  titleHighlight: "tu marca aquí",
  text: "Llega cada mes a miles de personas que prueban su conexión a internet.",
  chips: ["Ordenador y móvil", "5 idiomas", "Estadísticas en vivo"],
  cta: "Anúnciate con nosotros",
  railTitle: "Tu marca aquí",
  railText: "Llega a personas que valoran un internet rápido.",
  railPoints: ["Visitantes reales y activos", "Banners, tarjetas y nativos", "Informes mensuales claros"],
  interstitial: { label: "Publicidad", close: "Cerrar anuncio", continue: "Continuar al sitio" },
  product: {
    eyebrow: "Espacio para productos",
    titleLead: "Añade",
    titleHighlight: "tu producto aquí",
    text: "Muestra tu producto a quienes comparan velocidades, routers y proveedores.",
    chips: ["Formato nativo", "Ordenador y móvil", "Clics e informes"],
    cta: "Destacar mi producto",
    railTitle: "Tu producto aquí",
    railText: "Tu producto ante compradores tecnológicos.",
    railPoints: ["Visto mientras hacen el test", "Imagen, título y botón", "Precio mensual, sin sorpresas"],
  },
};

const ar: PromoAdMessages = {
  eyebrow: "مساحة إعلانية متاحة",
  titleLead: "روّج",
  titleHighlight: "لعلامتك التجارية هنا",
  text: "صِل إلى آلاف الأشخاص الذين يختبرون سرعة الإنترنت كل شهر.",
  chips: ["الحاسوب والجوال", "5 لغات", "إحصاءات مباشرة"],
  cta: "أعلن معنا",
  railTitle: "علامتك التجارية هنا",
  railText: "صِل إلى من يهتمون بإنترنت سريع.",
  railPoints: ["زوار حقيقيون ومتفاعلون", "بانرات وبطاقات وإعلانات أصلية", "تقارير شهرية واضحة"],
  interstitial: { label: "إعلان", close: "إغلاق الإعلان", continue: "متابعة إلى الموقع" },
  product: {
    eyebrow: "مساحة لعرض المنتجات",
    titleLead: "أضف",
    titleHighlight: "منتجك هنا",
    text: "اعرض منتجك لمن يقارنون سرعات الإنترنت وأجهزة الراوتر والمزوّدين.",
    chips: ["إعلان أصلي", "الحاسوب والجوال", "نقرات وتقارير"],
    cta: "اعرض منتجي",
    railTitle: "منتجك هنا",
    railText: "ضع منتجك أمام مشترين مهتمين بالتقنية.",
    railPoints: ["يظهر أثناء الاختبار", "صورة وعنوان وزر", "سعر شهري واضح"],
  },
};

const ru: PromoAdMessages = {
  eyebrow: "Рекламное место свободно",
  titleLead: "Разместите",
  titleHighlight: "ваш бренд здесь",
  text: "Тысячи людей каждый месяц проверяют у нас скорость интернета.",
  chips: ["ПК и мобильные", "5 языков", "Живая статистика"],
  cta: "Разместить рекламу",
  railTitle: "Ваш бренд здесь",
  railText: "Аудитория, которой важен быстрый интернет.",
  railPoints: ["Реальные, вовлечённые посетители", "Баннеры, карточки и нативная реклама", "Понятные ежемесячные отчёты"],
  interstitial: { label: "Реклама", close: "Закрыть рекламу", continue: "Перейти на сайт" },
  product: {
    eyebrow: "Место для товара",
    titleLead: "Добавьте",
    titleHighlight: "ваш продукт здесь",
    text: "Покажите продукт людям, которые сравнивают скорость, роутеры и провайдеров.",
    chips: ["Нативный формат", "ПК и мобильные", "Клики и отчёты"],
    cta: "Разместить продукт",
    railTitle: "Ваш продукт здесь",
    railText: "Ваш продукт перед технически грамотной аудиторией.",
    railPoints: ["Видят во время теста", "Фото, заголовок и кнопка", "Фиксированная цена в месяц"],
  },
};

export const promoAdMessages: Record<Locale, PromoAdMessages> = { en, fr, es, ar, ru };
