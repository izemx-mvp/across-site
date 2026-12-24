import { useState } from "react";

import type { Testimonial } from "@/data/testimonials";
import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

/** One large testimonial at a time. All share the same cell, so the page never jumps. */
export function Testimonials({
  items,
  title: given,
  className,
}: {
  items: Testimonial[];
  title?: string;
  className?: string;
}) {
  const { t } = useContent();
  const title = given ?? t.testimonials.title;
  const [current, setCurrent] = useState(0);
  const several = items.length > 1;

  return (
    <section className={cn("section-y bg-tint", className)} aria-label={title}>
      <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[0.8fr_1.35fr]">
        <div>
          <h2 className="title-md">{title}</h2>
          <ul className="mt-8">
            {items.map((item, index) => {
              const active = index === current;
              const label = (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "w-2 shrink-0 origin-bottom rounded-full bg-gold transition-transform duration-500",
                      active ? "scale-y-100" : "scale-y-[0.35] opacity-60",
                    )}
                  />
                  <span className={cn("transition-opacity duration-300", !active && "opacity-70")}>
                    <span className="block font-serif text-[clamp(1.4rem,2.1vw,1.9rem)] leading-tight">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{item.role}</span>
                  </span>
                </>
              );
              return (
                <li key={item.id}>
                  {several ? (
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCurrent(index)}
                      className="flex w-full cursor-pointer items-stretch gap-5 py-4 text-left"
                    >
                      {label}
                    </button>
                  ) : (
                    <div className="flex items-stretch gap-5 py-4">{label}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid items-center" aria-live="polite">
          {items.map((item, index) => (
            <blockquote
              key={item.id}
              aria-hidden={index !== current}
              className={cn(
                "col-start-1 row-start-1 text-pretty font-serif tracking-[-0.012em] transition-opacity duration-500",
                item.quote.length > 120
                  ? "text-[clamp(1.4rem,2.35vw,2.2rem)] leading-[1.34]"
                  : "text-[clamp(2rem,4.2vw,3.9rem)] leading-[1.12]",
                index !== current && "invisible opacity-0",
              )}
            >
              {t.common.openQuote}
              {item.quote}
              {t.common.closeQuote}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
