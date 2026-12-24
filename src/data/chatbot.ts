/*
 * Knowledge of the static assistant. Everything factual is read from the site's own data files,
 * so an answer can never contradict a page. No network, no storage.
 */
import { fullAddress, site, whatsappUrl } from "@/config/site";
import { areas, type AreaId } from "@/data/services";
import type { Locale } from "@/i18n/locale";

import { chatbotEn } from "./chatbot.en";
import type { MetierId } from "./jobs";

export type ChatLink = { label: string; href: string };
/** A choice opens another step of a guided path, or a page. */
export type ChatChoice = { label: string; node: string };
export type ChatNode = { text: string; choices?: ChatChoice[]; links?: ChatLink[] };

/** What the assistant knows in one language. The matching itself is in src/lib/chatbot.ts. */
export type ChatKnowledge = {
  greeting: string;
  quickReplies: ChatChoice[];
  nodes: Record<string, ChatNode>;
  intents: { node: string; weight?: number; phrases: string[] }[];
  metierSynonyms: Record<MetierId, string[]>;
  articleTopics: { slug: string; phrases: string[] }[];
  blogWords: string[];
  jobWords: string[];
  /** Finds the place at the end of a question about offers. */
  place: RegExp;
  replies: {
    allJobs: ChatLink;
    spontaneous: ChatLink;
    unknownPlace: string;
    metier: (label: string) => string;
    city: (label: string) => string;
    none: (label: string) => string;
    found: (count: number, label: string) => string;
    seeOnPage: string;
    article: string;
    blog: string;
    readBlog: string;
  };
};

const greeting = "Bonjour, je suis l’assistant virtuel d’ACROSS. Comment puis-je vous aider\u00a0?";

const quickReplies: ChatChoice[] = [
  { label: "Je recrute", node: "recrute" },
  { label: "Je cherche un poste", node: "poste" },
  { label: "Je veux un coaching", node: "coaching" },
  { label: "Conseil pour mon entreprise", node: "conseil" },
  { label: "Prendre rendez-vous", node: "rendez-vous" },
  { label: "Vos coordonnées", node: "coordonnees" },
];

const whatsappLink: ChatLink = {
  label: "Écrire sur WhatsApp",
  href: whatsappUrl("Bonjour ACROSS, je souhaite vous poser une question."),
};
const contactLink: ChatLink = {
  label: "Formulaire de contact",
  href: "/contact?profil=autre",
};

const offerNames = (id: AreaId) => areas[id].offers.map((offer) => offer.title).join(", ");
const steps = (id: AreaId) => areas[id].method.map((step) => step.title).join(", ");
const hours = site.hours.map(({ days, time }) => `${days}\u00a0: ${time.toLowerCase()}`).join(". ");
const { companies, people } = site.contacts;

