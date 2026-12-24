/* CONTENU EXEMPLE À REMPLACER : offres fictives, sans nom d'entreprise ni salaire. */
import type { Locale } from "@/i18n/locale";
import { matchesQuery, normalize } from "@/lib/text";

import { jobLabelsEn, jobTextsEn } from "./jobs.en";

/* Codes, not words: they appear in the address and mean the same in every language. */
export type MetierId = "works" | "estimating" | "engineering" | "hr" | "maintenance" | "qse";
export type SecteurId = "construction" | "engineering" | "industry" | "services";
export type VilleId =
  "casablanca" | "rabat" | "marrakech" | "tanger" | "kenitra" | "agadir" | "abidjan";
export type ContratId = "permanent" | "fixed-term" | "assignment";
export type PaysId = "ma" | "ci";

export type JobText = {
  title: string;
  experience: string;
  mission: string;
  responsibilities: string[];
  profile: string[];
};
type JobRecord = JobText & {
  slug: string;
  metier: MetierId;
  secteur: SecteurId;
  ville: VilleId;
  pays: PaysId;
  contrat: ContratId;
};
/** An offer in one language, with its codes written out in `labels`. */
export type Job = JobRecord & {
  labels: { metier: string; secteur: string; ville: string; pays: string; contrat: string };
};

const facetKeys = ["metier", "secteur", "ville", "contrat"] as const;
type FacetKey = (typeof facetKeys)[number];

export type JobLabels = {
  facets: Record<FacetKey, { label: string; all: string }>;
  metier: Record<MetierId, string>;
  secteur: Record<SecteurId, string>;
  ville: Record<VilleId, string>;
  contrat: Record<ContratId, string>;
  pays: Record<PaysId, string>;
};

const jobLabelsFr: JobLabels = {
  facets: {
    metier: { label: "Métier", all: "Tous les métiers" },
    secteur: { label: "Secteur", all: "Tous les secteurs" },
    ville: { label: "Localisation", all: "Toutes les villes" },
    contrat: { label: "Contrat", all: "Tous les contrats" },
  },
  metier: {
    works: "Conduite de travaux",
    estimating: "Études de prix",
    engineering: "Ingénierie",
    hr: "Ressources humaines",
    maintenance: "Maintenance",
    qse: "Qualité, sécurité, environnement",
  },
  secteur: {
    construction: "BTP et construction",
    engineering: "Ingénierie",
    industry: "Industrie",
    services: "Services",
  },
  ville: {
    casablanca: "Casablanca",
    rabat: "Rabat",
    marrakech: "Marrakech",
    tanger: "Tanger",
    kenitra: "Kénitra",
    agadir: "Agadir",
    abidjan: "Abidjan",
  },
  contrat: {
    permanent: "CDI",
    "fixed-term": "CDD",
    assignment: "Mission",
  },
  pays: {
    ma: "Maroc",
    ci: "Côte d’Ivoire",
  },
};
export const jobLabelsIn: Record<Locale, JobLabels> = { fr: jobLabelsFr, en: jobLabelsEn };

