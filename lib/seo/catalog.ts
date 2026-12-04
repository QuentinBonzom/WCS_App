import { projetsContent, type ProjectCard } from "@/content/pages/projets";
import type { Locale } from "@/lib/i18n";

/**
 * Services offered, used to build Organization / ItemList structured data.
 * Page-visible service copy lives in the page components, not here.
 */
export const seoServices = [
  {
    name: "Développement web",
    description:
      "Création de sites vitrines, landing pages et plateformes rapides, responsive et optimisées pour le référencement naturel.",
    serviceType: "Web development",
    path: "/creation-site-internet-montbeliard",
  },
  {
    name: "Logiciels de gestion et outils métier sur mesure",
    description:
      "Prise de rendez-vous, suivi de dossiers, devis-factures et tableaux de bord sur mesure pour automatiser vos process.",
    serviceType: "Custom software development",
    path: "/applications-metier-montbeliard",
  },
  {
    name: "Design UI/UX",
    description:
      "Interfaces claires, parcours utilisateurs efficaces, prototypes et design systems adaptés aux objectifs business.",
    serviceType: "UI/UX design",
    path: "/services",
  },
  {
    name: "Référencement SEO",
    description:
      "Optimisation technique, structure de contenu, performance et données enrichies pour améliorer la visibilité organique.",
    serviceType: "Search engine optimization",
    path: "/services",
  },
];

export const seoServicesByLocale: Record<Locale, typeof seoServices> = {
  fr: seoServices,
  en: [
    {
      name: "Web development",
      description:
        "Creation of fast, responsive showcase websites, landing pages and platforms optimized for organic visibility.",
      serviceType: "Web development",
      path: "/creation-site-internet-montbeliard",
    },
    {
      name: "Custom management software & business tools",
      description:
        "Booking, case tracking, quotes and invoicing, dashboards built around your processes.",
      serviceType: "Custom software development",
      path: "/applications-metier-montbeliard",
    },
    {
      name: "UI/UX design",
      description:
        "Clear interfaces, efficient user journeys, prototypes and design systems aligned with business goals.",
      serviceType: "UI/UX design",
      path: "/services",
    },
    {
      name: "SEO",
      description:
        "Technical optimization, content structure, performance and structured data to improve organic visibility.",
      serviceType: "Search engine optimization",
      path: "/services",
    },
  ],
};

/**
 * Client projects for structured data. Single source of truth is the /projets
 * content (`content/pages/projets.ts`). This is a read-only view so a new
 * project only has to be added in one place.
 */
export type SeoProject = ProjectCard;

export const seoProjectsByLocale: Record<Locale, SeoProject[]> = {
  fr: projetsContent.fr.projects,
  en: projetsContent.en.projects,
};