const nodes: Record<string, ChatNode> = {
  /* ----- Guided paths ----- */
  recrute: {
    text: "Très bien. Quel type de profil recherchez-vous\u00a0?",
    choices: [
      { label: "Cadre ou dirigeant", node: "recrute-cadre" },
      { label: "Ingénieur ou technicien", node: "recrute-technique" },
      { label: "Profil BTP", node: "recrute-btp" },
      { label: "Voir la méthode", node: "methode" },
    ],
  },
  "recrute-cadre": {
    text: `${areas.recrutement.offers[0]?.summary} Décrivez-nous le poste, le formulaire est déjà réglé sur «\u00a0Recrutement\u00a0».`,
    links: [areas.recrutement.action],
  },
  "recrute-technique": {
    text: `${areas.recrutement.offers[1]?.summary} Décrivez-nous le poste, le formulaire est déjà réglé sur «\u00a0Recrutement\u00a0».`,
    links: [areas.recrutement.action],
  },
  "recrute-btp": {
    text: `${areas.recrutement.offers[2]?.summary} Décrivez-nous le poste, le formulaire est déjà réglé sur «\u00a0Recrutement\u00a0».`,
    links: [areas.recrutement.action],
  },
  poste: {
    text: "Vous pouvez répondre à une offre ou nous adresser une candidature spontanée. Que préférez-vous\u00a0?",
    choices: [
      { label: "Voir les offres", node: "poste-offres" },
      { label: "Candidature spontanée", node: "spontanee" },
    ],
  },
  "poste-offres": {
    text: "Voici la page des offres. Vous pouvez aussi m’écrire un métier ou une ville, par exemple «\u00a0offres à Rabat\u00a0».",
    links: [{ label: "Voir toutes les offres", href: "/offres" }],
  },
  spontanee: {
    text: "Le formulaire de candidature vous permet de joindre votre CV et de préciser le poste recherché. Ne m’envoyez pas de document ici, je ne peux pas les recevoir.",
    links: [{ label: "Envoyer une candidature spontanée", href: "/contact?profil=candidat" }],
  },
  coaching: {
    text: "Nous proposons quatre programmes de coaching. Lequel se rapproche de votre situation\u00a0?",
    choices: [
      { label: "Je dirige ou j’encadre", node: "coaching-cadres" },
      { label: "Évoluer dans ma carrière", node: "coaching-evolution" },
      { label: "Me reconvertir", node: "coaching-reconversion" },
      { label: "Développement professionnel", node: "coaching-developpement" },
    ],
  },
  ...Object.fromEntries(
    (
      [
        ["coaching-cadres", 0],
        ["coaching-evolution", 1],
        ["coaching-reconversion", 2],
        ["coaching-developpement", 3],
      ] as const
    ).map(([id, index]) => {
      const offer = areas.coaching.offers[index];
      return [
        id,
        {
          text: `${offer?.title}. ${offer?.summary} Le premier échange sert à comprendre votre situation.`,
          links: [
            {
              label: "Demander un accompagnement",
              href: `/contact?profil=coaching&accompagnement=${offer?.id}`,
            },
            { label: "En savoir plus", href: `/coaching#${offer?.id}` },
          ],
        },
      ];
    }),
  ),
  conseil: {
    text: "Sur quel sujet souhaitez-vous être accompagné\u00a0?",
    choices: [
      { label: "Organisation RH", node: "conseil-rh" },
      { label: "Management", node: "management" },
      { label: "Formation", node: "formation" },
    ],
  },
  ...Object.fromEntries(
    (["conseil-rh", "management", "formation"] as const).map((id) => {
      const offer = areas.conseil.offers.find((item) => item.id === id);
      return [
        id,
        {
          text: `${offer?.title}. ${offer?.summary}`,
          links: [
            {
              label: "Décrire mon besoin",
              href: `/contact?profil=entreprise&service=${id}`,
            },
            { label: "En savoir plus", href: `/conseil#${id}` },
          ],
        },
      ];
    }),
  ),
  "rendez-vous": {
    text: "Quel sujet souhaitez-vous aborder\u00a0? Votre demande de rendez-vous sera confirmée par notre équipe.",
    links: [
      { label: "Recrutement", href: "/rendez-vous?sujet=recrutement" },
      { label: "Coaching", href: "/rendez-vous?sujet=coaching" },
      { label: "Conseil", href: "/rendez-vous?sujet=conseil" },
    ],
  },
  coordonnees: {
    text: `Entreprises\u00a0: ${companies.email}, ${companies.phone}.\nCandidatures et coaching\u00a0: ${people.email}, ${people.phone}.\nAdresse\u00a0: ${fullAddress}.`,
    choices: [{ label: "Vos horaires", node: "horaires" }],
    links: [{ label: "Page contact", href: "/contact" }, whatsappLink],
  },

  /* ----- Answers to free questions ----- */
  horaires: {
    text: `Nos horaires. ${hours}.`,
    links: [{ label: "Prendre rendez-vous", href: "/rendez-vous" }],
  },
  adresse: {
    text: `Nous vous accueillons à l’adresse suivante\u00a0: ${fullAddress}.`,
    links: [{ label: "Voir le plan", href: "/contact#plan" }],
  },
  prix: {
    text: "Chaque accompagnement est étudié selon votre besoin. Décrivez-nous votre situation et notre équipe reviendra vers vous.",
    links: [contactLink],
  },
  delais: {
    text: "Chaque demande est différente et je ne peux pas vous annoncer de délai. Notre équipe pourra vous répondre précisément après un premier échange.",
    links: [contactLink, { label: "Prendre rendez-vous", href: "/rendez-vous" }],
  },
  expertises: {
    text: "ACROSS réunit trois expertises\u00a0: le recrutement, le coaching et le conseil. Laquelle vous intéresse\u00a0?",
    choices: [
      { label: "Recrutement", node: "info-recrutement" },
      { label: "Coaching", node: "coaching" },
      { label: "Conseil", node: "conseil" },
    ],
  },
  "info-recrutement": {
    text: `En recrutement, nous intervenons sur\u00a0: ${offerNames("recrutement")}.`,
    choices: [
      { label: "Je recrute", node: "recrute" },
      { label: "Je cherche un poste", node: "poste" },
    ],
    links: [{ label: "Page recrutement", href: "/recrutement" }],
  },
  methode: {
    text: `Notre méthode de recrutement suit 8 étapes\u00a0: ${steps("recrutement")}.`,
    links: [{ label: "Voir la méthode", href: "/recrutement#methode" }, areas.recrutement.action],
  },
  postuler: {
    text: "Pour postuler, ouvrez une offre et choisissez «\u00a0Postuler\u00a0»\u00a0: le formulaire reprendra l’offre. Vous pouvez aussi envoyer une candidature spontanée. Le CV se joint au formulaire, en PDF ou Word.",
    links: [
      { label: "Voir les offres", href: "/offres" },
      { label: "Candidature spontanée", href: "/contact?profil=candidat" },
    ],
  },
  histoire: {
    text: `ACROSS a été fondé en ${site.founded} à Casablanca et a commencé par le coaching des cadres dirigeants. Le cabinet s’est ensuite développé dans la formation, le recrutement BTP puis le conseil RH. Il compte aujourd’hui une équipe de ${site.figures.consultants} consultants.`,
    links: [{ label: "Découvrir le cabinet", href: "/le-cabinet" }],
  },
  fondateur: {
    text: `Le cabinet a été fondé par le ${site.founder.name}, ${site.founder.role}.`,
    links: [{ label: "Lire le mot du fondateur", href: "/le-cabinet#fondateur" }],
  },
  zones: {
    text: `Nous intervenons dans les zones suivantes\u00a0: ${site.coverage}.`,
    links: [{ label: "Voir les offres", href: "/offres" }, contactLink],
  },
  references: {
    text: "Nos références réunissent des entreprises, des écoles et des institutions. Elles sont présentées sur la page du cabinet.",
    links: [{ label: "Voir nos références", href: "/le-cabinet#references" }],
  },
  confidentialite: {
    text: "Cette conversation reste dans votre navigateur et disparaît au rechargement de la page. Je ne recueille aucune donnée personnelle.",
    links: [{ label: "Politique de confidentialité", href: "/politique-de-confidentialite" }],
  },
  humain: {
    text: "Je suis un assistant automatique. Pour échanger avec une personne de l’équipe, écrivez-nous ou appelez-nous pendant nos horaires d’ouverture.",
    links: [whatsappLink, contactLink, { label: "Prendre rendez-vous", href: "/rendez-vous" }],
  },
  bonjour: { text: "Bonjour. Que puis-je faire pour vous\u00a0?", choices: quickReplies },
  merci: { text: "Je vous en prie. Avez-vous une autre question\u00a0?" },
  "au-revoir": { text: "Au revoir, et merci de votre visite." },
  inconnu: {
    text: "Je n’ai pas compris votre question et je préfère ne pas deviner. Vous pouvez choisir un sujet ci-dessous ou écrire directement à notre équipe.",
    choices: quickReplies,
    links: [whatsappLink, contactLink],
  },
};

