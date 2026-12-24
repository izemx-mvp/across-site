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
import { CoachingForm } from "@/components/forms/forms";
import { areas } from "@/data/services";
import { oneOf } from "@/lib/forms";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

const programmes = areas.coaching.offers.map((offer) => offer.id);

export const Route = createFileRoute("/{-$locale}/coaching")({
  validateSearch: (search: Record<string, unknown>): { accompagnement?: string } => {
    const accompagnement = oneOf(search["accompagnement"], programmes);
    return accompagnement ? { accompagnement } : {};
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/coaching", ...contentIn[locale].t.coaching.seo });
  },
  component: Coaching,
});

function Coaching() {
  const { accompagnement } = Route.useSearch();
  const { t, areas: current, testimonials } = useContent();
  const area = current.coaching;
  const text = t.coaching;
  return (
    <>
      <AreaHero area={area}>
        <HeroActions
          onGold
          primary={{ label: area.action.label, href: "/coaching#demande" }}
          secondary={{ label: t.common.book, href: "/rendez-vous?sujet=coaching" }}
        />
      </AreaHero>

      <section className="on-dark bg-night text-white" aria-label={text.story}>
        <div className="wrap grid items-center gap-x-16 gap-y-4 py-14 md:grid-cols-[auto_1fr] md:py-20">
          <p className="font-serif text-[clamp(5rem,15vw,14rem)] leading-[0.85] tracking-[-0.05em] text-gold">
            2011
          </p>
          <p className="title-md max-w-[30ch]">{text.storyText}</p>
        </div>
      </section>

      <Audience area={area} />

      {/* Programmes: four long entries, read like chapters */}
      <section className="section-y bg-tint" aria-labelledby="programmes">
        <div className="wrap">
          <h2 id="programmes" className="title-lg">
            {text.programmes}
          </h2>
          <div className="mt-12">
            {area.offers.map((offer) => (
              <article
                key={offer.id}
                id={offer.id}
                className="grid gap-x-16 gap-y-8 border-t border-night/25 py-12 lg:grid-cols-[1fr_1.7fr] lg:py-16"
              >
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <h3 className="title-md">{offer.title}</h3>
                  <p className="mt-4 max-w-md text-muted-foreground">{offer.summary}</p>
                  <AppLink
                    href={`/coaching?accompagnement=${offer.id}#demande`}
                    className="text-link mt-4 inline-block py-2 font-semibold"
                  >
                    {text.request}
                  </AppLink>
                </div>
                <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <h4 className="font-semibold">{t.area.audience}</h4>
                    <p className="mt-2 max-w-[42rem] text-lg">{offer.audience}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">{text.objectives}</h4>
                    <ul className="mt-3 space-y-2.5">
                      {offer.objectives?.map((objective) => (
                        <li key={objective} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-4 w-[5px] shrink-0 rounded-full bg-gold"
                          />
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold">{text.process}</h4>
                    <p className="mt-2 text-muted-foreground">{offer.process}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Method area={area} title={text.method} />
      <Testimonials items={[testimonials.haddad]} title={t.testimonials.one} />
      <Faq area={area} />

      <RequestSection area={area} title={text.requestTitle} text={text.requestText}>
        <CoachingForm key={accompagnement ?? "coaching"} programme={accompagnement} />
      </RequestSection>
    </>
  );
}
