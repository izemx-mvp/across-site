import { useEffect, useRef, useState } from "react";

import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

const HEIGHTS = ["h-[52%]", "h-[76%]", "h-full"];
const COLOURS = ["bg-brand", "bg-gold", "bg-deep"];

/**
 * 2011 to today. On desktop the three bars stay in view and grow as each area appears in the
 * history of the firm. On mobile it is a plain vertical timeline.
 */
export function Timeline() {
  const { t, timeline, areaList } = useContent();
  const [stage, setStage] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStage(items.current.indexOf(entry.target as HTMLLIElement));
          }
        }
      },
      { rootMargin: "-49% 0px -49% 0px" },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const levels = timeline[stage]?.levels ?? [];

  return (
    <section className="bg-white" aria-labelledby="parcours">
      <div className="wrap grid gap-x-20 py-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-2 lg:py-0">
        <div className="lg:sticky lg:top-20 lg:flex lg:h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:self-start">
          <h2 id="parcours" className="title-lg max-w-[14ch]">
            {t.firm.timeline}
          </h2>
          <div aria-hidden="true" className="mt-12 hidden h-[50svh] items-end gap-6 lg:flex">
            {levels.map((level, index) => (
              <div
                key={COLOURS[index]}
                className={cn("w-24 overflow-hidden rounded-full bg-mist/70", HEIGHTS[index])}
              >
                <div
                  className={cn(
                    "size-full rounded-full transition-transform duration-700 ease-out",
                    COLOURS[index],
                  )}
                  style={{ transform: `translateY(${(1 - level) * 100}%)` }}
                />
              </div>
            ))}
          </div>
          <ul
            aria-hidden="true"
            className="mt-4 hidden gap-6 text-center text-[0.9rem] text-muted-foreground lg:flex"
          >
            {areaList.map(({ id, name }) => (
              <li key={id} className="w-24">
                <span className="-mx-3 block">{name}</span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-12 border-l-[5px] border-mist lg:mt-0 lg:border-0 lg:py-[22svh]">
          {timeline.map((item, index) => (
            <li
              key={item.year}
              ref={(node) => {
                items.current[index] = node;
              }}
              className={cn(
                "relative pb-10 pl-7 last:pb-0 lg:flex lg:min-h-[56svh] lg:flex-col lg:justify-center lg:pb-0 lg:pl-0 lg:transition-opacity lg:duration-500",
                stage !== index && "lg:opacity-55",
              )}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1 h-9 w-[5px] rounded-full bg-brand lg:hidden"
              />
              <h3 className="font-serif text-[clamp(3rem,6.3vw,6.75rem)] text-brand leading-none tracking-[-0.03em]">
                {item.year}
              </h3>
              <p className="mt-3 max-w-md text-lg lg:mt-5 lg:text-[1.65rem] lg:leading-snug">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