/**
 * Words and expressions that lead to each answer. A longer expression weighs more.
 * Accents, capitals, plurals and small typos are handled in src/lib/chatbot.ts.
 */
const intents: ChatKnowledge["intents"] = [
  {
    node: "prix",
    weight: 2,
    phrases: [
      "prix",
      "tarif",
      "combien",
      "cout",
      "coute",
      "couter",
      "honoraires",
      "devis",
      "facturation",
      "payant",
      "gratuit",
      "rabais",
      "remise",
    ],
  },
  {
    node: "delais",
    weight: 1.2,
    phrases: ["delai", "combien de temps", "sous combien de jours", "duree"],
  },
  {
    node: "horaires",
    weight: 1.5,
    phrases: [
      "horaire",
      "heure",
      "ouvert",
      "ouverture",
      "ferme",
      "fermeture",
      "samedi",
      "dimanche",
    ],
  },
  {
    node: "adresse",
    weight: 1.4,
    phrases: [
      "adresse",
      "ou etes vous",
      "ou se trouve",
      "situe",
      "localisation",
      "plan",
      "bureaux",
      "venir",
    ],
  },
  {
    node: "coordonnees",
    weight: 1.1,
    phrases: [
      "coordonnees",
      "contact",
      "contacter",
      "telephone",
      "numero",
      "email",
      "mail",
      "appeler",
      "joindre",
      "whatsapp",
    ],
  },
  {
    node: "rendez-vous",
    weight: 1.6,
    phrases: ["rendez vous", "rdv", "rencontrer", "reserver", "creneau", "prendre rendez vous"],
  },
  {
    node: "methode",
    weight: 1.5,
    phrases: [
      "methode",
      "etapes",
      "processus de recrutement",
      "methode de recrutement",
      "comment recrutez vous",
      "comment se passe le recrutement",
    ],
  },
  {
    node: "recrute",
    weight: 1.3,
    phrases: [
      "je recrute",
      "nous recrutons",
      "recruter",
      "embaucher",
      "cherche un candidat",
      "cherchons un profil",
      "trouver un profil",
      "besoin d un profil",
      "confier un recrutement",
    ],
  },
  { node: "info-recrutement", phrases: ["recrutement", "cabinet de recrutement"] },
  {
    node: "postuler",
    weight: 1.4,
    phrases: [
      "postuler",
      "candidater",
      "envoyer mon cv",
      "deposer mon cv",
      "comment postuler",
      "envoyer ma candidature",
    ],
  },
  { node: "spontanee", weight: 1.6, phrases: ["candidature spontanee", "spontanee"] },
  {
    node: "poste",
    phrases: [
      "cherche un poste",
      "cherche un emploi",
      "cherche un travail",
      "cherche du travail",
      "candidat",
      "candidature",
      "stage",
      "chomage",
    ],
  },
  {
    node: "coaching-reconversion",
    weight: 1.4,
    phrases: [
      "reconversion",
      "reconvertir",
      "changer de metier",
      "orientation",
      "orientation professionnelle",
    ],
  },
  {
    node: "coaching-evolution",
    weight: 1.3,
    phrases: ["evoluer", "evolution de carriere", "carriere", "promotion", "bilan de competences"],
  },
  {
    node: "coaching-cadres",
    weight: 1.4,
    phrases: [
      "leadership",
      "coaching de dirigeant",
      "coacher un manager",
      "coaching dirigeant",
      "coaching cadre",
    ],
  },
  {
    node: "coaching-developpement",
    weight: 1.2,
    phrases: ["developpement personnel", "confiance en soi", "prise de parole"],
  },
  { node: "coaching", phrases: ["coaching", "coach", "coacher", "accompagnement", "mentorat"] },
  {
    node: "conseil-rh",
    weight: 1.4,
    phrases: [
      "audit",
      "audit rh",
      "conseil rh",
      "organisation rh",
      "ressources humaines",
      "processus rh",
    ],
  },
  {
    node: "management",
    weight: 1.2,
    phrases: ["management", "manager une equipe", "conseil en management", "managers"],
  },
  {
    node: "formation",
    weight: 1.3,
    phrases: ["formation", "former", "former mes equipes", "seminaire", "atelier"],
  },
  { node: "conseil", phrases: ["conseil", "consultant", "consulting", "consultation"] },
  {
    node: "expertises",
    weight: 1.1,
    phrases: [
      "service",
      "expertise",
      "que faites vous",
      "que proposez vous",
      "votre activite",
      "vos offres de service",
      "aide",
    ],
  },
  {
    node: "fondateur",
    weight: 1.5,
    phrases: [
      "fondateur",
      "hassan matai",
      "matai",
      "directeur general",
      "qui dirige",
      "qui a cree",
    ],
  },
  {
    node: "histoire",
    weight: 1.2,
    phrases: [
      "histoire",
      "historique",
      "depuis quand",
      "qui etes vous",
      "equipe",
      "votre cabinet",
      "le cabinet",
      "presentation",
    ],
  },
  {
    node: "zones",
    weight: 1.2,
    phrases: ["pays", "zone", "afrique", "maroc", "international", "ou intervenez vous", "region"],
  },
  { node: "references", weight: 1.3, phrases: ["reference", "clients", "partenaires"] },
  {
    node: "confidentialite",
    weight: 1.3,
    phrases: ["confidentialite", "donnees personnelles", "vie privee", "donnees"],
  },
  {
    node: "humain",
    weight: 1.5,
    phrases: [
      "robot",
      "humain",
      "parler a quelqu un",
      "parler a une personne",
      "conseiller humain",
      "vraie personne",
      "intelligence artificielle",
    ],
  },
  {
    node: "bonjour",
    weight: 0.6,
    phrases: ["bonjour", "bonsoir", "salut", "salam", "hello", "coucou"],
  },
  { node: "merci", weight: 0.7, phrases: ["merci", "super merci", "merci beaucoup"] },
  {
    node: "au-revoir",
    weight: 0.8,
    phrases: ["au revoir", "bye", "bonne journee", "bonne soiree", "a bientot"],
  },
];

