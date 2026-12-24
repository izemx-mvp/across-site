import { useContent } from "@/i18n";

import { AppLink } from "./AppLink";
import { buttonClass } from "./button-class";

/** The last word of a page: the bars stand at full height beside one invitation. */
export function Closing({ title, subject }: { title?: string; subject?: string }) {
  const { t } = useContent();
  return (
    <section className="on-dark plane-blue relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[clamp(1.25rem,4.5vw,4.5rem)] flex w-[78%] items-end justify-end gap-[5%] opacity-15 md:w-[42%] md:opacity-100"
      >
        <span className="stand-up h-[46%] w-[27%] rounded-t-full bg-white/40" />
        <span className="stand-up h-[66%] w-[27%] rounded-t-full bg-white/70" />
        <span className="stand-up h-[86%] w-[27%] rounded-t-full bg-white" />
      </div>
      <div className="wrap relative flex min-h-[34rem] flex-col justify-center py-24 md:min-h-[42rem]">
        <h2 className="title-xl max-w-[11ch]">{title ?? t.closing.title}</h2>
        <div className="mt-10 flex flex-wrap gap-4">
          <AppLink
            href={subject ? `/rendez-vous?sujet=${subject}` : "/rendez-vous"}
            className={buttonClass({ variant: "gold" })}
          >
            {t.common.book}
          </AppLink>
          <AppLink href="/contact" className={buttonClass({ variant: "outlineDark" })}>
            {t.closing.write}
          </AppLink>
        </div>
      </div>
    </section>
  );
}
