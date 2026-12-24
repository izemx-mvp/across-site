import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { ColumnPhoto } from "@/components/common/ColumnPhoto";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { perLocale, useContent } from "@/i18n";
import type { ImageName } from "@/lib/assets";
import { cn } from "@/lib/utils";

type Need = { label: string; action: string; href: string };
type Visitor = { label: string; image: ImageName; position: string; needs: Need[] };

const visitorsIn = perLocale(({ need: { company, candidate, executive } }): Visitor[] => [
  {
    label: company.label,
    image: "hero-conseil",
    position: "object-[48%_30%]",
    needs: [
      { ...company.recruit, href: "/contact?profil=entreprise&service=recrutement" },
      { ...company.hr, href: "/contact?profil=entreprise&service=conseil-rh" },
      { ...company.management, href: "/contact?profil=entreprise&service=management" },
      { ...company.training, href: "/contact?profil=entreprise&service=formation" },
    ],
  },
  {
    label: candidate.label,
    image: "page-recrutement",
    position: "object-[63%_center]",
    needs: [
      { ...candidate.jobs, href: "/offres" },
      { ...candidate.spontaneous, href: "/contact?profil=candidat" },
    ],
  },
  {
    label: executive.label,
    image: "hero-coaching",
    position: "object-[60%_30%]",
    needs: [
      {
        ...executive.coach,
        href: "/contact?profil=coaching&accompagnement=cadres-dirigeants",
      },
      {
        ...executive.career,
        href: "/contact?profil=coaching&accompagnement=evolution-carriere",
      },
      { ...executive.change, href: "/contact?profil=coaching&accompagnement=reconversion" },
    ],
  },
]);

export function NeedSentence() {
  const { locale, t } = useContent();
  const visitors = visitorsIn[locale];
  const [who, setWho] = useState(0);
  const [what, setWhat] = useState(0);
  const visitor = visitors[who] ?? visitors[0];
  const need = visitor?.needs[what] ?? visitor?.needs[0];
  if (!visitor || !need) return null;

  return (
    <section className="bg-gold" aria-labelledby="besoin">
      <div className="wrap grid gap-x-16 gap-y-14 pt-[clamp(4.5rem,9vw,8rem)] lg:min-h-[46rem] lg:grid-cols-[1fr_minmax(0,27rem)]">
        <div className="self-center lg:pb-[clamp(4.5rem,9vw,8rem)]">
          <h2 id="besoin" className="text-xl font-semibold">
            {t.need.title}
          </h2>
          <p className="mt-7 font-serif text-[clamp(2.1rem,5vw,4.9rem)] leading-[1.28] tracking-[-0.022em]">
            <span className="block">
              {t.need.iAm}{" "}
              <Inline
                label={t.need.iAm}
                value={who}
                options={visitors.map(({ label }) => label)}
                onChange={(index) => {
                  setWho(index);
                  setWhat(0);
                }}
              />
            </span>{" "}
            <span className="block">{t.need.and}</span>{" "}
            <Inline
              label={t.need.iWant}
              value={what}
              options={visitor.needs.map(({ label }) => label)}
              onChange={setWhat}
            />
          </p>
          <div aria-live="polite" className="mt-11">
            <AppLink href={need.href} className={cn(buttonClass(), "min-h-14 px-9 text-lg")}>
              {need.action}
              <ArrowRight className="size-5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
        <div className="mx-auto h-[24rem] w-full max-w-[19rem] self-end sm:max-w-[22rem] lg:h-[calc(100%-2rem)] lg:max-w-none">
          <ColumnPhoto
            key={visitor.image}
            name={visitor.image}
            rise={false}
            className="column-swap h-full"
            imgClassName={visitor.position}
          />
        </div>
      </div>
    </section>
  );
}

function Inline({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: number;
  options: string[];
  onChange: (index: number) => void;
}) {
  const { colon } = useContent().t.common;
  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger
        aria-label={`${label}${colon} ${options[value]}`}
        className="inline-flex h-auto w-auto max-w-full items-baseline gap-2 whitespace-normal rounded-none border-0 border-b-[3px] border-night p-0 text-left align-baseline text-[length:inherit] leading-[1.2] text-night shadow-none hover:border-deep hover:text-deep focus:ring-0 focus-visible:outline-3 [&>span]:line-clamp-none [&>svg]:size-[0.55em] [&>svg]:shrink-0 [&>svg]:self-center [&>svg]:opacity-100"
      >
        <SelectValue>{options[value]}</SelectValue>
      </SelectTrigger>
      <SelectContent className="rounded-md border-mist font-serif">
        {options.map((option, index) => (
          <SelectItem
            key={option}
            value={String(index)}
            className="min-h-12 py-2 pl-3 pr-10 text-xl focus:bg-accent"
          >
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
