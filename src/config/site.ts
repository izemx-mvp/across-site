import type { Locale } from "@/i18n/locale";

/** Facts and French texts. The English version below only replaces the texts. */
export const site = {
  name: "ACROSS SERVICES",
  shortName: "ACROSS",
  url: "https://across.ma",
  founded: 2011,
  founder: { name: "Dr. Hassan Matai", role: "Fondateur et Directeur Général" },
  summary:
    "Recrutement, coaching et conseil. Depuis 2011, ACROSS accompagne les entreprises et les professionnels au Maroc et en Afrique.",
  figures: { hires: 2000, consultants: 10 },
  coverage: "Maroc, Afrique centrale et Afrique de l’Ouest",
  address: {
    street: "Lot Lina N° 274 Q\u2011I, Sidi Maarouf",
    postalCode: "20280",
    city: "Casablanca",
    country: "Maroc",
  },
  contacts: {
    companies: {
      label: "Entreprises",
      email: "contact@across.ma",
      phone: "+212 5 22 58 35 20",
      tel: "+212522583520",
    },
    people: {
      label: "Candidatures et coaching",
      email: "rh@across.ma",
      phone: "+212 6 60 29 17 29",
      tel: "+212660291729",
    },
  },
  whatsapp: "212660291729",
  hours: [
    { days: "Lundi à vendredi", time: "9h00-17h00" },
    { days: "Samedi", time: "9h00-13h00" },
    { days: "Dimanche", time: "Fermé" },
  ],
  /** Opening hours by weekday (0 is Sunday), used to propose appointment slots. */
  openingByDay: {
    1: [9, 17],
    2: [9, 17],
    3: [9, 17],
    4: [9, 17],
    5: [9, 17],
    6: [9, 13],
  } as Record<number, readonly [number, number] | undefined>,
  social: {
    linkedin: "https://www.linkedin.com/company/across-academy",
    facebook: "https://www.facebook.com/share/17K3oy1x9k",
  },
};

export type Site = typeof site;

const siteEn: Site = {
  ...site,
  founder: { ...site.founder, role: "Founder and Managing Director" },
  summary:
    "Recruitment, coaching and consulting. Since 2011, ACROSS has supported companies and professionals in Morocco and across Africa.",
  coverage: "Morocco, Central Africa and West Africa",
  address: { ...site.address, country: "Morocco" },
  contacts: {
    companies: { ...site.contacts.companies, label: "Companies" },
    people: { ...site.contacts.people, label: "Applications and coaching" },
  },
  hours: [
    { days: "Monday to Friday", time: "9am–5pm" },
    { days: "Saturday", time: "9am–1pm" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const siteIn: Record<Locale, Site> = { fr: site, en: siteEn };

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

export const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.337321291167!2d-7.6475827!3d33.5186144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda62d2933dfc4e9%3A0x98f48fb47e819f98!2sAcross%20Academy!5e0!3m2!1sfr!2sma!4v1798116752254!5m2!1sfr!2sma";

export const mapsProfileUrl = "https://maps.app.goo.gl/jNBBZFuX97xuAak76";

/** The same map, with Google's own labels in the language of the page. */
export const mapUrlIn: Record<Locale, string> = {
  fr: mapUrl,
  en: mapUrl.replaceAll("!1sfr", "!1sen"),
};

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

const navigation = [
  { label: "Le Cabinet", href: "/le-cabinet" },
  { label: "Recrutement", href: "/recrutement" },
  { label: "Coaching", href: "/coaching" },
  { label: "Conseil", href: "/conseil" },
  { label: "Offres d’emploi", href: "/offres" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const english: Record<string, string> = {
  "/le-cabinet": "The Firm",
  "/recrutement": "Recruitment",
  "/conseil": "Consulting",
  "/offres": "Job openings",
};

export const navigationIn: Record<Locale, { label: string; href: string }[]> = {
  fr: navigation,
  en: navigation.map(({ label, href }) => ({ label: english[href] ?? label, href })),
};
