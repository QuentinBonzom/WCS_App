// Blog content source. Articles are authored as structured blocks so we can
// render semantic HTML (h2 / h3 / p / ul) and derive SEO metadata + JSON-LD.

import type { Locale } from "@/lib/i18n";

/** Body blocks. `p` and `ul` items may contain internal links as `[label](/path)`. */
export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  /** on-page H1 (and JSON-LD headline) */
  title: string;
  /** shorter <title> / social title when `title` would be truncated in SERPs */
  seoTitle?: string;
  description: string;
  excerpt: string;
  keywords: string[];
  category: string;
  datePublished: string; // ISO date
  dateModified?: string; // ISO date
  /** computed from the body by `withReadingTime`; the literal in each post is ignored */
  readingMinutes: number;
  content: ContentBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "creation-site-web-montbeliard-guide-2026",
    title:
      "Création de site web à Montbéliard : le guide complet pour 2026",
    description:
      "Tout ce qu'une entreprise de Montbéliard doit savoir pour créer un site web efficace en 2026 : objectifs, budget, SEO local, performance et erreurs à éviter.",
    excerpt:
      "Objectifs, budget, SEO local, performance, erreurs à éviter : le guide pratique pour réussir la création de votre site web à Montbéliard et dans le Pays de Montbéliard.",
    keywords: [
      "création site web Montbéliard",
      "site internet Montbéliard",
      "SEO local Montbéliard",
      "prix site web",
      "agence web Montbéliard",
    ],
    category: "Guide",
    datePublished: "2026-06-16",
    dateModified: "2026-12-04",
    readingMinutes: 7,
    content: [
      {
        type: "p",
        text: "À Montbéliard comme partout, un site web n'est plus une option : c'est souvent le premier contact entre votre entreprise et un client potentiel. Avant même de vous appeler, un prospect vous cherche sur Google, regarde votre site, juge votre crédibilité en quelques secondes. Ce guide détaille, étape par étape, comment réussir la création d'un site web local et performant en 2026.",
      },
      {
        type: "h2",
        text: "1. Définir l'objectif avant le design",
      },
      {
        type: "p",
        text: "Un site web n'a de valeur que s'il sert un objectif clair. Avant de parler couleurs ou animations, posez-vous la vraie question : que doit faire le visiteur ? La plupart des sites d'entreprises locales poursuivent l'un de ces buts :",
      },
      {
        type: "ul",
        items: [
          "Générer des demandes de devis (le cas le plus fréquent pour les artisans et PME).",
          "Présenter une activité et rassurer avant un rendez-vous ou un appel.",
          "Vendre en ligne ou prendre des réservations.",
          "Recruter et valoriser une marque employeur.",
        ],
      },
      {
        type: "p",
        text: "La structure des pages, les contenus et les appels à l'action découlent de cet objectif. Un site « joli » qui ne convertit pas est un site raté.",
      },
      {
        type: "h2",
        text: "2. Le SEO local, votre meilleur allié à Montbéliard",
      },
      {
        type: "p",
        text: "Le référencement local permet d'apparaître quand un habitant du Pays de Montbéliard tape « plombier Montbéliard », « coiffeur Audincourt » ou « [création site web Montbéliard](/creation-site-internet-montbeliard) ». Trois leviers comptent vraiment :",
      },
      {
        type: "ul",
        items: [
          "Une [fiche Google Business Profile](/blog/seo-local-par-ou-commencer) complète et à jour : c'est le point de départ du référencement local, et l'un de ses leviers les plus importants.",
          "Des pages dédiées à vos services et à votre zone géographique, avec un contenu précis et utile.",
          "Des avis clients réels, réguliers et authentiques, qui renforcent la confiance et le classement.",
        ],
      },
      {
        type: "p",
        text: "Un site techniquement propre (titres structurés, données enrichies, sitemap, balises soignées) facilite l'indexation par Google, mais ne remplace pas un bon contenu et une présence locale active.",
      },
      {
        type: "h2",
        text: "3. La performance n'est pas un luxe",
      },
      {
        type: "p",
        text: "Depuis plusieurs années, Google intègre la vitesse et la stabilité d'affichage (les Core Web Vitals) dans son classement. Un site lent perd des visiteurs avant même d'avoir convaincu, surtout sur mobile, où chaque seconde d'attente se paie. Concrètement, un site moderne doit :",
      },
      {
        type: "ul",
        items: [
          "Optimiser automatiquement les images (formats AVIF/WebP, chargement progressif).",
          "Limiter le code inutile et charger en priorité ce qui est visible.",
          "Rester fluide et lisible sur mobile, où se fait désormais la majorité des visites.",
        ],
      },
      {
        type: "h2",
        text: "4. Combien coûte un site web en 2026 ?",
      },
      {
        type: "p",
        text: "Le prix dépend surtout de l'ambition du projet. Un site vitrine professionnel bien conçu représente un investissement raisonnable au regard des demandes qu'il génère sur la durée. Plutôt que de chercher le moins cher, comparez ce qui est inclus : design sur mesure, contenus, SEO, performance, responsive, maintenance et accompagnement. Un site bon marché mais invisible sur Google coûte finalement bien plus cher qu'un site pensé pour convertir.",
      },
      {
        type: "h2",
        text: "5. Les erreurs à éviter",
      },
      {
        type: "ul",
        items: [
          "Copier un concurrent sans réfléchir à son propre positionnement.",
          "Négliger les contenus : un beau design avec des textes vagues ne convertit pas.",
          "Oublier le mobile, alors qu'il concentre la majorité du trafic.",
          "Lancer le site puis l'abandonner : un site vit, se met à jour et s'enrichit.",
        ],
      },
      {
        type: "h2",
        text: "En résumé",
      },
      {
        type: "p",
        text: "Réussir la création de son site web à Montbéliard en 2026, c'est partir d'un objectif clair, soigner le SEO local, garantir la performance, investir intelligemment et faire vivre le site dans le temps. C'est exactement la méthode que nous appliquons chez WebCode Studio. Vous avez un projet ? Parlons-en : la consultation est gratuite et le devis personnalisé.",
      },
    ],
  },
  {
    slug: "combien-coute-un-site-web-2026",
    title: "Combien coûte un site web en 2026 ? Prix, facteurs et budget",
    description:
      "Quel budget prévoir pour un site web en 2026 ? On détaille les facteurs qui font varier le prix, les fourchettes du marché par type de site et comment investir intelligemment.",
    excerpt:
      "Site vitrine, e-commerce, application : les facteurs qui font varier le prix d'un site web, les fourchettes du marché et comment éviter le piège du « moins cher ».",
    keywords: [
      "prix site web",
      "combien coûte un site internet",
      "tarif création site web",
      "budget site vitrine",
      "devis site web",
    ],
    category: "Conseils",
    datePublished: "2026-06-12",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "« Combien coûte un site web ? » C'est la première question de presque tous nos prospects. La réponse honnête : cela dépend. Un site n'a pas de prix unique, comme une maison n'a pas de prix unique. Ce qui compte, c'est de comprendre ce qui fait varier le budget pour investir au bon endroit.",
      },
      {
        type: "h2",
        text: "Ce qui fait vraiment varier le prix",
      },
      {
        type: "p",
        text: "Le tarif d'un site dépend de quelques facteurs concrets, bien plus que du nombre de pages :",
      },
      {
        type: "ul",
        items: [
          "Le type de projet : un site vitrine est plus accessible qu'une boutique e-commerce ou une [application sur mesure](/applications-metier-montbeliard).",
          "Le design : un thème standard coûte moins cher qu'un design entièrement personnalisé à votre image.",
          "Les contenus : textes, photos et logos prêts ou à produire changent fortement la charge de travail.",
          "Les fonctionnalités : paiement en ligne, réservation, espace membre, multilingue, connexions à d'autres outils.",
          "Le SEO et la performance : un site pensé pour être trouvé et rapide demande plus de soin qu'une simple mise en ligne.",
        ],
      },
      {
        type: "h2",
        text: "Des prix concrets : nos tarifs de départ",
      },
      {
        type: "p",
        text: "Plutôt que des fourchettes de marché invérifiables, voici nos propres prix de départ, ceux qui figurent sur notre [page Tarifs](/tarifs). Le montant final dépend du périmètre et figure noir sur blanc dans le devis, gratuit et sans engagement.",
      },
      {
        type: "ul",
        items: [
          "Site vitrine : à partir de 690 €. Jusqu'à 3 pages, un formulaire de contact, un design soigné sur mobile et un référencement naturel de base.",
          "Site sur mesure : à partir de 990 €. Design personnalisé, nombre de pages adapté à votre offre, SEO local poussé avec des pages ciblées.",
          "Application ou outil métier : sur devis, à partir de 1 500 €. Prise de rendez-vous, suivi de dossiers, devis et factures, tableaux de bord.",
        ],
      },
      {
        type: "p",
        text: "Le nom de domaine et l'hébergement sont abordés dans le devis : leur coût annuel est indiqué à part. Le suivi après la mise en ligne (mises à jour, sauvegardes, évolutions) est proposé en option.",
      },
      {
        type: "h2",
        text: "Le piège du « moins cher »",
      },
      {
        type: "p",
        text: "Un site très bon marché peut coûter cher au final : invisible sur Google, lent, difficile à modifier, sans accompagnement. Vous payez alors deux fois : une fois pour le site initial, une fois pour le refaire. Comparez ce qui est réellement inclus plutôt que le seul prix affiché.",
      },
      {
        type: "h2",
        text: "Investir intelligemment",
      },
      {
        type: "p",
        text: "Le bon réflexe n'est pas de chercher le tarif le plus bas, mais le meilleur retour sur investissement. Un site qui génère régulièrement des demandes de devis se rentabilise vite. Posez la question autrement : combien vous rapporte un nouveau client, et combien de clients ce site doit-il vous apporter pour être rentable ?",
      },
      {
        type: "p",
        text: "Chez WebCode Studio, [nos tarifs de départ sont publics](/tarifs) et le devis est gratuit et personnalisé : on part de votre objectif et de votre budget pour proposer la solution la plus pertinente, sans surcouche inutile. Parlons de votre projet.",
      },
    ],
  },
  {
    slug: "seo-local-par-ou-commencer",
    title: "SEO local : par où commencer pour être visible sur Google ?",
    description:
      "Guide pratique du référencement local pour les entreprises : Google Business Profile, mots-clés géolocalisés, avis clients et contenu. Les premières actions qui comptent vraiment.",
    excerpt:
      "Google Business Profile, mots-clés géolocalisés, avis clients, pages dédiées : les premières actions concrètes pour apparaître quand on vous cherche près de chez vous.",
    keywords: [
      "SEO local",
      "référencement local",
      "Google Business Profile",
      "être visible sur Google",
      "référencement Montbéliard",
    ],
    category: "Guide",
    datePublished: "2026-06-15",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Quand un client cherche « restaurant près de moi » ou « électricien Montbéliard », Google met en avant les entreprises locales les plus pertinentes. Le SEO local, c'est l'art d'être celle qui apparaît. Bonne nouvelle : les premières actions sont accessibles à toute entreprise, sans budget colossal.",
      },
      {
        type: "h2",
        text: "1. Soigner sa fiche Google Business Profile",
      },
      {
        type: "p",
        text: "C'est le point de départ et le facteur le plus important du référencement local. Une fiche gratuite, mais souvent négligée. Pour qu'elle travaille pour vous :",
      },
      {
        type: "ul",
        items: [
          "Renseignez chaque champ : catégorie précise, horaires, zone d'intervention, téléphone, site web.",
          "Ajoutez de vraies photos de votre activité, de vos locaux ou de vos réalisations.",
          "Publiez régulièrement des actualités, offres ou nouveautés directement sur la fiche.",
          "Répondez à toutes les questions et à tous les avis, positifs comme négatifs.",
        ],
      },
      {
        type: "h2",
        text: "2. Cibler des mots-clés géolocalisés",
      },
      {
        type: "p",
        text: "Pensez comme votre client. Il ne tape pas votre nom de marque, il décrit son besoin avec un lieu : « plombier Audincourt », « création site web Montbéliard », « coiffeur Pays de Montbéliard ». Identifiez ces expressions et utilisez-les naturellement dans vos titres, vos textes et les balises de votre site.",
      },
      {
        type: "h2",
        text: "3. Créer des pages dédiées",
      },
      {
        type: "p",
        text: "Une seule page « Accueil » ne peut pas tout couvrir. Créez une page par service important et, si vous le justifiez, par zone géographique. Chaque page doit apporter un contenu réellement utile : ce que vous proposez, pour qui, avec quels bénéfices et quelles preuves. Évitez de dupliquer le même texte en changeant juste le nom de la ville.",
      },
      {
        type: "h2",
        text: "4. Collecter des avis clients authentiques",
      },
      {
        type: "p",
        text: "Les avis pèsent à la fois sur votre classement et sur la décision du client. Prenez l'habitude d'en demander après chaque prestation réussie, simplement, avec un lien direct vers votre fiche. La régularité et l'authenticité comptent plus que le volume : mieux vaut des avis vrais et réguliers que des avis achetés, qui se repèrent et nuisent à la confiance.",
      },
      {
        type: "h2",
        text: "5. Assurer la base technique",
      },
      {
        type: "p",
        text: "Enfin, votre site doit être rapide, lisible sur mobile et bien structuré. Des données enrichies (votre adresse, vos horaires, votre activité au format compris par Google), un sitemap et des balises propres aident les moteurs à vous comprendre et à bien vous présenter.",
      },
      {
        type: "h2",
        text: "Par quoi commencer concrètement",
      },
      {
        type: "p",
        text: "Si vous ne deviez faire qu'une chose cette semaine : complétez et optimisez votre fiche Google Business Profile. Puis attaquez les pages de votre site et les avis. Le SEO local est un travail de fond, mais les premiers résultats arrivent souvent vite. Besoin d'aide pour structurer tout ça ? C'est précisément ce que nous faisons.",
      },
    ],
  },
  {
    slug: "refonte-site-internet-7-signes",
    title:
      "Refonte de site internet : 7 signes qu'il est temps de refaire votre site",
    description:
      "Site lent, non responsive, design daté, invisible sur Google : les 7 signaux qui indiquent qu'une refonte de votre site internet est devenue rentable, et comment la mener sans perdre de trafic.",
    excerpt:
      "Site lent, non responsive, design daté, difficile à mettre à jour, invisible sur Google : les signes qu'une refonte s'impose, et comment la faire sans casser votre référencement.",
    keywords: [
      "refonte site internet",
      "refaire son site web",
      "moderniser site internet",
      "refonte site Montbéliard",
      "quand refaire son site",
    ],
    category: "Guide",
    datePublished: "2026-09-02",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Un site internet vieillit plus vite qu'on ne le croit. Les usages changent, les téléphones prennent le dessus, Google relève ses exigences, et un site qui convertissait bien il y a quatre ans peut aujourd'hui faire fuir des prospects sans que vous le sachiez. Voici sept signaux concrets qui indiquent qu'une refonte est devenue un investissement rentable.",
      },
      {
        type: "h2",
        text: "1. Le site est lent à charger",
      },
      {
        type: "p",
        text: "La vitesse compte pour Google et, surtout, pour vos visiteurs : sur mobile, une page qui tarde à s'afficher fait partir les prospects avant qu'ils aient lu votre offre. Si votre site s'appuie sur un [thème lourd](/blog/nextjs-vs-wordpress-site-entreprise-2026) bourré d'extensions, ou si les images ne sont pas optimisées, la refonte permet de repartir sur un socle léger et rapide.",
      },
      {
        type: "h2",
        text: "2. L'affichage mobile est cassé ou approximatif",
      },
      {
        type: "p",
        text: "La majorité de vos visiteurs consultent votre site sur téléphone, et Google indexe la version mobile en priorité. Menu illisible, textes minuscules, boutons trop rapprochés, images qui débordent : si l'expérience mobile n'est pas irréprochable, vous perdez à la fois des clients et du référencement.",
      },
      {
        type: "h2",
        text: "3. Le design ne vous ressemble plus",
      },
      {
        type: "p",
        text: "Un site daté envoie un signal : celui d'une entreprise qui n'a pas évolué. Vos prospects comparent, souvent en quelques secondes, votre site à celui de vos concurrents. Si le vôtre paraît en retard, la crédibilité en prend un coup avant même le premier contact.",
      },
      {
        type: "h2",
        text: "4. Vous ne pouvez pas le mettre à jour vous-même",
      },
      {
        type: "p",
        text: "Ajouter une page, changer une photo, publier une actualité : si chaque modification passe par un prestataire injoignable ou par du code, votre site devient un frein plutôt qu'un outil. Une refonte est l'occasion de repartir sur une base que vous maîtrisez.",
      },
      {
        type: "h2",
        text: "5. Le site n'apparaît pas sur Google",
      },
      {
        type: "p",
        text: "Structure technique faible, contenus trop minces, absence de données structurées, pages importantes non optimisées : un site peut être en ligne depuis des années sans jamais apparaître sur les recherches qui comptent pour votre activité. La refonte permet de reconstruire des fondations SEO solides.",
      },
      {
        type: "h2",
        text: "6. Le taux de contact a chuté",
      },
      {
        type: "p",
        text: "Si vous recevez moins de demandes qu'avant à trafic équivalent, le problème vient souvent du parcours : proposition de valeur floue, appels à l'action mal placés, formulaire trop long, manque de preuves de confiance. Une refonte centrée sur la conversion corrige ces points.",
      },
      {
        type: "h2",
        text: "7. La technologie n'est plus maintenue",
      },
      {
        type: "p",
        text: "CMS abandonné, extensions qui ne reçoivent plus de mises à jour, faille de sécurité potentielle : au-delà de l'inconfort, c'est un risque. Mieux vaut anticiper une refonte que subir un piratage ou une panne.",
      },
      {
        type: "h2",
        text: "Refaire son site sans perdre son référencement",
      },
      {
        type: "p",
        text: "La principale crainte d'une refonte est justifiée : mal préparée, elle peut faire chuter le trafic du jour au lendemain. On l'évite avec une méthode simple :",
      },
      {
        type: "ul",
        items: [
          "Auditer les pages qui génèrent réellement du trafic et les mots-clés positionnés avant de toucher à quoi que ce soit.",
          "Conserver les contenus utiles et les URL bien référencées plutôt que de tout renommer.",
          "Établir un plan de redirections 301, une ancienne URL vers sa nouvelle version, sans exception.",
          "Mettre à jour le sitemap et la Search Console le jour de la bascule.",
          "Suivre le positionnement les semaines suivantes pour corriger vite si besoin.",
        ],
      },
      {
        type: "p",
        text: "Si plusieurs de ces sept signes vous parlent, une [refonte](/refonte-site-internet-montbeliard) est probablement rentable. Chez WebCode Studio, à Montbéliard, on commence toujours par un audit de votre site actuel : vous savez ce qu'il faut garder, ce qu'il faut changer, et ce que ça coûte, avant de vous engager.",
      },
    ],
  },
  {
    slug: "prise-de-rendez-vous-en-ligne",
    title:
      "Créer un site de prise de rendez-vous : comment ça marche",
    description:
      "Comment fonctionne un module de prise de rendez-vous en ligne : créneaux en temps réel, rappels automatiques, intégration à votre agenda, et quand choisir un outil sur mesure plutôt qu'une solution du marché.",
    excerpt:
      "Créneaux en temps réel, rappels automatiques, moins de rendez-vous manqués : comment fonctionne la prise de rendez-vous en ligne et quand un outil sur mesure devient pertinent.",
    keywords: [
      "prise de rendez-vous en ligne",
      "agenda en ligne",
      "réduire les rendez-vous manqués",
      "logiciel de réservation",
      "application prise de rendez-vous",
    ],
    category: "Guide",
    datePublished: "2026-09-08",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Le téléphone qui sonne pendant un rendez-vous, les allers-retours par SMS pour caler un créneau, les absences non prévenues du lundi matin : la prise de rendez-vous en ligne règle tout ça. Voici comment un tel outil fonctionne concrètement, et ce qu'il faut regarder avant de se lancer.",
      },
      {
        type: "h2",
        text: "Ce que fait un module de prise de rendez-vous",
      },
      {
        type: "p",
        text: "Votre client ouvre une page, voit vos créneaux libres en temps réel, choisit, renseigne ses coordonnées et reçoit une confirmation. De votre côté, l'agenda se met à jour, la plage est bloquée et vous recevez une notification. Personne ne réserve deux fois le même créneau, personne n'appelle pour « juste vérifier ».",
      },
      {
        type: "h2",
        text: "Les rappels automatiques, le vrai gain",
      },
      {
        type: "p",
        text: "L'essentiel de la valeur vient des rappels : un e-mail ou un SMS envoyé la veille puis une heure avant le rendez-vous. Dans beaucoup d'activités, cela réduit nettement les rendez-vous manqués. Ce sont autant de créneaux qui ne partent plus en fumée.",
      },
      {
        type: "h2",
        text: "Solution du marché ou outil sur mesure ?",
      },
      {
        type: "p",
        text: "Des services comme Calendly ou Planity font le travail pour un besoin standard, avec un abonnement mensuel par utilisateur. Un outil sur mesure devient intéressant quand vous avez des règles particulières, ou quand vous voulez que la réservation vive à l'intérieur de votre propre site, à votre image. Avant de choisir, clarifiez :",
      },
      {
        type: "ul",
        items: [
          "Vos types de rendez-vous et leurs durées",
          "Vos plages d'ouverture et vos exceptions (congés, jours fériés)",
          "Faut-il un acompte ou un paiement à la réservation ?",
          "Combien de personnes ou de ressources à gérer en parallèle ?",
          "Quels rappels, à quels moments, par quel canal ?",
        ],
      },
      {
        type: "h2",
        text: "L'intégration à vos outils existants",
      },
      {
        type: "p",
        text: "Un bon module se connecte à l'agenda que vous utilisez déjà (Google Agenda, Outlook) pour éviter la double saisie. Il peut aussi alimenter votre fichier client et vos statistiques : nombre de réservations, taux de présence, créneaux les plus demandés.",
      },
      {
        type: "h2",
        text: "Par où commencer",
      },
      {
        type: "p",
        text: "Listez vos prestations, vos horaires et vos règles, puis regardez si une solution du marché coche toutes les cases. Si oui, tant mieux. Sinon, un [outil sur mesure](/applications-metier-montbeliard), souvent livré par étapes en commençant par la réservation seule, vous évite de plier votre activité à un logiciel. Chez WebCode Studio, on construit ce type d'outil pour les entreprises du Pays de Montbéliard ; on peut regarder ensemble ce qui est le plus pertinent pour vous.",
      },
    ],
  },
  {
    slug: "site-vitrine-ou-sur-mesure",
    title: "Site vitrine ou site sur mesure : comment choisir",
    description:
      "Site vitrine ou site sur mesure ? Les différences concrètes, les questions qui tranchent vraiment, et pourquoi on peut commencer simple sans se fermer de portes.",
    excerpt:
      "Les différences concrètes entre un site vitrine et un site sur mesure, les trois questions qui tranchent, et comment démarrer sans se fermer de portes.",
    keywords: [
      "site vitrine ou sur mesure",
      "quel type de site web",
      "choisir son site internet",
      "site vitrine PME",
      "site web sur mesure",
    ],
    category: "Conseils",
    datePublished: "2026-09-06",
    readingMinutes: 5,
    content: [
      {
        type: "p",
        text: "« Un site vitrine me suffit ou il me faut du sur mesure ? » C'est une des premières questions à trancher, parce qu'elle change le budget, le délai et ce que le site pourra faire. Voici comment décider sans se tromper.",
      },
      {
        type: "h2",
        text: "Le site vitrine : présenter et rassurer",
      },
      {
        type: "p",
        text: "Un site vitrine répond à un objectif simple : quand quelqu'un vous cherche, il trouve une présentation claire de votre activité, vos services, vos preuves de confiance et un moyen de vous contacter. Quelques pages, un formulaire, une base SEO propre. C'est le bon point de départ pour un artisan, un commerce, un cabinet ou une PME qui veut exister en ligne et générer des demandes.",
      },
      {
        type: "h2",
        text: "Le site sur mesure : quand le vitrine ne suffit plus",
      },
      {
        type: "p",
        text: "On passe au sur mesure dès que le site doit faire plus que présenter :",
      },
      {
        type: "ul",
        items: [
          "Beaucoup de contenus à organiser : catalogue, zones géographiques, cas clients",
          "Des fonctionnalités : réservation, espace client, devis en ligne, paiement, multilingue",
          "Une identité visuelle forte à traduire, au-delà d'une trame adaptée",
          "Une [stratégie SEO locale](/blog/seo-local-par-ou-commencer) poussée, avec des pages ciblées par service et par ville",
          "Des connexions à vos autres outils : agenda, comptabilité, fichier client",
        ],
      },
      {
        type: "h2",
        text: "Les questions qui tranchent",
      },
      {
        type: "p",
        text: "Trois questions suffisent le plus souvent. Que doit faire le visiteur exactement ? Le site doit-il gérer des données comme des réservations, des comptes ou des commandes, ou seulement informer ? Et dans deux ans, qu'est-ce qui aura probablement changé ? Si les réponses restent dans « présenter et être contacté », le vitrine suffit. Dès qu'il y a de la donnée ou de la logique métier, c'est du sur mesure.",
      },
      {
        type: "h2",
        text: "On peut aussi commencer simple",
      },
      {
        type: "p",
        text: "Rien n'oblige à tout construire d'un coup. Un site est une base évolutive : on démarre avec un site vitrine solide, et on ajoute des pages, une boutique ou un espace client quand le besoin est là, sans repartir de zéro, à condition que les fondations soient propres dès le départ.",
      },
      {
        type: "p",
        text: "Nos tarifs de départ et ce qui fait varier le prix sont détaillés sur la [page Tarifs](/tarifs). Si vous hésitez encore, [décrivez-nous votre besoin](/contact) : on vous dira franchement ce qui est le plus adapté.",
      },
    ],
  },
  {
    slug: "site-internet-artisan-montbeliard",
    title:
      "Site internet pour artisan à Montbéliard : par où commencer",
    description:
      "Guide pratique pour un artisan de Montbéliard qui veut un site internet efficace : objectif, structure en 3-4 pages, SEO local, mobile, budget et délais.",
    excerpt:
      "Objectif, structure en 3-4 pages, SEO local, mobile, budget : par où commencer quand on est artisan à Montbéliard et qu'on veut un site qui ramène des devis.",
    keywords: [
      "site internet artisan",
      "site web artisan Montbéliard",
      "création site artisan",
      "artisan Doubs site internet",
      "devis site artisan",
    ],
    category: "Guide",
    datePublished: "2026-09-09",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Plombier, électricien, menuisier, paysagiste : à Montbéliard comme ailleurs, vos futurs clients vous cherchent sur leur téléphone avant de décrocher le leur. Un site simple et bien fait suffit souvent à faire la différence. Voici par où commencer, sans y passer des semaines.",
      },
      {
        type: "h2",
        text: "1. Un objectif : générer des demandes de devis",
      },
      {
        type: "p",
        text: "Pour un artisan, le site a presque toujours le même but : qu'un particulier ou une entreprise du coin trouve vos coordonnées, comprenne ce que vous faites, et vous contacte. Tout le reste en découle. Un bouton « Demander un devis » visible partout vaut mieux qu'un beau carrousel.",
      },
      {
        type: "h2",
        text: "2. Trois ou quatre pages, pas plus",
      },
      {
        type: "ul",
        items: [
          "Accueil : ce que vous faites, votre zone, un contact immédiat",
          "Prestations : le détail de vos interventions, avec des exemples concrets",
          "Réalisations : quelques photos avant/après de chantiers réels",
          "Contact : formulaire court, téléphone cliquable, secteur d'intervention",
        ],
      },
      {
        type: "h2",
        text: "3. Le SEO local, votre priorité",
      },
      {
        type: "p",
        text: "Un artisan se référence sur des recherches précises : « électricien Audincourt », « plombier Pays de Montbéliard », « menuisier Sochaux ». Deux leviers comptent avant tout : une [fiche Google Business Profile](/blog/seo-local-par-ou-commencer) complète et à jour, et des pages qui nomment clairement vos métiers et vos villes d'intervention. Les avis clients, demandés simplement après chaque chantier réussi, font le reste.",
      },
      {
        type: "h2",
        text: "4. Le mobile et la vitesse, non négociables",
      },
      {
        type: "p",
        text: "La quasi-totalité de vos visiteurs sont sur téléphone, souvent en déplacement, parfois avec une mauvaise connexion. Le site doit s'afficher vite, le numéro doit être cliquable, le formulaire court. Un site lourd ou illisible sur mobile vous coûte des appels.",
      },
      {
        type: "h2",
        text: "5. Combien de temps, combien ça coûte",
      },
      {
        type: "p",
        text: "Un site vitrine d'artisan bien fait se met en ligne en quelques semaines, à partir de 690 € chez WebCode Studio. L'important n'est pas le prix le plus bas mais le retour : un seul chantier gagné grâce au site le rentabilise souvent. [Nos tarifs de départ sont publics](/tarifs) et le devis est gratuit.",
      },
      {
        type: "p",
        text: "Chez WebCode Studio, à Montbéliard, on travaille avec les artisans et TPE du Doubs et du Nord Franche-Comté. [Décrivez-nous votre activité et votre zone](/contact) : on vous propose une structure de site et un devis clair sous 24 h.",
      },
    ],
  },
  {
    slug: "nextjs-vs-wordpress-site-entreprise-2026",
    title:
      "Next.js vs WordPress : le match pour le site de votre entreprise en 2026",
    seoTitle: "Next.js vs WordPress : quel CMS choisir en 2026 ?",
    description:
      "Next.js ou WordPress ? Vitesse de chargement, sécurité web, référencement naturel, coûts : le comparatif pour choisir le bon site d'entreprise en 2026.",
    excerpt:
      "Vitesse de chargement, sécurité web, référencement naturel, coûts, autonomie : le comparatif honnête entre WordPress et Next.js pour choisir la bonne base pour le site de votre entreprise.",
    keywords: [
      "next.js vs wordpress",
      "next.js ou wordpress",
      "site internet entreprise",
      "vitesse de chargement",
      "sécurité web",
      "référencement naturel",
      "agence web Montbéliard",
    ],
    category: "Comparatif",
    datePublished: "2026-09-28",
    readingMinutes: 7,
    content: [
      {
        type: "p",
        text: "WordPress ou Next.js ? Derrière cette question technique se cache une décision très concrète pour un chef d'entreprise : combien de clients votre site va convertir, combien de temps il restera rapide et sûr, et combien il vous coûtera sur plusieurs années. Précision importante : chez WebCode Studio, nous développons en Next.js. Ce comparatif n'est pas pour autant un plaidoyer à sens unique. WordPress a de vraies qualités et reste le bon choix dans certains cas. L'objectif est de vous aider à décider en connaissance de cause.",
      },
      {
        type: "h2",
        text: "1. WordPress et Next.js, c'est quoi exactement ?",
      },
      {
        type: "p",
        text: "Les deux permettent de créer un site professionnel, mais ils ne fonctionnent pas du tout de la même façon. Comprendre cette différence, c'est comprendre tout le reste du match.",
      },
      {
        type: "h3",
        text: "WordPress : le couteau suisse",
      },
      {
        type: "p",
        text: "WordPress est un CMS (système de gestion de contenu) : un logiciel installé sur un serveur, avec une interface d'administration où l'on rédige ses pages. On choisit un thème pour l'apparence, puis on ajoute une extension (plugin) pour chaque fonctionnalité : formulaire, SEO, galerie, réservation, boutique… C'est le CMS le plus utilisé au monde, avec un immense écosystème de thèmes, d'extensions et de prestataires.",
      },
      {
        type: "h3",
        text: "Next.js : le sur-mesure taillé pour la vitesse",
      },
      {
        type: "p",
        text: "Next.js est un framework de développement web, utilisé par de nombreuses entreprises pour leurs sites et leurs applications. Plutôt que de fabriquer chaque page au moment où le visiteur la demande, un site Next.js prépare ses pages à l'avance et les sert instantanément. Pas de thème générique ni d'empilement d'extensions : le site est développé sur mesure, avec uniquement ce dont il a besoin.",
      },
      {
        type: "h2",
        text: "2. Vitesse de chargement : l'argument qui rapporte des clients",
      },
      {
        type: "p",
        text: "La vitesse de chargement n'est pas un détail technique, c'est une question de chiffre d'affaires. Un visiteur qui attend devant une page blanche repart souvent chez un concurrent, surtout sur mobile. Google mesure d'ailleurs cette expérience à travers les Core Web Vitals (temps d'affichage du contenu principal, stabilité de la page, réactivité), qui font partie de ses critères de classement.",
      },
      {
        type: "h3",
        text: "Pourquoi un WordPress ralentit souvent avec le temps",
      },
      {
        type: "p",
        text: "Un site WordPress est rarement lent le premier jour. Il le devient au fil des années, pour des raisons bien identifiées :",
      },
      {
        type: "ul",
        items: [
          "Des thèmes « tout-en-un » qui chargent du code pour des fonctions que vous n'utilisez pas.",
          "Une extension ajoutée pour chaque besoin, chacune avec ses propres scripts et styles.",
          "Des pages reconstruites à chaque visite en interrogeant une base de données.",
          "Des images mises en ligne sans optimisation.",
        ],
      },
      {
        type: "p",
        text: "Des extensions de cache et un bon hébergement améliorent nettement les choses, mais ils corrigent les symptômes plus qu'ils ne suppriment les causes.",
      },
      {
        type: "h3",
        text: "Pourquoi Next.js part avec une longueur d'avance",
      },
      {
        type: "p",
        text: "Avec Next.js, la performance est intégrée à la construction du site plutôt qu'ajoutée après coup :",
      },
      {
        type: "ul",
        items: [
          "Les pages sont générées à l'avance : le visiteur reçoit une page prête, sans calcul côté serveur.",
          "Les images sont redimensionnées et converties automatiquement dans des formats modernes et légers (WebP, AVIF).",
          "Le site est distribué depuis un réseau mondial de serveurs (CDN), au plus près du visiteur.",
          "Seul le code utile à chaque page est chargé.",
        ],
      },
      {
        type: "h2",
        text: "3. Sécurité web : le risque qu'on sous-estime",
      },
      {
        type: "p",
        text: "Un site piraté, c'est une image de marque abîmée, des clients inquiets, parfois un site signalé par Google le temps du nettoyage. La sécurité web mérite donc d'entrer dans la décision dès le départ.",
      },
      {
        type: "h3",
        text: "WordPress : une cible privilégiée à cause de sa popularité",
      },
      {
        type: "p",
        text: "WordPress lui-même est sérieusement maintenu et régulièrement mis à jour. Le problème vient surtout de son succès : étant le CMS le plus répandu, il est visé en permanence par des robots qui testent les failles connues. Les points faibles se trouvent le plus souvent dans les extensions non mises à jour, les thèmes abandonnés ou une page d'administration exposée avec un mot de passe trop simple. Un WordPress bien entretenu est sûr ; un WordPress oublié l'est beaucoup moins.",
      },
      {
        type: "h3",
        text: "Next.js : une surface d'attaque réduite",
      },
      {
        type: "p",
        text: "Pour un site vitrine en Next.js, il n'y a en général ni base de données ni interface d'administration accessible au public. Moins de portes d'entrée, c'est mécaniquement moins de risques. Cela ne dispense pas des bonnes pratiques, mais la liste des points à surveiller est beaucoup plus courte.",
      },
      {
        type: "p",
        text: "Quelle que soit la technologie, quelques réflexes restent indispensables :",
      },
      {
        type: "ul",
        items: [
          "Tenir à jour les dépendances et les extensions.",
          "Utiliser HTTPS et des mots de passe robustes, avec double authentification quand c'est possible.",
          "Conserver des sauvegardes régulières, et vérifier qu'elles fonctionnent.",
          "Limiter les accès au strict nécessaire.",
        ],
      },
      {
        type: "h2",
        text: "4. Référencement naturel : qui aide le mieux Google ?",
      },
      {
        type: "p",
        text: "Soyons clairs : les deux technologies peuvent très bien se positionner sur Google. Le référencement naturel dépend d'abord de votre contenu, de sa pertinence et de votre présence locale. Mais la technique fait la différence sur trois points :",
      },
      {
        type: "ul",
        items: [
          "La performance : un site rapide coche naturellement les cases des Core Web Vitals.",
          "La propreté du code : une structure de titres claire et un HTML léger facilitent le travail de Google.",
          "Les données structurées, qui décrivent votre activité, vos services et vos FAQ dans un format lisible par les moteurs. En Next.js, on les intègre directement au code ; sur WordPress, on passe généralement par des extensions comme Yoast ou Rank Math, efficaces mais qui ajoutent une couche de plus.",
        ],
      },
      {
        type: "h2",
        text: "5. Coûts et maintenance : le vrai calcul sur 3 ans",
      },
      {
        type: "p",
        text: "Comparer uniquement le prix de départ est trompeur : un site se paie aussi dans la durée. Côté WordPress, le budget se répartit souvent ainsi :",
      },
      {
        type: "ul",
        items: [
          "Un démarrage qui peut être peu coûteux avec un thème existant.",
          "Des licences annuelles pour le thème premium et certaines extensions.",
          "Un hébergement adapté pour garder des performances correctes.",
          "Des mises à jour régulières et, en cas de conflit entre extensions, des interventions de maintenance.",
        ],
      },
      {
        type: "p",
        text: "Côté Next.js :",
      },
      {
        type: "ul",
        items: [
          "Un développement initial sur mesure, chiffré au projet.",
          "Un hébergement moderne, souvent peu coûteux pour un site vitrine.",
          "Peu de maintenance technique subie : pas d'extensions à mettre à jour chaque semaine.",
        ],
      },
      {
        type: "p",
        text: "À titre d'exemple, nos sites vitrines en Next.js démarrent à 690 € et nos sites sur mesure à 990 € ; le détail est sur notre [page Tarifs](/tarifs). Sur trois ans, l'écart avec un WordPress « bon marché » se réduit souvent, voire s'inverse, une fois la maintenance comptée.",
      },
      {
        type: "h2",
        text: "6. Modifier son site soi-même : le vrai atout de WordPress",
      },
      {
        type: "p",
        text: "Sur ce point, il faut être honnête : WordPress est le roi de l'autonomie immédiate. Son interface permet à n'importe qui de modifier un texte, d'ajouter une actualité ou de changer une photo en quelques minutes, sans passer par un prestataire. Pour une entreprise qui publie beaucoup et veut tout gérer en interne, c'est un argument de poids.",
      },
      {
        type: "p",
        text: "Chez WebCode Studio, nous avons fait un autre choix pour nos sites Next.js : privilégier la sérénité. Vous nous envoyez vos modifications, nous les intégrons proprement. Vous n'avez ni mises à jour à surveiller, ni risque de casser la mise en page, ni extension en conflit à déboguer un vendredi soir.",
      },
      {
        type: "p",
        text: "Ce choix ne vous enferme pas pour autant : Next.js est totalement évolutif. Si votre projet demande une autonomie éditoriale complète, on peut le brancher sur un CMS headless, c'est-à-dire une interface d'administration séparée du site dans laquelle vous rédigez vos contenus, tout en conservant la vitesse et la sécurité de Next.js.",
      },
      {
        type: "h2",
        text: "7. Alors, lequel choisir ?",
      },
      {
        type: "h3",
        text: "Choisissez WordPress si…",
      },
      {
        type: "ul",
        items: [
          "Vous publiez très souvent et voulez tout modifier vous-même, sans délai.",
          "Votre budget de départ est très serré et un thème existant vous convient.",
          "Vous avez besoin d'une fonctionnalité très spécifique déjà disponible en extension.",
          "Quelqu'un en interne peut assurer les mises à jour dans la durée.",
        ],
      },
      {
        type: "h3",
        text: "Choisissez Next.js si…",
      },
      {
        type: "ul",
        items: [
          "La vitesse de chargement et la conversion sont vos priorités.",
          "Vous voulez limiter les risques de sécurité et la maintenance.",
          "Vous souhaitez un design sur mesure qui vous démarque.",
          "Votre site doit évoluer vers des fonctionnalités avancées : réservation, espace client, outil métier.",
        ],
      },
      {
        type: "h2",
        text: "En résumé",
      },
      {
        type: "p",
        text: "WordPress reste une excellente solution pour qui veut une autonomie totale et accepte d'en assurer l'entretien. Next.js s'impose dès que la performance, la sécurité web et le référencement naturel sont au cœur de votre stratégie, et que vous préférez vous concentrer sur votre métier plutôt que sur la maintenance de votre site.",
      },
      {
        type: "p",
        text: "Vous hésitez encore ? En tant qu'agence web à Montbéliard, nous vous aidons à choisir la solution la plus adaptée à votre activité, et nous vous dirons franchement si WordPress vous conviendrait mieux. Décrivez-nous votre projet : l'échange est gratuit et vous recevez une réponse sous 24 h.",
      },
    ],
  },
  {
    slug: "gestion-de-chantier-artisan",
    title:
      "Logiciel de gestion de chantier pour artisan : logiciel du marché ou sur mesure ?",
    seoTitle: "Logiciel chantier artisan : du marché ou sur mesure ?",
    description:
      "Logiciel de chantier du marché ou outil sur mesure ? Le comparatif critère par critère pour artisans du bâtiment : coût, prise en main, mobile, données, évolution.",
    excerpt:
      "Devis éparpillés, planning sur un tableau blanc, photos perdues dans WhatsApp : les signes qu'il est temps de passer à un outil de gestion de chantier, et comment bien choisir.",
    keywords: [
      "gestion de chantier artisan",
      "logiciel gestion de chantier",
      "logiciel artisan bâtiment",
      "planning chantier",
      "suivi de chantier",
      "logiciel BTP sur mesure",
      "logiciel chantier artisan comparatif",
    ],
    category: "Comparatif",
    datePublished: "2026-11-30",
    dateModified: "2026-12-07",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Dans beaucoup d'entreprises du bâtiment, la gestion de chantier repose sur un mélange bien connu : un tableau Excel pour les devis, un planning sur le tableau blanc du dépôt, des photos envoyées sur WhatsApp et des heures notées sur un carnet. Tant que l'entreprise est petite, ça tient. Puis un jour, une information se perd et ça coûte un chantier. Voici comment savoir s'il est temps de passer à un vrai outil, et lequel choisir.",
      },
      {
        type: "h2",
        text: "Les signes qu'il est temps de changer d'organisation",
      },
      {
        type: "ul",
        items: [
          "Vous ressaisissez les mêmes informations dans le devis, la facture et le planning",
          "Des heures ou du matériel ne sont pas facturés parce qu'ils n'ont été notés nulle part",
          "Vous passez vos soirées ou vos samedis à faire de l'administratif",
          "Les photos de chantier sont dispersées entre plusieurs téléphones",
          "Vos clients appellent pour savoir où en est leur chantier",
          "Vous ne savez pas vraiment quels chantiers sont rentables",
        ],
      },
      {
        type: "p",
        text: "Si vous vous reconnaissez dans deux ou trois de ces points, le problème n'est pas votre équipe : c'est l'outil. L'information existe, mais elle n'est pas au même endroit.",
      },
      {
        type: "h2",
        text: "Ce qu'un outil de gestion de chantier doit faire",
      },
      {
        type: "h3",
        text: "Des devis et des factures sans ressaisie",
      },
      {
        type: "p",
        text: "Vos ouvrages et vos prix sont enregistrés une fois. Le devis se monte vite, se transforme en facture à la fin du chantier, et vous voyez ce qui est signé, payé ou à relancer.",
      },
      {
        type: "h3",
        text: "Un planning partagé avec les équipes",
      },
      {
        type: "p",
        text: "Qui est sur quel chantier, quel jour, avec quel véhicule. Le planning se met à jour depuis le bureau et chaque compagnon voit sa journée sur son téléphone.",
      },
      {
        type: "h3",
        text: "Un suivi de chantier rempli sur place",
      },
      {
        type: "p",
        text: "Photos, notes, heures et matériel sont saisis directement sur le chantier, en quelques gestes. Tout est rattaché au bon client et au bon chantier, sans rien recopier le vendredi soir.",
      },
      {
        type: "h2",
        text: "Logiciel BTP du marché ou outil sur mesure ?",
      },
      {
        type: "p",
        text: "Les logiciels BTP du marché couvrent beaucoup de besoins standards, avec un abonnement mensuel souvent calculé par utilisateur. Ils conviennent bien si votre façon de travailler ressemble à celle que le logiciel a prévue. Un outil sur mesure devient intéressant quand :",
      },
      {
        type: "ul",
        items: [
          "Votre métier a des étapes ou des calculs particuliers (métrés, découpes, contraintes de chantier)",
          "Vos équipes sont peu à l'aise avec l'informatique et ont besoin d'une interface très simple",
          "Vous voulez un seul outil au lieu de trois abonnements qui ne se parlent pas",
          "Vous voulez que l'outil vous appartienne et évolue avec votre entreprise",
        ],
      },
      {
        type: "p",
        text: "Dans tous les cas, le bon réflexe est de tester avec vos vrais chantiers avant de vous engager. Si un logiciel du marché fait déjà ce dont vous avez besoin, c'est souvent la solution la plus simple.",
      },
      {
        type: "h2",
        text: "Le comparatif critère par critère",
      },
      {
        type: "h3",
        text: "Le coût",
      },
      {
        type: "p",
        text: "Logiciel du marché : un abonnement mensuel, souvent multiplié par le nombre d'utilisateurs, qui court tant que vous l'utilisez. Sur mesure : un investissement de départ, puis un suivi optionnel. Comparez sur plusieurs années, avec le nombre réel de personnes qui utiliseront l'outil.",
      },
      {
        type: "h3",
        text: "La mise en route",
      },
      {
        type: "p",
        text: "Logiciel du marché : disponible tout de suite, mais c'est à vous de vous adapter à sa logique et de le paramétrer. Sur mesure : quelques semaines avant un premier module utilisable, construit autour de votre façon de travailler.",
      },
      {
        type: "h3",
        text: "La prise en main par les équipes",
      },
      {
        type: "p",
        text: "Logiciel du marché : beaucoup d'écrans et d'options, prévus pour toutes sortes d'entreprises. Sur mesure : seulement les boutons dont vos compagnons ont besoin sur le chantier, ce qui compte quand l'équipe est peu à l'aise avec l'informatique.",
      },
      {
        type: "h3",
        text: "Les fonctions propres à votre métier",
      },
      {
        type: "p",
        text: "Logiciel du marché : il couvre les besoins standards du bâtiment ; un calcul ou une étape spécifique à votre métier n'y a pas toujours sa place. Sur mesure : vos métrés, vos ouvrages et vos règles sont intégrés tels quels.",
      },
      {
        type: "h3",
        text: "Vos données",
      },
      {
        type: "p",
        text: "Logiciel du marché : vos données sont chez l'éditeur ; vérifiez comment les récupérer si vous arrêtez l'abonnement. Sur mesure : l'outil et les données vous appartiennent.",
      },
      {
        type: "h3",
        text: "L'évolution dans le temps",
      },
      {
        type: "p",
        text: "Logiciel du marché : il évolue selon les choix de l'éditeur, pour l'ensemble de ses clients. Sur mesure : il évolue selon vos besoins, au rythme que vous choisissez.",
      },
      {
        type: "p",
        text: "En résumé : si votre organisation ressemble à celle prévue par un logiciel existant, commencez par là. Si vous passez votre temps à contourner l'outil, un [logiciel de chantier sur mesure](/logiciel-gestion-chantier-artisan) sera plus rentable à terme. Le [guide des prix d'un logiciel sur mesure](/blog/prix-logiciel-de-gestion-sur-mesure) détaille comment se construit le budget.",
      },
      {
        type: "h2",
        text: "Par où commencer",
      },
      {
        type: "p",
        text: "Ne cherchez pas à tout changer d'un coup. Repérez la tâche qui vous fait perdre le plus de temps (souvent les devis ou le planning), et commencez par elle. Un outil sur mesure peut être livré par étapes : un premier module utile en quelques semaines, puis le reste selon les retours de l'équipe.",
      },
      {
        type: "p",
        text: "Chez WebCode Studio, on crée des [logiciels de gestion de chantier sur mesure](/logiciel-gestion-chantier-artisan) pour les artisans du Pays de Montbéliard et du Nord Franche-Comté. On peut venir voir comment vous travaillez et vous dire franchement si un outil sur mesure a du sens pour vous.",
      },
    ],
  },
  {
    slug: "prix-logiciel-de-gestion-sur-mesure",
    title:
      "Logiciel de gestion sur mesure : combien ça coûte et comment ça se passe",
    seoTitle: "Prix d'un logiciel de gestion sur mesure : le guide",
    description:
      "Combien coûte un logiciel de gestion sur mesure pour une PME, un artisan ou un commerce ? Ce qui fait varier le prix, les étapes d'un projet, les délais et comment éviter de payer pour des fonctions inutiles.",
    excerpt:
      "Ce qui fait varier le prix d'un logiciel de gestion sur mesure, comment se déroule un projet étape par étape, et comment démarrer petit sans se fermer de portes.",
    keywords: [
      "logiciel de gestion sur mesure",
      "prix logiciel sur mesure",
      "coût développement logiciel de gestion",
      "logiciel de gestion PME",
      "création logiciel entreprise",
    ],
    category: "Guide",
    datePublished: "2026-11-30",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Fichiers Excel qui se contredisent, informations recopiées trois fois, abonnements à des logiciels qui ne se parlent pas : à un moment, beaucoup d'entreprises se demandent s'il ne vaudrait pas mieux un outil fait pour elles. La question qui suit est toujours la même : combien ça coûte ? Voici une réponse honnête, et la façon dont un projet se déroule concrètement.",
      },
      {
        type: "h2",
        text: "Ce qui fait varier le prix",
      },
      {
        type: "p",
        text: "Un logiciel de gestion sur mesure n'a pas de prix catalogue, parce qu'il dépend de ce qu'il doit faire. Quelques facteurs pèsent bien plus que les autres :",
      },
      {
        type: "ul",
        items: [
          "Le nombre de fonctions : un module de devis seul n'a rien à voir avec un outil qui gère devis, planning, stock et facturation.",
          "Les règles de votre métier : calculs particuliers, étapes de validation, cas spéciaux à prévoir.",
          "Les utilisateurs : une seule personne au bureau, ou toute une équipe avec des droits différents.",
          "Les liens avec l'existant : import de vos fichiers, connexion à votre comptabilité ou à d'autres outils.",
          "L'usage sur téléphone : saisie sur le terrain, photos, signature du client.",
        ],
      },
      {
        type: "p",
        text: "À titre de repère, chez WebCode Studio, un premier outil métier démarre [à partir de 1 500 €, sur devis](/tarifs). Le prix final est fixé dans le devis, avant de commencer, à partir d'un besoin écrit noir sur blanc.",
      },
      {
        type: "h2",
        text: "Comment se déroule un projet",
      },
      {
        type: "h3",
        text: "1. Comprendre votre façon de travailler",
      },
      {
        type: "p",
        text: "Avant d'écrire une ligne de code, on regarde comment votre entreprise fonctionne vraiment : qui saisit quoi, où l'information se perd, quelle tâche vous coûte le plus de temps. C'est souvent là que se trouve le premier module à construire.",
      },
      {
        type: "h3",
        text: "2. Un cahier des charges court et clair",
      },
      {
        type: "p",
        text: "On écrit ensemble ce que l'outil doit faire, et surtout ce qu'il ne fera pas dans la première version. C'est la meilleure protection contre un budget qui dérape.",
      },
      {
        type: "h3",
        text: "3. Une première version utile, livrée par étapes",
      },
      {
        type: "p",
        text: "Plutôt que d'attendre des mois un outil complet, vous recevez une première version qui règle votre problème principal. Vous l'utilisez au quotidien, vous faites des retours, et l'outil s'enrichit ensuite selon ce qui sert vraiment.",
      },
      {
        type: "h3",
        text: "4. Le suivi dans la durée",
      },
      {
        type: "p",
        text: "Un logiciel de gestion vit avec votre entreprise. Mises à jour, sauvegardes, évolutions et support font l'objet d'un suivi mensuel ou à la demande, chiffré à part, pour que vous sachiez toujours ce que vous payez.",
      },
      {
        type: "h2",
        text: "Sur mesure ou logiciel du marché ?",
      },
      {
        type: "p",
        text: "Si un logiciel existant couvre déjà bien votre besoin, c'est souvent la solution la plus simple, et on vous le dira. Le sur mesure devient pertinent quand votre métier a des règles particulières, quand vous empilez plusieurs abonnements qui ne communiquent pas, ou quand vos équipes ont besoin d'une interface très simple. C'est souvent le cas dans le bâtiment, et c'est pour cela que nous proposons des [logiciels de gestion de chantier](/logiciel-gestion-chantier-artisan) pensés pour les artisans.",
      },
      {
        type: "h2",
        text: "Comment ne pas payer pour rien",
      },
      {
        type: "ul",
        items: [
          "Commencez par la tâche qui vous fait perdre le plus de temps, pas par la liste de toutes les fonctions possibles.",
          "Exigez un devis qui détaille ce qui est inclus et ce qui ne l'est pas.",
          "Vérifiez que l'outil et vos données vous appartiennent.",
          "Prévoyez dès le départ comment l'outil sera suivi et qui le fera évoluer.",
        ],
      },
      {
        type: "p",
        text: "Vous voulez savoir ce qu'un outil sur mesure pourrait changer pour votre entreprise ? Découvrez nos [logiciels de gestion sur mesure](/applications-metier-montbeliard) ou [décrivez-nous votre besoin](/contact) : l'échange est gratuit et sans engagement.",
      },
    ],
  },
];

