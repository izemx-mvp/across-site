import { Link, type LinkProps } from "@tanstack/react-router";
import type { ComponentPropsWithoutRef } from "react";

import { localizePath, useContent } from "@/i18n";

type AppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  replace?: boolean;
  resetScroll?: boolean;
};

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/**
 * One link for the whole site. Internal addresses are written as plain strings in the data files
 * ("/contact?profil=coaching#demande") and handed to the router, in the language of the page; the
 * rest are regular anchors.
 */
export function AppLink({ href, children, replace, resetScroll, ...props }: AppLinkProps) {
  const { locale, t } = useContent();
  if (isExternal(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
        {children}
        {web && <span className="sr-only"> {t.common.newTab}</span>}
      </a>
    );
  }
  const url = new URL(href, "http://site.local");
  const linkProps = {
    ...props,
    to: localizePath(url.pathname, locale),
    // "/en" is the start of every English address: only the home page itself is current.
    activeOptions: { exact: url.pathname === "/" },
    search: Object.fromEntries(url.searchParams),
    ...(url.hash ? { hash: url.hash.slice(1) } : {}),
    ...(replace === undefined ? {} : { replace }),
    ...(resetScroll === undefined ? {} : { resetScroll }),
  } as unknown as LinkProps;
  return <Link {...linkProps}>{children}</Link>;
}
