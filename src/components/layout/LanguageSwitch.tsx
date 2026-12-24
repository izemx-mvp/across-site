import { Link, type LinkProps } from "@tanstack/react-router";

import { locales, localizePath, useContent, useSitePath } from "@/i18n";
import { cn } from "@/lib/utils";

const names = { fr: "Français", en: "English" };

/** "FR | EN": the same page, with its filters and its anchor, in the other language. */
export function LanguageSwitch({
  className,
  onSelect,
}: {
  className?: string;
  onSelect?: () => void;
}) {
  const { locale: current, t } = useContent();
  const path = useSitePath();
  return (
    <nav aria-label={t.language.label} className={className}>
      <ul className="flex items-center text-[0.97rem]">
        {locales.map((locale, index) => {
          const link = {
            to: localizePath(path, locale),
            search: true,
            hash: true,
            resetScroll: false,
            hashScrollIntoView: false,
            activeOptions: { exact: true },
          } as unknown as LinkProps;
          return (
            <li key={locale} className="flex items-center">
              {index > 0 && (
                <span aria-hidden="true" className="opacity-50">
                  |
                </span>
              )}
              <Link
                {...link}
                onClick={onSelect}
                lang={locale}
                hrefLang={locale}
                className={cn(
                  "inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline",
                  locale === current ? "font-semibold" : "opacity-80 hover:opacity-100",
                )}
              >
                {locale.toUpperCase()}
                <span className="sr-only"> {names[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
