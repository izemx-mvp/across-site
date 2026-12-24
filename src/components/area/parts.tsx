import type { ReactNode } from "react";

import { Bars } from "@/components/brand/Bars";
import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { ColumnPhoto } from "@/components/common/ColumnPhoto";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Area } from "@/data/services";
import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

/* The shared skeleton of the three area pages: same structure, same weight. */

/** Each area has its own colour world. The text colour follows. */
const PLANES = {
  recrutement: "on-dark plane-blue text-white",
  coaching: "bg-gold text-night",
  conseil: "on-dark bg-deep text-white",
};
const FRAMING = {
  recrutement: "object-[66%_center]",
  coaching: "object-[84%_center]",
  conseil: "object-[78%_center]",
};

export function AreaHero({ area, children }: { area: Area; children?: ReactNode }) {
  return (
    <section data-area={area.id} className={cn("relative overflow-hidden", PLANES[area.id])}>
      <div className="wrap grid gap-x-16 gap-y-12 pt-28 lg:min-h-[min(54rem,100svh)] lg:grid-cols-[1.15fr_1fr] lg:pt-28">
        <div className="self-center lg:pb-20">
          <h1>
            <span className="flex items-center gap-4 font-serif text-2xl md:text-3xl">
              <Bars
                active={area.id === "conseil" ? area.index : undefined}
                className="size-9 md:size-11"
              />
              {area.name}
            </span>
            <span className="mt-7 block font-serif text-[clamp(2.7rem,5.9vw,6.1rem)] leading-[1.02] tracking-[-0.026em]">
              {area.title}
            </span>
          </h1>
          <p className="lede mt-7">{area.intro}</p>
          <div className="mt-9">{children}</div>
        </div>
        <ColumnPhoto
          name={`page-${area.id}`}
          bar={area.index}
          rise={false}
          priority
          className="column-swap mx-auto h-[25rem] w-full max-w-[21rem] self-end lg:h-[calc(100%-1rem)] lg:max-w-none"
          imgClassName={FRAMING[area.id]}
        />
      </div>
    </section>
  );
}

export function Audience({ area }: { area: Area }) {
  const { t } = useContent();
  return (
    <section className="section-y" aria-labelledby="pour-qui">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id="pour-qui" className="title-lg">
          {t.area.audience}
        </h2>
        <dl className="border-t border-night/20">
          {area.audience.map(({ title, text }) => (
            <div
              key={title}
              className="grid gap-x-10 gap-y-2 border-b border-night/15 py-7 md:grid-cols-[1.15fr_1fr]"
            >
              <dt className="title-md">{title}</dt>
              <dd className="text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** The method as a real progression: each step stands on a taller bar than the one before. */
export function Method({ area, title }: { area: Area; title: string }) {
  const count = area.method.length;
  return (
    <section
      id="methode"
      data-area={area.id}
      aria-labelledby="methode-titre"
      className="on-dark section-y bg-night text-white"
    >
      <div className="wrap">
        <h2 id="methode-titre" className="title-xl max-w-[16ch]">
          {title}
        </h2>
        <ol className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-4 md:gap-y-14">
          {area.method.map((step, index) => (
            <li key={step.title} className="flex gap-6 pb-9 last:pb-0 md:flex-col md:gap-0 md:pb-0">
              <span
                aria-hidden="true"
                className="flex shrink-0 max-md:w-4 max-md:self-stretch md:h-64 md:items-end"
              >
                <span
                  className="stand-up w-4 rounded-full bg-(--fill) max-md:h-full md:h-(--step) md:w-[4.5rem]"
                  style={
                    {
                      "--step": `${28 + (72 * (index + 1)) / count}%`,
                      "--fill": `color-mix(in oklab, var(--area) ${35 + (65 * (index + 1)) / count}%, var(--night))`,
                    } as React.CSSProperties
                  }
                />
              </span>
              <div className="md:mt-6 md:border-t md:border-white/20 md:pt-5">
                <h3 className="title-sm">
                  <span className="mr-2 text-mist">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-2 text-mist">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ area }: { area: Area }) {
  const { t } = useContent();
  return (
    <section className="section-y" aria-labelledby="questions">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id="questions" className="title-lg">
          {t.area.faq}
        </h2>
        <Accordion type="single" collapsible className="border-t border-night/20">
          {area.faq.map(({ question, answer }) => (
            <AccordionItem key={question} value={question} className="border-night/15">
              <AccordionTrigger className="gap-6 py-6 font-serif text-xl font-normal leading-snug hover:no-underline hover:text-deep [&>svg]:size-5 [&>svg]:text-night">
                {question}
              </AccordionTrigger>
              <AccordionContent className="max-w-[40rem] pb-7 text-[1.0625rem] leading-relaxed text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function RequestSection({
  area,
  title,
  text,
  children,
}: {
  area: Area;
  title: string;
  text: string;
  children: ReactNode;
}) {
  const { t } = useContent();
  return (
    <section
      id="demande"
      data-area={area.id}
      aria-labelledby="demande-titre"
      className="section-y bg-mist"
    >
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
        <div>
          <Bars active={area.index} className="size-14" />
          <h2 id="demande-titre" className="title-lg mt-7">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">{text}</p>
          <p className="mt-8">
            {t.area.talk}{" "}
            <AppLink href={`/rendez-vous?sujet=${area.id}`} className="text-link font-semibold">
              {t.common.book}
            </AppLink>
          </p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-[0_30px_80px_-30px_rgb(11_27_51/0.35)] sm:p-10">
          {children}
        </div>
      </div>
    </section>
  );
}

export function HeroActions({
  primary,
  secondary,
  onGold = false,
}: Record<"primary" | "secondary", { label: string; href: string }> & { onGold?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
      <AppLink href={primary.href} className={buttonClass({ variant: onGold ? "night" : "gold" })}>
        {primary.label}
      </AppLink>
      <AppLink href={secondary.href} className={cn("text-link py-2 font-semibold")}>
        {secondary.label}
      </AppLink>
    </div>
  );
}
