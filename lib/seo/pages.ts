import { defaultLocale, type Locale } from "@/lib/i18n";
import { projects } from "@/content/pages/projets";
import { sharedKeywords, type SeoPage } from "./site";

export const seoPages = {
  home: {
    path: "/",
    title: "Studio web à Montbéliard · Sites et logiciels sur mesure",
    description:
      "Studio web à Montbéliard : sites internet et logiciels de gestion sur mesure pour les entreprises et artisans du Nord Franche-Comté. Devis gratuit sous 24h.",
    keywords: [
      "agence web Montbéliard",
      "création site internet Montbéliard",
      "création site web Montbéliard",
      "développeur web Montbéliard",
      "développeur web Doubs",
      "agence web Doubs",
      ...sharedKeywords,
    ],
    priority: 1,
    changeFrequency: "weekly",
    ogLabel: "Agence web à Montbéliard",
  },
  services: {
    path: "/services",
    title: "Sites, logiciels sur mesure, UI/UX et SEO",
    description:
      "Sites internet performants, logiciels de gestion et outils métier sur mesure, applications, design UI/UX, référencement SEO et maintenance, à Montbéliard.",
    keywords: [
      ...sharedKeywords,
      "développement application mobile",
      "maintenance site web",
      "optimisation performance web",
    ],
    priority: 0.9,
    changeFrequency: "monthly",
    ogLabel: "Services digitaux",
  },
  projects: {
    path: "/projets",
    title: "Réalisations web et applications clients",
    description:
      "Découvrez les sites vitrines, expériences digitales et applications réalisées par WebCode Studio pour des clients en France et aux États-Unis.",
    keywords: [
      ...sharedKeywords,
      "portfolio site web",
      "réalisations site vitrine",
      "exemples sites professionnels",
    ],
    priority: 0.8,
    changeFrequency: "monthly",
    ogLabel: "Réalisations clients",
    images: projects.map((project) => project.img),
  },
  contact: {
    path: "/contact",
    title: "Contact et devis pour votre projet web",
    description:
      "Contactez WebCode Studio pour un site internet, un logiciel de gestion sur mesure ou une refonte. Premier échange gratuit, devis personnalisé, réponse sous 24h.",
    keywords: [
      ...sharedKeywords,
      "devis site web",
      "contact agence web",
      "consultation projet digital",
    ],
    priority: 0.85,
    changeFrequency: "monthly",
    ogLabel: "Devis sous 24h",
  },
  blog: {
    path: "/blog",
    title: "Blog : conseils web, SEO et création de sites",
    description:
      "Conseils pratiques sur la création de sites web, le référencement SEO local, la performance et le design pour les entreprises de Montbéliard et d'ailleurs.",
    keywords: [
      ...sharedKeywords,
      "blog création site web",
      "conseils SEO",
      "guide site internet",
    ],
    priority: 0.7,
    changeFrequency: "weekly",
    ogLabel: "Conseils & guides",
  },
  creationSiteInternetMontbeliard: {
    path: "/creation-site-internet-montbeliard",
    title: "Création de site internet à Montbéliard",
    description:
      "Création de site internet à Montbéliard : sites vitrines dès 690 € et sites sur mesure pour entreprises et artisans du Doubs. SEO local, devis sous 24h.",
    keywords: [
      ...sharedKeywords,
      "création site internet Montbéliard",
      "creation site internet montbeliard",
      "création de site internet Montbéliard",
      "création site web Montbéliard",
      "création site vitrine Montbéliard",
      "développeur web Montbéliard",
      "développeur web Doubs",
      "création site web Doubs",
      "SEO local Montbéliard",
    ],
    priority: 0.95,
    changeFrequency: "monthly",
    ogLabel: "Site internet à Montbéliard",
  },
  refonteSiteInternetMontbeliard: {
    path: "/refonte-site-internet-montbeliard",
    title: "Refonte de site internet à Montbéliard",
    description:
      "Refonte de site internet à Montbéliard : nouveau design, vitesse, mobile et SEO, sans perdre votre référencement. Audit et devis sous 24h.",
    keywords: [
      ...sharedKeywords,
      "refonte site internet Montbéliard",
      "refonte site web Montbéliard",
      "refonte site internet Doubs",
      "moderniser site internet Montbéliard",
      "refaire site internet Montbéliard",
      "développeur web Montbéliard",
      "SEO local Montbéliard",
    ],
    priority: 0.9,
    changeFrequency: "monthly",
    ogLabel: "Refonte à Montbéliard",
  },
  agenceWebMontbeliard: {
    path: "/agence-web-montbeliard",
    title: "Agence web à Montbéliard : agence, freelance ou studio ?",
    description:
      "Agence web à Montbéliard : agence, freelance ou studio indépendant, que choisir ? Un seul interlocuteur, des tarifs affichés dès 690 €, rendez-vous sur place.",
    keywords: [
      ...sharedKeywords,
      "agence web Montbéliard",
      "agence web Doubs",
      "agence digitale Montbéliard",
      "agence web Belfort Montbéliard",
      "refonte site internet Montbéliard",
      "développeur web Doubs",
      "SEO local Montbéliard",
    ],
    priority: 0.95,
    changeFrequency: "monthly",
    ogLabel: "Agence web à Montbéliard",
  },
  creationSiteVitrine: {
    path: "/creation-site-vitrine",
    title: "Création de site vitrine professionnel",
    description:
      "Site vitrine professionnel dès 690 € : présentez votre activité, rassurez vos prospects et recevez des demandes avec un site rapide et bien référencé.",
    keywords: [
      ...sharedKeywords,
      "création site vitrine",
      "site vitrine professionnel",
      "site vitrine artisan",
      "site vitrine PME",
      "devis site vitrine",
    ],
    priority: 0.9,
    changeFrequency: "monthly",
    ogLabel: "Site vitrine",
  },
  applicationsMetierMontbeliard: {
    path: "/applications-metier-montbeliard",
    title: "Logiciel de gestion sur mesure pour entreprises",
    description:
      "Logiciel de gestion sur mesure pour PME et artisans : clients, devis et factures, planning, stocks, tableaux de bord. Dès 1 500 €, devis sous 24h.",
    keywords: [
      ...sharedKeywords,
      "logiciel de gestion sur mesure",
      "création logiciel de gestion entreprise",
      "logiciel de gestion PME Montbéliard",
      "application métier sur mesure Montbéliard",
      "application prise de rendez-vous",
      "outil interne entreprise",
      "développeur application web Montbéliard",
      "logiciel sur mesure Doubs",
    ],
    priority: 0.9,
    changeFrequency: "monthly",
    ogLabel: "Logiciel de gestion",
  },
  logicielGestionChantierArtisan: {
    path: "/logiciel-gestion-chantier-artisan",
    title: "Logiciel de chantier sur mesure pour artisans",
    description:
      "Logiciel de chantier sur mesure pour artisans du bâtiment : devis, planning des équipes, suivi sur téléphone, facturation. Montbéliard, Belfort.",
    keywords: [
      ...sharedKeywords,
      "logiciel gestion de chantier artisan",
      "logiciel de gestion BTP sur mesure",
      "logiciel couvreur",
      "logiciel charpentier",
      "planning chantier artisan",
      "logiciel artisan Montbéliard",
    ],
    priority: 0.85,
    changeFrequency: "monthly",
    ogLabel: "Gestion de chantier",
  },
  creationSiteInternetBelfort: {
    path: "/creation-site-internet-belfort",
    title: "Création de site internet à Belfort",
    description:
      "Création de site internet à Belfort : sites vitrines, applications et design UI/UX pour PME, artisans et commerçants du Territoire de Belfort. Devis sous 24h.",
    keywords: [
      ...sharedKeywords,
      "création site internet Belfort",
      "agence web Belfort",
      "développeur web Belfort",
      "site vitrine Belfort",
      "création site web Territoire de Belfort",
      "application métier Belfort",
    ],
    priority: 0.9,
    changeFrequency: "monthly",
    ogLabel: "Site internet à Belfort",
  },
  tarifs: {
    path: "/tarifs",
    title: "Tarifs : prix d'un site internet à Montbéliard",
    description:
      "Prix d'un site internet : site vitrine dès 690 €, site sur mesure dès 990 €, outil métier dès 1 500 €. Devis gratuit sous 24h à Montbéliard.",
    keywords: [
      ...sharedKeywords,
      "prix création site internet Montbéliard",
      "tarif site vitrine",
      "prix site web",
      "combien coûte un site internet",
      "devis site internet Montbéliard",
      "tarif création site web Doubs",
    ],
    priority: 0.85,
    changeFrequency: "monthly",
    ogLabel: "Tarifs",
  },
  aPropos: {
    path: "/a-propos",
    title: "À propos : Quentin Bonzom, fondateur de WebCode Studio",
    description:
      "Quentin Bonzom, développeur web à Montbéliard et fondateur de WebCode Studio : parcours, façon de travailler et engagements.",
    keywords: ["WebCode Studio", "Quentin Bonzom", "développeur web Montbéliard"],
    priority: 0.6,
    changeFrequency: "yearly",
    ogLabel: "À propos",
  },
  mentionsLegales: {
    path: "/mentions-legales",
    title: "Mentions légales",
    description:
      "Mentions légales du site WebCode Studio : éditeur, statut, SIRET, hébergeur et propriété intellectuelle.",
    keywords: ["mentions légales WebCode Studio"],
    priority: 0.2,
    changeFrequency: "yearly",
  },
  confidentialite: {
    path: "/confidentialite",
    title: "Politique de confidentialité",
    description:
      "Comment WebCode Studio traite les données envoyées via le formulaire de contact : finalité, durée de conservation, sous-traitants et vos droits.",
    keywords: ["politique de confidentialité WebCode Studio"],
    priority: 0.2,
    changeFrequency: "yearly",
  },
} satisfies Record<string, SeoPage>;

