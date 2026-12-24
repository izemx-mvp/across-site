import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

import { Floating } from "./Floating";
import { Footer } from "./Footer";
import { Header, useHasDarkOpening } from "./Header";
import { PageSweep } from "./PageSweep";
import { UiProvider } from "./ui-state";

export function SiteLayout({ children }: { children: ReactNode }) {
  const dark = useHasDarkOpening();
  const { t } = useContent();
  return (
    <LazyMotion features={domAnimation} strict>
      <UiProvider>
        <a
          href="#contenu"
          className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-md bg-gold px-5 py-3 font-semibold text-night focus:translate-y-0"
        >
          {t.common.skip}
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className={cn("outline-none", !dark && "pt-18 md:pt-20")}>
          {children}
        </main>
        <Footer />
        <Floating />
        <PageSweep />
      </UiProvider>
    </LazyMotion>
  );
}
