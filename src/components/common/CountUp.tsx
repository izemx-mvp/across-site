import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-client";
import { useLocale } from "@/i18n";
import { formatNumber } from "@/lib/text";

/** Counts up once when it comes into view. The server HTML already holds the final figure. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const locale = useLocale();
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!seen || reduced || !node) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = formatNumber(latest, locale);
      },
    });
    return () => {
      controls.stop();
      node.textContent = formatNumber(value, locale);
    };
  }, [seen, reduced, value, locale]);
  return (
    <span className={className}>
      <span className="sr-only">{formatNumber(value, locale)}</span>
      {/* The invisible copy keeps the width, so nothing moves while counting. */}
      <span aria-hidden="true" className="inline-grid tabular-nums">
        <span className="invisible col-start-1 row-start-1">{formatNumber(value, locale)}</span>
        <span ref={ref} className="col-start-1 row-start-1 text-right">
          {formatNumber(value, locale)}
        </span>
      </span>
    </span>
  );
}