export const seoPagesByLocale = {
  fr: seoPages,
  en: {
    home: {
      path: "/",
      title: "Web studio in Montbéliard · Websites & custom software",
      description:
        "WebCode Studio, web studio in Montbéliard: custom websites, applications and business tools for companies and artisans across the Doubs and Nord Franche-Comté. Quote within 24h.",
      keywords: [
        "website creation",
        "web development",
        "mobile application",
        "UI UX design",
        "SEO",
        "web agency Montbéliard",
        "professional website",
      ],
      priority: 1,
      changeFrequency: "weekly",
      ogLabel: "Web & mobile creation",
    },
    services: {
      path: "/services",
      title: "Websites, custom software, UI/UX and SEO",
      description:
        "High-performing websites, iOS and Android mobile apps, UI/UX design, SEO optimization, maintenance and complete digital support.",
      keywords: [
        "web services",
        "mobile app development",
        "UI UX design",
        "SEO optimization",
        "website maintenance",
      ],
      priority: 0.9,
      changeFrequency: "monthly",
      ogLabel: "Digital services",
    },
    projects: {
      path: "/projets",
      title: "Client websites and app projects",
      description:
        "Explore websites, digital experiences and applications created by WebCode Studio for clients in France and the United States.",
      keywords: [
        "website portfolio",
        "client projects",
        "professional website examples",
      ],
      priority: 0.8,
      changeFrequency: "monthly",
      ogLabel: "Client work",
      images: seoPages.projects.images,
    },
    contact: {
      path: "/contact",
      title: "Contact and quote for your web project",
      description:
        "Contact WebCode Studio to create your website, mobile app or digital redesign. Free consultation, custom quote and reply within 24h.",
      keywords: [
        "website quote",
        "contact web agency",
        "digital project consultation",
      ],
      priority: 0.85,
      changeFrequency: "monthly",
      ogLabel: "Quote within 24h",
    },
    blog: {
      path: "/blog",
      title: "Blog: web, SEO and website creation guides",
      description:
        "Practical advice on website creation, local SEO, performance and design for businesses in Montbéliard and beyond.",
      keywords: [
        "website creation blog",
        "SEO advice",
        "website guide",
      ],
      priority: 0.7,
      changeFrequency: "weekly",
      ogLabel: "Guides & advice",
    },
    creationSiteInternetMontbeliard: {
      path: "/creation-site-internet-montbeliard",
      title: "Website creation in Montbéliard",
      description:
        "Website creation in Montbéliard for businesses, artisans and shops in the Doubs area: showcase sites and custom builds. Premium design, local SEO, clear quote within 24h.",
      keywords: [
        "website creation Montbéliard",
        "web design Montbéliard",
        "website development Montbéliard",
        "web agency Montbéliard",
        "web developer Doubs",
        "local SEO Montbéliard",
      ],
      priority: 0.95,
      changeFrequency: "monthly",
      ogLabel: "Website in Montbéliard",
    },
    refonteSiteInternetMontbeliard: {
      path: "/refonte-site-internet-montbeliard",
      title: "Website redesign in Montbéliard",
      description:
        "Website redesign in Montbéliard: new design, performance, mobile and SEO for your existing site, while keeping what already works. Audit and quote within 24h.",
      keywords: [
        "website redesign Montbéliard",
        "website revamp Montbéliard",
        "website redesign Doubs",
        "modernize website Montbéliard",
        "web developer Montbéliard",
        "local SEO Montbéliard",
      ],
      priority: 0.9,
      changeFrequency: "monthly",
      ogLabel: "Redesign in Montbéliard",
    },
    agenceWebMontbeliard: {
      path: "/agence-web-montbeliard",
      title: "Web agency in Montbéliard",
      description:
        "Web agency in Montbéliard specialized in custom websites, redesigns, SEO, UI/UX design and digital support for local businesses.",
      keywords: [
        "web agency Montbéliard",
        "digital agency Montbéliard",
        "website redesign Montbéliard",
        "local SEO Montbéliard",
      ],
      priority: 0.95,
      changeFrequency: "monthly",
      ogLabel: "Local web agency",
    },
    creationSiteVitrine: {
      path: "/creation-site-vitrine",
      title: "Professional showcase website creation",
      description:
        "Professional showcase website creation to present your business, reassure prospects and generate qualified contacts with a fast SEO-ready site.",
      keywords: [
        "showcase website creation",
        "professional website",
        "small business website",
        "website quote",
      ],
      priority: 0.9,
      changeFrequency: "monthly",
      ogLabel: "Showcase website",
    },
    applicationsMetierMontbeliard: {
      path: "/applications-metier-montbeliard",
      title: "Custom management software for businesses",
      description:
        "Custom management software for SMEs and trades in Montbéliard: clients, quotes and invoices, scheduling, stock, case tracking, dashboards. Quote within 24h.",
      keywords: [
        "custom business application",
        "custom management software",
        "appointment booking application",
        "internal company tool",
        "web application developer Montbéliard",
      ],
      priority: 0.9,
      changeFrequency: "monthly",
      ogLabel: "Business apps",
    },
    logicielGestionChantierArtisan: {
      path: "/logiciel-gestion-chantier-artisan",
      title: "Custom job-site software for tradespeople",
      description:
        "Custom job-site management software for construction trades in Montbéliard and Belfort: quotes, crew scheduling, on-site job tracking from a phone, invoicing. Quote within 24h.",
      keywords: [
        "job-site management software for tradespeople",
        "custom construction management software",
        "roofer software",
        "crew scheduling software",
      ],
      priority: 0.85,
      changeFrequency: "monthly",
      ogLabel: "Job-site software",
    },
    creationSiteInternetBelfort: {
      path: "/creation-site-internet-belfort",
      title: "Web design & development in Belfort",
      description:
        "Web design and development in Belfort: showcase sites, business apps and UI/UX for SMEs, trades and shops across the Territoire de Belfort. Quote within 24h.",
      keywords: [
        "web design Belfort",
        "website creation Belfort",
        "web developer Belfort",
        "web agency Belfort",
      ],
      priority: 0.9,
      changeFrequency: "monthly",
      ogLabel: "Website in Belfort",
    },
    tarifs: {
      path: "/tarifs",
      title: "Pricing: how much a website costs in Montbéliard",
      description:
        "How much does a website cost? WebCode Studio starting prices: showcase site from €690, custom site from €990, business app on quote. Free quote within 24h.",
      keywords: [
        "website price",
        "showcase website cost",
        "how much does a website cost",
        "website quote Montbéliard",
        "web design pricing",
      ],
      priority: 0.85,
      changeFrequency: "monthly",
      ogLabel: "Pricing",
    },
    aPropos: {
      path: "/a-propos",
      title: "About: Quentin Bonzom, founder of WebCode Studio",
      description:
        "Quentin Bonzom, web developer in Montbéliard and founder of WebCode Studio: background, way of working and commitments.",
      keywords: ["WebCode Studio", "Quentin Bonzom"],
      priority: 0.6,
      changeFrequency: "yearly",
      ogLabel: "About",
    },
    mentionsLegales: {
      path: "/mentions-legales",
      title: "Legal notice",
      description:
        "Legal notice for the WebCode Studio website: publisher, status, SIRET, host and intellectual property.",
      keywords: ["WebCode Studio legal notice"],
      priority: 0.2,
      changeFrequency: "yearly",
    },
    confidentialite: {
      path: "/confidentialite",
      title: "Privacy policy",
      description:
        "How WebCode Studio handles data sent through the contact form: purpose, retention, processors and your rights.",
      keywords: ["WebCode Studio privacy policy"],
      priority: 0.2,
      changeFrequency: "yearly",
    },
  },
} satisfies Record<Locale, Record<keyof typeof seoPages, SeoPage>>;

export type SeoPageKey = keyof typeof seoPages;

/**
 * Last meaningful content change per route, as an ISO date. Used for the
 * sitemap `lastmod` so it stays stable across deploys instead of "now".
 * Bump a date only when that page's copy actually changes.
 */
export const pageLastModified: Record<SeoPageKey, string> = {
  home: "2026-12-04",
  services: "2026-12-04",
  projects: "2026-11-30",
  contact: "2026-12-04",
  blog: "2026-12-04",
  creationSiteInternetMontbeliard: "2026-12-04",
  refonteSiteInternetMontbeliard: "2026-12-04",
  agenceWebMontbeliard: "2026-12-07",
  creationSiteVitrine: "2026-12-04",
  applicationsMetierMontbeliard: "2026-12-04",
  logicielGestionChantierArtisan: "2026-12-07",
  tarifs: "2026-12-04",
  creationSiteInternetBelfort: "2026-12-04",
  aPropos: "2026-12-04",
  mentionsLegales: "2026-12-04",
  confidentialite: "2026-12-04",
};

export function getSeoPage(key: SeoPageKey, locale: Locale = defaultLocale) {
  return seoPagesByLocale[locale][key];
}

export const sitemapPages: SeoPage[] = Object.values(seoPages);
