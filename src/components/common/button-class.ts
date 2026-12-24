import { cva } from "class-variance-authority";

export const buttonClass = cva(
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full px-7 py-3 text-center text-base font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        night: "bg-night text-white hover:bg-deep",
        gold: "bg-gold text-night hover:bg-white",
        outline:
          "border border-night/45 text-night hover:border-night hover:bg-night hover:text-white",
        outlineDark:
          "border border-white/50 text-white hover:border-white hover:bg-white hover:text-night",
      },
    },
    defaultVariants: { variant: "night" },
  },
);
