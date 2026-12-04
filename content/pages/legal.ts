import type { Localized } from "./types";

/**
 * Plain text pages: about, legal notice, privacy policy.
 * Facts come from the owner's RNE registration (Dec 2026). Do not add
 * anything here that the owner has not confirmed.
 */
export type TextPageBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "dl"; items: Array<{ term: string; value: string }> };

export type TextPageSection = { heading: string; blocks: TextPageBlock[] };

export type TextPageContent = {
  eyebrow: string;
  title: string;
  intro?: string;
  updated?: string;
  sections: TextPageSection[];
  cta?: { label: string; href: string };
};

/** Publisher facts, single source for the legal notice and the Person schema. */
export const publisher = {
  name: "Quentin Bonzom",
  tradeName: "WebCode Studio",
  siren: "990 698 888",
  siret: "990 698 888 00015",
  ape: "6201Z",
  city: "Montbéliard (25200), France",
  email: "contact@webcodestudio.fr",
  phone: "06 10 30 68 99",
  foundingDate: "2025-09-01",
};

const host = {
  fr: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis · vercel.com",
  en: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States · vercel.com",
};

export const aboutContent: Localized<TextPageContent> = {
  fr: {
    eyebrow: "À propos",
    title: "Quentin Bonzom, fondateur de WebCode Studio.",
    intro:
      "Développeur web basé à Montbéliard, je conçois des sites internet et des logiciels de gestion sur mesure pour les entreprises et les artisans du Nord Franche-Comté. Quand vous contactez WebCode Studio, c'est moi qui vous réponds, qui cadre votre projet et qui le développe.",
    sections: [
      {
        heading: "Mon parcours",
        blocks: [
          {
            type: "p",
            text: "Je suis titulaire du titre professionnel Développeur Web et Web Mobile (DWWM). J'ai créé WebCode Studio en septembre 2025, en tant qu'entrepreneur individuel, pour en faire mon métier à plein temps.",
          },
        ],
      },
      {
        heading: "Pourquoi WebCode Studio",
        blocks: [
          {
            type: "p",
            text: "J'aime innover, et je trouve que les entreprises de notre région méritent les mêmes outils modernes que les grandes structures. Trop souvent, un artisan ou une PME doit choisir entre un site daté, un modèle générique ou un logiciel du marché rempli d'options inutiles. Mon idée est simple : des sites rapides et des outils pensés pour votre métier, construits avec les technologies actuelles, à un prix clair.",
          },
        ],
      },
      {
        heading: "Ma façon de travailler",
        blocks: [
          {
            type: "ul",
            items: [
              "Un seul interlocuteur, du premier échange à la mise en ligne, puis pour le suivi.",
              "Je me déplace dans le Pays de Montbéliard et le Territoire de Belfort pour comprendre comment vous travaillez.",
              "Des prix de départ publics et un devis écrit avant de commencer, sans engagement.",
              "Votre site, votre outil et vos données vous appartiennent.",
              "Si une solution existante répond déjà à votre besoin, je vous le dis honnêtement.",
            ],
          },
        ],
      },
      {
        heading: "Mes réalisations",
        blocks: [
          {
            type: "p",
            text: "Sites vitrines, sites sur mesure et application mobile publiée sur l'App Store : mes projets sont présentés sur la page Projets, avec des liens vers les sites en ligne.",
          },
        ],
      },
    ],
    cta: { label: "Parlons de votre projet", href: "/contact" },
  },
  en: {
    eyebrow: "About",
    title: "Quentin Bonzom, founder of WebCode Studio.",
    intro:
      "I am a web developer based in Montbéliard, building websites and custom management software for businesses and tradespeople in northern Franche-Comté. When you contact WebCode Studio, I am the one who replies, scopes your project and builds it.",
    sections: [
      {
        heading: "Background",
        blocks: [
          {
            type: "p",
            text: "I hold the French professional title Web and Mobile Web Developer (DWWM). I founded WebCode Studio in September 2025 as a sole trader, to make it my full-time job.",
          },
        ],
      },
      {
        heading: "Why WebCode Studio",
        blocks: [
          {
            type: "p",
            text: "I like to innovate, and I believe businesses in our region deserve the same modern tools as large companies. Too often, a tradesperson or small business has to choose between a dated site, a generic template or off-the-shelf software full of features they never use. My idea is simple: fast websites and tools designed for your trade, built with current technology, at a clear price.",
          },
        ],
      },
      {
        heading: "How I work",
        blocks: [
          {
            type: "ul",
            items: [
              "One single contact, from the first conversation to launch, then for support.",
              "I come on site around Montbéliard and Belfort to understand how you work.",
              "Public starting prices and a written quote before any work begins, with no commitment.",
              "Your website, your tool and your data belong to you.",
              "If an existing solution already fits your needs, I will tell you honestly.",
            ],
          },
        ],
      },
      {
        heading: "My work",
        blocks: [
          {
            type: "p",
            text: "Showcase sites, custom websites and a mobile app published on the App Store: my projects are on the Projects page, with links to the live sites.",
          },
        ],
      },
    ],
    cta: { label: "Let's talk about your project", href: "/contact" },
  },
};

