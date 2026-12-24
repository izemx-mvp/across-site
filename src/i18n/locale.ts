/* The address decides the language: French at the root, English under /en. */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const localeOf = (pathname: string): Locale =>
  /^\/en(?=\/|$)/.test(pathname) ? "en" : "fr";

/** The optional first segment of a route, as the router gives it. */
export const localeFromParam = (value: string | undefined): Locale =>
  value === "en" ? "en" : "fr";

/** "/en/coaching" and "/coaching" are the same page: "/coaching". */
export const stripLocale = (pathname: string): string =>
  pathname.replace(/^\/en(?=\/|$)/, "") || "/";

export const localizePath = (path: string, locale: Locale): string =>
  locale === "fr" ? path : path === "/" ? "/en" : `/en${path}`;
