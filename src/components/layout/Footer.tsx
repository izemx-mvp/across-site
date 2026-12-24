import { Logo } from "@/components/brand/Logo";
import { AppLink } from "@/components/common/AppLink";
import { mapsProfileUrl } from "@/config/site";
import { useContent } from "@/i18n";

import { LanguageSwitch } from "./LanguageSwitch";

const item =
  "inline-flex min-h-9 items-center text-mist hover:text-white hover:underline underline-offset-4";

export function Footer() {
  const { t, site, navigation, areaList } = useContent();
  const rest = navigation.filter(({ href }) => !areaList.some((area) => area.path === href));
  return (
    <footer className="on-dark border-t border-white/10 bg-night text-white">
      <div className="wrap pb-28 pt-16 md:pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.75fr_0.85fr_2fr]">
          <div>
            <Logo className="h-12" />
            <p className="mt-6 max-w-xs text-mist">{t.footer.about(site.founded)}</p>
          </div>
          <nav aria-label={t.footer.areas}>
            <ul className="space-y-1">
              {areaList.map((area) => (
                <li key={area.id}>
                  <AppLink
                    href={area.path}
                    className="inline-flex min-h-11 items-center font-serif text-2xl underline-offset-4 hover:underline"
                  >
                    {area.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.footer.nav}>
            <ul>
              {rest.map(({ label, href }) => (
                <li key={href}>
                  <AppLink href={href} className={item}>
                    {label}
                  </AppLink>
                </li>
              ))}
              <li>
                <AppLink href="/rendez-vous" className={item}>
                  {t.common.book}
                </AppLink>
              </li>
            </ul>
          </nav>
          <div className="grid gap-8 sm:grid-cols-2">
            {[site.contacts.companies, site.contacts.people].map((contact) => (
              <div key={contact.email}>
                <p className="font-semibold">{contact.label}</p>
                <a href={`mailto:${contact.email}`} className={item}>
                  {contact.email}
                </a>
                <br />
                <a href={`tel:${contact.tel}`} className={item}>
                  {contact.phone}
                </a>
              </div>
            ))}
            <address className="not-italic text-mist">
              <span className="font-semibold text-white">{t.common.address}</span>
              <br />
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
              <br />
              <AppLink href={mapsProfileUrl} className={item}>
                {t.common.viewOnMaps}
              </AppLink>
            </address>
            <dl className="text-mist">
              <dt className="font-semibold text-white">{t.common.hours}</dt>
              {site.hours.map(({ days, time }) => (
                <dd key={days}>
                  {days}
                  {t.common.hoursColon} <span className="whitespace-nowrap">{time}</span>
                </dd>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-[0.95rem] md:flex-row md:items-center md:justify-between">
          <p className="text-mist">
            © {new Date().getFullYear()} {site.name}
          </p>
          <ul className="flex flex-wrap gap-x-7">
            {[
              { label: t.footer.legal, href: "/mentions-legales" },
              { label: t.footer.privacy, href: "/politique-de-confidentialite" },
              { label: "LinkedIn", href: site.social.linkedin },
              { label: "Facebook", href: site.social.facebook },
            ].map(({ label, href }) => (
              <li key={href}>
                <AppLink href={href} className={item}>
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
          <LanguageSwitch className="-ml-2 md:-mr-2 md:ml-0" />
        </div>
      </div>
    </footer>
  );
}
