import { createFileRoute } from "@tanstack/react-router";

import {
  AreaHero,
  Audience,
  Faq,
  HeroActions,
  Method,
  RequestSection,
} from "@/components/area/parts";
import { AppLink } from "@/components/common/AppLink";
import { Testimonials } from "@/components/common/Testimonials";
import { CompanyForm } from "@/components/forms/forms";
import { oneOf, serviceIds, type ServiceId } from "@/lib/forms";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$locale}/conseil")({
  validateSearch: (search: Record<string, unknown>): { service?: ServiceId } => {
    const service = oneOf(search["service"], serviceIds);
    return service ? { service } : {};
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/conseil", ...contentIn[locale].t.consulting.seo });
  },
  component: Consulting,
});

function Consulting() {
  const { service = "conseil-rh" } = Route.useSearch();
  const { t, areas, interventionFields, testimonials } = useContent();
  const area = areas.conseil;
  const text = t.consulting;
  return (
    <>
      <AreaHero area={area}>
        <HeroActions
          primary={{ label: area.action.label, href: "/conseil#demande" }}
          secondary={{ label: t.common.book, href: "/rendez-vous?sujet=conseil" }}
        />
      </AreaHero>

      <Audience area={area} />

      {/* Offers: three columns that rise like the bars of the logo */}
      <section
        className="overflow-hidden bg-white pt-[clamp(4.5rem,10vw,9rem)]"
        aria-labelledby="offres-titre"
      >
        <div className="wrap">
          <h2 id="offres-titre" className="title-lg max-w-[18ch]">
            {text.offers}
          </h2>
          <div className="mt-14 grid gap-x-6 gap-y-8 lg:mt-0 lg:grid-cols-3 lg:items-end">
            {area.offers.map((offer, index) => (
              <article
                key={offer.id}
                id={offer.id}
                className={cn(
                  "column flex flex-col justify-end px-8 pb-10 pt-36 md:max-lg:pt-10 md:max-lg:[clip-path:inset(0_round_0.75rem)] lg:px-10 lg:pt-44",
                  [
                    "bg-mist lg:min-h-[38rem]",
                    "bg-soft lg:min-h-[42rem]",
                    "on-dark plane-blue text-white lg:min-h-[46rem]",
                  ][index],
                )}
              >
                <h3 className="title-md">{offer.title}</h3>
                <p className="mt-4">{offer.summary}</p>
                <ul className="mt-6 border-t border-current/25">
                  {offer.details?.map((detail) => (
                    <li key={detail} className="border-b border-current/25 py-3 font-medium">
                      {detail}
                    </li>
                  ))}
                </ul>
                <AppLink
                  href={`/conseil?service=${offer.id}#demande`}
                  className="text-link mt-4 self-start py-2 font-semibold"
                >
                  {text.describe}
                </AppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-tint" aria-labelledby="domaines">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="domaines" className="title-lg">
            {text.fields}
          </h2>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {interventionFields.map((field) => (
              <li key={field} className="title-md border-t border-night/20 pb-9 pt-5">
                {field}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Method area={area} title={text.method} />
      <Testimonials
        items={[testimonials.aserrar, testimonials.essebbar]}
        title={t.testimonials.several}
      />
      <Faq area={area} />

      <RequestSection area={area} title={text.requestTitle} text={text.requestText}>
        <CompanyForm key={service} service={service} />
      </RequestSection>
    </>
  );
}
