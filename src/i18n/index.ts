import { useRouterState } from "@tanstack/react-router";

import { navigationIn, siteIn } from "@/config/site";
import { servicesIn } from "@/data/services";
import { wordsIn } from "@/data/testimonials";

import { en } from "./en";
import { fr, type UiText } from "./fr";
import { localeOf, stripLocale, type Locale } from "./locale";

export type { UiText } from "./fr";
export * from "./locale";

const textIn: Record<Locale, UiText> = { fr, en };

const write = (locale: Locale) => ({
  locale,
  t: textIn[locale],
  site: siteIn[locale],
  navigation: navigationIn[locale],
  ...servicesIn[locale],
  ...wordsIn[locale],
});

/** All the shared texts of the site in one language. Offers and articles have their own files. */
export const contentIn: Record<Locale, ReturnType<typeof write>> = {
  fr: write("fr"),
  en: write("en"),
};

/** One value per language, built once. */
export const perLocale = <T>(make: (t: UiText) => T): Record<Locale, T> => ({
  fr: make(fr),
  en: make(en),
});

export const useLocale = (): Locale =>
  useRouterState({ select: (state) => localeOf(state.location.pathname) });

export const useContent = () => contentIn[useLocale()];

/** The address without its language, to recognise a page. */
export const useSitePath = (): string =>
  useRouterState({ select: (state) => stripLocale(state.location.pathname) });
