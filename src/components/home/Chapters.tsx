import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { ColumnPhoto } from "@/components/common/ColumnPhoto";
import { Photo } from "@/components/common/Photo";
import type { Area } from "@/data/services";
import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

/* Three chapters of equal weight, three colours, three compositions. */
export function Chapters() {
  const { recrutement, coaching, conseil } = useContent().areas;
  return (
    <>
      {/* 1. A tall column stands beside the text */}
      <Chapter area={recrutement} className="bg-mist">
        <div className="wrap grid gap-x-16 gap-y-14 pt-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-[1.25fr_1fr]">
          <div className="lg:pb-[clamp(4.5rem,9vw,8rem)]">
            <Name area={recrutement} />
            <p className="lede mt-8">{recrutement.paragraph}</p>
            <OfferLinks area={recrutement} className="mt-10" />
            <Actions area={recrutement} />
          </div>
          <ColumnPhoto
            name="page-recrutement"
            bar={0}
            className="mx-auto h-[26rem] w-full max-w-[21rem] self-end lg:h-[min(100%,48rem)] lg:max-w-none"
            imgClassName="object-[63%_center]"
          />
        </div>
      </Chapter>

      {/* 2. The photograph takes the whole width, the text stands in its light */}
      <Chapter area={coaching} className="relative bg-white">
        <Photo
          name="page-coaching"
          bar={1}
          sizes="100vw"
          className="aspect-[4/3] lg:absolute! lg:inset-y-0 lg:left-[37%] lg:right-0 lg:aspect-auto"
          imgClassName="object-[74%_30%] lg:object-[84%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,white_37%,rgb(255_255_255/0.9)_42%,rgb(255_255_255/0.35)_50%,transparent_57%)] lg:block"
        />
        <div className="wrap relative flex flex-col justify-center py-[clamp(3.5rem,8vw,7rem)] lg:min-h-[54rem]">
          <div className="lg:max-w-[36rem]">
            <Name area={coaching} />
            <p className="lede mt-8">{coaching.paragraph}</p>
            <OfferLinks area={coaching} className="mt-8" />
            <Actions area={coaching} />
          </div>
        </div>
      </Chapter>

      {/* 3. The three offers are the three bars, and the photograph is the fourth */}
      <Chapter area={conseil} className="on-dark bg-deep text-white">
        <div className="wrap pt-[clamp(4.5rem,9vw,8rem)]">
          <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
            <Name area={conseil} />
            <div>
              <p className="lede">{conseil.paragraph}</p>
              <AppLink
                href={conseil.action.href}
                className={cn(buttonClass({ variant: "gold" }), "mt-8")}
              >
                {conseil.action.label}
              </AppLink>
            </div>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:-mt-2 lg:grid-cols-4 lg:items-end lg:gap-5">
            {conseil.offers.map((offer, index) => (
              <li key={offer.id} className="lg:contents">
                <AppLink
                  href={`${conseil.path}#${offer.id}`}
                  className={cn(
                    "group flex flex-col px-7 pb-9 pt-8 transition-[padding] duration-500 max-lg:h-full max-lg:rounded-md lg:column lg:justify-end lg:px-8 lg:pt-32 lg:hover:pb-16",
                    PILLARS[index],
                  )}
                >
                  <span className="title-md text-balance">{offer.title}</span>
                  <span className="mt-4 leading-relaxed">{offer.summary}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-6 size-6 transition-transform duration-300 group-hover:translate-x-2"
                  />
                </AppLink>
              </li>
            ))}
            <li aria-hidden="true" className="lg:contents">
              <ColumnPhoto
                name="page-conseil"
                bar={2}
                sizes="(max-width: 767px) 100vw, 25vw"
                className="h-72 max-lg:[clip-path:inset(0_round_0.375rem)] max-lg:[animation:none] md:h-full lg:h-[43rem]"
                imgClassName="object-[62%_center]"
              />
            </li>
          </ul>
        </div>
      </Chapter>
    </>
  );
}

const PILLARS = [
  "bg-brand text-white lg:min-h-[28rem]",
  "bg-soft text-night lg:min-h-[33rem]",
  "bg-white text-night lg:min-h-[38rem]",
];

function Chapter({
  area,
  className,
  children,
}: {
  area: Area;
  className: string;
  children: ReactNode;
}) {
  return (
    <section
      data-area={area.id}
      aria-labelledby={`chapitre-${area.id}`}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </section>
  );
}

function Name({ area }: { area: Area }) {
  return (
    <h2 id={`chapitre-${area.id}`} className="title-2xl flex items-stretch gap-[0.2em]">
      <span aria-hidden="true" className="my-[0.08em] w-[0.17em] rounded-full bg-(--area)" />
      {area.name}
    </h2>
  );
}

function OfferLinks({ area, className }: { area: Area; className?: string }) {
  return (
    <ul className={cn("max-w-[44rem]", className)}>
      {area.offers.map((offer) => (
        <li key={offer.id} className="border-b border-night/25">
          <AppLink
            href={`${area.path}#${offer.id}`}
            className="group relative flex items-center justify-between gap-4 py-5 transition-[padding] duration-300 hover:pl-6"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-4 left-0 w-2 origin-bottom scale-y-0 rounded-full bg-(--area) transition-transform duration-300 group-hover:scale-y-100"
            />
            <span className="font-serif text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight">
              {offer.title}
            </span>
            <ArrowRight
              className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

function Actions({ area }: { area: Area }) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
      <AppLink href={area.action.href} className={buttonClass()}>
        {area.action.label}
      </AppLink>
      {area.secondary && (
        <AppLink href={area.secondary.href} className="text-link py-2 font-semibold">
          {area.secondary.label}
        </AppLink>
      )}
    </div>
  );
}
