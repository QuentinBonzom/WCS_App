export const locales = ["fr", "en"] as const;

/**
 * Locales submitted to search engines. The English pages stay online for
 * visitors but are `noindex` and left out of the sitemap/hreflang: the
 * business is local and French-speaking, and thin EN translations were being
 * reported as "crawled, not indexed".
 */
export const indexedLocales = ["fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

function splitPath(path: string) {
  const hashIndex = path.indexOf("#");
  const queryIndex = path.indexOf("?");
  const cutIndexes = [hashIndex, queryIndex].filter((index) => index >= 0);
  const suffixIndex = cutIndexes.length ? Math.min(...cutIndexes) : -1;

  return suffixIndex >= 0
    ? { pathname: path.slice(0, suffixIndex), suffix: path.slice(suffixIndex) }
    : { pathname: path, suffix: "" };
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

export function stripLocaleFromPathname(pathname: string) {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export function localizedPath(path: string, locale: Locale) {
  if (!path.startsWith("/")) return path;

  const { pathname, suffix } = splitPath(stripLocaleFromPathname(path));
  const cleanPath =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}`;

  if (locale === "fr") {
    return `${cleanPath}${suffix}`;
  }

  return `${cleanPath === "/" ? "/en" : `/en${cleanPath}`}${suffix}`;
}

export function switchLocalePath(pathname: string, locale: Locale) {
  return localizedPath(stripLocaleFromPathname(pathname), locale);
}

export function localizeHref(href: string, locale: Locale) {
  if (!href.startsWith("/")) return href;
  if (href.startsWith("/api") || href.startsWith("/_next")) return href;
  return localizedPath(href, locale);
}

export const dictionary = {
  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      pricing: "Tarifs",
      projects: "Projets",
      blog: "Blog",
      contact: "Contact",
      brandAria: "WebCode Studio, accueil",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Changer de langue",
    },
    footer: {
      description:
        "Studio web à Montbéliard : sites internet, applications et outils métier sur mesure pour les entreprises et artisans du Doubs et du Nord Franche-Comté. Un seul interlocuteur, du devis à la mise en ligne.",
      expertise: "Expertises",
      searches: "Près de chez vous",
      contact: "Contact",
      webCreation: "Création de site internet",
      mobileApps: "Logiciel de gestion sur mesure",
      uiUx: "Design UI/UX",
      projects: "Nos Projets",
      localWebCreation: "Création site internet Montbéliard",
      localWebCreationBelfort: "Création site internet Belfort",
      jobSiteSoftware: "Logiciel de chantier artisan",
      localAgency: "Agence web Montbéliard",
      showcaseWebsite: "Création site vitrine",
      redesign: "Refonte site internet Montbéliard",
      pricing: "Tarifs et devis",
      internationalClients: "Pays de Montbéliard, Belfort · à distance partout en France",
      response: "Réponse sous 24h garantie",
      rights: "Tous droits réservés.",
      about: "À propos",
      legalNav: "Informations légales",
      legalNotice: "Mentions légales",
      privacy: "Confidentialité",
    },
    common: {
      startProject: "Démarrer mon projet",
      freeConsultation: "Consultation gratuite",
      customQuote: "Devis personnalisé",
      response24: "Réponse sous 24h",
      requestQuote: "Demander un devis",
      readPage: "Lire la page",
      readArticle: "Lire l'article",
      minutesRead: "min de lecture",
      faq: "FAQ",
      frequentQuestions: "Questions fréquentes.",
      projectCtaEyebrow: "Projet concret",
      projectCtaTitle: "Parlons de votre site.",
      projectCtaText: "Consultation gratuite, cadrage clair et réponse sous 24h.",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      pricing: "Pricing",
      projects: "Projects",
      blog: "Blog",
      contact: "Contact",
      brandAria: "WebCode Studio, home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Change language",
    },
    footer: {
      description:
        "Web studio in Montbéliard: custom websites, applications and business tools for companies and artisans across the Doubs and Nord Franche-Comté. One point of contact, from quote to launch.",
      expertise: "Expertise",
      searches: "Local services",
      contact: "Contact",
      webCreation: "Website creation",
      mobileApps: "Custom management software",
      uiUx: "UI/UX Design",
      projects: "Our Projects",
      localWebCreation: "Website creation in Montbéliard",
      localWebCreationBelfort: "Website creation in Belfort",
      jobSiteSoftware: "Job-site software for trades",
      localAgency: "Web agency in Montbéliard",
      showcaseWebsite: "Showcase website creation",
      redesign: "Website redesign in Montbéliard",
      pricing: "Pricing & quote",
      internationalClients: "Montbéliard & Belfort area · remote across France",
      response: "Guaranteed reply within 24h",
      rights: "All rights reserved.",
      about: "About",
      legalNav: "Legal information",
      legalNotice: "Legal notice",
      privacy: "Privacy",
    },
    common: {
      startProject: "Start my project",
      freeConsultation: "Free consultation",
      customQuote: "Custom quote",
      response24: "Reply within 24h",
      requestQuote: "Request a quote",
      readPage: "Read the page",
      readArticle: "Read the article",
      minutesRead: "min read",
      faq: "FAQ",
      frequentQuestions: "Frequently asked questions.",
      projectCtaEyebrow: "Concrete project",
      projectCtaTitle: "Let's talk about your website.",
      projectCtaText: "Free consultation, clear scoping and reply within 24h.",
    },
  },
} satisfies Record<Locale, Record<string, Record<string, string>>>;

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}
