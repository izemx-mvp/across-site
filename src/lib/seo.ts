import { site } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/locale";

/**
 * Title, description and Open Graph text of a route. With `path`, the French address of the page,
 * it also links the two language versions together.
 */
export function pageHead({
  locale,
  path,
  title,
  description,
  type = "website",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  type?: "website" | "article";
}) {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const address = (language: Locale) => `${site.url}${localizePath(path ?? "/", language)}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: path
      ? [
          { rel: "canonical", href: address(locale) },
          { rel: "alternate", hrefLang: "fr", href: address("fr") },
          { rel: "alternate", hrefLang: "en", href: address("en") },
          { rel: "alternate", hrefLang: "x-default", href: address("fr") },
        ]
      : [],
  };
}
