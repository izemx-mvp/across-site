import { createFileRoute } from "@tanstack/react-router";

import { Bars } from "@/components/brand/Bars";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { fullAddress } from "@/config/site";
import type { AreaId } from "@/data/services";
import { oneOf } from "@/lib/forms";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/rendez-vous")({
  validateSearch: (search: Record<string, unknown>): { sujet?: AreaId } => {
    const sujet = oneOf<AreaId>(search["sujet"], ["recrutement", "coaching", "conseil"]);
    return sujet ? { sujet } : {};
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/rendez-vous", ...contentIn[locale].t.appointment.seo });
  },
  component: Appointment,
});

function Appointment() {
  const { sujet } = Route.useSearch();
  const { t, site } = useContent();
  const text = t.appointment;
  return (
    <div className="on-dark plane-blue text-white [--glow:20%]">
      <div className="wrap grid gap-x-20 gap-y-12 pb-28 pt-32 md:pt-44 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h1 className="font-serif text-[clamp(2.6rem,4.7vw,4.9rem)] leading-[1.05] tracking-[-0.025em]">
            {text.title[0]} <span className="whitespace-nowrap">{text.title[1]}</span>
          </h1>
          <p className="lede mt-6">{text.intro}</p>
          <div className="mt-10 hidden border-t border-white/35 pt-7 lg:block">
            <Bars className="size-14" />
            <address className="mt-6 not-italic">{fullAddress}</address>
            <dl className="mt-4">
              {site.hours.map(({ days, time }) => (
                <div key={days} className="flex gap-2">
                  <dt>
                    {days}
                    {t.common.hoursColon}
                  </dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="self-start rounded-xl bg-white p-5 text-night shadow-[0_40px_90px_-30px_rgb(11_27_51/0.6)] sm:p-10">
          <AppointmentForm key={sujet ?? "libre"} subject={sujet} />
        </div>
      </div>
    </div>
  );
}
