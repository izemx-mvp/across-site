import { createFileRoute } from "@tanstack/react-router";

import { Bars } from "@/components/brand/Bars";
import { Closing } from "@/components/common/Closing";
import { FounderPortrait } from "@/components/common/FounderPortrait";
import { PartnerWall } from "@/components/common/PartnerWall";
import { Photo } from "@/components/common/Photo";
import { Timeline } from "@/components/common/Timeline";
import { partnerGroupsIn, partnersIn } from "@/data/partners";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/le-cabinet")({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/le-cabinet", ...contentIn[locale].t.firm.seo });
  },
  component: Firm,
});

function Firm() {
  const { locale, t, site, values, founderMessage } = useContent();
  return (
    <>
      <section className="on-dark relative isolate flex min-h-[38rem] items-end overflow-hidden bg-night text-white md:min-h-[min(56rem,100svh)]">
        <Photo name="page-cabinet" priority className="absolute! inset-0 -z-20" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(11_27_51/0.88)_0%,rgb(11_27_51/0.6)_38%,transparent_72%)] max-md:bg-night/65"
        />
        <div className="wrap pb-14 pt-32 md:pb-20">
          <h1 className="title-2xl max-w-[9ch]">{t.firm.title}</h1>
          <p className="lede mt-7">{t.firm.intro}</p>
        </div>
      </section>

      <section
        id="fondateur"
        aria-labelledby="mot-du-fondateur"
        className="on-dark bg-[#070708] bg-[radial-gradient(70rem_60rem_at_100%_30%,rgb(30_67_119/0.75),transparent_70%)] text-white"
      >
        <div className="wrap grid gap-x-20 gap-y-10 py-20 lg:grid-cols-[minmax(0,540px)_1fr] lg:py-32">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FounderPortrait className="max-w-[540px]" />
          </div>
          <div>
            <h2 id="mot-du-fondateur" className="title-lg">
              {t.firm.founder}
            </h2>
            <blockquote className="mt-9 max-w-[42rem] space-y-6 text-lg leading-relaxed text-mist md:text-xl md:leading-relaxed">
              {founderMessage.map((paragraph, index) => (
                <p key={paragraph}>
                  {index === 0 && t.common.openQuote}
                  {paragraph}
                  {index === founderMessage.length - 1 && t.common.closeQuote}
                </p>
              ))}
            </blockquote>
            <p className="mt-10 font-serif text-[clamp(2rem,3vw,2.9rem)] leading-tight text-gold">
              {site.founder.name}
            </p>
            <p className="mt-1 text-mist">{site.founder.role}</p>
          </div>
        </div>
      </section>

      <Timeline />

      <section className="section-y bg-gold" aria-labelledby="valeurs">
        <div className="wrap">
          <h2 id="valeurs" className="text-xl font-semibold">
            {t.firm.values}
          </h2>
          <dl className="mt-8">
            {values.map(({ name, text }) => (
              <div
                key={name}
                className="grid items-baseline gap-x-16 gap-y-3 border-t border-night/40 py-7 md:grid-cols-[1.25fr_1fr] md:py-9"
              >
                <dt className="font-serif text-[clamp(2.9rem,8.4vw,7.75rem)] leading-none tracking-[-0.025em]">
                  {name}
                </dt>
                <dd className="max-w-md text-lg">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="overflow-hidden bg-mist" aria-labelledby="equipe">
        <div className="wrap grid gap-x-20 gap-y-12 pt-[clamp(4rem,8vw,7rem)] lg:grid-cols-[1.1fr_1fr]">
          <div className="lg:pb-[clamp(4rem,8vw,7rem)]">
            <h2 id="equipe" className="title-lg">
              {t.firm.teamTitle}
            </h2>
            <p className="lede mt-7">{t.firm.teamText}</p>
            <p className="lede mt-5">{t.firm.teamPromise}</p>
          </div>
          {/* Ten bars, one for each consultant */}
          <div
            aria-hidden="true"
            className="flex h-64 items-end justify-between gap-2 self-end lg:h-[32rem]"
          >
            {Array.from({ length: site.figures.consultants }, (_, index) => (
              <span
                key={index}
                className={
                  index === 9
                    ? "stand-up flex-1 rounded-t-full bg-gold"
                    : "stand-up flex-1 rounded-t-full bg-brand"
                }
                style={{ height: `${34 + index * 7.3}%`, opacity: 0.35 + index * 0.072 }}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="references" className="section-y" aria-labelledby="references-titre">
        <div className="wrap">
          <div className="flex items-end gap-5">
            <Bars className="size-14 text-deep" />
            <h2 id="references-titre" className="title-lg">
              {t.firm.references}
            </h2>
          </div>
          <div className="mt-12">
            {partnerGroupsIn(locale).map(({ id, title }) => (
              <div
                key={id}
                className="grid gap-x-12 gap-y-4 border-t border-night/20 py-9 lg:grid-cols-[1fr_3fr]"
              >
                <h3 className="title-sm lg:pt-5">{title}</h3>
                <PartnerWall
                  partners={partnersIn(id)}
                  className="grid-cols-2 sm:grid-cols-3 xl:grid-cols-5"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closing title={t.firm.closing} />
    </>
  );
}
