import { defaultLocale, localizedPath, type Locale } from "@/lib/i18n";
import { publisher } from "@/content/pages/legal";
import type { BlogPost } from "@/lib/blog";
import {
  absoluteUrl,
  siteConfig,
  siteDescriptions,
  type FaqItem,
  type SeoPage,
} from "./site";
import { getSeoPage, seoPages } from "./pages";
import { pageOgImage, postOgImage, postPath } from "./metadata";
import {
  seoProjectsByLocale,
  seoServicesByLocale,
  type SeoProject,
} from "./catalog";

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  locale: Locale = defaultLocale,
) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbListJsonLd(items, locale),
  };
}

function breadcrumbListJsonLd(
  items: Array<{ name: string; path: string }>,
  locale: Locale = defaultLocale,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(item.path, locale)),
    })),
  };
}

export function baseJsonLd(locale: Locale = defaultLocale) {
  const organizationId = absoluteUrl("#organization");
  const services = seoServicesByLocale[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: absoluteUrl(siteConfig.logoPath),
        image: absoluteUrl(pageOgImage(seoPages.home)),
        email: siteConfig.email,
        telephone: siteConfig.phone,
        sameAs: siteConfig.sameAs,
        founder: { "@id": absoluteUrl("/a-propos#person") },
        foundingDate: publisher.foundingDate,
        taxID: publisher.siren.replace(/\s/g, ""),
        description: siteDescriptions[locale],
        priceRange: locale === "en" ? "From €690" : "À partir de 690 €",
        openingHoursSpecification: siteConfig.openingHours.map((spec) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: spec.days,
          opens: spec.opens,
          closes: spec.closes,
        })),
        // Service-area business run from a private address, locality only, no street.
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.location.geo.latitude,
          longitude: siteConfig.location.geo.longitude,
        },
        areaServed: siteConfig.localAreas.map((name) => ({
          "@type": "Place",
          name,
        })),
        knowsAbout: [
          "création de site internet",
          "création de site web",
          "création de site vitrine",
          "refonte de site internet",
          "développement web",
          "application métier sur mesure",
          "logiciel de gestion",
          "application de prise de rendez-vous",
          "SEO local",
          "design UI/UX",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: siteConfig.email,
            telephone: siteConfig.phone,
            areaServed: [
              ...siteConfig.localAreas.slice(0, 3),
              ...siteConfig.areas,
            ],
            availableLanguage: ["fr", "en"],
          },
        ],
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            serviceType: service.serviceType,
            provider: { "@id": organizationId },
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl(localizedPath("/", locale).replace(/\/?$/, "/") + "#website"),
        name: siteConfig.name,
        url: absoluteUrl(localizedPath("/", locale)),
        inLanguage: locale,
        publisher: {
          "@id": organizationId,
        },
      },
    ],
  };
}

export function servicesJsonLd(locale: Locale = defaultLocale) {
  const services = seoServicesByLocale[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: "Services", path: "/services" },
      ], locale),
      {
        "@type": "ItemList",
        "@id": absoluteUrl(localizedPath("/services#services", locale)),
        name:
          locale === "fr"
            ? "Services digitaux WebCode Studio"
            : "WebCode Studio digital services",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            serviceType: service.serviceType,
            provider: {
              "@id": absoluteUrl("#organization"),
            },
            areaServed: siteConfig.areas,
            url: absoluteUrl(localizedPath(service.path, locale)),
          },
        })),
      },
    ],
  };
}

export function projectsJsonLd(locale: Locale = defaultLocale) {
  const page = getSeoPage("projects", locale);
  const projects = seoProjectsByLocale[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: locale === "fr" ? "Projets" : "Projects", path: "/projets" },
      ], locale),
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl(localizedPath("/projets#portfolio", locale)),
        name: page.title,
        description: page.description,
        hasPart: projects.map((project) => caseStudyNode(project, locale)),
      },
    ],
  };
}

/**
 * One portfolio project as a Schema.org node. Schema.org has no "CaseStudy"
 * type: a CreativeWork with a case-study genre, `about` the delivered site,
 * linked to the organization and the portfolio through persistent @ids.
 */
export function caseStudyNode(
  project: SeoProject,
  locale: Locale = defaultLocale,
) {
  const organization = { "@id": absoluteUrl("#organization") };

  return {
    "@type": "CreativeWork",
    "@id": absoluteUrl(localizedPath(`/projets#${project.slug}`, locale)),
    name: project.title,
    genre: locale === "fr" ? "Étude de cas" : "Case study",
    description: project.desc,
    inLanguage: locale,
    image: absoluteUrl(project.img),
    creator: organization,
    publisher: organization,
    isPartOf: { "@id": absoluteUrl(localizedPath("/projets#portfolio", locale)) },
    about: {
      "@type": "WebSite",
      name: project.client ?? project.title,
      url: project.href,
      creator: organization,
    },
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.technologies?.length
      ? { keywords: project.technologies.join(", ") }
      : {}),
    ...(project.app
      ? {
          workExample: {
            "@type": "SoftwareApplication",
            name: project.app.name,
            operatingSystem: project.app.operatingSystem,
            applicationCategory: project.app.applicationCategory,
            ...(project.app.downloadUrl
              ? { downloadUrl: project.app.downloadUrl }
              : {}),
            creator: organization,
          },
        }
      : {}),
  };
}

