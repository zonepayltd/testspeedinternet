import type { Locale } from "../../config";
import type { LegalDoc } from "../legal";

const en: LegalDoc = {
  meta: {
    title: "Privacy Policy",
    description:
      "How TestSpeedInternet, operated by ZONEPAY LTD, handles your data when you run an internet speed test or use our IP tools, including cookies and Google AdSense.",
  },
  badge: "Legal",
  title: "Privacy Policy",
  intro:
    "This Privacy Policy explains how {brand}, operated by {company}, handles information when you use our website and tools.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        '{brand} ("we", "us") is a free internet speed test and IP information service operated by {company}. You can reach us at {email}.',
      ],
    },
    {
      id: "information-we-process",
      heading: "Information we process",
      body: [
        "When you run a speed test or use our IP tools, we process your public IP address and technical data such as approximate location (city and country), your internet service provider (ISP), connection type and browser information.",
        "We use this data only to display your results and to power features like location, provider and IP reputation. Running a test never requires your name, and we do not sell your personal data.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Accounts and reviews",
      body: [
        "Creating an account is optional. If you sign up we store your full name, email address, phone number, country and a securely hashed password (never the password itself), together with the speed tests you run while signed in, so you can see your history and compare results. We send you an email to confirm your address and, if you ask, to reset your password.",
        "If you write a review of your internet provider, we publish your rating, comment, first name, country and, when the review follows a test, the speeds measured. Your email address is never shown publicly; we use it only to confirm the review. You can edit your profile, export your data or delete your account (and your reviews) at any time from your dashboard, or by contacting {email}.",
        "If you subscribe to our newsletter, we store your email address, language and approximate country to send you new articles about twice a month. Every email includes an unsubscribe link, and you can also ask us to remove you at {email}.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Third-party services",
      body: [
        "To provide the service we rely on trusted third parties:",
        {
          list: [
            "Cloudflare (speed-test data servers)",
            "ip-api.com (IP geolocation)",
            "proxycheck.io (IP reputation)",
            "Logo.dev (provider logos)",
            "flagcdn.com (country flags)",
            "OpenStreetMap (maps)",
          ],
        },
        "When a feature loads, your IP may be shared with the relevant provider to return a result.",
      ],
    },
    {
      id: "advertising",
      heading: "Advertising (Google AdSense)",
      body: [
        "We may display ads through Google AdSense and other partners. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visits.",
        "You can opt out of personalized advertising by visiting [Google Ads Settings](https://adssettings.google.com), and you can manage cookies through your browser. In regions where it is required (such as the EEA and UK), we ask for your consent before non-essential and advertising cookies are used.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies and analytics",
      body: [
        "We use a small number of cookies for essential functionality, optional analytics (such as Google Analytics) and, where enabled, advertising. Analytics help us understand aggregate, anonymous usage so we can improve the service. You can clear or block cookies in your browser at any time.",
        "Our [Cookie Policy](/cookies) lists the cookies we use and how to control them.",
      ],
    },
    {
      id: "data-retention",
      heading: "Data retention",
      body: [
        "Speed test measurements run in your browser and are shown to you in real time. We do not build a personal profile from your individual test results or IP address.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: [
        "Depending on where you live, you may have rights to access, correct or delete personal data we hold about you. To make a request, email {email} and we will respond in line with applicable law.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Children's privacy",
      body: [
        "Our service is intended for a general audience and is not directed at children under 13. We do not knowingly collect personal data from children.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: [
        'We may update this Privacy Policy from time to time. Material changes will be reflected by the "Last updated" date at the top of this page.',
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [
        "For any privacy question, contact {company} at {email} or use our [contact page](/contact).",
      ],
    },
  ],
};

const fr: LegalDoc = {
  meta: {
    title: "Politique de confidentialité",
    description:
      "Comment TestSpeedInternet, exploité par ZONEPAY LTD, traite vos données lors d'un test de débit Internet ou de l'utilisation de nos outils IP, cookies et Google AdSense inclus.",
  },
  badge: "Mentions légales",
  title: "Politique de confidentialité",
  intro:
    "La présente Politique de confidentialité explique comment {brand}, exploité par {company}, traite les informations lorsque vous utilisez notre site web et nos outils.",
  sections: [
    {
      id: "who-we-are",
      heading: "Qui sommes-nous",
      body: [
        "{brand} (« nous ») est un service gratuit de test de vitesse Internet et d'informations sur les adresses IP exploité par {company}. Vous pouvez nous contacter à l'adresse {email}.",
      ],
    },
    {
      id: "information-we-process",
      heading: "Informations que nous traitons",
      body: [
        "Lorsque vous lancez un test de vitesse ou utilisez nos outils IP, nous traitons votre adresse IP publique ainsi que des données techniques telles que votre localisation approximative (ville et pays), votre fournisseur d'accès à Internet (FAI), votre type de connexion et des informations sur votre navigateur.",
        "Nous utilisons ces données uniquement pour afficher vos résultats et faire fonctionner des fonctionnalités comme la localisation, l'identification du fournisseur et la réputation IP. Un test ne nécessite jamais votre nom, et nous ne vendons pas vos données personnelles.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Comptes et avis",
      body: [
        "La création d'un compte est facultative. Si vous vous inscrivez, nous conservons votre nom complet, votre adresse e-mail, votre numéro de téléphone, votre pays et un mot de passe chiffré de manière sécurisée (jamais le mot de passe lui-même), ainsi que les tests effectués en étant connecté, afin que vous puissiez consulter votre historique et comparer vos résultats. Nous vous envoyons un e-mail pour confirmer votre adresse et, à votre demande, pour réinitialiser votre mot de passe.",
        "Si vous publiez un avis sur votre fournisseur d'accès, nous affichons votre note, votre commentaire, votre prénom, votre pays et, lorsque l'avis suit un test, les débits mesurés. Votre adresse e-mail n'est jamais affichée ; elle sert uniquement à confirmer l'avis. Vous pouvez modifier votre profil, exporter vos données ou supprimer votre compte (et vos avis) à tout moment depuis votre tableau de bord, ou en écrivant à {email}.",
        "Si vous vous abonnez à notre newsletter, nous conservons votre adresse e-mail, votre langue et votre pays approximatif pour vous envoyer nos nouveaux articles environ deux fois par mois. Chaque e-mail contient un lien de désinscription, et vous pouvez aussi nous demander de vous retirer en écrivant à {email}.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Services tiers",
      body: [
        "Pour fournir le service, nous faisons appel à des prestataires tiers de confiance :",
        {
          list: [
            "Cloudflare (serveurs de données pour le test de vitesse)",
            "ip-api.com (géolocalisation IP)",
            "proxycheck.io (réputation IP)",
            "Logo.dev (logos des fournisseurs)",
            "flagcdn.com (drapeaux des pays)",
            "OpenStreetMap (cartes)",
          ],
        },
        "Lorsqu'une fonctionnalité se charge, votre adresse IP peut être transmise au prestataire concerné afin d'obtenir un résultat.",
      ],
    },
    {
      id: "advertising",
      heading: "Publicité (Google AdSense)",
      body: [
        "Nous pouvons afficher des annonces par l'intermédiaire de Google AdSense et d'autres partenaires. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites antérieures sur ce site et sur d'autres sites web. L'utilisation de cookies publicitaires par Google lui permet, ainsi qu'à ses partenaires, de diffuser des annonces en fonction de vos visites.",
        "Vous pouvez désactiver la publicité personnalisée dans les [Paramètres des annonces Google](https://adssettings.google.com) et gérer les cookies depuis votre navigateur. Dans les régions où cela est obligatoire (comme l'EEE et le Royaume-Uni), nous vous demandons votre consentement avant d'utiliser des cookies non essentiels et publicitaires.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies et mesure d'audience",
      body: [
        "Nous utilisons un petit nombre de cookies pour les fonctionnalités essentielles, pour une mesure d'audience facultative (comme Google Analytics) et, lorsqu'elle est activée, pour la publicité. La mesure d'audience nous aide à comprendre l'utilisation globale et anonyme du service afin de l'améliorer. Vous pouvez effacer ou bloquer les cookies dans votre navigateur à tout moment.",
        "Notre [Politique relative aux cookies](/cookies) répertorie les cookies que nous utilisons et explique comment les contrôler.",
      ],
    },
    {
      id: "data-retention",
      heading: "Conservation des données",
      body: [
        "Les mesures du test de vitesse sont effectuées dans votre navigateur et vous sont présentées en temps réel. Nous ne constituons pas de profil personnel à partir de vos résultats de test individuels ou de votre adresse IP.",
      ],
    },
    {
      id: "your-rights",
      heading: "Vos droits",
      body: [
        "Selon votre lieu de résidence, vous pouvez disposer de droits d'accès, de rectification ou de suppression des données personnelles que nous détenons à votre sujet. Pour exercer une demande, écrivez à {email} et nous vous répondrons conformément à la législation applicable.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Protection de la vie privée des enfants",
      body: [
        "Notre service s'adresse au grand public et ne vise pas les enfants de moins de 13 ans. Nous ne collectons pas sciemment de données personnelles concernant des enfants.",
      ],
    },
    {
      id: "changes",
      heading: "Modifications de la présente politique",
      body: [
        "Nous pouvons mettre à jour la présente Politique de confidentialité de temps à autre. Les modifications importantes seront signalées par la date de « Dernière mise à jour » indiquée en haut de cette page.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [
        "Pour toute question relative à la confidentialité, contactez {company} à l'adresse {email} ou utilisez notre [page de contact](/contact).",
      ],
    },
  ],
};

const es: LegalDoc = {
  meta: {
    title: "Política de privacidad",
    description:
      "Cómo TestSpeedInternet, operado por ZONEPAY LTD, trata tus datos al hacer un test de velocidad de internet o usar nuestras herramientas IP, incluidas cookies y AdSense.",
  },
  badge: "Legal",
  title: "Política de privacidad",
  intro:
    "Esta Política de privacidad explica cómo {brand}, operado por {company}, trata la información cuando utilizas nuestro sitio web y nuestras herramientas.",
  sections: [
    {
      id: "who-we-are",
      heading: "Quiénes somos",
      body: [
        "{brand} («nosotros») es un servicio gratuito de test de velocidad de internet e información sobre direcciones IP operado por {company}. Puedes contactarnos en {email}.",
      ],
    },
    {
      id: "information-we-process",
      heading: "Información que tratamos",
      body: [
        "Cuando realizas un test de velocidad o utilizas nuestras herramientas IP, tratamos tu dirección IP pública y datos técnicos como tu ubicación aproximada (ciudad y país), tu proveedor de servicios de internet (ISP), el tipo de conexión y la información del navegador.",
        "Utilizamos estos datos únicamente para mostrar tus resultados y hacer funcionar funciones como la ubicación, el proveedor y la reputación de la IP. Un test nunca requiere tu nombre y no vendemos tus datos personales.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Cuentas y reseñas",
      body: [
        "Crear una cuenta es opcional. Si te registras, guardamos tu nombre completo, correo electrónico, número de teléfono, país y una contraseña cifrada de forma segura (nunca la contraseña en sí), junto con los tests que realices con la sesión iniciada, para que puedas ver tu historial y comparar resultados. Te enviamos un correo para confirmar tu dirección y, si lo pides, para restablecer tu contraseña.",
        "Si escribes una reseña de tu proveedor de internet, publicamos tu valoración, comentario, nombre, país y, cuando la reseña sigue a un test, las velocidades medidas. Tu correo nunca se muestra públicamente; solo lo usamos para confirmar la reseña. Puedes editar tu perfil, exportar tus datos o eliminar tu cuenta (y tus reseñas) en cualquier momento desde tu panel o escribiendo a {email}.",
        "Si te suscribes a nuestro boletín, guardamos tu correo, tu idioma y tu país aproximado para enviarte nuevos artículos unas dos veces al mes. Cada correo incluye un enlace para darte de baja, y también puedes pedirnos que te eliminemos escribiendo a {email}.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Servicios de terceros",
      body: [
        "Para prestar el servicio recurrimos a terceros de confianza:",
        {
          list: [
            "Cloudflare (servidores de datos del test de velocidad)",
            "ip-api.com (geolocalización IP)",
            "proxycheck.io (reputación de IP)",
            "Logo.dev (logotipos de proveedores)",
            "flagcdn.com (banderas de países)",
            "OpenStreetMap (mapas)",
          ],
        },
        "Cuando se carga una función, tu IP puede compartirse con el proveedor correspondiente para obtener un resultado.",
      ],
    },
    {
      id: "advertising",
      heading: "Publicidad (Google AdSense)",
      body: [
        "Podemos mostrar anuncios a través de Google AdSense y otros socios. Los proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en tus visitas anteriores a este y otros sitios web. El uso de cookies publicitarias por parte de Google le permite, a él y a sus socios, mostrar anuncios basados en tus visitas.",
        "Puedes desactivar la publicidad personalizada en la [Configuración de anuncios de Google](https://adssettings.google.com) y gestionar las cookies desde tu navegador. En las regiones donde es obligatorio (como el EEE y el Reino Unido), solicitamos tu consentimiento antes de utilizar cookies no esenciales y publicitarias.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies y analítica",
      body: [
        "Utilizamos un pequeño número de cookies para funciones esenciales, analítica opcional (como Google Analytics) y, cuando está habilitada, publicidad. La analítica nos ayuda a comprender el uso agregado y anónimo para mejorar el servicio. Puedes borrar o bloquear las cookies en tu navegador en cualquier momento.",
        "Nuestra [Política de cookies](/cookies) enumera las cookies que utilizamos y cómo controlarlas.",
      ],
    },
    {
      id: "data-retention",
      heading: "Conservación de datos",
      body: [
        "Las mediciones del test de velocidad se ejecutan en tu navegador y se te muestran en tiempo real. No creamos un perfil personal a partir de tus resultados individuales ni de tu dirección IP.",
      ],
    },
    {
      id: "your-rights",
      heading: "Tus derechos",
      body: [
        "Según el lugar donde vivas, puedes tener derecho a acceder, rectificar o suprimir los datos personales que conservamos sobre ti. Para realizar una solicitud, escribe a {email} y te responderemos conforme a la legislación aplicable.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Privacidad de los menores",
      body: [
        "Nuestro servicio está destinado al público general y no está dirigido a menores de 13 años. No recopilamos a sabiendas datos personales de menores.",
      ],
    },
    {
      id: "changes",
      heading: "Cambios en esta política",
      body: [
        "Podemos actualizar esta Política de privacidad periódicamente. Los cambios importantes se reflejarán en la fecha de «Última actualización» que figura en la parte superior de esta página.",
      ],
    },
    {
      id: "contact",
      heading: "Contacto",
      body: [
        "Para cualquier consulta sobre privacidad, contacta con {company} en {email} o utiliza nuestra [página de contacto](/contact).",
      ],
    },
  ],
};

const de: LegalDoc = {
  meta: {
    title: "Datenschutzerklärung",
    description:
      "Wie TestSpeedInternet, betrieben von ZONEPAY LTD, Ihre Daten bei Speedtests und der Nutzung unserer IP-Tools verarbeitet, einschließlich Cookies und Google AdSense.",
  },
  badge: "Rechtliches",
  title: "Datenschutzerklärung",
  intro:
    "Diese Datenschutzerklärung erläutert, wie {brand}, betrieben von {company}, mit Informationen umgeht, wenn Sie unsere Website und unsere Tools nutzen.",
  sections: [
    {
      id: "who-we-are",
      heading: "Wer wir sind",
      body: [
        "{brand} („wir“, „uns“) ist ein kostenloser Dienst für Internet-Speedtests und IP-Informationen, der von {company} betrieben wird. Sie erreichen uns unter {email}.",
      ],
    },
    {
      id: "information-we-process",
      heading: "Welche Informationen wir verarbeiten",
      body: [
        "Wenn Sie einen Speedtest durchführen oder unsere IP-Tools nutzen, verarbeiten wir Ihre öffentliche IP-Adresse sowie technische Daten wie Ihren ungefähren Standort (Stadt und Land), Ihren Internetanbieter (ISP), Ihre Verbindungsart und Browserinformationen.",
        "Wir verwenden diese Daten ausschließlich, um Ihre Ergebnisse anzuzeigen und Funktionen wie Standort, Anbieter und IP-Reputation bereitzustellen. Für einen Test ist niemals Ihr Name erforderlich, und wir verkaufen Ihre personenbezogenen Daten nicht.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Konten und Bewertungen",
      body: [
        "Die Erstellung eines Kontos ist freiwillig. Wenn Sie sich registrieren, speichern wir Ihren vollständigen Namen, Ihre E-Mail-Adresse, Telefonnummer, Ihr Land und ein sicher gehashtes Passwort (niemals das Passwort selbst) sowie die Speedtests, die Sie im angemeldeten Zustand durchführen, damit Sie Ihren Verlauf einsehen und Ergebnisse vergleichen können. Wir senden Ihnen eine E-Mail, um Ihre Adresse zu bestätigen, und auf Ihren Wunsch hin, um Ihr Passwort zurückzusetzen.",
        "Wenn Sie eine Bewertung Ihres Internetanbieters schreiben, veröffentlichen wir Ihre Bewertung, Ihren Kommentar, Ihren Vornamen, Ihr Land und, wenn die Bewertung auf einen Test folgt, die gemessenen Geschwindigkeiten. Ihre E-Mail-Adresse wird niemals öffentlich angezeigt; wir verwenden sie nur zur Bestätigung der Bewertung. Sie können Ihr Profil jederzeit in Ihrem Dashboard bearbeiten, Ihre Daten exportieren oder Ihr Konto (und Ihre Bewertungen) löschen oder sich dazu an {email} wenden.",
        "Wenn Sie unseren Newsletter abonnieren, speichern wir Ihre E-Mail-Adresse, Ihre Sprache und Ihr ungefähres Land, um Ihnen etwa zweimal im Monat neue Artikel zu senden. Jede E-Mail enthält einen Abmeldelink, und Sie können uns auch unter {email} bitten, Sie zu entfernen.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Dienste Dritter",
      body: [
        "Zur Bereitstellung des Dienstes greifen wir auf vertrauenswürdige Dritte zurück:",
        {
          list: [
            "Cloudflare (Datenserver für den Speedtest)",
            "ip-api.com (IP-Geolokalisierung)",
            "proxycheck.io (IP-Reputation)",
            "Logo.dev (Anbieterlogos)",
            "flagcdn.com (Länderflaggen)",
            "OpenStreetMap (Karten)",
          ],
        },
        "Wenn eine Funktion geladen wird, kann Ihre IP-Adresse an den jeweiligen Anbieter übermittelt werden, um ein Ergebnis zu liefern.",
      ],
    },
    {
      id: "advertising",
      heading: "Werbung (Google AdSense)",
      body: [
        "Wir können Anzeigen über Google AdSense und andere Partner einblenden. Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage Ihrer früheren Besuche dieser und anderer Websites auszuliefern. Durch die Verwendung von Werbe-Cookies können Google und seine Partner Anzeigen auf Grundlage Ihrer Besuche schalten.",
        "Sie können personalisierte Werbung in den [Google-Anzeigeneinstellungen](https://adssettings.google.com) deaktivieren und Cookies über Ihren Browser verwalten. In Regionen, in denen dies vorgeschrieben ist (wie dem EWR und dem Vereinigten Königreich), bitten wir um Ihre Einwilligung, bevor nicht notwendige Cookies und Werbe-Cookies verwendet werden.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies und Analyse",
      body: [
        "Wir verwenden eine kleine Anzahl von Cookies für notwendige Funktionen, optionale Analysen (wie Google Analytics) und, sofern aktiviert, für Werbung. Analysen helfen uns, die zusammengefasste, anonyme Nutzung zu verstehen, damit wir den Dienst verbessern können. Sie können Cookies jederzeit in Ihrem Browser löschen oder blockieren.",
        "Unsere [Cookie-Richtlinie](/cookies) listet die von uns verwendeten Cookies auf und erklärt, wie Sie sie steuern können.",
      ],
    },
    {
      id: "data-retention",
      heading: "Datenspeicherung",
      body: [
        "Speedtest-Messungen laufen in Ihrem Browser und werden Ihnen in Echtzeit angezeigt. Wir erstellen aus Ihren einzelnen Testergebnissen oder Ihrer IP-Adresse kein persönliches Profil.",
      ],
    },
    {
      id: "your-rights",
      heading: "Ihre Rechte",
      body: [
        "Je nach Ihrem Wohnort haben Sie möglicherweise das Recht auf Auskunft über die personenbezogenen Daten, die wir über Sie gespeichert haben, sowie auf deren Berichtigung oder Löschung. Um eine Anfrage zu stellen, senden Sie eine E-Mail an {email}; wir antworten im Einklang mit dem geltenden Recht.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Datenschutz von Kindern",
      body: [
        "Unser Dienst richtet sich an ein allgemeines Publikum und nicht an Kinder unter 13 Jahren. Wir erheben wissentlich keine personenbezogenen Daten von Kindern.",
      ],
    },
    {
      id: "changes",
      heading: "Änderungen dieser Erklärung",
      body: [
        "Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Wesentliche Änderungen werden durch das Datum „Zuletzt aktualisiert“ oben auf dieser Seite kenntlich gemacht.",
      ],
    },
    {
      id: "contact",
      heading: "Kontakt",
      body: [
        "Bei Fragen zum Datenschutz wenden Sie sich an {company} unter {email} oder nutzen Sie unsere [Kontaktseite](/contact).",
      ],
    },
  ],
};

const tr: LegalDoc = {
  meta: {
    title: "Gizlilik Politikası",
    description:
      "ZONEPAY LTD tarafından işletilen TestSpeedInternet'in, hız testi yaptığınızda veya IP araçlarımızı kullandığınızda çerezler ve Google AdSense dahil verilerinizi nasıl işlediği.",
  },
  badge: "Yasal",
  title: "Gizlilik Politikası",
  intro:
    "Bu Gizlilik Politikası, {company} tarafından işletilen {brand} hizmetinin, web sitemizi ve araçlarımızı kullandığınızda bilgileri nasıl işlediğini açıklar.",
  sections: [
    {
      id: "who-we-are",
      heading: "Biz kimiz",
      body: [
        "{brand} (“biz”), {company} tarafından işletilen ücretsiz bir internet hız testi ve IP bilgi hizmetidir. Bize {email} adresinden ulaşabilirsiniz.",
      ],
    },
    {
      id: "information-we-process",
      heading: "İşlediğimiz bilgiler",
      body: [
        "Bir hız testi yaptığınızda veya IP araçlarımızı kullandığınızda; genel IP adresinizi ve yaklaşık konum (şehir ve ülke), internet servis sağlayıcınız (ISS), bağlantı türünüz ve tarayıcı bilgileri gibi teknik verileri işleriz.",
        "Bu verileri yalnızca sonuçlarınızı göstermek ve konum, sağlayıcı ve IP itibarı gibi özellikleri çalıştırmak için kullanırız. Test yapmak için adınız hiçbir zaman gerekmez ve kişisel verilerinizi satmayız.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Hesaplar ve yorumlar",
      body: [
        "Hesap oluşturmak isteğe bağlıdır. Kaydolursanız, geçmişinizi görebilmeniz ve sonuçları karşılaştırabilmeniz için adınızı ve soyadınızı, e-posta adresinizi, telefon numaranızı, ülkenizi ve güvenli şekilde hash'lenmiş bir parolayı (asla parolanın kendisini değil), oturum açıkken yaptığınız hız testleriyle birlikte saklarız. Adresinizi doğrulamak ve talep etmeniz halinde parolanızı sıfırlamak için size e-posta göndeririz.",
        "İnternet sağlayıcınız hakkında bir yorum yazarsanız, puanınızı, yorumunuzu, adınızı, ülkenizi ve yorum bir testin ardından yapıldıysa ölçülen hızları yayınlarız. E-posta adresiniz hiçbir zaman herkese açık olarak gösterilmez; yalnızca yorumu doğrulamak için kullanılır. Profilinizi düzenleyebilir, verilerinizi dışa aktarabilir veya hesabınızı (ve yorumlarınızı) istediğiniz zaman kontrol panelinizden ya da {email} adresiyle iletişime geçerek silebilirsiniz.",
        "Bültenimize abone olursanız, size ayda yaklaşık iki kez yeni makaleler göndermek için e-posta adresinizi, dilinizi ve yaklaşık ülkenizi saklarız. Her e-postada bir abonelikten çıkma bağlantısı bulunur; ayrıca {email} adresinden kaydınızın silinmesini de talep edebilirsiniz.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Üçüncü taraf hizmetleri",
      body: [
        "Hizmeti sunmak için güvenilir üçüncü taraflardan yararlanırız:",
        {
          list: [
            "Cloudflare (hız testi veri sunucuları)",
            "ip-api.com (IP coğrafi konumu)",
            "proxycheck.io (IP itibarı)",
            "Logo.dev (sağlayıcı logoları)",
            "flagcdn.com (ülke bayrakları)",
            "OpenStreetMap (haritalar)",
          ],
        },
        "Bir özellik yüklendiğinde, sonuç döndürebilmek için IP adresiniz ilgili sağlayıcıyla paylaşılabilir.",
      ],
    },
    {
      id: "advertising",
      heading: "Reklam (Google AdSense)",
      body: [
        "Google AdSense ve diğer iş ortakları aracılığıyla reklam gösterebiliriz. Google dahil üçüncü taraf satıcılar, bu siteye ve diğer web sitelerine yaptığınız önceki ziyaretlere dayalı reklamlar sunmak için çerezler kullanır. Google'ın reklam çerezlerini kullanması, Google'ın ve iş ortaklarının ziyaretlerinize dayalı reklamlar sunmasını sağlar.",
        "[Google Reklam Ayarları](https://adssettings.google.com) sayfasını ziyaret ederek kişiselleştirilmiş reklamları devre dışı bırakabilir ve çerezleri tarayıcınız üzerinden yönetebilirsiniz. Gerekli olduğu bölgelerde (AEA ve Birleşik Krallık gibi), zorunlu olmayan çerezler ve reklam çerezleri kullanılmadan önce onayınızı isteriz.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Çerezler ve analiz",
      body: [
        "Zorunlu işlevler, isteğe bağlı analizler (Google Analytics gibi) ve etkinleştirildiği durumlarda reklam için az sayıda çerez kullanırız. Analizler, hizmeti iyileştirebilmemiz için toplu ve anonim kullanımı anlamamıza yardımcı olur. Çerezleri istediğiniz zaman tarayıcınızdan temizleyebilir veya engelleyebilirsiniz.",
        "[Çerez Politikamız](/cookies), kullandığımız çerezleri ve bunları nasıl kontrol edebileceğinizi listeler.",
      ],
    },
    {
      id: "data-retention",
      heading: "Verilerin saklanması",
      body: [
        "Hız testi ölçümleri tarayıcınızda çalışır ve size gerçek zamanlı olarak gösterilir. Bireysel test sonuçlarınızdan veya IP adresinizden kişisel bir profil oluşturmayız.",
      ],
    },
    {
      id: "your-rights",
      heading: "Haklarınız",
      body: [
        "Yaşadığınız yere bağlı olarak, hakkınızda tuttuğumuz kişisel verilere erişme, bunları düzeltme veya silme haklarına sahip olabilirsiniz. Talepte bulunmak için {email} adresine e-posta gönderin; yürürlükteki yasalara uygun şekilde yanıt vereceğiz.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Çocukların gizliliği",
      body: [
        "Hizmetimiz genel kitleye yöneliktir ve 13 yaşından küçük çocuklara yönelik değildir. Çocuklardan bilerek kişisel veri toplamayız.",
      ],
    },
    {
      id: "changes",
      heading: "Bu politikadaki değişiklikler",
      body: [
        "Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Önemli değişiklikler, bu sayfanın üst kısmındaki “Son güncelleme” tarihine yansıtılır.",
      ],
    },
    {
      id: "contact",
      heading: "İletişim",
      body: [
        "Gizlilikle ilgili her türlü sorunuz için {email} adresinden {company} ile iletişime geçin veya [iletişim sayfamızı](/contact) kullanın.",
      ],
    },
  ],
};

const ar: LegalDoc = {
  meta: {
    title: "سياسة الخصوصية",
    description:
      "كيف يتعامل TestSpeedInternet، الذي تديره شركة ZONEPAY LTD، مع بياناتك عند إجراء اختبار سرعة الإنترنت أو استخدام أدوات IP، بما في ذلك ملفات تعريف الارتباط وGoogle AdSense.",
  },
  badge: "قانوني",
  title: "سياسة الخصوصية",
  intro:
    "توضح سياسة الخصوصية هذه كيف يتعامل {brand}، الذي تديره شركة {company}، مع المعلومات عند استخدامك لموقعنا وأدواتنا.",
  sections: [
    {
      id: "who-we-are",
      heading: "من نحن",
      body: [
        "{brand} (“نحن”) خدمة مجانية لاختبار سرعة الإنترنت وتقديم معلومات عن عناوين IP، تديرها شركة {company}. يمكنك التواصل معنا عبر {email}.",
      ],
    },
    {
      id: "information-we-process",
      heading: "المعلومات التي نعالجها",
      body: [
        "عند إجراء اختبار السرعة أو استخدام أدوات IP لدينا، نعالج عنوان IP العام الخاص بك وبيانات تقنية مثل موقعك التقريبي (المدينة والدولة)، ومزوّد خدمة الإنترنت (ISP)، ونوع الاتصال، ومعلومات المتصفح.",
        "نستخدم هذه البيانات فقط لعرض نتائجك وتشغيل ميزات مثل تحديد الموقع والمزوّد وسمعة عنوان IP. لا يتطلب إجراء الاختبار اسمك أبدًا، ولا نبيع بياناتك الشخصية.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "الحسابات والتقييمات",
      body: [
        "إنشاء حساب أمر اختياري. عند التسجيل نحتفظ باسمك الكامل وبريدك الإلكتروني ورقم هاتفك ودولتك وكلمة مرور مشفّرة بشكل آمن (وليس كلمة المرور نفسها)، إضافة إلى الاختبارات التي تجريها أثناء تسجيل الدخول، لتتمكن من رؤية سجلّك ومقارنة النتائج. نرسل إليك رسالة لتأكيد بريدك، وعند طلبك لإعادة تعيين كلمة المرور.",
        "عند كتابة تقييم لمزوّد الإنترنت، ننشر تقييمك وتعليقك واسمك الأول ودولتك، والسرعات المقاسة إذا جاء التقييم بعد اختبار. لا يظهر بريدك الإلكتروني للعامة أبدًا، ونستخدمه فقط لتأكيد التقييم. يمكنك تعديل ملفك أو تصدير بياناتك أو حذف حسابك (وتقييماتك) في أي وقت من لوحة التحكم، أو بمراسلتنا على {email}.",
        "عند الاشتراك في نشرتنا البريدية نحتفظ ببريدك الإلكتروني ولغتك ودولتك التقريبية لنرسل إليك المقالات الجديدة نحو مرتين في الشهر. تتضمن كل رسالة رابطًا لإلغاء الاشتراك، ويمكنك أيضًا طلب حذفك بمراسلتنا على {email}.",
      ],
    },
    {
      id: "third-party-services",
      heading: "خدمات الأطراف الثالثة",
      body: [
        "لتقديم الخدمة، نعتمد على أطراف ثالثة موثوقة:",
        {
          list: [
            "Cloudflare (خوادم بيانات اختبار السرعة)",
            "ip-api.com (تحديد الموقع الجغرافي لعنوان IP)",
            "proxycheck.io (سمعة عنوان IP)",
            "Logo.dev (شعارات المزوّدين)",
            "flagcdn.com (أعلام الدول)",
            "OpenStreetMap (الخرائط)",
          ],
        },
        "عند تحميل إحدى الميزات، قد تتم مشاركة عنوان IP الخاص بك مع المزوّد المعني للحصول على النتيجة.",
      ],
    },
    {
      id: "advertising",
      heading: "الإعلانات (Google AdSense)",
      body: [
        "قد نعرض إعلانات عبر Google AdSense وشركاء آخرين. يستخدم مورّدو الطرف الثالث، ومنهم Google، ملفات تعريف الارتباط لعرض الإعلانات استنادًا إلى زياراتك السابقة لهذا الموقع ولمواقع أخرى. ويتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض الإعلانات استنادًا إلى زياراتك.",
        "يمكنك إلغاء الاشتراك في الإعلانات المخصّصة من خلال [إعدادات إعلانات Google](https://adssettings.google.com)، كما يمكنك إدارة ملفات تعريف الارتباط من خلال متصفحك. وفي المناطق التي يُشترط فيها ذلك (مثل المنطقة الاقتصادية الأوروبية والمملكة المتحدة)، نطلب موافقتك قبل استخدام ملفات تعريف الارتباط غير الضرورية والإعلانية.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "ملفات تعريف الارتباط والتحليلات",
      body: [
        "نستخدم عددًا قليلًا من ملفات تعريف الارتباط للوظائف الأساسية، وللتحليلات الاختيارية (مثل Google Analytics)، وللإعلانات عند تفعيلها. تساعدنا التحليلات على فهم الاستخدام الإجمالي المجهول الهوية لتحسين الخدمة. يمكنك مسح ملفات تعريف الارتباط أو حظرها في متصفحك في أي وقت.",
        "تسرد [سياسة ملفات تعريف الارتباط](/cookies) الخاصة بنا الملفات التي نستخدمها وكيفية التحكم فيها.",
      ],
    },
    {
      id: "data-retention",
      heading: "الاحتفاظ بالبيانات",
      body: [
        "تُجرى قياسات اختبار السرعة في متصفحك وتُعرض عليك في الوقت الفعلي. ولا ننشئ ملفًا شخصيًا عنك انطلاقًا من نتائج اختباراتك الفردية أو عنوان IP الخاص بك.",
      ],
    },
    {
      id: "your-rights",
      heading: "حقوقك",
      body: [
        "بحسب مكان إقامتك، قد يحق لك الوصول إلى البيانات الشخصية التي نحتفظ بها عنك أو تصحيحها أو حذفها. لتقديم طلب، راسلنا على {email} وسنرد عليك وفقًا للقانون المعمول به.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "خصوصية الأطفال",
      body: [
        "خدمتنا موجّهة إلى الجمهور العام وليست موجّهة إلى الأطفال دون سن 13 عامًا. ولا نجمع عن قصد أي بيانات شخصية من الأطفال.",
      ],
    },
    {
      id: "changes",
      heading: "التغييرات على هذه السياسة",
      body: [
        "قد نحدّث سياسة الخصوصية هذه من وقت لآخر. وستنعكس التغييرات الجوهرية في تاريخ “آخر تحديث” الظاهر أعلى هذه الصفحة.",
      ],
    },
    {
      id: "contact",
      heading: "التواصل",
      body: [
        "لأي سؤال يتعلق بالخصوصية، تواصل مع شركة {company} عبر {email} أو استخدم [صفحة الاتصال](/contact) الخاصة بنا.",
      ],
    },
  ],
};

const ru: LegalDoc = {
  meta: {
    title: "Политика конфиденциальности",
    description:
      "Как TestSpeedInternet (оператор: ZONEPAY LTD) обрабатывает ваши данные при тесте скорости интернета и использовании IP-инструментов, включая cookie и Google AdSense.",
  },
  badge: "Правовая информация",
  title: "Политика конфиденциальности",
  intro:
    "Настоящая Политика конфиденциальности объясняет, как {brand}, оператором которого является {company}, обрабатывает информацию при использовании вами нашего сайта и инструментов.",
  sections: [
    {
      id: "who-we-are",
      heading: "Кто мы",
      body: [
        "{brand} («мы»): бесплатный сервис для проверки скорости интернета и получения информации об IP-адресах, оператором которого является {company}. Связаться с нами можно по адресу {email}.",
      ],
    },
    {
      id: "information-we-process",
      heading: "Какие данные мы обрабатываем",
      body: [
        "Когда вы запускаете тест скорости или пользуетесь нашими IP-инструментами, мы обрабатываем ваш публичный IP-адрес и технические данные, такие как примерное местоположение (город и страна), ваш интернет-провайдер, тип подключения и сведения о браузере.",
        "Мы используем эти данные только для отображения ваших результатов и работы таких функций, как определение местоположения, провайдера и репутации IP. Для теста никогда не нужно ваше имя, и мы не продаём ваши персональные данные.",
      ],
    },
    {
      id: "accounts-and-reviews",
      heading: "Аккаунты и отзывы",
      body: [
        "Создавать аккаунт не обязательно. При регистрации мы храним ваше полное имя, e-mail, номер телефона, страну и надёжно захешированный пароль (никогда не сам пароль), а также тесты, выполненные после входа, чтобы вы могли видеть историю и сравнивать результаты. Мы отправляем письмо для подтверждения адреса и, по вашему запросу, для сброса пароля.",
        "Если вы оставляете отзыв о провайдере, мы публикуем вашу оценку, комментарий, имя, страну и, если отзыв оставлен после теста, измеренные скорости. Ваш e-mail никогда не показывается публично; он нужен только для подтверждения отзыва. Вы можете изменить профиль, выгрузить данные или удалить аккаунт (вместе с отзывами) в любое время в личном кабинете или написав на {email}.",
        "Если вы подписываетесь на рассылку, мы храним ваш e-mail, язык и примерную страну, чтобы присылать новые статьи примерно дважды в месяц. В каждом письме есть ссылка для отписки; также вы можете попросить удалить вас, написав на {email}.",
      ],
    },
    {
      id: "third-party-services",
      heading: "Сторонние сервисы",
      body: [
        "Для работы сервиса мы пользуемся услугами надёжных третьих сторон:",
        {
          list: [
            "Cloudflare (серверы данных для теста скорости)",
            "ip-api.com (геолокация по IP)",
            "proxycheck.io (репутация IP)",
            "Logo.dev (логотипы провайдеров)",
            "flagcdn.com (флаги стран)",
            "OpenStreetMap (карты)",
          ],
        },
        "При загрузке той или иной функции ваш IP-адрес может передаваться соответствующему поставщику для получения результата.",
      ],
    },
    {
      id: "advertising",
      heading: "Реклама (Google AdSense)",
      body: [
        "Мы можем показывать рекламу через Google AdSense и других партнёров. Сторонние поставщики, в том числе Google, используют файлы cookie для показа рекламы на основе ваших предыдущих посещений этого и других сайтов. Использование рекламных файлов cookie позволяет Google и её партнёрам показывать рекламу на основе ваших посещений.",
        "Вы можете отказаться от персонализированной рекламы в [настройках рекламы Google](https://adssettings.google.com), а также управлять файлами cookie в своём браузере. В регионах, где это требуется (например, в ЕЭЗ и Великобритании), мы запрашиваем ваше согласие перед использованием необязательных и рекламных файлов cookie.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Файлы cookie и аналитика",
      body: [
        "Мы используем небольшое количество файлов cookie для основных функций, необязательной аналитики (например, Google Analytics) и, если она включена, рекламы. Аналитика помогает нам понимать обобщённое анонимное использование сервиса, чтобы улучшать его. Вы можете в любой момент удалить или заблокировать файлы cookie в браузере.",
        "В нашей [Политике использования файлов cookie](/cookies) перечислены используемые нами файлы cookie и способы управления ими.",
      ],
    },
    {
      id: "data-retention",
      heading: "Хранение данных",
      body: [
        "Измерения теста скорости выполняются в вашем браузере и показываются вам в реальном времени. Мы не создаём персональный профиль на основе ваших отдельных результатов теста или IP-адреса.",
      ],
    },
    {
      id: "your-rights",
      heading: "Ваши права",
      body: [
        "В зависимости от места вашего проживания у вас могут быть права на доступ к хранящимся у нас персональным данным о вас, их исправление или удаление. Чтобы направить запрос, напишите на {email}, и мы ответим в соответствии с применимым законодательством.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "Конфиденциальность детей",
      body: [
        "Наш сервис предназначен для широкой аудитории и не ориентирован на детей младше 13 лет. Мы сознательно не собираем персональные данные детей.",
      ],
    },
    {
      id: "changes",
      heading: "Изменения настоящей политики",
      body: [
        "Мы можем время от времени обновлять настоящую Политику конфиденциальности. Существенные изменения будут отражены в дате «Последнее обновление» в верхней части этой страницы.",
      ],
    },
    {
      id: "contact",
      heading: "Контакты",
      body: [
        "По любым вопросам конфиденциальности обращайтесь в {company} по адресу {email} или через нашу [страницу контактов](/contact).",
      ],
    },
  ],
};

export const privacyMessages: Record<Locale, LegalDoc> = { en, fr, es, de, tr, ar, ru };
