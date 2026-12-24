import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import instrumentSans from "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url";
import youngSerif from "@fontsource/young-serif/files/young-serif-latin-400-normal.woff2?url";

import { Bars } from "@/components/brand/Bars";
import { buttonClass } from "@/components/common/button-class";
import { NotFound } from "@/components/layout/NotFound";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { site, siteIn } from "@/config/site";
import { localeOf, localizePath, useContent, useLocale, type Locale } from "@/i18n";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { locale, t } = useContent();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="on-dark flex min-h-screen items-center bg-night text-white">
      <div className="wrap py-20">
        <Bars className="size-16" />
        <h1 className="title-lg mt-8 max-w-[16ch]">{t.error.title}</h1>
        <p className="lede mt-5 text-mist">{t.error.text}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={buttonClass({ variant: "gold" })}
          >
            {t.error.retry}
          </button>
          <a href={localizePath("/", locale)} className={buttonClass({ variant: "outlineDark" })}>
            {t.notFound.home}
          </a>
        </div>
      </div>
    </main>
  );
}

const organization = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  foundingDate: String(site.founded),
  founder: { "@type": "Person", name: site.founder.name },
  description: siteIn[locale].summary,
  email: site.contacts.companies.email,
  telephone: site.contacts.companies.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street.replace(/\u2011/g, "-"),
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressCountry: "MA",
  },
  sameAs: [site.social.linkedin, site.social.facebook],
});

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => ({ locale: localeOf(location.pathname) }),
  head: ({ match: { context } }) => ({
    // Each route sets its own title and description. No og:image here: every page without its own
    // would inherit it.
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, interactive-widget=resizes-content",
      },
      { title: site.name },
      { name: "description", content: siteIn[context.locale].summary },
      { name: "author", content: site.name },
      { name: "theme-color", content: "#0B1B33" },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: context.locale === "en" ? "en_GB" : "fr_MA" },
      {
        property: "og:locale:alternate",
        content: context.locale === "en" ? "fr_MA" : "en_GB",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organization(context.locale)) },
    ],
    links: [
      ...[youngSerif, instrumentSans].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const locale = useLocale();
  return (
    <html lang={locale}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    </QueryClientProvider>
  );
}
