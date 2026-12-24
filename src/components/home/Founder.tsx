import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { FounderPortrait } from "@/components/common/FounderPortrait";
import { useHydrated, usePrefersReducedMotion } from "@/hooks/use-client";
import { useContent } from "@/i18n";
import { getImage } from "@/lib/assets";

/** The emotional moment: the portrait emerges from the night, the sentence arrives line by line. */
export function Founder() {
  const { t, site } = useContent();
  const lines = t.home.founderLines;
  const section = useRef<HTMLElement>(null);
  const quote = useRef<HTMLQuoteElement>(null);
  const reduced = usePrefersReducedMotion();
  // Before hydration, and with reduced motion, everything is simply in place.
  const live = useHydrated() && !reduced;

  const { scrollYProgress: passage } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: reading } = useScroll({
    target: quote,
    offset: ["start 0.92", "end 0.55"],
  });
  const drift = useTransform(passage, [0, 1], ["-2.5%", "2.5%"]);
  const signature = useTransform(reading, [0.78, 1], [0, 1]);

  const portrait = getImage("founder-portrait");

  return (
    <section
      ref={section}
      aria-labelledby="fondateur-titre"
      className="on-dark relative overflow-hidden bg-[#070708] text-white lg:min-h-svh"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(70rem_60rem_at_100%_30%,rgb(30_67_119/0.75),transparent_70%)]"
      />
      {/* The photograph is never retouched: only its right and lower edges melt into the dark. */}
      <m.div
        style={live ? { y: drift } : {}}
        className="relative aspect-[4/4.6] w-full [mask-image:linear-gradient(to_bottom,black_66%,transparent)] lg:absolute lg:-inset-y-[4%] lg:left-0 lg:aspect-auto lg:w-[52%] lg:[mask-image:linear-gradient(to_right,black_58%,transparent_98%)]"
      >
        {portrait ? (
          <img
            src={portrait.src}
            alt={t.common.founderPortrait(site.founder.name, site.founder.role)}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-[50%_18%]"
          />
        ) : (
          <FounderPortrait className="mx-auto" />
        )}
      </m.div>
      <div className="wrap relative grid lg:min-h-svh lg:grid-cols-[0.82fr_1fr]">
        <div className="-mt-20 pb-20 lg:col-start-2 lg:mt-0 lg:self-center lg:py-28">
          <blockquote
            ref={quote}
            className="font-serif text-[clamp(1.75rem,7.9vw,3rem)] leading-[1.1] tracking-[-0.024em] lg:text-[clamp(2.25rem,4.1vw,4.5rem)]"
          >
            <p>
              {lines.map((line, index) => (
                <Line key={line} index={index} progress={reading} live={live}>
                  {index === 0 && t.common.openQuote}
                  {line}
                  {index === lines.length - 1 ? t.common.closeQuote : " "}
                </Line>
              ))}
            </p>
          </blockquote>
          <m.div
            style={live ? { opacity: signature } : {}}
            className="mt-12 flex items-stretch gap-5 lg:mt-16"
          >
            <span aria-hidden="true" className="w-2.5 shrink-0 rounded-full bg-gold" />
            <div>
              <h2
                id="fondateur-titre"
                className="font-serif text-[clamp(1.9rem,3vw,3.1rem)] leading-tight text-gold"
              >
                {site.founder.name}
              </h2>
              <p className="mt-1 text-lg">{site.founder.role}</p>
            </div>
          </m.div>
          <div className="mt-10">
            <AppLink href="/le-cabinet" className={buttonClass({ variant: "outlineDark" })}>
              {t.home.founderLink}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({
  children,
  index,
  progress,
  live,
}: {
  children: React.ReactNode;
  index: number;
  progress: MotionValue<number>;
  live: boolean;
}) {
  const start = index * 0.2;
  const opacity = useTransform(progress, [start, start + 0.26], [0.12, 1]);
  const y = useTransform(progress, [start, start + 0.26], ["0.35em", "0em"]);
  return (
    <m.span style={live ? { opacity, y } : {}} className="block">
      {children}
    </m.span>
  );
}