/** Everyday words for the métiers used in jobs.ts. */
const metierSynonyms: ChatKnowledge["metierSynonyms"] = {
  works: ["conducteur", "chantier", "chef de chantier", "travaux", "gros oeuvre", "btp"],
  estimating: ["etudes de prix", "chiffrage", "metreur", "metre"],
  engineering: ["ingenieur", "ingenierie", "genie civil", "electricite", "electricien", "methodes"],
  hr: ["rh", "ressources humaines", "charge de recrutement"],
  maintenance: ["maintenance", "mecanicien", "electromecanique"],
  qse: ["qse", "qualite", "securite", "hse", "environnement"],
};

/** Topics that lead to a post of the blog. */
const articleTopics: ChatKnowledge["articleTopics"] = [
  {
    slug: "guide-cv",
    phrases: ["faire un cv", "rediger un cv", "conseil cv", "mon cv", "cv", "curriculum"],
  },
  { slug: "guide-lettre-de-motivation", phrases: ["lettre de motivation", "lettre"] },
  {
    slug: "guide-entretien-embauche",
    phrases: ["entretien d embauche", "preparer un entretien", "entretien"],
  },
  { slug: "definir-un-poste-avant-de-recruter", phrases: ["fiche de poste", "definir un poste"] },
  {
    slug: "premiers-mois-dun-nouveau-manager",
    phrases: ["nouveau manager", "deleguer", "premier poste de manager"],
  },
  {
    slug: "preparer-une-evolution-de-carriere",
    phrases: ["preparer une evolution", "changer de travail"],
  },
];