const base: JobRecord[] = [
  {
    slug: "charge-etudes-de-prix-casablanca",
    title: "Chargé d’études de prix",
    metier: "estimating",
    secteur: "construction",
    ville: "casablanca",
    pays: "ma",
    contrat: "permanent",
    experience: "3 à 5 ans",
    mission:
      "Au sein du bureau d’études d’une entreprise de construction, vous chiffrez les projets de bâtiment et contribuez à la qualité technique et économique des offres remises.",
    responsibilities: [
      "Analyser les dossiers de consultation et repérer les points sensibles",
      "Établir les métrés et les déboursés secs",
      "Consulter les fournisseurs et les sous-traitants, puis comparer leurs offres",
      "Rédiger les mémoires techniques avec les équipes travaux",
      "Transmettre le dossier à l’équipe chantier après signature",
    ],
    profile: [
      "Formation en génie civil ou en économie de la construction",
      "Expérience du chiffrage tous corps d’état",
      "Maîtrise d’Excel et d’un logiciel de métré",
      "Sens de l’analyse et respect des délais de remise",
    ],
  },
  {
    slug: "conducteur-de-travaux-tce-rabat",
    title: "Conducteur de travaux TCE",
    metier: "works",
    secteur: "construction",
    ville: "rabat",
    pays: "ma",
    contrat: "permanent",
    experience: "5 à 8 ans",
    mission:
      "Vous pilotez l’ensemble des corps d’état d’une opération de bâtiment, de la préparation du chantier jusqu’à la levée des réserves.",
    responsibilities: [
      "Préparer le chantier et construire le planning général",
      "Coordonner les sous-traitants et animer les réunions hebdomadaires",
      "Suivre le budget, les situations de travaux et les avenants",
      "Contrôler la qualité d’exécution et l’application des règles de sécurité",
      "Organiser la réception et la levée des réserves",
    ],
    profile: [
      "Ingénieur ou technicien supérieur en bâtiment",
      "Conduite d’au moins une opération tous corps d’état",
      "Capacité à arbitrer et à tenir un planning",
      "Aisance relationnelle avec la maîtrise d’œuvre et les clients",
    ],
  },
  {
    slug: "ingenieur-genie-civil-casablanca",
    title: "Ingénieur génie civil",
    metier: "engineering",
    secteur: "engineering",
    ville: "casablanca",
    pays: "ma",
    contrat: "permanent",
    experience: "2 à 5 ans",
    mission:
      "Vous intervenez sur la conception et le suivi d’ouvrages en béton armé, au sein d’une équipe d’ingénierie pluridisciplinaire.",
    responsibilities: [
      "Réaliser les notes de calcul et vérifier les hypothèses de charge",
      "Contrôler les plans de coffrage et de ferraillage",
      "Répondre aux questions techniques du chantier",
      "Participer aux réunions de coordination avec les autres lots",
    ],
    profile: [
      "Diplôme d’ingénieur en génie civil",
      "Pratique d’un logiciel de calcul de structures",
      "Bonne connaissance des Eurocodes",
      "Rigueur et goût du travail en équipe",
    ],
  },
  {
    slug: "chef-de-chantier-gros-oeuvre-marrakech",
    title: "Chef de chantier gros œuvre",
    metier: "works",
    secteur: "construction",
    ville: "marrakech",
    pays: "ma",
    contrat: "fixed-term",
    experience: "5 ans et plus",
    mission:
      "Vous encadrez les équipes de gros œuvre d’un projet de bâtiment et garantissez chaque jour l’avancement, la qualité et la sécurité du chantier.",
    responsibilities: [
      "Organiser le travail quotidien des équipes et des engins",
      "Contrôler l’implantation, le coffrage, le ferraillage et le coulage",
      "Anticiper les approvisionnements avec le conducteur de travaux",
      "Animer les points sécurité et faire respecter les consignes",
      "Tenir à jour les rapports journaliers",
    ],
    profile: [
      "Formation technique en bâtiment ou parcours de terrain équivalent",
      "Encadrement confirmé d’équipes de gros œuvre",
      "Lecture de plans et maîtrise des modes opératoires",
      "Autorité naturelle et sens de l’organisation",
    ],
  },
  {
    slug: "responsable-ressources-humaines-casablanca",
    title: "Responsable ressources humaines",
    metier: "hr",
    secteur: "services",
    ville: "casablanca",
    pays: "ma",
    contrat: "permanent",
    experience: "5 à 8 ans",
    mission:
      "Rattaché à la direction générale, vous structurez la fonction RH d’une entreprise de services et accompagnez les managers au quotidien.",
    responsibilities: [
      "Piloter le recrutement et l’intégration des collaborateurs",
      "Superviser l’administration du personnel et la préparation de la paie",
      "Construire le plan de formation avec les responsables d’équipe",
      "Conseiller les managers sur les situations individuelles",
      "Suivre les indicateurs RH et proposer des améliorations",
    ],
    profile: [
      "Formation supérieure en ressources humaines ou en gestion",
      "Expérience généraliste de la fonction RH",
      "Bonne connaissance du droit du travail marocain",
      "Écoute, discrétion et capacité de décision",
    ],
  },
  {
    slug: "charge-de-recrutement-rabat",
    title: "Chargé de recrutement",
    metier: "hr",
    secteur: "services",
    ville: "rabat",
    pays: "ma",
    contrat: "fixed-term",
    experience: "1 à 3 ans",
    mission:
      "Vous prenez en charge des recrutements variés, du recueil du besoin jusqu’à l’intégration, en lien direct avec les responsables d’équipe.",
    responsibilities: [
      "Rédiger et diffuser les annonces",
      "Rechercher des candidats et qualifier les profils par téléphone",
      "Conduire les entretiens et rédiger les comptes rendus",
      "Informer chaque candidat de la suite donnée à sa candidature",
    ],
    profile: [
      "Formation en ressources humaines ou en psychologie du travail",
      "Première expérience en cabinet ou en entreprise",
      "Très bon niveau de français, arabe courant",
      "Organisation et qualité d’écoute",
    ],
  },
  {
    slug: "responsable-maintenance-industrielle-tanger",
    title: "Responsable maintenance industrielle",
    metier: "maintenance",
    secteur: "industry",
    ville: "tanger",
    pays: "ma",
    contrat: "permanent",
    experience: "5 à 8 ans",
    mission:
      "Vous dirigez le service maintenance d’un site de production et assurez la disponibilité des équipements dans la durée.",
    responsibilities: [
      "Définir et suivre le plan de maintenance préventive",
      "Organiser les interventions et les astreintes",
      "Encadrer et faire progresser l’équipe de techniciens",
      "Gérer le budget, les pièces de rechange et les prestataires",
      "Proposer des actions de fiabilisation des lignes",
    ],
    profile: [
      "Ingénieur en génie industriel, mécanique ou électromécanique",
      "Expérience d’encadrement en milieu industriel",
      "Pratique d’un outil de GMAO",
      "Méthode, réactivité et sens du terrain",
    ],
  },
  {
    slug: "ingenieur-methodes-kenitra",
    title: "Ingénieur méthodes",
    metier: "engineering",
    secteur: "industry",
    ville: "kenitra",
    pays: "ma",
    contrat: "permanent",
    experience: "2 à 5 ans",
    mission:
      "Vous améliorez les postes, les flux et les modes opératoires d’une unité de production, avec les équipes de terrain.",
    responsibilities: [
      "Analyser les temps, les flux et les gestes au poste",
      "Rédiger les gammes et les modes opératoires",
      "Conduire des chantiers d’amélioration continue",
      "Accompagner le lancement de nouveaux produits",
    ],
    profile: [
      "Diplôme d’ingénieur en génie industriel ou mécanique",
      "Connaissance des outils d’amélioration continue",
      "Capacité à convaincre par les faits",
      "Anglais professionnel apprécié",
    ],
  },
  {
    slug: "responsable-qse-agadir",
    title: "Responsable QSE",
    metier: "qse",
    secteur: "industry",
    ville: "agadir",
    pays: "ma",
    contrat: "permanent",
    experience: "3 à 5 ans",
    mission:
      "Vous faites vivre la démarche qualité, sécurité et environnement d’un site industriel et accompagnez les équipes dans son application.",
    responsibilities: [
      "Mettre à jour les procédures et le document d’évaluation des risques",
      "Réaliser les audits internes et suivre les plans d’action",
      "Former et sensibiliser les équipes",
      "Analyser les incidents et proposer des mesures de prévention",
    ],
    profile: [
      "Formation en qualité, hygiène, sécurité ou environnement",
      "Connaissance des normes ISO 9001, 14001 et 45001",
      "Pédagogie et présence régulière sur le terrain",
      "Qualités rédactionnelles",
    ],
  },
  {
    slug: "ingenieur-electricite-abidjan",
    title: "Ingénieur électricité",
    metier: "engineering",
    secteur: "engineering",
    ville: "abidjan",
    pays: "ci",
    contrat: "assignment",
    experience: "5 ans et plus",
    mission:
      "Vous suivez les lots courants forts et courants faibles d’un projet tertiaire, depuis les études d’exécution jusqu’à la mise en service.",
    responsibilities: [
      "Vérifier les études d’exécution et les bilans de puissance",
      "Suivre les travaux et valider les choix de matériel",
      "Coordonner les interfaces avec les autres lots techniques",
      "Préparer les essais et la mise en service",
    ],
    profile: [
      "Diplôme d’ingénieur en électricité ou en électrotechnique",
      "Expérience de projets tertiaires ou industriels",
      "Mobilité en Afrique de l’Ouest",
      "Autonomie et rigueur dans le compte rendu",
    ],
  },
];

