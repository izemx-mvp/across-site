/* English knowledge of the static assistant. Same steps as chatbot.ts, English keywords. */
import { fullAddress, siteIn, whatsappUrl } from "@/config/site";
import { en } from "@/i18n/en";

import type { ChatChoice, ChatKnowledge, ChatLink } from "./chatbot";
import type { AreaId } from "./services";
import { areasEn as areas } from "./services.en";

const site = siteIn.en;
const { companies, people } = site.contacts;

const quickReplies: ChatChoice[] = [
  { label: "I am recruiting", node: "recrute" },
  { label: "I am looking for a job", node: "poste" },
  { label: "I would like coaching", node: "coaching" },
  { label: "Consulting for my company", node: "conseil" },
  { label: "Book an appointment", node: "rendez-vous" },
  { label: "Your contact details", node: "coordonnees" },
];

const whatsappLink: ChatLink = {
  label: en.whatsapp.write,
  href: whatsappUrl(en.whatsapp.default),
};
const contactLink: ChatLink = { label: "Contact form", href: "/contact?profil=autre" };
const bookLink: ChatLink = { label: en.common.book, href: "/rendez-vous" };
const jobsLink: ChatLink = { label: en.common.seeJobs, href: "/offres" };
const applyLink: ChatLink = {
  label: "Speculative application",
  href: "/contact?profil=candidat",
};

const offerNames = (id: AreaId) => areas[id].offers.map((offer) => offer.title).join(", ");
const steps = (id: AreaId) => areas[id].method.map((step) => step.title).join(", ");
const hours = site.hours.map(({ days, time }) => `${days}: ${time.toLowerCase()}`).join(". ");

const describePosition = (index: number) => ({
  text: `${areas.recrutement.offers[index]?.summary} Describe the position to us: the form is already set to “Recruitment”.`,
  links: [areas.recrutement.action],
});

const coachingNode = (index: number) => {
  const offer = areas.coaching.offers[index];
  return {
    text: `${offer?.title}. ${offer?.summary} The first conversation helps us understand your situation.`,
    links: [
      {
        label: "Request coaching",
        href: `/contact?profil=coaching&accompagnement=${offer?.id}`,
      },
      { label: "Find out more", href: `/coaching#${offer?.id}` },
    ],
  };
};

const consultingNode = (id: string) => {
  const offer = areas.conseil.offers.find((item) => item.id === id);
  return {
    text: `${offer?.title}. ${offer?.summary}`,
    links: [
      { label: "Describe my needs", href: `/contact?profil=entreprise&service=${id}` },
      { label: "Find out more", href: `/conseil#${id}` },
    ],
  };
};

