import type { BarIndex } from "@/components/brand/Bars";
import type { Locale } from "@/i18n/locale";

import { areasEn, interventionFieldsEn, timelineEn, valuesEn } from "./services.en";

export type AreaId = "recrutement" | "coaching" | "conseil";

export type Offer = {
  id: string;
  title: string;
  summary: string;
  details?: string[];
  audience?: string;
  objectives?: string[];
  process?: string;
};

export type Area = {
  id: AreaId;
  index: BarIndex;
  name: string;
  path: `/${AreaId}`;
  /** One sentence, used in the opening panel. */
  promise: string;
  /** One paragraph, used in the home chapter. */
  paragraph: string;
  title: string;
  intro: string;
  audience: { title: string; text: string }[];
  offers: Offer[];
  method: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  action: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export const areas: Record<AreaId, Area> = {
  recrutement: {
    id: "recrutement",
    index: 0,
    name: "Recrutement",
    path: "/recrutement",
    promise: "Trouver les profils qui font avancer vos projets.",
    paragraph:
      "Un poste clé mal pourvu ralentit toute une équipe. Nous étudions votre besoin, allons chercher les profils là où ils se trouvent, puis évaluons leurs compétences et leur personnalité avant de vous les présenter.",
    title: "Recruter juste, dès le premier choix.",
    intro:
      "Nous recherchons, évaluons et accompagnons les cadres, ingénieurs et techniciens dont vos projets dépendent.",
    audience: [
      {
        title: "Dirigeants et directions générales",
        text: "Vous devez pourvoir un poste stratégique, parfois en toute confidentialité.",
      },
      {
        title: "Directions des ressources humaines",
        text: "Vous cherchez un partenaire capable de prendre en charge tout ou partie du processus.",
      },
      {
        title: "Responsables de projets et de sites",
        text: "Vous avez besoin de profils techniques opérationnels, au bon endroit et au bon moment.",
      },
    ],
    offers: [
      {
        id: "cadres-dirigeants",
        title: "Recrutement de cadres et dirigeants",
        summary:
          "Direction générale, direction de site, fonctions support\u00a0: une recherche menée avec discrétion, sur la base d’un portrait de poste partagé.",
      },
      {
        id: "technique-ingenierie",
        title: "Recrutement technique et ingénierie",
        summary:
          "Ingénieurs, chargés d’affaires, projeteurs et techniciens, évalués sur des situations proches de votre réalité.",
      },
      {
        id: "btp",
        title: "Recrutement BTP",
        summary:
          "Notre spécialité depuis 2014. Nous connaissons les métiers, les rythmes de chantier et les exigences de chaque corps d’état.",
        details: ["Gros œuvre", "Second œuvre", "Travaux publics", "Génie civil"],
      },
      {
        id: "secteurs-industriels",
        title: "Secteurs industriels",
        summary:
          "Production, maintenance, méthodes, qualité et sécurité\u00a0: des profils qui comprennent les contraintes d’un site industriel.",
      },
    ],
    method: [
      {
        title: "Analyse du besoin",
        text: "Nous précisons avec vous le poste, son contexte et les critères qui comptent vraiment.",
      },
      {
        title: "Sourcing multicanal",
        text: "Nous mobilisons notre réseau, nos candidatures et l’approche directe.",
      },
      {
        title: "Présélection",
        text: "Nous confrontons chaque parcours aux critères retenus ensemble.",
      },
      {
        title: "Entretien RH",
        text: "Nous explorons la motivation, le comportement et le projet du candidat.",
      },
      {
        title: "Évaluation technique",
        text: "Nous vérifions les compétences métier sur des cas concrets.",
      },
      {
        title: "Entretien final",
        text: "Vous rencontrez les candidats retenus et nous éclairons votre décision.",
      },
      {
        title: "Intégration",
        text: "Nous préparons avec vous l’arrivée et les premières semaines.",
      },
      {
        title: "Suivi post-recrutement",
        text: "Nous restons en contact avec vous et avec la personne recrutée.",
      },
    ],
    faq: [
      {
        question: "Recrutez-vous uniquement pour le BTP\u00a0?",
        answer:
          "Non. Le BTP est une expertise forte du cabinet, mais nous recrutons aussi des cadres, des dirigeants, des ingénieurs et des profils industriels.",
      },
      {
        question: "Dans quels pays intervenez-vous\u00a0?",
        answer: "Nous intervenons au Maroc, en Afrique centrale et en Afrique de l’Ouest.",
      },
      {
        question: "Comment évaluez-vous les candidats\u00a0?",
        answer:
          "Nous croisons trois regards\u00a0: l’analyse psychologique, l’expertise RH et l’évaluation technique. Vous recevez un avis argumenté sur chaque candidat présenté.",
      },
      {
        question: "Je suis candidat, comment vous transmettre mon CV\u00a0?",
        answer:
          "Répondez à une offre publiée ou envoyez une candidature spontanée. Votre profil pourra être étudié pour des postes proches de votre parcours.",
      },
    ],
    action: {
      label: "Confier un recrutement",
      href: "/contact?profil=entreprise&service=recrutement",
    },
    secondary: { label: "Voir les offres", href: "/offres" },
  },
  coaching: {
    id: "coaching",
    index: 1,
    name: "Coaching",
    path: "/coaching",
    promise: "Franchir une étape décisive de votre carrière.",
    paragraph:
      "C’est par le coaching que l’histoire d’ACROSS a commencé, en 2011. Prise de poste, évolution, reconversion\u00a0: nous vous aidons à poser les bonnes questions, à clarifier votre projet et à avancer à votre rythme.",
    title: "Prendre le temps de choisir la suite.",
    intro:
      "Le coaching est le premier métier d’ACROSS. Nous accompagnons les cadres et les professionnels qui veulent décider de leur prochaine étape plutôt que la subir.",
    audience: [
      {
        title: "Cadres et dirigeants",
        text: "Vous portez des responsabilités importantes et cherchez un espace pour prendre du recul.",
      },
      {
        title: "Professionnels en mouvement",
        text: "Vous visez un nouveau poste, un nouveau périmètre ou un autre environnement.",
      },
      {
        title: "Personnes en reconversion",
        text: "Vous envisagez un autre métier et souhaitez construire un projet réaliste.",
      },
    ],
    offers: [
      {
        id: "cadres-dirigeants",
        title: "Cadres et dirigeants",
        summary: "Prendre du recul sur sa fonction, ses décisions et sa manière de diriger.",
        audience:
          "Dirigeants, directeurs et managers qui prennent un poste, traversent un changement ou veulent faire évoluer leur leadership.",
        objectives: [
          "Clarifier votre rôle et vos priorités",
          "Travailler votre posture et votre communication",
          "Préparer les décisions importantes",
        ],
        process:
          "Des entretiens individuels et confidentiels, construits à partir des situations que vous vivez. Entre deux séances, vous expérimentez et observez.",
      },
      {
        id: "evolution-carriere",
        title: "Évolution de carrière",
        summary: "Préparer un nouveau poste, une mobilité ou une prise de responsabilités.",
        audience:
          "Salariés et cadres qui se sentent à l’étroit dans leur poste ou qui préparent une évolution, en interne ou ailleurs.",
        objectives: [
          "Faire le point sur vos compétences",
          "Définir une cible professionnelle cohérente",
          "Construire votre discours et votre plan d’action",
        ],
        process:
          "Nous partons de votre parcours, nous identifions vos points d’appui, puis nous préparons ensemble les étapes concrètes\u00a0: candidatures, entretiens, négociation.",
      },
      {
        id: "reconversion",
        title: "Reconversion et orientation professionnelle",
        summary: "Explorer d’autres métiers et construire un projet réaliste.",
        audience:
          "Professionnels qui souhaitent changer de métier ou de secteur, et personnes qui cherchent leur orientation.",
        objectives: [
          "Identifier vos motivations et vos contraintes",
          "Explorer des métiers et les confronter au terrain",
          "Choisir un projet et ses étapes",
        ],
        process:
          "Un bilan ouvre la réflexion. Viennent ensuite l’exploration des pistes, les échanges avec des professionnels et la construction d’un plan progressif.",
      },
      {
        id: "developpement",
        title: "Développement personnel et professionnel",
        summary: "Renforcer sa confiance, son organisation et ses relations de travail.",
        audience:
          "Toute personne qui veut progresser dans sa façon de travailler, de communiquer ou de gérer ses priorités.",
        objectives: [
          "Mieux comprendre votre fonctionnement",
          "Renforcer votre aisance à l’oral et en équipe",
          "Installer de nouvelles habitudes de travail",
        ],
        process:
          "Nous choisissons avec vous un ou deux axes de progrès, puis des exercices simples à appliquer dans votre quotidien professionnel.",
      },
    ],
    method: [
      {
        title: "Échange initial",
        text: "Nous écoutons votre situation et vérifions que le coaching répond à votre besoin.",
      },
      {
        title: "Bilan et objectifs",
        text: "Nous faisons le point sur votre parcours et formulons des objectifs précis.",
      },
      {
        title: "Séances d’accompagnement",
        text: "Nous travaillons sur des situations réelles, dans un cadre confidentiel.",
      },
      {
        title: "Suivi des progrès",
        text: "Nous mesurons ensemble le chemin parcouru et ajustons le programme.",
      },
    ],
    faq: [
      {
        question: "Quelle différence entre coaching et conseil\u00a0?",
        answer:
          "Le conseil apporte une recommandation à une organisation. Le coaching aide une personne à trouver ses propres réponses, grâce à un cadre, des questions et des exercices.",
      },
      {
        question: "Mon entreprise peut-elle demander un coaching pour un manager\u00a0?",
        answer:
          "Oui. Les objectifs sont alors définis avec l’entreprise et la personne accompagnée. Le contenu des séances reste confidentiel.",
      },
      {
        question: "Comment choisir le bon programme\u00a0?",
        answer:
          "Vous n’avez pas à décider seul. L’échange initial sert à comprendre votre situation et à vous orienter vers l’accompagnement adapté.",
      },
      {
        question: "Combien coûte un accompagnement\u00a0?",
        answer:
          "Chaque accompagnement est étudié selon votre besoin. Décrivez-nous votre situation et nous reviendrons vers vous avec une proposition.",
      },
    ],
    action: { label: "Demander un accompagnement", href: "/contact?profil=coaching" },
  },
  conseil: {
    id: "conseil",
    index: 2,
    name: "Conseil",
    path: "/conseil",
    promise: "Structurer, former et faire grandir vos équipes.",
    paragraph:
      "Une organisation claire se construit avec celles et ceux qui la font vivre. Nous analysons vos pratiques RH, accompagnons vos managers et concevons des formations directement utiles sur le terrain.",
    title: "Donner à vos équipes un cadre pour grandir.",
    intro:
      "Nous aidons les entreprises à organiser leur fonction RH, à soutenir leurs managers et à former leurs collaborateurs.",
    audience: [
      {
        title: "Entreprises en croissance",
        text: "Vos effectifs augmentent et vos pratiques RH doivent suivre.",
      },
      {
        title: "Organisations en transformation",
        text: "Vous revoyez vos rôles, vos processus ou votre mode de management.",
      },
      {
        title: "Équipes à former",
        text: "Vous voulez renforcer des compétences précises, avec un contenu adapté à vos métiers.",
      },
    ],
    offers: [
      {
        id: "conseil-rh",
        title: "Conseil RH et organisation",
        summary:
          "Nous examinons vos pratiques, vos rôles et vos outils, puis nous vous proposons des améliorations réalistes.",
        details: ["Audit RH", "Optimisation des processus"],
      },
      {
        id: "management",
        title: "Conseil en management",
        summary:
          "Nous aidons vos managers à fixer un cap, à déléguer, à conduire un entretien et à faire vivre un collectif.",
        details: ["Pratiques managériales", "Conduite du changement"],
      },
      {
        id: "formation",
        title: "Formation sur mesure",
        summary:
          "Nous concevons chaque formation à partir de vos situations de travail, pour des acquis utilisables dès le retour en poste.",
        details: ["Management d’équipe", "Techniques de vente et de négociation"],
      },
    ],
    method: [
      {
        title: "Diagnostic",
        text: "Nous rencontrons les équipes, observons les pratiques et partageons nos constats.",
      },
      {
        title: "Recommandations",
        text: "Nous proposons des priorités claires, adaptées à vos moyens.",
      },
      {
        title: "Mise en œuvre",
        text: "Nous accompagnons les équipes dans l’application, étape par étape.",
      },
      {
        title: "Suivi",
        text: "Nous vérifions ce qui fonctionne et corrigeons ce qui doit l’être.",
      },
    ],
    faq: [
      {
        question: "Faut-il un service RH pour faire appel à vous\u00a0?",
        answer:
          "Non. Nous accompagnons aussi des entreprises qui n’ont pas encore de fonction RH et qui veulent en poser les bases.",
      },
      {
        question: "Vos formations sont-elles standardisées\u00a0?",
        answer:
          "Non. Nous définissons les objectifs avec vous et construisons les exercices à partir de vos métiers et de vos situations réelles.",
      },
      {
        question: "Dans quels secteurs intervenez-vous\u00a0?",
        answer:
          "Principalement le BTP et la construction, l’ingénierie, l’industrie et les services.",
      },
      {
        question: "Comment démarre une mission de conseil\u00a0?",
        answer:
          "Par un échange sur votre contexte et vos attentes. Nous cadrons ensuite le diagnostic avec vous, avant toute recommandation.",
      },
    ],
    action: {
      label: "Demander une consultation",
      href: "/contact?profil=entreprise&service=conseil-rh",
    },
  },
};

const interventionFields = ["BTP et construction", "Ingénierie", "Industrie", "Services"];

export type TimelineItem = { year: string; text: string; levels: number[] };

const timeline: TimelineItem[] = [
  {
    year: "2011",
    text: "Débuts en coaching d’orientation professionnelle pour les cadres dirigeants",
    levels: [0, 0.45, 0],
  },
  {
    year: "2013",
    text: "Formations en management pour les entreprises du BTP",
    levels: [0, 0.6, 0.35],
  },
  { year: "2014", text: "Spécialisation en recrutement BTP", levels: [0.6, 0.7, 0.45] },
  {
    year: "2018",
    text: "Développement du conseil RH et de la formation",
    levels: [0.8, 0.85, 0.85],
  },
  {
    year: "Aujourd’hui",
    text: "Plus de 2 000 recrutements réussis et une équipe de 10 consultants",
    levels: [1, 1, 1],
  },
];

const values = [
  {
    name: "Expertise",
    text: "Nous parlons de métiers que nous connaissons et nous disons quand un sujet n’est pas le nôtre.",
  },
  {
    name: "Proximité",
    text: "Vous échangez avec les consultants qui suivent réellement votre dossier.",
  },
  {
    name: "Rigueur",
    text: "Chaque mission suit une méthode, chaque avis repose sur des éléments vérifiés.",
  },
  {
    name: "Honnêteté",
    text: "Nous préférons une réponse franche à une promesse que nous ne pourrions pas tenir.",
  },
  {
    name: "Engagement",
    text: "Notre travail ne s’arrête pas à la signature\u00a0: nous suivons ce que nous avons commencé.",
  },
];

const list = (set: Record<AreaId, Area>) => [set.recrutement, set.coaching, set.conseil];

/** Everything about the firm's services, in one language. */
export const servicesIn: Record<
  Locale,
  {
    areas: Record<AreaId, Area>;
    areaList: Area[];
    interventionFields: string[];
    timeline: TimelineItem[];
    values: { name: string; text: string }[];
  }
> = {
  fr: { areas, areaList: list(areas), interventionFields, timeline, values },
  en: {
    areas: areasEn,
    areaList: list(areasEn),
    interventionFields: interventionFieldsEn,
    timeline: timeline.map((item, index) => ({ ...item, ...timelineEn[index] })),
    values: valuesEn,
  },
};