const chatbotFr: ChatKnowledge = {
  greeting,
  quickReplies,
  nodes,
  intents,
  metierSynonyms,
  articleTopics,
  blogWords: ["blog", "article", "guide"],
  jobWords: ["offre", "poste", "emploi", "job", "travail", "annonce", "mission", "vacant"],
  place: /\b(?:a|au|en) ([a-z]{3,})$/,
  replies: {
    allJobs: { label: "Voir toutes les offres", href: "/offres" },
    spontaneous: { label: "Candidature spontanée", href: "/contact?profil=candidat" },
    unknownPlace:
      "Je n’ai pas trouvé d’offre correspondant à votre recherche. Vous pouvez consulter toutes les offres ou nous adresser une candidature spontanée.",
    metier: (label) => `«\u00a0${label}\u00a0»`,
    city: (label) => `à ${label}`,
    none: (label) =>
      `Aucune offre publiée ne correspond à ${label} pour le moment. Une candidature spontanée nous permettrait de vous contacter si un poste s’ouvre.`,
    found: (count, label) =>
      `${count === 1 ? "Voici l’offre publiée" : "Voici des offres publiées"} ${label}.`,
    seeOnPage: "Voir sur la page des offres",
    article: "Cet article du blog devrait vous aider.",
    blog: "Le blog réunit des articles et des guides pratiques.",
    readBlog: "Lire le blog",
  },
};

export const chatbotIn: Record<Locale, ChatKnowledge> = { fr: chatbotFr, en: chatbotEn };
