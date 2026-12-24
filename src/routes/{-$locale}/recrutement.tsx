import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { AreaHero, Audience, Faq, Method, RequestSection } from "@/components/area/parts";
import { AppLink } from "@/components/common/AppLink";
import { CountUp } from "@/components/common/CountUp";
import { JobRow } from "@/components/common/JobRow";
import { CompanyForm } from "@/components/forms/forms";
import { featuredJobs } from "@/data/jobs";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/recrutement")({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/recrutement", ...contentIn[locale].t.recruitment.seo });
  },
  component: Recruitment,
});

function Recruitment() {
  const { locale, t, site, areas } = useContent();
  const area = areas.recrutement;
  const text = t.recruitment;
  const entries = [
    { ...text.hiring, href: "/recrutement#demande" },
    { ...text.applying, href: "/offres" },
  ];
  const [executives, technical, btp, industry] = area.offers;
  return (
    <>
      <AreaHero area={area}>
        <ul className="grid max-w-3xl border-t border-white/40 sm:grid-cols-2 sm:gap-x-10">
          {entries.map(({ title, text, href }) => (
            <li key={href} className="border-b border-white/40">
              <AppLink href={href} className="group flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="title-sm block underline-offset-4 group-hover:underline">
                    {title}
                  </span>
                  <span>{text}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 shrink-0 text-gold transition-transform group-hover:translate-x-1"
                />
              </AppLink>
            </li>
          ))}
        </ul>
      </AreaHero>

      <Audience area={area} />

      {/* Offers: the BTP specialty stands in the middle of the others, larger */}
      <section className="section-y bg-tint" aria-labelledby="offres-titre">
        <div className="wrap">
          <h2 id="offres-titre" className="title-lg max-w-[20ch]">
            {text.offers}
          </h2>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {[executives, technical].map(
              (offer) =>
                offer && (
                  <div key={offer.id} id={offer.id} className="border-t border-night/25 pt-6">
                    <h3 className="title-md">{offer.title}</h3>
                    <p className="mt-4 max-w-lg text-muted-foreground">{offer.summary}</p>
                  </div>
                ),
            )}
          </div>
          {btp && (
            <div
              id={btp.id}
              className="on-dark my-14 grid gap-10 rounded-xl plane-blue px-6 py-10 text-white md:grid-cols-[1.2fr_1fr] md:px-12 md:py-14"
            >
              <div>
                <h3 className="title-lg">{btp.title}</h3>
                <p className="mt-5 max-w-lg text-lg">{btp.summary}</p>
              </div>
              <ul className="self-end border-t border-white/30">
                {btp.details?.map((detail) => (
                  <li key={detail} className="title-sm border-b border-white/30 py-3.5">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {industry && (
            <div
              id={industry.id}
              className="grid gap-x-16 gap-y-4 border-t border-night/25 pt-6 md:grid-cols-2"
            >
              <h3 className="title-md">{industry.title}</h3>
              <p className="max-w-lg text-muted-foreground">{industry.summary}</p>
            </div>
          )}
        </div>
      </section>

      <Method area={area} title={text.method} />

      <section className="section-y" aria-labelledby="apercu-offres">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <p className="font-serif">
            <span className="block text-[clamp(4rem,9vw,7.5rem)] leading-[0.9] tracking-[-0.04em] text-brand">
              <CountUp value={site.figures.hires} />+
            </span>
            <span className="title-sm mt-7 block">{text.placements(site.founded)}</span>
          </p>
          <div>
            <h2 id="apercu-offres" className="title-md">
              {text.published}
            </h2>
            <ul className="mt-6 border-t border-night/20">
              {featuredJobs(locale).map((job) => (
                <JobRow key={job.slug} job={job} compact />
              ))}
            </ul>
            <AppLink href="/offres" className="text-link mt-6 inline-block py-2 font-semibold">
              {t.common.seeAllJobs}
            </AppLink>
          </div>
        </div>
      </section>

      <Faq area={area} />

      <RequestSection area={area} title={text.requestTitle} text={text.requestText}>
        <CompanyForm service="recrutement" />
      </RequestSection>
    </>
  );
}
