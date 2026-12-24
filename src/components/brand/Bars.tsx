import { cn } from "@/lib/utils";

export type BarIndex = 0 | 1 | 2;

const BARS = [
  { x: 2, height: 30 },
  { x: 23, height: 43 },
  { x: 44, height: 56 },
] as const;
const STEPS = [0.42, 0.7, 1] as const;

/**
 * The three rising bars of the logo. Bar 1 is Recrutement, bar 2 Coaching, bar 3 Conseil.
 * With `active`, that bar takes the accent of the area and the two others step back.
 */
export function Bars({
  active,
  rise = false,
  className,
}: {
  active?: BarIndex | undefined;
  rise?: boolean;
  className?: string | undefined;
}) {
  return (
    <svg
      viewBox="0 0 60 60"
      aria-hidden="true"
      focusable="false"
      className={cn("size-10 shrink-0 overflow-hidden", rise && "bars-rise", className)}
    >
      {BARS.map((bar, i) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={58 - bar.height}
          width="14"
          height={bar.height}
          rx="7"
          fill={active === i ? "var(--area)" : "currentColor"}
          opacity={active === undefined ? STEPS[i] : active === i ? 1 : 0.22}
        />
      ))}
    </svg>
  );
}
