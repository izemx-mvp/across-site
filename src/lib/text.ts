import type { Locale } from "@/i18n/locale";

/** Lower case, without accents or punctuation, for tolerant comparisons. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** True when every word of the query appears in the text. */
export function matchesQuery(text: string, query: string): boolean {
  const haystack = normalize(text);
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}

const MONTHS: Record<Locale, string[]> = {
  fr: [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

/** Formats an ISO date without Intl, so server and browser always agree. */
export function formatDate(iso: string, locale: Locale): string {
  const [year = "", month = "1", day = "1"] = iso.split("-");
  const n = Number(day);
  return `${n === 1 && locale === "fr" ? "1er" : n} ${MONTHS[locale][Number(month) - 1] ?? ""} ${year}`;
}

/** 2000 becomes "2 000" in French, with a non-breaking space, and "2,000" in English. */
export function formatNumber(value: number, locale: Locale): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, locale === "en" ? "," : "\u00a0");
}

/** Reads a search param as a short string, whatever the router parsed it to. */
export function searchString(value: unknown): string | undefined {
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  return String(value).slice(0, 80) || undefined;
}