export const legalNoticeContent: Localized<TextPageContent> = {
  fr: {
    eyebrow: "Informations légales",
    title: "Mentions légales",
    updated: "Mise à jour : 4 décembre 2026",
    sections: [
      {
        heading: "Éditeur du site",
        blocks: [
          {
            type: "dl",
            items: [
              { term: "Nom", value: `${publisher.name}, entrepreneur individuel (micro-entreprise)` },
              { term: "Nom commercial", value: publisher.tradeName },
              { term: "Siège", value: publisher.city },
              { term: "SIREN", value: publisher.siren },
              { term: "SIRET", value: publisher.siret },
              { term: "Code APE", value: `${publisher.ape} (programmation informatique)` },
              { term: "Immatriculation", value: "Registre national des entreprises (RNE)" },
              { term: "TVA", value: "TVA non applicable, article 293 B du CGI" },
              { term: "Email", value: publisher.email },
              { term: "Téléphone", value: publisher.phone },
              { term: "Directeur de la publication", value: publisher.name },
            ],
          },
        ],
      },
      {
        heading: "Hébergement",
        blocks: [{ type: "p", text: host.fr }],
      },
      {
        heading: "Propriété intellectuelle",
        blocks: [
          {
            type: "p",
            text: "Les textes, le logo, la charte graphique et le code de ce site sont la propriété de WebCode Studio, sauf mention contraire. Certaines photographies proviennent de banques d'images libres de droits. Toute reproduction sans autorisation est interdite.",
          },
        ],
      },
      {
        heading: "Données personnelles et cookies",
        blocks: [
          {
            type: "p",
            text: "Ce site ne dépose aucun cookie de mesure d'audience ni publicitaire. Le traitement des informations envoyées via le formulaire de contact est décrit dans la politique de confidentialité.",
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Legal information",
    title: "Legal notice",
    updated: "Updated: 4 December 2026",
    sections: [
      {
        heading: "Publisher",
        blocks: [
          {
            type: "dl",
            items: [
              { term: "Name", value: `${publisher.name}, sole trader (French micro-entreprise)` },
              { term: "Trade name", value: publisher.tradeName },
              { term: "Registered office", value: publisher.city },
              { term: "SIREN", value: publisher.siren },
              { term: "SIRET", value: publisher.siret },
              { term: "APE code", value: `${publisher.ape} (computer programming)` },
              { term: "Registration", value: "French national business register (RNE)" },
              { term: "VAT", value: "VAT not applicable, article 293 B of the French tax code" },
              { term: "Email", value: publisher.email },
              { term: "Phone", value: publisher.phone },
              { term: "Publication director", value: publisher.name },
            ],
          },
        ],
      },
      {
        heading: "Hosting",
        blocks: [{ type: "p", text: host.en }],
      },
      {
        heading: "Intellectual property",
        blocks: [
          {
            type: "p",
            text: "The text, logo, visual identity and code of this site belong to WebCode Studio unless stated otherwise. Some photographs come from royalty-free image libraries. Any reproduction without permission is prohibited.",
          },
        ],
      },
      {
        heading: "Personal data and cookies",
        blocks: [
          {
            type: "p",
            text: "This site sets no analytics or advertising cookies. How information sent through the contact form is handled is described in the privacy policy.",
          },
        ],
      },
    ],
  },
};

export const privacyContent: Localized<TextPageContent> = {
  fr: {
    eyebrow: "Vos données",
    title: "Politique de confidentialité",
    updated: "Mise à jour : 4 décembre 2026",
    sections: [
      {
        heading: "Responsable du traitement",
        blocks: [
          {
            type: "p",
            text: `${publisher.name}, entrepreneur individuel exerçant sous le nom commercial ${publisher.tradeName} (SIRET ${publisher.siret}). Contact : ${publisher.email}.`,
          },
        ],
      },
      {
        heading: "Données collectées",
        blocks: [
          { type: "p", text: "Uniquement ce que vous envoyez via le formulaire de contact :" },
          {
            type: "ul",
            items: [
              "votre nom et votre adresse email ;",
              "le nom de votre entreprise et votre téléphone, si vous les indiquez ;",
              "le budget estimé et le message décrivant votre projet ;",
              "la page du site que vous consultiez juste avant le formulaire, pour savoir quelle page vous a amené.",
            ],
          },
          {
            type: "p",
            text: "Le site n'utilise aucun cookie de mesure d'audience ni publicitaire, et aucun outil de suivi tiers.",
          },
        ],
      },
      {
        heading: "Finalité et base légale",
        blocks: [
          {
            type: "p",
            text: "Ces données servent uniquement à répondre à votre demande et, si vous le souhaitez, à établir un devis. Le traitement repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD). Elles ne sont jamais vendues ni utilisées pour de la publicité.",
          },
        ],
      },
      {
        heading: "Destinataires et sous-traitants",
        blocks: [
          {
            type: "p",
            text: "Vos messages sont lus uniquement par Quentin Bonzom. Pour fonctionner, le site s'appuie sur des prestataires techniques :",
          },
          {
            type: "ul",
            items: [
              "Vercel (hébergement du site) ;",
              "Resend (envoi de l'email généré par le formulaire) ;",
              "Google Workspace (messagerie professionnelle).",
            ],
          },
          {
            type: "p",
            text: "Ces prestataires peuvent traiter des données hors de l'Union européenne, notamment aux États-Unis. Ces transferts sont encadrés par les garanties prévues par le RGPD, comme les clauses contractuelles types de la Commission européenne ou le cadre de protection des données UE-États-Unis.",
          },
        ],
      },
      {
        heading: "Durée de conservation",
        blocks: [
          {
            type: "p",
            text: "Si votre demande n'aboutit pas à un projet, vos données sont supprimées au plus tard trois ans après notre dernier échange. Si vous devenez client, elles sont conservées le temps de notre collaboration, puis selon les durées imposées par la loi (par exemple dix ans pour les factures).",
          },
        ],
      },
      {
        heading: "Vos droits",
        blocks: [
          {
            type: "p",
            text: `Vous pouvez à tout moment demander l'accès à vos données, leur rectification, leur effacement, la limitation de leur traitement, leur portabilité, ou vous opposer à leur traitement, en écrivant à ${publisher.email}. Vous recevrez une réponse dans un délai d'un mois. Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).`,
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Your data",
    title: "Privacy policy",
    updated: "Updated: 4 December 2026",
    sections: [
      {
        heading: "Data controller",
        blocks: [
          {
            type: "p",
            text: `${publisher.name}, sole trader operating as ${publisher.tradeName} (SIRET ${publisher.siret}). Contact: ${publisher.email}.`,
          },
        ],
      },
      {
        heading: "Data collected",
        blocks: [
          { type: "p", text: "Only what you send through the contact form:" },
          {
            type: "ul",
            items: [
              "your name and email address;",
              "your company name and phone number, if you provide them;",
              "the estimated budget and the message describing your project;",
              "the page of the site you were reading just before the form, to know which page brought you.",
            ],
          },
          {
            type: "p",
            text: "The site uses no analytics or advertising cookies and no third-party tracking.",
          },
        ],
      },
      {
        heading: "Purpose and legal basis",
        blocks: [
          {
            type: "p",
            text: "This data is used only to answer your request and, if you wish, to prepare a quote. Processing is based on pre-contractual steps taken at your request (GDPR article 6.1.b). It is never sold or used for advertising.",
          },
        ],
      },
      {
        heading: "Recipients and processors",
        blocks: [
          {
            type: "p",
            text: "Your messages are read only by Quentin Bonzom. The site relies on technical providers:",
          },
          {
            type: "ul",
            items: [
              "Vercel (website hosting);",
              "Resend (sending the email generated by the form);",
              "Google Workspace (business email).",
            ],
          },
          {
            type: "p",
            text: "These providers may process data outside the European Union, in particular in the United States. Such transfers are covered by GDPR safeguards, such as the European Commission's standard contractual clauses or the EU-US Data Privacy Framework.",
          },
        ],
      },
      {
        heading: "Retention",
        blocks: [
          {
            type: "p",
            text: "If your request does not lead to a project, your data is deleted at the latest three years after our last exchange. If you become a client, it is kept for the duration of our work together, then for the periods required by law (for example ten years for invoices).",
          },
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          {
            type: "p",
            text: `You can at any time request access to, correction, deletion, restriction or portability of your data, or object to its processing, by writing to ${publisher.email}. You will receive a reply within one month. If you believe your rights are not respected, you can lodge a complaint with the CNIL (cnil.fr).`,
          },
        ],
      },
    ],
  },
};