const write = (locale: Locale): Job[] => {
  const labels = jobLabelsIn[locale];
  return base.map((job) => ({
    ...job,
    ...(locale === "en" ? jobTextsEn[job.slug] : {}),
    labels: {
      metier: labels.metier[job.metier],
      secteur: labels.secteur[job.secteur],
      ville: labels.ville[job.ville],
      pays: labels.pays[job.pays],
      contrat: labels.contrat[job.contrat],
    },
  }));
};
export const jobsIn: Record<Locale, Job[]> = { fr: write("fr"), en: write("en") };

export const getJob = (slug: string, locale: Locale) =>
  jobsIn[locale].find((job) => job.slug === slug);

export const jobPlace = (job: Job) =>
  job.pays === "ma" ? job.labels.ville : `${job.labels.ville}, ${job.labels.pays}`;

export type JobFilters = { q?: string | undefined } & {
  [key in FacetKey]?: string | undefined;
};

export type JobFacet = {
  key: FacetKey;
  label: string;
  all: string;
  options: { value: string; label: string }[];
};

const facets = (locale: Locale): JobFacet[] =>
  facetKeys.map((key) => ({
    key,
    ...jobLabelsIn[locale].facets[key],
    options: [...new Map(jobsIn[locale].map((job) => [job[key], job.labels[key]]))]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => (a.label < b.label ? -1 : 1)),
  }));
