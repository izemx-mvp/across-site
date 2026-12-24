import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import type { AreaId } from "@/data/services";
import { useIsomorphicLayoutEffect } from "@/hooks/use-client";
import { useContent } from "@/i18n";
import { getImage } from "@/lib/assets";
import { cn } from "@/lib/utils";

const SEEN = "across-ouverture";
const DURATION = 2450;

/**
 * The opening: the three bars of the logo rise, then part and widen into three columns of equal height.
 * The sequence itself is CSS (see styles.css) so it runs from the server HTML and always ends on
 * a usable page. JavaScript only decides to skip it: already seen, scroll, key press or tap.
 */
export function Opening() {
  const { t, site, areaList } = useContent();
  const [playing, setPlaying] = useState(true);

  useIsomorphicLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN)) setPlaying(false);
      else sessionStorage.setItem(SEEN, "1");
    } catch {
      // Storage can be blocked: the sequence simply plays again.
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    const stop = () => setPlaying(false);
    const timer = setTimeout(stop, DURATION);
    const events = ["wheel", "touchmove", "scroll", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [playing]);

  return (
    <section
      data-intro={playing ? "play" : "done"}
      className="opening on-dark plane-blue relative flex min-h-svh flex-col overflow-hidden text-white [--glow:50%] lg:h-svh lg:min-h-[42rem] lg:[--glow:74%]"
    >
      <div className="wrap flex flex-1 flex-col gap-x-[clamp(2rem,4vw,5rem)] pt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.32fr)] lg:pr-[clamp(1.25rem,2.6vw,2.75rem)] lg:pt-28">
        <div className="lg:self-center lg:pb-[8svh]">
          <h1 className="op-headline font-serif text-[clamp(2.6rem,5.05vw,5.5rem)] leading-[1.03] tracking-[-0.025em]">
            <span className="block">{t.home.headline[0]}</span>{" "}
            <span className="mt-[0.18em] block text-gold">{t.home.headline[1]}</span>
          </h1>
          <div className="op-support">
            <p className="mt-5 max-w-[34rem] text-pretty text-[1.0625rem] leading-relaxed lg:mt-7 lg:text-xl lg:leading-relaxed">
              {site.summary}
            </p>
            <div className="mt-9 hidden flex-wrap gap-4 lg:flex">
              <AppLink href="/rendez-vous" className={buttonClass({ variant: "gold" })}>
                {t.common.book}
              </AppLink>
              <AppLink href="/le-cabinet" className={buttonClass({ variant: "outlineDark" })}>
                {t.home.discover}
              </AppLink>
            </div>
          </div>
        </div>

        <div className="op-stage mt-8 flex min-h-[14rem] flex-1 lg:mt-0 lg:min-h-0">
          {areaList.map((area) => (
            <AppLink
              key={area.id}
              href={area.path}
              data-area={area.id}
              style={
                area.index === 0 ? ({ "--area": "var(--night)" } as React.CSSProperties) : undefined
              }
              className={cn(
                "op-col group relative block overflow-hidden bg-night",
                area.index === 0 ? "text-white" : "text-night",
              )}
            >
              <PanelImage id={area.id} />
              <span className="op-base" />
              <span className="op-ink" aria-hidden="true" />
              <span className="op-text absolute inset-x-0 bottom-0 block px-1.5 pb-5 text-center lg:px-[clamp(0.9rem,1.4vw,1.9rem)] lg:pb-8 lg:text-left">
                <span className="op-name block font-serif text-[clamp(0.8rem,3.75vw,1.9rem)] leading-none tracking-[-0.01em] lg:text-[clamp(1.15rem,1.72vw,2rem)]">
                  {area.name}
                </span>
                <span className="mt-3 hidden min-h-[4.2em] w-[min(100%,clamp(10rem,14vw,16rem))] text-[clamp(0.95rem,1.1vw,1.1rem)] font-medium leading-snug lg:block">
                  {area.promise}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-3 hidden size-6 transition-transform duration-300 group-hover:translate-x-2 lg:block"
                />
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const POSITION = {
  recrutement: "object-[50%_30%]",
  coaching: "object-[62%_30%]",
  conseil: "object-[48%_30%]",
};

function PanelImage({ id }: { id: AreaId }) {
  const image = getImage(`hero-${id}`);
  if (!image) return <span className="photo-fallback absolute inset-0" />;
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? "(max-width: 1023px) 34vw, 30vw" : undefined}
      alt=""
      fetchPriority="high"
      className={cn("photo-graded absolute inset-0 size-full object-cover", POSITION[id])}
    />
  );
}