/** Standalone case-study document, for a future dedicated project page. */
export function caseStudyJsonLd(
  project: SeoProject,
  locale: Locale = defaultLocale,
) {
  return { "@context": "https://schema.org", ...caseStudyNode(project, locale) };
}

export function contactJsonLd(locale: Locale = defaultLocale) {
  const page = getSeoPage("contact", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ], locale),
      {
        "@type": "ContactPage",
        "@id": absoluteUrl(localizedPath("/contact#contact", locale)),
        name: page.title,
        description: page.description,
        url: absoluteUrl(localizedPath("/contact", locale)),
        mainEntity: {
          "@id": absoluteUrl("#organization"),
        },
      },
    ],
  };
}

export function serviceLandingJsonLd({
  page,
  serviceName,
  serviceType,
  faq,
  areaServed = siteConfig.areas,
  keywords,
  locale = defaultLocale,
}: {
  page: SeoPage;
  serviceName: string;
  serviceType: string;
  faq: FaqItem[];
  areaServed?: string[];
  keywords?: string[];
  locale?: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: serviceName, path: page.path },
      ], locale),
      {
        "@type": "Service",
        "@id": absoluteUrl(localizedPath(`${page.path}#service`, locale)),
        name: serviceName,
        description: page.description,
        serviceType,
        provider: {
          "@id": absoluteUrl("#organization"),
        },
        areaServed: areaServed.map((name) => ({
          "@type": "Place",
          name,
        })),
        url: absoluteUrl(localizedPath(page.path, locale)),
        keywords: (keywords ?? page.keywords).join(", "),
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl(localizedPath(`${page.path}#faq`, locale)),
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function blogListingJsonLd(
  posts: BlogPost[],
  locale: Locale = defaultLocale,
) {
  const page = getSeoPage("blog", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ], locale),
      {
        "@type": "Blog",
        "@id": absoluteUrl(localizedPath("/blog#blog", locale)),
        name: page.title,
        description: page.description,
        url: absoluteUrl(localizedPath("/blog", locale)),
        inLanguage: locale,
        publisher: { "@id": absoluteUrl("#organization") },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url: absoluteUrl(localizedPath(postPath(post), locale)),
          datePublished: post.datePublished,
          dateModified: post.dateModified ?? post.datePublished,
        })),
      },
    ],
  };
}

export function blogPostingJsonLd(
  post: BlogPost,
  locale: Locale = defaultLocale,
) {
  const path = localizedPath(postPath(post), locale);
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd([
        { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: postPath(post) },
      ], locale),
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.datePublished,
        dateModified: post.dateModified ?? post.datePublished,
        inLanguage: locale,
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        image: absoluteUrl(postOgImage(post)),
        author: {
          "@type": "Person",
          "@id": absoluteUrl("/a-propos#person"),
          name: publisher.name,
          url: absoluteUrl("/a-propos"),
        },
        publisher: { "@id": absoluteUrl("#organization") },
      },
    ],
  };
}

export function pricingJsonLd({
  page,
  serviceName,
  lowPrice,
  offerCount,
  faq,
  locale = defaultLocale,
}: {
  page: SeoPage;
  serviceName: string;
  lowPrice: number;
  offerCount: number;
  faq: FaqItem[];
  locale?: Locale;
}) {
  const url = absoluteUrl(localizedPath(page.path, locale));

  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd(
        [
          { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
          { name: locale === "fr" ? "Tarifs" : "Pricing", path: page.path },
        ],
        locale,
      ),
      {
        "@type": "Service",
        "@id": absoluteUrl(localizedPath(`${page.path}#service`, locale)),
        name: serviceName,
        description: page.description,
        provider: { "@id": absoluteUrl("#organization") },
        areaServed: siteConfig.localAreas.map((name) => ({
          "@type": "Place",
          name,
        })),
        url,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice,
          offerCount,
          url,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl(localizedPath(`${page.path}#faq`, locale)),
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

/** The founder, on the about page; referenced by BlogPosting.author and Organization.founder. */
export function personJsonLd(locale: Locale = defaultLocale) {
  const page = getSeoPage("aPropos", locale);
  const url = absoluteUrl(localizedPath(page.path, locale));
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbListJsonLd(
        [
          { name: locale === "fr" ? "Accueil" : "Home", path: "/" },
          { name: locale === "fr" ? "À propos" : "About", path: page.path },
        ],
        locale,
      ),
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: page.title,
        inLanguage: locale,
        mainEntity: { "@id": absoluteUrl("/a-propos#person") },
      },
      {
        "@type": "Person",
        "@id": absoluteUrl("/a-propos#person"),
        name: publisher.name,
        url: absoluteUrl("/a-propos"),
        jobTitle:
          locale === "fr"
            ? "Fondateur et développeur web"
            : "Founder and web developer",
        worksFor: { "@id": absoluteUrl("#organization") },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name:
            locale === "fr"
              ? "Titre professionnel Développeur Web et Web Mobile (DWWM)"
              : "French professional title Web and Mobile Web Developer (DWWM)",
          credentialCategory: "professional certification",
        },
        knowsAbout: [
          "développement web",
          "logiciel de gestion sur mesure",
          "Next.js",
          "React",
          "SEO local",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressCountry: siteConfig.location.country,
        },
      },
    ],
  };
}