const blogPostsEn: BlogPost[] = [
  {
    slug: "creation-site-web-montbeliard-guide-2026",
    title: "Website creation in Montbeliard: the complete 2026 guide",
    description:
      "Everything a Montbeliard business should know before creating an effective website in 2026: goals, budget, local SEO, performance and mistakes to avoid.",
    excerpt:
      "Goals, budget, local SEO, performance and mistakes to avoid: a practical guide to creating a successful website in Montbeliard and the surrounding area.",
    keywords: [
      "website creation Montbeliard",
      "website Montbeliard",
      "local SEO Montbeliard",
      "website price",
      "web agency Montbeliard",
    ],
    category: "Guide",
    datePublished: "2026-06-16",
    dateModified: "2026-12-04",
    readingMinutes: 7,
    content: [
      {
        type: "p",
        text: "In Montbeliard, as everywhere else, a website is no longer optional: it is often the first contact between your business and a potential customer. Before calling you, a prospect searches for you on Google, visits your site and judges your credibility in a few seconds. This guide explains, step by step, how to create a local, high-performing website in 2026.",
      },
      {
        type: "h2",
        text: "1. Define the goal before the design",
      },
      {
        type: "p",
        text: "A website only has value if it serves a clear goal. Before discussing colors or animations, ask the real question: what should the visitor do? Most local business websites aim to achieve one of these goals:",
      },
      {
        type: "ul",
        items: [
          "Generate quote requests, which is the most common case for artisans and SMEs.",
          "Present an activity and reassure prospects before a meeting or call.",
          "Sell online or take bookings.",
          "Recruit and strengthen an employer brand.",
        ],
      },
      {
        type: "p",
        text: "Page structure, content and calls to action come from that goal. A beautiful website that does not convert is a failed website.",
      },
      {
        type: "h2",
        text: "2. Local SEO, your best ally in Montbeliard",
      },
      {
        type: "p",
        text: "Local SEO helps you appear when someone in the Montbeliard area searches for terms like plumber Montbeliard, hairdresser Audincourt or [website creation Montbeliard](/creation-site-internet-montbeliard). Three levers matter most:",
      },
      {
        type: "ul",
        items: [
          "A complete and up-to-date [Google Business Profile](/blog/seo-local-par-ou-commencer): it is the starting point of local SEO and one of its most important levers.",
          "Dedicated pages for your services and geographic area, with precise and useful content.",
          "Real, regular and authentic customer reviews, which strengthen trust and ranking.",
        ],
      },
      {
        type: "p",
        text: "A technically clean website, with structured headings, rich data, a sitemap and careful metadata, helps Google index your pages. But it does not replace useful content and an active local presence.",
      },
      {
        type: "h2",
        text: "3. Performance is not a luxury",
      },
      {
        type: "p",
        text: "For years, Google has included speed and visual stability, known as Core Web Vitals, in its ranking signals. A slow site loses visitors before it has convinced them. In practice, a modern site should:",
      },
      {
        type: "ul",
        items: [
          "Automatically optimize images with AVIF/WebP formats and progressive loading.",
          "Limit unnecessary code and prioritize what is visible first.",
          "Stay smooth and readable on mobile, where most visits now happen.",
        ],
      },
      {
        type: "h2",
        text: "4. How much does a website cost in 2026?",
      },
      {
        type: "p",
        text: "The price mostly depends on the ambition of the project. A well-designed professional showcase website is a reasonable investment compared with the leads it can generate over time. Instead of looking for the cheapest option, compare what is included: custom design, content, SEO, performance, responsive design, maintenance and support.",
      },
      {
        type: "h2",
        text: "5. Mistakes to avoid",
      },
      {
        type: "ul",
        items: [
          "Copying a competitor without thinking about your own positioning.",
          "Neglecting content: a beautiful design with vague text does not convert.",
          "Forgetting mobile, even though it represents most traffic.",
          "Launching the site and abandoning it: a website must live, evolve and grow.",
        ],
      },
      {
        type: "h2",
        text: "In short",
      },
      {
        type: "p",
        text: "Creating a successful website in Montbeliard in 2026 means starting with a clear goal, taking local SEO seriously, guaranteeing performance, investing wisely and keeping the site alive over time. This is exactly the method we use at WebCode Studio. Have a project? Let's talk: the consultation is free and the quote is personalized.",
      },
    ],
  },
  {
    slug: "combien-coute-un-site-web-2026",
    title: "How much does a website cost in 2026? Price, factors and budget",
    description:
      "What budget should you plan for a website in 2026? We explain the factors that influence price, market ranges by project type and how to invest wisely.",
    excerpt:
      "Showcase website, e-commerce, application: the factors that influence website pricing, market ranges and how to avoid the cheapest-option trap.",
    keywords: [
      "website price",
      "how much does a website cost",
      "website creation rate",
      "showcase website budget",
      "website quote",
    ],
    category: "Advice",
    datePublished: "2026-06-12",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "How much does a website cost? This is the first question almost every prospect asks. The honest answer is: it depends. A website does not have one fixed price, just as a house does not have one fixed price. What matters is understanding what changes the budget so you can invest in the right place.",
      },
      {
        type: "h2",
        text: "What really changes the price",
      },
      {
        type: "p",
        text: "A website's price depends on a few concrete factors, much more than on the number of pages:",
      },
      {
        type: "ul",
        items: [
          "The type of project: a showcase website is more accessible than an e-commerce store or a [custom application](/applications-metier-montbeliard).",
          "The design: a standard theme costs less than a fully custom design created for your brand.",
          "The content: ready-to-use text, photos and logos change the workload significantly.",
          "The features: online payment, booking, member areas, multilingual content and integrations.",
          "SEO and performance: a site built to be found and fast requires more care than a simple launch.",
        ],
      },
      {
        type: "h2",
        text: "Concrete prices: our starting rates",
      },
      {
        type: "p",
        text: "Rather than unverifiable market ranges, here are our own starting prices, the ones shown on our [Pricing page](/tarifs). The final amount depends on the scope and is written in black and white in the quote, free and without commitment.",
      },
      {
        type: "ul",
        items: [
          "Showcase website: from €690. Up to 3 pages, a contact form, a design that works well on mobile and basic SEO.",
          "Custom website: from €990. Custom design, a number of pages suited to your offer, advanced local SEO with targeted pages.",
          "Business application or tool: on quote, from €1,500. Online booking, case tracking, quotes and invoices, dashboards.",
        ],
      },
      {
        type: "p",
        text: "The domain name and hosting are covered in the quote, with their yearly cost shown separately. Support after launch (updates, backups, improvements) is offered as an option.",
      },
      {
        type: "h2",
        text: "The cheapest-option trap",
      },
      {
        type: "p",
        text: "A very cheap website can become expensive later: invisible on Google, slow, hard to update and unsupported. You pay twice: once for the initial site, then again to rebuild it. Compare what is actually included instead of focusing only on the displayed price.",
      },
      {
        type: "h2",
        text: "Investing wisely",
      },
      {
        type: "p",
        text: "The right reflex is not to search for the lowest rate, but for the best return on investment. A site that regularly generates quote requests can pay for itself quickly. Ask the question differently: how much is a new customer worth, and how many customers should the site bring to be profitable?",
      },
      {
        type: "p",
        text: "At WebCode Studio, [our starting prices are public](/tarifs) and the quote is free and personalized. We start from your goal and budget to recommend the most relevant solution, without unnecessary layers. Let's talk about your project.",
      },
    ],
  },
  {
    slug: "seo-local-par-ou-commencer",
    title: "Local SEO: where should you start to be visible on Google?",
    description:
      "A practical local SEO guide for businesses: Google Business Profile, location-based keywords, customer reviews and content. The first actions that matter.",
    excerpt:
      "Google Business Profile, location-based keywords, customer reviews and dedicated pages: the first concrete actions to appear when people search nearby.",
    keywords: [
      "local SEO",
      "Google Business Profile",
      "be visible on Google",
      "Montbeliard SEO",
      "local ranking",
    ],
    category: "Guide",
    datePublished: "2026-06-15",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "When a customer searches for restaurant near me or electrician Montbeliard, Google highlights the most relevant local businesses. Local SEO is the art of being one of them. The good news: the first actions are accessible to any business, without a huge budget.",
      },
      {
        type: "h2",
        text: "1. Take care of your Google Business Profile",
      },
      {
        type: "p",
        text: "This is the starting point and the most important local SEO factor. It is free, but often neglected. To make it work for you:",
      },
      {
        type: "ul",
        items: [
          "Fill in every field: precise category, opening hours, service area, phone number and website.",
          "Add real photos of your activity, premises or completed work.",
          "Regularly publish updates, offers or news directly on the profile.",
          "Reply to every question and every review, positive or negative.",
        ],
      },
      {
        type: "h2",
        text: "2. Target location-based keywords",
      },
      {
        type: "p",
        text: "Think like your customer. They do not always type your brand name; they describe a need with a place: plumber Audincourt, website creation Montbeliard, hairdresser Pays de Montbeliard. Identify these phrases and use them naturally in titles, copy and metadata.",
      },
      {
        type: "h2",
        text: "3. Create dedicated pages",
      },
      {
        type: "p",
        text: "A single homepage cannot cover everything. Create one page per important service and, when justified, per geographic area. Each page must provide useful content: what you offer, for whom, with which benefits and which proof. Avoid duplicating the same text by only changing the city name.",
      },
      {
        type: "h2",
        text: "4. Collect authentic customer reviews",
      },
      {
        type: "p",
        text: "Reviews influence both ranking and customer decisions. Get used to asking after each successful service, simply, with a direct link to your profile. Regularity and authenticity matter more than volume: real and steady reviews beat bought reviews, which damage trust.",
      },
      {
        type: "h2",
        text: "5. Secure the technical base",
      },
      {
        type: "p",
        text: "Finally, your site must be fast, mobile-readable and well structured. Rich data, a sitemap and clean metadata help search engines understand and present your business properly.",
      },
      {
        type: "h2",
        text: "What to start with concretely",
      },
      {
        type: "p",
        text: "If you could only do one thing this week, complete and optimize your Google Business Profile. Then work on your website pages and reviews. Local SEO is long-term work, but the first results often arrive quickly. Need help structuring it all? That is exactly what we do.",
      },
    ],
  },
  {
    slug: "refonte-site-internet-7-signes",
    title: "Website redesign: 7 signs it's time to rebuild your site",
    description:
      "Slow, not responsive, dated design, invisible on Google: the 7 signals that a website redesign has become worth it, and how to run it without losing traffic.",
    excerpt:
      "Slow, not responsive, dated design, hard to update, invisible on Google: the signs a redesign is due, and how to do it without breaking your SEO.",
    keywords: [
      "website redesign",
      "rebuild website",
      "modernize website",
      "website redesign Montbéliard",
      "when to redo your site",
    ],
    category: "Guide",
    datePublished: "2026-09-02",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "A website ages faster than you'd think. Habits change, phones take over, Google raises the bar, and a site that converted well four years ago can now push prospects away without you knowing. Here are seven concrete signals that a redesign has become a worthwhile investment.",
      },
      {
        type: "h2",
        text: "1. The site is slow to load",
      },
      {
        type: "p",
        text: "Speed matters to Google and, above all, to your visitors: on mobile, a page that is slow to appear sends prospects away before they read your offer. If your site relies on a [heavy theme](/blog/nextjs-vs-wordpress-site-entreprise-2026) stuffed with plugins, or if images aren't optimized, a redesign lets you start over on a light, fast base.",
      },
      {
        type: "h2",
        text: "2. Mobile display is broken or rough",
      },
      {
        type: "p",
        text: "Most of your visitors browse on a phone, and Google indexes the mobile version first. Unreadable menu, tiny text, cramped buttons, overflowing images: if the mobile experience isn't flawless, you lose both customers and rankings.",
      },
      {
        type: "h2",
        text: "3. The design no longer reflects you",
      },
      {
        type: "p",
        text: "A dated site sends a signal: that of a business that hasn't evolved. Prospects compare your site to your competitors', often in seconds. If yours looks behind, credibility takes a hit before the first contact.",
      },
      {
        type: "h2",
        text: "4. You can't update it yourself",
      },
      {
        type: "p",
        text: "Adding a page, changing a photo, publishing news: if every change goes through an unreachable provider or through code, your site becomes a burden rather than a tool. A redesign is the chance to start over on a base you control.",
      },
      {
        type: "h2",
        text: "5. The site doesn't show up on Google",
      },
      {
        type: "p",
        text: "Weak technical structure, thin content, no structured data, key pages not optimized: a site can be online for years without ever appearing for the searches that matter to your business. A redesign lets you rebuild solid SEO foundations.",
      },
      {
        type: "h2",
        text: "6. The contact rate has dropped",
      },
      {
        type: "p",
        text: "If you get fewer enquiries than before at equal traffic, the problem is often the journey: unclear value proposition, badly placed calls to action, a form that's too long, missing trust signals. A conversion-focused redesign fixes these.",
      },
      {
        type: "h2",
        text: "7. The technology is no longer maintained",
      },
      {
        type: "p",
        text: "Abandoned CMS, plugins that no longer receive updates, potential security holes: beyond the discomfort, it's a risk. Better to plan a redesign than to suffer a hack or an outage.",
      },
      {
        type: "h2",
        text: "Redoing your site without losing your rankings",
      },
      {
        type: "p",
        text: "The main fear about a redesign is justified: poorly prepared, it can drop traffic overnight. You avoid it with a simple method:",
      },
      {
        type: "ul",
        items: [
          "Audit the pages that actually generate traffic and the ranked keywords before touching anything.",
          "Keep the useful content and well-ranked URLs rather than renaming everything.",
          "Set up a 301 redirect plan, one old URL to its new version, with no exception.",
          "Update the sitemap and Search Console on switch day.",
          "Monitor rankings in the following weeks to fix quickly if needed.",
        ],
      },
      {
        type: "p",
        text: "If several of these seven signs ring true, a [redesign](/refonte-site-internet-montbeliard) is probably worth it. At WebCode Studio, in Montbéliard, we always start with an audit of your current site: you know what to keep, what to change and what it costs before committing.",
      },
    ],
  },
  {
    slug: "prise-de-rendez-vous-en-ligne",
    title: "Building an online booking site: how it works",
    description:
      "How an online booking module works: real-time slots, automatic reminders, calendar integration, and when a custom tool beats an off-the-shelf solution.",
    excerpt:
      "Real-time slots, automatic reminders, fewer no-shows: how online booking works and when a custom tool becomes worth it.",
    keywords: [
      "online booking",
      "online calendar",
      "reduce no-shows",
      "booking software",
      "appointment booking application",
    ],
    category: "Guide",
    datePublished: "2026-09-08",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "The phone ringing during an appointment, back-and-forth texts to agree a slot, the Monday-morning no-shows: online booking solves all of it. Here is how such a tool works in practice, and what to check before getting started.",
      },
      {
        type: "h2",
        text: "What a booking module does",
      },
      {
        type: "p",
        text: "Your client opens a page, sees your free slots in real time, picks one, enters their details and gets a confirmation. On your side, the calendar updates, the slot is blocked and you get a notification. Nobody double-books, nobody calls to \"just check\".",
      },
      {
        type: "h2",
        text: "Automatic reminders, the real win",
      },
      {
        type: "p",
        text: "Most of the value comes from reminders: an email or SMS sent the day before and an hour before the appointment. In many activities this clearly reduces missed appointments. Those slots no longer go to waste.",
      },
      {
        type: "h2",
        text: "Off-the-shelf or custom?",
      },
      {
        type: "p",
        text: "Services like Calendly do the job for a standard need, with a monthly per-user subscription. A custom tool becomes worthwhile when you have specific rules, or when you want booking to live inside your own website, in your brand. Before choosing, clarify:",
      },
      {
        type: "ul",
        items: [
          "Your appointment types and their durations",
          "Your opening hours and exceptions (holidays, closures)",
          "Do you need a deposit or payment at booking?",
          "How many people or resources to manage in parallel?",
          "Which reminders, when, through which channel?",
        ],
      },
      {
        type: "h2",
        text: "Integration with your existing tools",
      },
      {
        type: "p",
        text: "A good module connects to the calendar you already use (Google Calendar, Outlook) to avoid double entry. It can also feed your client records and your stats: number of bookings, attendance rate, most requested slots.",
      },
      {
        type: "h2",
        text: "Where to start",
      },
      {
        type: "p",
        text: "List your services, hours and rules, then check whether an off-the-shelf solution ticks every box. If it does, great. If not, a [custom tool](/applications-metier-montbeliard), often delivered in stages starting with booking alone, spares you from bending your business to a piece of software. At WebCode Studio we build this kind of tool for businesses in the Montbéliard area; we can look together at what makes the most sense for you.",
      },
    ],
  },
  {
    slug: "site-vitrine-ou-sur-mesure",
    title: "Showcase site or custom site: how to choose",
    description:
      "Showcase site or custom site? The concrete differences, the questions that actually decide it, and why you can start simple without closing doors.",
    excerpt:
      "The concrete differences between a showcase site and a custom site, the three questions that decide it, and how to start without closing doors.",
    keywords: [
      "showcase site or custom",
      "which type of website",
      "choose your website",
      "small business website",
      "custom website",
    ],
    category: "Advice",
    datePublished: "2026-09-06",
    readingMinutes: 5,
    content: [
      {
        type: "p",
        text: "\"Is a showcase site enough or do I need custom?\" It is one of the first questions to settle, because it changes the budget, the timeline and what the site will be able to do. Here is how to decide without getting it wrong.",
      },
      {
        type: "h2",
        text: "The showcase site: present and reassure",
      },
      {
        type: "p",
        text: "A showcase site serves a simple goal: when someone looks for you, they find a clear presentation of your activity, your services, your trust signals and a way to contact you. A few pages, a form, a clean SEO base. It is the right starting point for an artisan, a shop, a practice or an SME that wants to exist online and generate enquiries.",
      },
      {
        type: "h2",
        text: "The custom site: when a showcase is not enough",
      },
      {
        type: "p",
        text: "You move to custom as soon as the site has to do more than present:",
      },
      {
        type: "ul",
        items: [
          "A lot of content to organise: catalogue, geographic areas, case studies",
          "Features: booking, client portal, online quotes, payment, multilingual",
          "A strong visual identity to translate, beyond an adapted layout",
          "Advanced [local SEO](/blog/seo-local-par-ou-commencer), with pages targeted by service and by town",
          "Connections to your other tools: calendar, accounting, client records",
        ],
      },
      {
        type: "h2",
        text: "The questions that decide it",
      },
      {
        type: "p",
        text: "Three questions are usually enough. What exactly should the visitor do? Does the site need to handle data like bookings, accounts or orders, or only inform? And in two years, what will probably have changed? If the answers stay within \"present and be contacted\", a showcase site is enough. As soon as there is data or business logic, it is custom.",
      },
      {
        type: "h2",
        text: "You can also start simple",
      },
      {
        type: "p",
        text: "Nothing forces you to build everything at once. A site is an evolutive base: you start with a solid showcase, and add pages, a store or a client portal when the need is there, without starting over, as long as the foundations are clean from the start.",
      },
      {
        type: "p",
        text: "Our starting prices and what drives the cost are detailed on the [Pricing page](/tarifs). If you are still unsure, [tell us what you need](/contact): we will tell you honestly what fits best.",
      },
    ],
  },
  {
    slug: "site-internet-artisan-montbeliard",
    title: "A website for a tradesperson in Montbéliard: where to start",
    description:
      "A practical guide for a Montbéliard tradesperson who wants an effective website: goal, a 3-4 page structure, local SEO, mobile, budget and timeline.",
    excerpt:
      "Goal, a 3-4 page structure, local SEO, mobile, budget: where to start as a tradesperson in Montbéliard who wants a site that brings in quote requests.",
    keywords: [
      "tradesperson website",
      "artisan website Montbéliard",
      "website for tradespeople",
      "small trade business website",
      "tradesperson website quote",
    ],
    category: "Guide",
    datePublished: "2026-09-09",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Plumber, electrician, carpenter, landscaper: in Montbéliard as everywhere, your future clients look for you on their phone before picking up theirs. A simple, well-built site is often enough to make the difference. Here is where to start, without spending weeks on it.",
      },
      {
        type: "h2",
        text: "1. One goal: generate quote requests",
      },
      {
        type: "p",
        text: "For a tradesperson, the site almost always has the same purpose: that a local individual or business finds your contact details, understands what you do, and gets in touch. Everything else follows from that. A visible \"Request a quote\" button everywhere beats a nice carousel.",
      },
      {
        type: "h2",
        text: "2. Three or four pages, no more",
      },
      {
        type: "ul",
        items: [
          "Home: what you do, your area, an immediate way to contact you",
          "Services: the detail of your work, with concrete examples",
          "Work: a few before/after photos of real jobs",
          "Contact: a short form, a clickable phone number, your service area",
        ],
      },
      {
        type: "h2",
        text: "3. Local SEO, your priority",
      },
      {
        type: "p",
        text: "A tradesperson ranks on precise searches: \"electrician Audincourt\", \"plumber Pays de Montbéliard\", \"carpenter Sochaux\". Two levers matter most: a complete, up-to-date [Google Business Profile](/blog/seo-local-par-ou-commencer), and pages that clearly name your trades and the towns you cover. Customer reviews, asked for simply after each successful job, do the rest.",
      },
      {
        type: "h2",
        text: "4. Mobile and speed, non-negotiable",
      },
      {
        type: "p",
        text: "Almost all your visitors are on a phone, often on the move, sometimes on a poor connection. The site must load fast, the number must be clickable, the form short. A heavy or unreadable-on-mobile site costs you calls.",
      },
      {
        type: "h2",
        text: "5. How long, how much",
      },
      {
        type: "p",
        text: "A well-built tradesperson's showcase site goes online in a few weeks, from €690 at WebCode Studio. What matters is not the lowest price but the return: a single job won thanks to the site often pays for it. [Our starting prices are public](/tarifs) and the quote is free.",
      },
      {
        type: "p",
        text: "At WebCode Studio, in Montbéliard, we work with tradespeople and small businesses across the Doubs and Nord Franche-Comté. [Tell us about your activity and your area](/contact): we will propose a site structure and a clear quote within 24h.",
      },
    ],
  },
  {
    slug: "nextjs-vs-wordpress-site-entreprise-2026",
    title: "Next.js vs WordPress: the showdown for your business website in 2026",
    seoTitle: "Next.js vs WordPress: which to choose in 2026?",
    description:
      "Next.js or WordPress? Loading speed, web security, organic SEO and costs: a clear comparison to choose the right business website in 2026.",
    excerpt:
      "Loading speed, web security, organic SEO, costs and autonomy: an honest comparison of WordPress and Next.js to pick the right foundation for your business website.",
    keywords: [
      "next.js vs wordpress",
      "next.js or wordpress",
      "business website",
      "loading speed",
      "web security",
      "organic SEO",
      "web agency Montbéliard",
    ],
    category: "Comparison",
    datePublished: "2026-09-28",
    readingMinutes: 7,
    content: [
      {
        type: "p",
        text: "WordPress or Next.js? Behind this technical question lies a very concrete decision for a business owner: how many customers your website will convert, how long it will stay fast and secure, and how much it will cost you over several years. One important disclosure: at WebCode Studio, we build with Next.js. This comparison is still not a one-sided plea. WordPress has real strengths and remains the right choice in some cases. The goal is to help you decide with full knowledge of the facts.",
      },
      {
        type: "h2",
        text: "1. WordPress and Next.js: what are they exactly?",
      },
      {
        type: "p",
        text: "Both let you build a professional website, but they work in completely different ways. Understanding that difference explains the rest of the match.",
      },
      {
        type: "h3",
        text: "WordPress: the Swiss army knife",
      },
      {
        type: "p",
        text: "WordPress is a CMS (content management system): software installed on a server, with an admin interface where you write your pages. You pick a theme for the look, then add a plugin for each feature: forms, SEO, galleries, booking, online store… It is the most widely used CMS in the world, with a huge ecosystem of themes, plugins and providers.",
      },
      {
        type: "h3",
        text: "Next.js: custom-built for speed",
      },
      {
        type: "p",
        text: "Next.js is a web development framework used by many companies for their websites and applications. Instead of building each page when a visitor requests it, a Next.js site prepares its pages in advance and serves them instantly. No generic theme and no pile of plugins: the site is custom-built with only what it needs.",
      },
      {
        type: "h2",
        text: "2. Loading speed: the argument that wins customers",
      },
      {
        type: "p",
        text: "Loading speed is not a technical detail, it is a revenue question. A visitor staring at a blank page often leaves for a competitor, especially on mobile. Google measures this experience through Core Web Vitals (time to display the main content, page stability, responsiveness), which are part of its ranking signals.",
      },
      {
        type: "h3",
        text: "Why WordPress sites often slow down over time",
      },
      {
        type: "p",
        text: "A WordPress site is rarely slow on day one. It becomes slow over the years, for well-known reasons:",
      },
      {
        type: "ul",
        items: [
          "All-in-one themes that load code for features you never use.",
          "A plugin added for every need, each with its own scripts and styles.",
          "Pages rebuilt on every visit by querying a database.",
          "Images uploaded without optimisation.",
        ],
      },
      {
        type: "p",
        text: "Caching plugins and good hosting clearly help, but they treat the symptoms more than they remove the causes.",
      },
      {
        type: "h3",
        text: "Why Next.js starts with a head start",
      },
      {
        type: "p",
        text: "With Next.js, performance is built into how the site is made rather than bolted on afterwards:",
      },
      {
        type: "ul",
        items: [
          "Pages are generated in advance: visitors receive a ready page, with no server-side computation.",
          "Images are resized and converted automatically into modern, lightweight formats (WebP, AVIF).",
          "The site is served from a global network of servers (CDN), close to each visitor.",
          "Only the code each page needs is loaded.",
        ],
      },
      {
        type: "h2",
        text: "3. Web security: the underestimated risk",
      },
      {
        type: "p",
        text: "A hacked site means a damaged brand, worried customers and sometimes a site flagged by Google while it is cleaned up. Web security deserves a place in the decision from the start.",
      },
      {
        type: "h3",
        text: "WordPress: a favourite target because of its popularity",
      },
      {
        type: "p",
        text: "WordPress itself is seriously maintained and regularly updated. The problem mostly comes from its success: as the most widespread CMS, it is constantly probed by bots testing known vulnerabilities. The weak points are usually outdated plugins, abandoned themes or an exposed admin page with a weak password. A well-maintained WordPress is secure; a neglected one much less so.",
      },
      {
        type: "h3",
        text: "Next.js: a smaller attack surface",
      },
      {
        type: "p",
        text: "For a Next.js showcase site, there is usually no database and no publicly reachable admin interface. Fewer entry points mechanically means fewer risks. Good practices still apply, but the list of things to watch is much shorter.",
      },
      {
        type: "p",
        text: "Whatever the technology, a few habits remain essential:",
      },
      {
        type: "ul",
        items: [
          "Keep dependencies and plugins up to date.",
          "Use HTTPS and strong passwords, with two-factor authentication where possible.",
          "Keep regular backups, and check that they actually restore.",
          "Limit access to what is strictly necessary.",
        ],
      },
      {
        type: "h2",
        text: "4. Organic SEO: which one helps Google more?",
      },
      {
        type: "p",
        text: "Let's be clear: both technologies can rank very well on Google. Organic SEO depends first on your content, its relevance and your local presence. But the technical side makes a difference on three points:",
      },
      {
        type: "ul",
        items: [
          "Performance: a fast site naturally ticks the Core Web Vitals boxes.",
          "Clean code: a clear heading structure and lightweight HTML make Google's job easier.",
          "Structured data, which describes your business, services and FAQs in a format search engines can read. In Next.js it is built straight into the code; on WordPress it usually goes through plugins such as Yoast or Rank Math, which work well but add another layer.",
        ],
      },
      {
        type: "h2",
        text: "5. Costs and maintenance: the real 3-year calculation",
      },
      {
        type: "p",
        text: "Comparing only the starting price is misleading: a website is also paid for over time. On the WordPress side, the budget often looks like this:",
      },
      {
        type: "ul",
        items: [
          "A launch that can be cheap with an existing theme.",
          "Yearly licences for the premium theme and some plugins.",
          "Suitable hosting to keep performance acceptable.",
          "Regular updates and, when plugins conflict, maintenance work.",
        ],
      },
      {
        type: "p",
        text: "On the Next.js side:",
      },
      {
        type: "ul",
        items: [
          "Custom initial development, quoted per project.",
          "Modern hosting, often inexpensive for a showcase site.",
          "Little imposed technical maintenance: no plugins to update every week.",
        ],
      },
      {
        type: "p",
        text: "As an example, our Next.js showcase sites start at €690 and our custom sites at €990; the details are on our [Pricing page](/tarifs). Over three years, the gap with a \"cheap\" WordPress often narrows, or even reverses, once maintenance is counted.",
      },
      {
        type: "h2",
        text: "6. Editing your site yourself: WordPress's real strength",
      },
      {
        type: "p",
        text: "On this point, honesty is required: WordPress is the king of immediate autonomy. Its interface lets anyone edit a text, add a news item or change a photo in minutes, without going through a provider. For a business that publishes a lot and wants to manage everything in-house, that is a strong argument.",
      },
      {
        type: "p",
        text: "At WebCode Studio, we made a different choice for our Next.js sites: peace of mind. You send us your changes, we integrate them cleanly. No updates to monitor, no risk of breaking the layout, no conflicting plugin to debug on a Friday evening.",
      },
      {
        type: "p",
        text: "That choice does not lock you in: Next.js is fully scalable. If your project needs complete editorial autonomy, it can be connected to a headless CMS, meaning an admin interface separate from the site where you write your content, while keeping the speed and security of Next.js.",
      },
      {
        type: "h2",
        text: "7. So, which one should you choose?",
      },
      {
        type: "h3",
        text: "Choose WordPress if…",
      },
      {
        type: "ul",
        items: [
          "You publish very often and want to edit everything yourself, instantly.",
          "Your starting budget is very tight and an existing theme suits you.",
          "You need a very specific feature already available as a plugin.",
          "Someone in-house can handle updates over time.",
        ],
      },
      {
        type: "h3",
        text: "Choose Next.js if…",
      },
      {
        type: "ul",
        items: [
          "Loading speed and conversion are your priorities.",
          "You want to limit security risks and maintenance.",
          "You want a custom design that sets you apart.",
          "Your site needs to grow into advanced features: booking, client portal, business tools.",
        ],
      },
      {
        type: "h2",
        text: "In short",
      },
      {
        type: "p",
        text: "WordPress remains an excellent solution for anyone who wants full autonomy and accepts to maintain it. Next.js wins as soon as performance, web security and organic SEO are central to your strategy, and you would rather focus on your business than on maintaining your website.",
      },
      {
        type: "p",
        text: "Still unsure? As a web agency in Montbéliard, we help you choose the solution that best fits your business, and we will tell you honestly if WordPress would suit you better. Describe your project: the conversation is free and you get a reply within 24h.",
      },
    ],
  },
  {
    slug: "gestion-de-chantier-artisan",
    title:
      "Job-site management software for tradespeople: off-the-shelf or custom?",
    seoTitle: "Job-site software for trades: off-the-shelf or custom?",
    description:
      "Off-the-shelf job-site software or a custom tool? A criterion-by-criterion comparison for trades businesses: cost, setup, mobile use, data, evolution.",
    excerpt:
      "Scattered quotes, a whiteboard schedule, photos lost in group chats: the signs it is time for a job-site management tool, and how to choose well.",
    keywords: [
      "job-site management for tradespeople",
      "job-site management software",
      "construction trades software",
      "crew scheduling",
      "job tracking",
      "custom construction software",
    ],
    category: "Comparison",
    datePublished: "2026-11-30",
    dateModified: "2026-12-07",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "In many construction businesses, running jobs relies on a familiar mix: a spreadsheet for quotes, a schedule on the depot whiteboard, photos sent in group chats and hours written in a notebook. While the business is small, it holds. Then one day a piece of information gets lost and it costs a job. Here is how to tell when it is time for a real tool, and which one to choose.",
      },
      {
        type: "h2",
        text: "Signs it is time to change how you organise",
      },
      {
        type: "ul",
        items: [
          "You re-enter the same information in the quote, the invoice and the schedule",
          "Hours or materials go unbilled because nobody wrote them down",
          "You spend evenings or Saturdays on paperwork",
          "Job photos are scattered across several phones",
          "Clients call to ask how their job is going",
          "You do not really know which jobs make money",
        ],
      },
      {
        type: "p",
        text: "If two or three of these sound familiar, the problem is not your team: it is the tool. The information exists, but it is not in one place.",
      },
      {
        type: "h2",
        text: "What a job-site management tool should do",
      },
      {
        type: "h3",
        text: "Quotes and invoices without double entry",
      },
      {
        type: "p",
        text: "Your work items and prices are saved once. A quote is quick to build, becomes an invoice when the job is done, and you can see what is signed, paid or needs chasing.",
      },
      {
        type: "h3",
        text: "A schedule shared with the crews",
      },
      {
        type: "p",
        text: "Who is on which job, which day, with which van. The schedule is updated from the office and each worker sees their day on their phone.",
      },
      {
        type: "h3",
        text: "Job tracking filled in on site",
      },
      {
        type: "p",
        text: "Photos, notes, hours and materials are logged on site in a few taps. Everything is attached to the right client and job, with nothing to copy out on Friday night.",
      },
      {
        type: "h2",
        text: "Off-the-shelf construction software or a custom tool?",
      },
      {
        type: "p",
        text: "Off-the-shelf construction software covers many standard needs, usually with a monthly subscription per user. It works well if the way you work matches what the software expects. A custom tool becomes worthwhile when:",
      },
      {
        type: "ul",
        items: [
          "Your trade has specific steps or calculations (measurements, cuts, site constraints)",
          "Your crews are not comfortable with computers and need a very simple interface",
          "You want one tool instead of three subscriptions that do not talk to each other",
          "You want to own the tool and have it grow with your business",
        ],
      },
      {
        type: "p",
        text: "Either way, test with your real jobs before committing. If existing software already does what you need, it is often the simplest choice.",
      },
      {
        type: "h2",
        text: "The comparison, criterion by criterion",
      },
      { type: "h3", text: "Cost" },
      {
        type: "p",
        text: "Off-the-shelf: a monthly subscription, often per user, for as long as you use it. Custom: an upfront investment, then optional support. Compare over several years, with the real number of people who will use the tool.",
      },
      { type: "h3", text: "Getting started" },
      {
        type: "p",
        text: "Off-the-shelf: available right away, but you adapt to its logic and configure it. Custom: a few weeks before a first usable module, built around the way you work.",
      },
      { type: "h3", text: "Ease of use for crews" },
      {
        type: "p",
        text: "Off-the-shelf: many screens and options, designed for all kinds of businesses. Custom: only the buttons your crews need on site, which matters when the team is not comfortable with computers.",
      },
      { type: "h3", text: "Trade-specific features" },
      {
        type: "p",
        text: "Off-the-shelf: covers standard construction needs; a calculation or step specific to your trade does not always fit. Custom: your measurements, items and rules are built in as they are.",
      },
      { type: "h3", text: "Your data" },
      {
        type: "p",
        text: "Off-the-shelf: your data sits with the vendor; check how to export it if you cancel. Custom: the tool and the data belong to you.",
      },
      { type: "h3", text: "Evolution over time" },
      {
        type: "p",
        text: "Off-the-shelf: it evolves according to the vendor's roadmap, for all its customers. Custom: it evolves according to your needs, at your pace.",
      },
      {
        type: "p",
        text: "In short: if your organisation looks like the one an existing product expects, start there. If you spend your time working around the tool, [custom job-site software](/logiciel-gestion-chantier-artisan) pays off in the long run. The [custom software pricing guide](/blog/prix-logiciel-de-gestion-sur-mesure) explains how the budget is built.",
      },
      {
        type: "h2",
        text: "Where to start",
      },
      {
        type: "p",
        text: "Do not try to change everything at once. Find the task that costs you the most time (often quotes or scheduling) and start there. A custom tool can be delivered in stages: a first useful module in a few weeks, then the rest based on the team's feedback.",
      },
      {
        type: "p",
        text: "At WebCode Studio, we build [custom job-site management software](/logiciel-gestion-chantier-artisan) for trades businesses around Montbéliard and northern Franche-Comté. We can come and see how you work and tell you honestly whether a custom tool makes sense for you.",
      },
    ],
  },
  {
    slug: "prix-logiciel-de-gestion-sur-mesure",
    title: "Custom management software: what it costs and how it works",
    seoTitle: "Custom management software cost: the guide",
    description:
      "How much does custom management software cost for a small business, a tradesperson or a shop? What drives the price, the steps of a project, timelines, and how to avoid paying for features you do not need.",
    excerpt:
      "What drives the price of custom management software, how a project unfolds step by step, and how to start small without closing any doors.",
    keywords: [
      "custom management software",
      "custom software cost",
      "management software development price",
      "small business management software",
    ],
    category: "Guide",
    datePublished: "2026-11-30",
    dateModified: "2026-12-04",
    readingMinutes: 6,
    content: [
      {
        type: "p",
        text: "Spreadsheets that contradict each other, information copied three times, subscriptions to tools that do not talk to each other: at some point, many businesses wonder whether a tool built for them would be better. The next question is always the same: how much does it cost? Here is an honest answer, and how a project actually unfolds.",
      },
      {
        type: "h2",
        text: "What drives the price",
      },
      {
        type: "p",
        text: "Custom management software has no list price, because it depends on what it must do. A few factors weigh far more than the rest:",
      },
      {
        type: "ul",
        items: [
          "The number of features: a quotes module alone is nothing like a tool that handles quotes, scheduling, stock and invoicing.",
          "The rules of your trade: specific calculations, approval steps, special cases to plan for.",
          "The users: one person at the office, or a whole team with different access rights.",
          "Links to what you already use: importing your files, connecting to your accounting or other tools.",
          "Use on a phone: field entry, photos, customer signature.",
        ],
      },
      {
        type: "p",
        text: "As a benchmark, at WebCode Studio a first business tool starts [from €1,500, on quote](/tarifs). The final price is set in the quote, before work begins, based on a needs list written in black and white.",
      },
      {
        type: "h2",
        text: "How a project unfolds",
      },
      {
        type: "h3",
        text: "1. Understanding how you work",
      },
      {
        type: "p",
        text: "Before writing any code, we look at how your business really runs: who enters what, where information gets lost, which task costs you the most time. That is often where the first module to build lies.",
      },
      {
        type: "h3",
        text: "2. A short, clear specification",
      },
      {
        type: "p",
        text: "Together we write down what the tool must do, and above all what it will not do in the first version. It is the best protection against a budget that drifts.",
      },
      {
        type: "h3",
        text: "3. A useful first version, delivered in stages",
      },
      {
        type: "p",
        text: "Rather than waiting months for a complete tool, you get a first version that solves your main problem. You use it every day, you give feedback, and the tool then grows according to what is actually useful.",
      },
      {
        type: "h3",
        text: "4. Long-term support",
      },
      {
        type: "p",
        text: "Management software lives with your business. Updates, backups, improvements and support are covered by monthly or on-demand support, priced separately, so you always know what you pay for.",
      },
      {
        type: "h2",
        text: "Custom or off-the-shelf?",
      },
      {
        type: "p",
        text: "If existing software already covers your needs well, it is often the simplest option, and we will tell you so. Custom becomes relevant when your trade has specific rules, when you stack several subscriptions that do not communicate, or when your teams need a very simple interface. This is often the case in construction, which is why we offer [job-site management software](/logiciel-gestion-chantier-artisan) designed for tradespeople.",
      },
      {
        type: "h2",
        text: "How not to pay for nothing",
      },
      {
        type: "ul",
        items: [
          "Start with the task that costs you the most time, not with a list of every possible feature.",
          "Ask for a quote that details what is included and what is not.",
          "Check that the tool and your data belong to you.",
          "Plan from the start how the tool will be supported and who will evolve it.",
        ],
      },
      {
        type: "p",
        text: "Want to know what a custom tool could change for your business? Discover our [custom management software](/applications-metier-montbeliard) or [tell us what you need](/contact): the conversation is free and without commitment.",
      },
    ],
  },
];

