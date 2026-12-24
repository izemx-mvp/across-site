import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { useContent } from "@/i18n";

/** 404: the third bar is missing its place, the three areas show the way back. */
export function NotFound() {
  const { t, areaList } = useContent();
  return (
    <section className="on-dark relative overflow-hidden bg-night text-white">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[5%] hidden w-[38%] items-end gap-[6%] md:flex"
      >
        <span className="h-[48%] w-[26%] rounded-t-full bg-gradient-to-t from-night to-deep opacity-70" />
        <span className="h-[68%] w-[26%] rounded-t-full bg-gradient-to-t from-night to-deep" />
        <span className="h-[88%] w-[26%] rounded-t-full border-2 border-b-0 border-dashed border-soft/60" />
      </div>
      <div className="wrap relative flex min-h-[calc(100svh-5rem)] flex-col justify-center py-20">
        <p className="text-lg text-mist">{t.notFound.code}</p>
        <h1 className="title-xl mt-4 max-w-[13ch]">{t.notFound.title}</h1>
        <p className="lede mt-6 text-mist">{t.notFound.text}</p>
        <ul className="mt-9 max-w-md border-t border-white/25">
          {areaList.map((area) => (
            <li key={area.id} data-area={area.id} className="border-b border-white/25">
              <AppLink
                href={area.path}
                className="flex items-center gap-4 py-3.5 font-serif text-2xl underline-offset-4 hover:underline"
              >
                <span aria-hidden="true" className="h-6 w-[6px] rounded-full bg-(--area)" />
                {area.name}
              </AppLink>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <AppLink href="/" className={buttonClass({ variant: "gold" })}>
            {t.notFound.home}
          </AppLink>
        </div>
      </div>
    </section>
  );
}
