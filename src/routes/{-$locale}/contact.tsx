import { createFileRoute } from "@tanstack/react-router";

import { PageBand } from "@/components/common/PageBand";
import { AppLink } from "@/components/common/AppLink";
import { ProfileForm } from "@/components/forms/forms";
import { mapsProfileUrl, mapUrlIn, whatsappUrl } from "@/config/site";
import { getJob } from "@/data/jobs";
import { areas } from "@/data/services";
import { oneOf, profileIds, serviceIds, type ProfileId, type ServiceId } from "@/lib/forms";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { searchString } from "@/lib/text";
import { cn } from "@/lib/utils";

type ContactSearch = {
  profil?: ProfileId;
  service?: ServiceId;
  accompagnement?: string;
  offre?: string;
};

export const Route = createFileRoute("/{-$locale}/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const profil = oneOf(search["profil"], profileIds);
    const service = oneOf(search["service"], serviceIds);
    const accompagnement = oneOf(
      search["accompagnement"],
      areas.coaching.offers.map(({ id }) => id),
    );
    const offre = searchString(search["offre"]);
    return {
      ...(profil && { profil }),
      ...(service && { service }),
      ...(accompagnement && { accompagnement }),
      ...(offre && getJob(offre, "fr") && { offre }),
    };
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/contact", ...contentIn[locale].t.contact.seo });
  },
  component: Contact,
});

function Contact() {
  const { profil = "entreprise", service, accompagnement, offre } = Route.useSearch();
  const { locale, t, site } = useContent();
  const text = t.contact;
  return (
    <>
      <PageBand title={text.title} text={text.intro} />
      <section className="wrap" aria-label={text.request}>
        <nav aria-label={text.profile} className="pt-6">
          <ul className="grid grid-cols-2 border-b border-night/20 md:flex">
            {profileIds.map((id) => {
              const current = id === profil;
              return (
                <li key={id}>
                  <AppLink
                    href={`/contact?profil=${id}`}
                    replace
                    resetScroll={false}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "relative flex min-h-14 items-center pr-4 font-serif text-lg sm:text-xl md:px-7 md:first:pl-0",
                      current ? "text-night" : "text-muted-foreground hover:text-night",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mr-3 h-5 w-[5px] origin-bottom rounded-full bg-brand transition-transform duration-300",
                        current ? "scale-y-100" : "scale-y-0",
                      )}
                    />
                    {text.profiles[id]}
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>

      <div className="wrap grid gap-x-20 gap-y-16 pb-24 pt-10 md:pt-14 lg:grid-cols-[1.55fr_1fr]">
        <section aria-labelledby="formulaire">
          <h2 id="formulaire" className="title-md mb-8">
            {text.titles[profil]}
          </h2>
          <ProfileForm
            profile={profil}
            service={service}
            programme={accompagnement}
            offer={offre}
          />
        </section>

        <aside aria-label={text.details} className="space-y-9 lg:border-l lg:border-mist lg:pl-12">
          {[site.contacts.companies, site.contacts.people].map((contact) => (
            <div key={contact.email}>
              <h2 className="title-sm">{contact.label}</h2>
              <p className="mt-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-link inline-block py-1.5 text-lg font-medium"
                >
                  {contact.email}
                </a>
                <br />
                <a
                  href={`tel:${contact.tel}`}
                  className="text-link inline-block py-1.5 text-lg font-medium"
                >
                  {contact.phone}
                </a>
              </p>
            </div>
          ))}
          <p>
            <AppLink
              href={whatsappUrl(t.whatsapp.default)}
              className="text-link inline-block py-1.5 font-semibold"
            >
              {t.whatsapp.write}
            </AppLink>
          </p>
          <div>
            <h2 className="title-sm">{t.common.hours}</h2>
            <dl className="mt-3">
              {site.hours.map(({ days, time }) => (
                <div key={days} className="flex justify-between gap-4 border-t border-mist py-2.5">
                  <dt>{days}</dt>
                  <dd className="font-medium">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="title-sm">{t.common.address}</h2>
            <address className="mt-2 not-italic text-muted-foreground">
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}, {site.address.country}
            </address>
            <p className="mt-2">
              <AppLink
                href={mapsProfileUrl}
                className="text-link inline-block py-1.5 font-semibold"
              >
                {t.common.viewOnMaps}
              </AppLink>
            </p>
          </div>
        </aside>
      </div>

      <section id="plan" aria-label={text.map}>
        <iframe
          src={mapUrlIn[locale]}
          title={text.mapTitle}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="block h-[26rem] w-full border-0 bg-mist"
        />
      </section>
    </>
  );
}