export const jobFacetsIn: Record<Locale, JobFacet[]> = { fr: facets("fr"), en: facets("en") };

/** Reads the filters of an address. Older links written with French words still work. */
export function readFacets(search: Record<string, unknown>): Omit<JobFilters, "q"> {
  const filters: Omit<JobFilters, "q"> = {};
  for (const { key, options } of jobFacetsIn.fr) {
    const value = search[key];
    if (typeof value !== "string") continue;
    const found = options.find(
      (option) => option.value === value || normalize(option.label) === normalize(value),
    );
    if (found) filters[key] = found.value;
  }
  return filters;
}

export function filterJobs(filters: JobFilters, locale: Locale): Job[] {
  return jobsIn[locale].filter(
    (job) =>
      facetKeys.every((key) => !filters[key] || job[key] === filters[key]) &&
      (!filters.q ||
        matchesQuery(
          [
            job.title,
            job.labels.metier,
            job.labels.secteur,
            job.labels.ville,
            job.labels.pays,
            job.labels.contrat,
            job.mission,
          ].join(" "),
          filters.q,
        )),
  );
}

export function similarJobs(job: Job, locale: Locale, count = 3): Job[] {
  const score = (other: Job) =>
    (other.metier === job.metier ? 2 : 0) +
    (other.secteur === job.secteur ? 2 : 0) +
    (other.ville === job.ville ? 1 : 0);
  return jobsIn[locale]
    .filter((other) => other.slug !== job.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

const featured = [
  "conducteur-de-travaux-tce-rabat",
  "responsable-ressources-humaines-casablanca",
  "responsable-maintenance-industrielle-tanger",
];
export const featuredJobs = (locale: Locale) =>
  jobsIn[locale].filter((job) => featured.includes(job.slug));