/** Words per minute used for the displayed reading time. */
const WORDS_PER_MINUTE = 200;

function countWords(text: string) {
  // Inline links count as their label only.
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").split(/\s+/).filter(Boolean)
    .length;
}

/** Reading time derived from the real body length, never hand-typed. */
function withReadingTime(post: BlogPost): BlogPost {
  const words = post.content.reduce(
    (total, block) =>
      total +
      (block.type === "ul"
        ? block.items.reduce((sum, item) => sum + countWords(item), 0)
        : countWords(block.text)),
    0,
  );
  return {
    ...post,
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  };
}

const blogPostsByLocale: Record<Locale, BlogPost[]> = {
  fr: blogPosts.map(withReadingTime),
  en: blogPostsEn.map(withReadingTime),
};

export type RelatedReadingLink = { label: string; href: string };

/**
 * Contextual internal links rendered at the end of each article, so posts pass
 * link equity to the money pages instead of being SEO dead-ends.
 */
const relatedReadingBySlug: Record<
  string,
  Record<Locale, RelatedReadingLink[]>
> = {
  "creation-site-web-montbeliard-guide-2026": {
    fr: [
      { label: "Création de site internet à Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Création de site vitrine professionnel", href: "/creation-site-vitrine" },
      { label: "Logiciel de gestion sur mesure pour entreprises", href: "/applications-metier-montbeliard" },
    ],
    en: [
      { label: "Website creation in Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Professional showcase website creation", href: "/creation-site-vitrine" },
      { label: "Custom management software for businesses", href: "/applications-metier-montbeliard" },
    ],
  },
  "combien-coute-un-site-web-2026": {
    fr: [
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "Création de site vitrine professionnel", href: "/creation-site-vitrine" },
      { label: "Demander un devis", href: "/contact" },
    ],
    en: [
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Professional showcase website creation", href: "/creation-site-vitrine" },
      { label: "Request a quote", href: "/contact" },
    ],
  },
  "seo-local-par-ou-commencer": {
    fr: [
      { label: "Création de site internet à Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Agence web à Montbéliard", href: "/agence-web-montbeliard" },
      { label: "Refonte de site internet à Montbéliard", href: "/refonte-site-internet-montbeliard" },
    ],
    en: [
      { label: "Website creation in Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Web agency in Montbéliard", href: "/agence-web-montbeliard" },
      { label: "Website redesign in Montbéliard", href: "/refonte-site-internet-montbeliard" },
    ],
  },
  "refonte-site-internet-7-signes": {
    fr: [
      { label: "Refonte de site internet à Montbéliard", href: "/refonte-site-internet-montbeliard" },
      { label: "Agence web à Montbéliard", href: "/agence-web-montbeliard" },
      { label: "Création de site vitrine professionnel", href: "/creation-site-vitrine" },
    ],
    en: [
      { label: "Website redesign in Montbéliard", href: "/refonte-site-internet-montbeliard" },
      { label: "Web agency in Montbéliard", href: "/agence-web-montbeliard" },
      { label: "Professional showcase website creation", href: "/creation-site-vitrine" },
    ],
  },
  "prix-logiciel-de-gestion-sur-mesure": {
    fr: [
      { label: "Logiciel de gestion sur mesure pour entreprises", href: "/applications-metier-montbeliard" },
      { label: "Logiciel de gestion de chantier pour artisans", href: "/logiciel-gestion-chantier-artisan" },
      { label: "Nos tarifs et formules", href: "/tarifs" },
    ],
    en: [
      { label: "Custom management software for businesses", href: "/applications-metier-montbeliard" },
      { label: "Job-site management software for trades", href: "/logiciel-gestion-chantier-artisan" },
      { label: "Our pricing and plans", href: "/tarifs" },
    ],
  },
  "gestion-de-chantier-artisan": {
    fr: [
      { label: "Logiciel de gestion de chantier pour artisans", href: "/logiciel-gestion-chantier-artisan" },
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "Parler de mon projet", href: "/contact" },
    ],
    en: [
      { label: "Job-site management software for trades", href: "/logiciel-gestion-chantier-artisan" },
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Discuss my project", href: "/contact" },
    ],
  },
  "prise-de-rendez-vous-en-ligne": {
    fr: [
      { label: "Logiciel de gestion sur mesure pour entreprises", href: "/applications-metier-montbeliard" },
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "Parler de mon projet", href: "/contact" },
    ],
    en: [
      { label: "Custom management software for businesses", href: "/applications-metier-montbeliard" },
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Discuss my project", href: "/contact" },
    ],
  },
  "site-vitrine-ou-sur-mesure": {
    fr: [
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "Création de site vitrine professionnel", href: "/creation-site-vitrine" },
      { label: "Création de site internet à Montbéliard", href: "/creation-site-internet-montbeliard" },
    ],
    en: [
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Professional showcase website creation", href: "/creation-site-vitrine" },
      { label: "Website creation in Montbéliard", href: "/creation-site-internet-montbeliard" },
    ],
  },
  "site-internet-artisan-montbeliard": {
    fr: [
      { label: "Création de site internet à Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "SEO local : par où commencer", href: "/blog/seo-local-par-ou-commencer" },
      { label: "Logiciel de gestion de chantier pour artisans", href: "/logiciel-gestion-chantier-artisan" },
    ],
    en: [
      { label: "Website creation in Montbéliard", href: "/creation-site-internet-montbeliard" },
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Local SEO: where to start", href: "/blog/seo-local-par-ou-commencer" },
      { label: "Job-site management software for trades", href: "/logiciel-gestion-chantier-artisan" },
    ],
  },
  "nextjs-vs-wordpress-site-entreprise-2026": {
    fr: [
      { label: "Nos tarifs et formules", href: "/tarifs" },
      { label: "Refonte de site internet à Montbéliard", href: "/refonte-site-internet-montbeliard" },
      { label: "Combien coûte un site web en 2026 ?", href: "/blog/combien-coute-un-site-web-2026" },
    ],
    en: [
      { label: "Our pricing and plans", href: "/tarifs" },
      { label: "Website redesign in Montbéliard", href: "/refonte-site-internet-montbeliard" },
      { label: "How much does a website cost in 2026?", href: "/blog/combien-coute-un-site-web-2026" },
    ],
  },
};

export function getRelatedReading(
  slug: string,
  locale: Locale = "fr",
): RelatedReadingLink[] {
  return relatedReadingBySlug[slug]?.[locale] ?? [];
}

export function getAllPosts(locale: Locale = "fr"): BlogPost[] {
  return [...blogPostsByLocale[locale]].sort(
    (a, b) =>
      new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime(),
  );
}

export function getPostBySlug(
  slug: string,
  locale: Locale = "fr",
): BlogPost | undefined {
  return blogPostsByLocale[locale].find((post) => post.slug === slug);
}

export function formatPostDate(iso: string, locale: Locale = "fr"): string {
  return new Date(iso).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
