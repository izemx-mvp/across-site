import { AppLink } from "@/components/common/AppLink";
import { CountUp } from "@/components/common/CountUp";
import { PartnerWall } from "@/components/common/PartnerWall";
import { featuredPartners } from "@/data/partners";
import { useContent } from "@/i18n";

export function Proof() {
  const { t, site } = useContent();
  return (
    <section className="section-y bg-white" aria-labelledby="preuves">
      <div className="wrap">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[auto_1fr]">
          <h2 id="preuves" className="flex flex-wrap items-end gap-x-6 gap-y-2 font-serif">
            <span className="whitespace-nowrap text-[clamp(3.75rem,7.4vw,7rem)] leading-[0.9] tracking-[-0.045em] text-brand">
              <CountUp value={site.figures.hires} />+
            </span>
            <span className="title-md pb-[0.15em]">
              {t.home.placements[0]} <br className="max-sm:hidden" />
              {t.home.placements[1]}
            </span>
          </h2>
          <ul className="flex flex-wrap gap-x-9 gap-y-3 text-lg lg:justify-end lg:pb-2">
            {[t.home.since(site.founded), t.home.team(site.figures.consultants), site.coverage].map(
              (fact) => (
                <li key={fact} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-6 w-1.5 shrink-0 rounded-full bg-gold" />
                  {fact}
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <h3 className="title-md">{t.home.trust}</h3>
          <AppLink href="/le-cabinet#references" className="text-link py-2 font-semibold">
            {t.home.references}
          </AppLink>
        </div>
        <PartnerWall
          partners={featuredPartners}
          className="mt-7 grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
        />
      </div>
    </section>
  );
}
