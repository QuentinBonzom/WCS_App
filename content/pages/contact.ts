import type { Localized } from "./types";

export type ContactContent = {
  eyebrow: string;
  titleLines: string[];
  intro: string;
  infoTitle: string;
  infoText: string;
  locationTitle: string;
  locationTextBefore: string;
  locationLink: string;
  areasTitle: string;
  areasText: string;
  available: string;
};

export const contactContent: Localized<ContactContent> = {
  fr: {
    eyebrow: "Contact",
    titleLines: ["Parlons de", "votre projet."],
    intro:
      "Site internet, logiciel de gestion sur mesure ou refonte : décrivez votre besoin, vous recevez une réponse sous 24h.",
    infoTitle: "Informations de contact",
    infoText:
      "Un seul interlocuteur, joignable du lundi au vendredi de 9h à 18h. Le premier échange et le devis sont gratuits.",
    locationTitle: "Localisation & expertise",
    locationTextBefore:
      "Basé à Montbéliard, France, au cœur du territoire de Belfort-Montbéliard, avec une expertise dédiée à la",
    locationLink: "création de site internet à Montbéliard",
    areasTitle: "Zones d'intervention",
    areasText:
      "Rendez-vous sur place à Montbéliard, Audincourt, Sochaux, Héricourt, Belfort et dans tout le Nord Franche-Comté. Accompagnement à distance partout en France.",
    available: "Disponible · Nord Franche-Comté et à distance",
  },
  en: {
    eyebrow: "Contact",
    titleLines: ["Let's talk about", "your project."],
    intro: "Website, custom management software or redesign: describe what you need and get a reply within 24h.",
    infoTitle: "Contact information",
    infoText: "One single contact, available Monday to Friday, 9am to 6pm. The first conversation and the quote are free.",
    locationTitle: "Location & expertise",
    locationTextBefore:
      "Based in Montbéliard, France, in the Belfort-Montbéliard area, with dedicated expertise in",
    locationLink: "website creation in Montbéliard",
    areasTitle: "Service areas",
    areasText:
      "On-site meetings in Montbéliard, Audincourt, Sochaux, Héricourt, Belfort and across northern Franche-Comté. Remote support anywhere in France.",
    available: "Available · Northern Franche-Comté and remote",
  },
};