export const chatbotEn: ChatKnowledge = {
  greeting: "Hello, I am the ACROSS virtual assistant. How can I help you?",
  quickReplies,
  nodes: {
    /* ----- Guided paths ----- */
    recrute: {
      text: "Very well. What type of profile are you looking for?",
      choices: [
        { label: "Manager or executive", node: "recrute-cadre" },
        { label: "Engineer or technician", node: "recrute-technique" },
        { label: "Construction and public works", node: "recrute-btp" },
        { label: "See the method", node: "methode" },
      ],
    },
    "recrute-cadre": describePosition(0),
    "recrute-technique": describePosition(1),
    "recrute-btp": describePosition(2),
    poste: {
      text: "You can reply to a job opening or send us a speculative application. Which would you prefer?",
      choices: [
        { label: "View job openings", node: "poste-offres" },
        { label: "Speculative application", node: "spontanee" },
      ],
    },
    "poste-offres": {
      text: "Here is the job openings page. You can also type a profession or a city, for example “jobs in Rabat”.",
      links: [{ label: en.common.seeAllJobs, href: "/offres" }],
    },
    spontanee: {
      text: "The application form lets you attach your CV and state the position you are looking for. Please do not send documents here, as I cannot receive them.",
      links: [{ label: "Send a speculative application", href: "/contact?profil=candidat" }],
    },
    coaching: {
      text: "We offer four coaching programmes. Which is closest to your situation?",
      choices: [
        { label: "I lead or manage others", node: "coaching-cadres" },
        { label: "Moving my career forward", node: "coaching-evolution" },
        { label: "Changing careers", node: "coaching-reconversion" },
        { label: "Professional development", node: "coaching-developpement" },
      ],
    },
    "coaching-cadres": coachingNode(0),
    "coaching-evolution": coachingNode(1),
    "coaching-reconversion": coachingNode(2),
    "coaching-developpement": coachingNode(3),
    conseil: {
      text: "What would you like support with?",
      choices: [
        { label: "HR organisation", node: "conseil-rh" },
        { label: "Management", node: "management" },
        { label: "Training", node: "formation" },
      ],
    },
    "conseil-rh": consultingNode("conseil-rh"),
    management: consultingNode("management"),
    formation: consultingNode("formation"),
    "rendez-vous": {
      text: "What would you like to discuss? Your appointment request will be confirmed by our team.",
      links: [
        { label: "Recruitment", href: "/rendez-vous?sujet=recrutement" },
        { label: "Coaching", href: "/rendez-vous?sujet=coaching" },
        { label: "Consulting", href: "/rendez-vous?sujet=conseil" },
      ],
    },
    coordonnees: {
      text: `${companies.label}: ${companies.email}, ${companies.phone}.\n${people.label}: ${people.email}, ${people.phone}.\nAddress: ${fullAddress}.`,
      choices: [{ label: "Your opening hours", node: "horaires" }],
      links: [{ label: "Contact page", href: "/contact" }, whatsappLink],
    },

    /* ----- Answers to free questions ----- */
    horaires: { text: `Our opening hours. ${hours}.`, links: [bookLink] },
    adresse: {
      text: `You will find us at the following address: ${fullAddress}.`,
      links: [{ label: "View the map", href: "/contact#plan" }],
    },
    prix: {
      text: "Every assignment is designed around your needs. Tell us about your situation and our team will get back to you.",
      links: [contactLink],
    },
    delais: {
      text: "Every request is different, so I cannot give you a timescale. Our team will be able to answer you precisely after a first conversation.",
      links: [contactLink, bookLink],
    },
    expertises: {
      text: "ACROSS brings together three areas of expertise: recruitment, coaching and consulting. Which one interests you?",
      choices: [
        { label: "Recruitment", node: "info-recrutement" },
        { label: "Coaching", node: "coaching" },
        { label: "Consulting", node: "conseil" },
      ],
    },
    "info-recrutement": {
      text: `Our recruitment work covers: ${offerNames("recrutement")}.`,
      choices: [
        { label: "I am recruiting", node: "recrute" },
        { label: "I am looking for a job", node: "poste" },
      ],
      links: [{ label: "Recruitment page", href: "/recrutement" }],
    },
    methode: {
      text: `Our recruitment method has 8 steps: ${steps("recrutement")}.`,
      links: [{ label: "See the method", href: "/recrutement#methode" }, areas.recrutement.action],
    },
    postuler: {
      text: "To apply, open a job opening and choose “Apply”: the form will carry over its details. You can also send a speculative application. Attach your CV to the form, in PDF or Word format.",
      links: [jobsLink, applyLink],
    },
    histoire: {
      text: `ACROSS was founded in Casablanca in ${site.founded} and began with coaching for senior executives. The firm then expanded into training, construction and public works recruitment, and later HR consulting. Today it has a team of ${site.figures.consultants} consultants.`,
      links: [{ label: en.home.discover, href: "/le-cabinet" }],
    },
    fondateur: {
      text: `The firm was founded by ${site.founder.name}, ${site.founder.role}.`,
      links: [{ label: "Read the founder’s message", href: "/le-cabinet#fondateur" }],
    },
    zones: {
      text: `We work in the following regions: ${site.coverage}.`,
      links: [jobsLink, contactLink],
    },
    references: {
      text: "Our references include companies, schools and institutions. They are listed on the page about the firm.",
      links: [{ label: "View our references", href: "/le-cabinet#references" }],
    },
    confidentialite: {
      text: "This conversation stays in your browser and disappears when the page is reloaded. I do not collect any personal data.",
      links: [{ label: en.footer.privacy, href: "/politique-de-confidentialite" }],
    },
    humain: {
      text: "I am an automated assistant. To talk to a member of the team, write to us or call us during our opening hours.",
      links: [whatsappLink, contactLink, bookLink],
    },
    bonjour: { text: "Hello. What can I do for you?", choices: quickReplies },
    merci: { text: "You are welcome. Do you have another question?" },
    "au-revoir": { text: "Goodbye, and thank you for your visit." },
    inconnu: {
      text: "I did not understand your question and would rather not guess. You can choose a topic below or write directly to our team.",
      choices: quickReplies,
      links: [whatsappLink, contactLink],
    },
  },
  intents: [
    {
      node: "prix",
      weight: 2,
      phrases: [
        "price",
        "pricing",
        "cost",
        "how much",
        "fee",
        "rate",
        "quote",
        "quotation",
        "charge",
        "expensive",
        "free of charge",
        "discount",
      ],
    },
    {
      node: "delais",
      weight: 1.2,
      phrases: ["how long", "how quickly", "timescale", "time frame", "turnaround", "duration"],
    },
    {
      node: "horaires",
      weight: 1.5,
      phrases: [
        "opening hours",
        "opening times",
        "office hours",
        "hours",
        "open",
        "close",
        "closed",
        "closing",
        "saturday",
        "sunday",
      ],
    },
    {
      node: "adresse",
      weight: 1.4,
      phrases: [
        "address",
        "where are you",
        "where is your office",
        "located",
        "location",
        "map",
        "directions",
        "office",
      ],
    },
    {
      node: "coordonnees",
      weight: 1.1,
      phrases: [
        "contact details",
        "contact",
        "phone",
        "telephone",
        "phone number",
        "email",
        "call you",
        "reach you",
        "whatsapp",
      ],
    },
    {
      node: "rendez-vous",
      weight: 1.6,
      phrases: ["appointment", "book an appointment", "meeting", "book", "schedule", "meet you"],
    },
    {
      node: "methode",
      weight: 1.5,
      phrases: [
        "method",
        "steps",
        "recruitment process",
        "recruitment method",
        "how do you recruit",
      ],
    },
    {
      node: "recrute",
      weight: 1.3,
      phrases: [
        "recruit",
        "recruiting",
        "hire",
        "hiring",
        "looking for a candidate",
        "looking for candidates",
        "need a profile",
        "fill a position",
        "fill a vacancy",
      ],
    },
    { node: "info-recrutement", phrases: ["recruitment", "recruitment firm"] },
    {
      node: "postuler",
      weight: 1.4,
      phrases: [
        "apply",
        "how to apply",
        "applying",
        "send my cv",
        "submit my cv",
        "send my resume",
      ],
    },
    {
      node: "spontanee",
      weight: 1.6,
      phrases: ["speculative application", "speculative", "spontaneous application", "unsolicited"],
    },
    {
      node: "poste",
      phrases: [
        "looking job",
        "looking work",
        "looking position",
        "need a job",
        "find a job",
        "want a job",
        "candidate",
        "application",
        "internship",
        "unemployed",
      ],
    },
    {
      node: "poste-offres",
      phrases: ["job", "job openings", "openings", "vacancy", "vacancies", "job offers"],
    },
    {
      node: "coaching-reconversion",
      weight: 1.4,
      phrases: [
        "career change",
        "change careers",
        "changing careers",
        "change profession",
        "retraining",
        "career guidance",
      ],
    },
    {
      node: "coaching-evolution",
      weight: 1.3,
      phrases: ["career progression", "career", "career move", "promotion", "skills assessment"],
    },
    {
      node: "coaching-cadres",
      weight: 1.4,
      phrases: [
        "leadership",
        "executive coaching",
        "coach a manager",
        "management coaching",
        "coaching for managers",
      ],
    },
    {
      node: "coaching-developpement",
      weight: 1.2,
      phrases: ["personal development", "self confidence", "public speaking"],
    },
    { node: "coaching", phrases: ["coaching", "coach", "mentoring", "mentor"] },
    {
      node: "conseil-rh",
      weight: 1.4,
      phrases: [
        "audit",
        "hr audit",
        "hr consulting",
        "hr advice",
        "hr organisation",
        "hr organization",
        "human resources",
        "hr processes",
      ],
    },
    {
      node: "management",
      weight: 1.2,
      phrases: ["management", "manage a team", "management consulting", "managers"],
    },
    {
      node: "formation",
      weight: 1.3,
      phrases: ["training", "train", "train my teams", "seminar", "workshop", "course"],
    },
    { node: "conseil", phrases: ["consulting", "consultant", "consultancy", "consultation"] },
    {
      node: "expertises",
      weight: 1.1,
      phrases: ["services", "expertise", "what do you offer", "what does across do", "help"],
    },
    {
      node: "fondateur",
      weight: 1.5,
      phrases: [
        "founder",
        "hassan matai",
        "matai",
        "managing director",
        "who runs",
        "who created",
        "who founded",
      ],
    },
    {
      node: "histoire",
      weight: 1.2,
      phrases: ["history", "since when", "who are you", "your team", "your firm", "about across"],
    },
    {
      node: "zones",
      weight: 1.2,
      phrases: [
        "country",
        "countries",
        "region",
        "africa",
        "morocco",
        "international",
        "where do you work",
      ],
    },
    { node: "references", weight: 1.3, phrases: ["reference", "clients", "partners"] },
    {
      node: "confidentialite",
      weight: 1.3,
      phrases: ["privacy", "personal data", "confidentiality", "confidential", "data"],
    },
    {
      node: "humain",
      weight: 1.5,
      phrases: [
        "robot",
        "human",
        "speak to someone",
        "talk to someone",
        "speak to a person",
        "real person",
        "artificial intelligence",
      ],
    },
    {
      node: "bonjour",
      weight: 0.6,
      phrases: ["hello", "hi", "good morning", "good afternoon", "good evening", "hey", "salam"],
    },
    { node: "merci", weight: 0.7, phrases: ["thanks", "thank you", "many thanks"] },
    { node: "au-revoir", weight: 0.8, phrases: ["goodbye", "bye", "see you soon", "good night"] },
  ],
  metierSynonyms: {
    works: [
      "works manager",
      "site manager",
      "site supervisor",
      "foreman",
      "construction",
      "structural works",
      "building",
    ],
    estimating: ["estimator", "cost estimating", "quantity surveyor", "pricing"],
    engineering: ["engineer", "engineering", "civil engineering", "electrical", "electrician"],
    hr: ["hr", "human resources", "recruitment officer", "recruiter"],
    maintenance: ["maintenance", "mechanic", "electromechanical"],
    qse: ["qse", "qhse", "hse", "quality", "safety", "environment"],
  },
  articleTopics: [
    { slug: "guide-cv", phrases: ["write a cv", "my cv", "cv", "resume", "curriculum"] },
    {
      slug: "guide-lettre-de-motivation",
      phrases: ["covering letter", "cover letter", "letter"],
    },
    {
      slug: "guide-entretien-embauche",
      phrases: ["job interview", "prepare for an interview", "interview"],
    },
    {
      slug: "definir-un-poste-avant-de-recruter",
      phrases: ["job description", "define a position"],
    },
    {
      slug: "premiers-mois-dun-nouveau-manager",
      phrases: ["new manager", "delegate", "delegating", "first management position"],
    },
    {
      slug: "preparer-une-evolution-de-carriere",
      phrases: ["prepare a career move", "change jobs", "changing jobs"],
    },
  ],
  blogWords: ["blog", "article", "guide"],
  jobWords: ["job", "opening", "vacancy", "vacancies", "position", "role", "offer", "employment"],
  place: /\b(?:in|at|near) ([a-z]{3,})$/,
  replies: {
    allJobs: { label: en.common.seeAllJobs, href: "/offres" },
    spontaneous: applyLink,
    unknownPlace:
      "I could not find an opening that matches your search. You can view all our job openings or send us a speculative application.",
    metier: (label) => `“${label}”`,
    city: (label) => `in ${label}`,
    none: (label) =>
      `No published opening matches ${label} at the moment. With a speculative application, we could contact you if a position opens up.`,
    found: (count, label) =>
      `${count === 1 ? "Here is the published opening" : "Here are some published openings"} ${label}.`,
    seeOnPage: "View on the job openings page",
    article: "This blog article should help you.",
    blog: "The blog brings together articles and practical guides.",
    readBlog: en.home.readBlog,
  },
};
