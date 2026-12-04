import type { MetadataRoute } from "next";
import type { Locale } from "@/lib/i18n";

/** Shape of every entry in {@link seoPages}, one route's SEO/metadata config. */
export type SeoPage = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  priority: number;
  changeFrequency: NonNullable<
    MetadataRoute.Sitemap[number]["changeFrequency"]
  >;
  ogLabel?: string;
  images?: string[];
  /** ISO date of the last meaningful content change, keeps sitemap
   *  `lastmod` stable across deploys instead of "now" on every build. */
  lastModified?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

function stripTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

const canonicalSiteUrl = "https://www.webcodestudio.fr";

function normalizeSiteUrl(value?: string) {
  try {
    const url = new URL(value || canonicalSiteUrl);

    url.protocol = "https:";
    url.hostname =
      url.hostname === "webcodestudio.fr"
        ? "www.webcodestudio.fr"
        : url.hostname;
    url.pathname = "";
    url.search = "";
    url.hash = "";

    return stripTrailingSlash(url.toString());
  } catch {
    return canonicalSiteUrl;
  }
}

const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteConfig = {
  name: "WebCode Studio",
  shortName: "WebCode",
  url: siteUrl,
  locale: "fr_FR",
  language: "fr",
  email: "contact@webcodestudio.fr",
  /** E.164 for schema/tel: links */
  phone: "+33610306899",
  /** human-readable, for on-page display */
  phoneDisplay: "06 10 30 68 99",
  logoPath: "/logo-webcode-studio.png",
  /** Public profiles used for Organization.sameAs (entity linking). */
  sameAs: [
    "https://www.instagram.com/webcode_studio/",
    // Google Business Profile, by its stable CID (from the owner's share link).
    "https://www.google.com/maps?cid=14462887755390866278",
  ],
  /** Business hours (confirmed by the owner, Dec 2026). */
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  description:
    "Studio web à Montbéliard : création de sites internet, logiciels de gestion sur mesure et outils métier pour les entreprises et artisans du Pays de Montbéliard et du Nord Franche-Comté.",
  location: {
    city: "Montbéliard",
    department: "Doubs",
    region: "Bourgogne-Franche-Comté",
    country: "FR",
    /** Approximate coordinates of Montbéliard. No personal address is exposed. */
    geo: { latitude: 47.5108, longitude: 6.7985 },
  },
  /** Broad served area (remote work) used for Organization schema; local first, see localAreas. */
  areas: ["France"],
  /** Primary local service area around Montbéliard used for local pages & schema. */
  localAreas: [
    "Montbéliard",
    "Pays de Montbéliard",
    "Audincourt",
    "Sochaux",
    "Valentigney",
    "Bethoncourt",
    "Grand-Charmont",
    "Bavans",
    "Voujeaucourt",
    "Héricourt",
    "Belfort",
    "Doubs",
    "Nord Franche-Comté",
  ],
};

export const siteDescriptions: Record<Locale, string> = {
  fr: siteConfig.description,
  en: "Web studio in Montbéliard building websites, custom management software and business tools for companies and tradespeople in northern Franche-Comté.",
};

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

/** Keyword set shared by most French pages, spread into their `keywords`. */
export const sharedKeywords = [
  "création site web",
  "création site internet",
  "développement web",
  "logiciel de gestion sur mesure",
  "design UI UX",
  "référencement SEO",
  "agence web Montbéliard",
  "site vitrine professionnel",
];
