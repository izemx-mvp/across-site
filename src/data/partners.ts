import type { Locale } from "@/i18n/locale";

export type PartnerGroup = "entreprises" | "ecoles" | "institutions";
/** `file` is the base name expected in src/assets/partners. */
export type Partner = { name: string; file: string; group: PartnerGroup };

export const partners: Partner[] = [
  { name: "OCP", file: "ocp", group: "entreprises" },
  { name: "ONCF", file: "oncf", group: "entreprises" },
  { name: "JESA", file: "jesa", group: "entreprises" },
  { name: "SPIE", file: "spie", group: "entreprises" },
  { name: "Schneider", file: "schneider", group: "entreprises" },
  { name: "TAQA Morocco", file: "taqa", group: "entreprises" },
  { name: "SOMED", file: "somed", group: "entreprises" },
  { name: "Mr.Clim", file: "mr_clim", group: "entreprises" },
  { name: "Forasol Maroc", file: "forasol", group: "entreprises" },
  { name: "Delta Hygiene", file: "delta_hygiene", group: "entreprises" },
  { name: "Maghreb Accessoires", file: "maghreb-accessoires", group: "entreprises" },
  { name: "IGATE", file: "igate-international", group: "entreprises" },
  { name: "GIDNA", file: "gidna", group: "entreprises" },
  { name: "Le Matin.ma", file: "le-matin", group: "entreprises" },
  { name: "ISCAE", file: "iscae", group: "ecoles" },
  { name: "ENCG Casablanca", file: "encg-casablanca", group: "ecoles" },
  { name: "ENCG Settat", file: "encg-settat", group: "ecoles" },
  { name: "EMSI", file: "emsi", group: "ecoles" },
  { name: "EMI", file: "emi", group: "ecoles" },
  { name: "EHTP", file: "ehtp", group: "ecoles" },
  { name: "IFMBTP", file: "ifmbtp", group: "ecoles" },
  { name: "EMFMBTP", file: "emfmbtp", group: "ecoles" },
  {
    name: "Ministère de la Culture et de la Communication",
    file: "ministere-culture-communication",
    group: "institutions",
  },
  { name: "FONSIS", file: "fonsis", group: "institutions" },
  { name: "ANPEJ", file: "anpej", group: "institutions" },
];

const groups: { id: PartnerGroup; title: string; en: string }[] = [
  { id: "entreprises", title: "Entreprises", en: "Companies" },
  { id: "ecoles", title: "Écoles et formation", en: "Schools and training" },
  { id: "institutions", title: "Institutions", en: "Institutions" },
];

export const partnerGroupsIn = (locale: Locale) =>
  groups.map(({ id, title, en }) => ({ id, title: locale === "en" ? en : title }));

export const partnersIn = (group: PartnerGroup) => partners.filter((p) => p.group === group);
export const featuredPartners = partners.slice(0, 8);
