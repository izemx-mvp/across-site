import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="wrap pb-28 pt-14 md:pt-20">
      <h1 className="title-lg max-w-[18ch]">{title}</h1>
      <div className="mt-12 max-w-[68ch] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-11 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-snug [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 marker:[&_ul]:text-brand">
        {children}
      </div>
    </article>
  );
}
