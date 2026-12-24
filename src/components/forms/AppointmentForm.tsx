import { useEffect, useId, useState } from "react";
import { useFormContext, useWatch, type FieldValues } from "react-hook-form";
import { z } from "zod";

import { site } from "@/config/site";
import type { AreaId } from "@/data/services";
import { perLocale, useContent } from "@/i18n";
import { consentRule, emailRule, optionalText, phoneRule, required } from "@/lib/forms";

import { AreaField, ConsentField, ErrorText, RadioField, TextField } from "./fields";
import { FormShell } from "./FormShell";

type Day = { value: string; date: Date; slots: { value: string; from: number }[] };

/** The next open days, starting tomorrow, with one-hour slots inside the opening hours. */
export function upcomingDays(from: Date, count = 12): Day[] {
  const days: Day[] = [];
  for (let offset = 1; days.length < count; offset++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
    const hours = site.openingByDay[date.getDay()];
    if (!hours) continue;
    const [open, close] = hours;
    days.push({
      value: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
      date,
      slots: Array.from({ length: close - open }, (_, i) => ({
        value: `${open + i}-${open + i + 1}`,
        from: open + i,
      })),
    });
  }
  return days;
}

const schema = perLocale(({ form: { errors } }) =>
  z.object({
    sujet: required(errors.topic),
    jour: required(errors.day),
    creneau: required(errors.slot),
    nom: required(errors.fullName),
    email: emailRule(errors),
    telephone: phoneRule(errors),
    message: optionalText,
    consentement: consentRule(errors),
  }),
);

const chip =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-input px-2 py-2 text-center leading-tight transition-colors hover:border-night has-checked:border-night has-checked:bg-night has-checked:text-white has-focus-visible:shadow-[0_0_0_3px_white,0_0_0_6px_var(--area)]";

function SlotFields() {
  const text = useContent().t.appointment;
  const { register, setValue, getValues, formState } = useFormContext<FieldValues>();
  const chosen = useWatch({ name: "jour" }) as string;
  const id = useId();
  // Dates depend on the visitor's clock: they are computed in the browser only.
  const [days, setDays] = useState<Day[]>([]);
  useEffect(() => setDays(upcomingDays(new Date())), []);
  const slots = days.find((day) => day.value === chosen)?.slots ?? [];
  const dayError = formState.errors["jour"]?.message as string | undefined;
  const slotError = formState.errors["creneau"]?.message as string | undefined;

  return (
    <>
      <fieldset className="sm:col-span-2" aria-describedby={dayError ? `${id}-jour` : undefined}>
        <legend className="mb-2 font-semibold">{text.day}</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {days.map((day) => (
            <label key={day.value} className={chip}>
              <input
                type="radio"
                value={day.value}
                className="sr-only"
                {...register("jour", {
                  onChange: () => {
                    if (!day.slots.some(({ value }) => value === getValues("creneau"))) {
                      setValue("creneau", "");
                    }
                  },
                })}
              />
              <span>
                <span className="block text-[0.95rem]">{text.weekdays[day.date.getDay()]}</span>
                <span className="font-semibold">
                  {day.date.getDate()} {text.months[day.date.getMonth()]}
                </span>
              </span>
            </label>
          ))}
        </div>
        <ErrorText id={`${id}-jour`}>{dayError}</ErrorText>
      </fieldset>
      <fieldset
        className="sm:col-span-2"
        aria-describedby={slotError ? `${id}-creneau` : undefined}
      >
        <legend className="mb-2 font-semibold">{text.time}</legend>
        {slots.length ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {slots.map(({ value, from }) => (
              <label key={value} className={chip}>
                <input type="radio" value={value} className="sr-only" {...register("creneau")} />
                {text.slot(from, from + 1)}
              </label>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{text.dayFirst}</p>
        )}
        <ErrorText id={`${id}-creneau`}>{slotError}</ErrorText>
      </fieldset>
    </>
  );
}

export function AppointmentForm({ subject }: { subject?: AreaId | undefined }) {
  const { locale, t, areaList } = useContent();
  const text = t.appointment;
  return (
    <FormShell
      kind="rendez-vous"
      area={subject}
      schema={schema[locale]}
      defaultValues={{
        sujet: subject ?? "",
        jour: "",
        creneau: "",
        nom: "",
        email: "",
        telephone: "",
        message: "",
        consentement: false,
      }}
      submitLabel={text.submit}
      success={text.success}
      steps={[
        {
          title: text.stepSubject,
          fields: ["sujet"],
          content: (
            <RadioField
              name="sujet"
              legend={text.subject}
              large
              options={areaList.map(({ id, name }) => ({ value: id, label: name }))}
              className="sm:col-span-2"
            />
          ),
        },
        { title: text.stepTime, fields: ["jour", "creneau"], content: <SlotFields /> },
        {
          title: t.form.details,
          fields: ["nom", "email", "telephone", "message", "consentement"],
          content: (
            <>
              <TextField
                name="nom"
                label={t.form.fullName}
                autoComplete="name"
                className="sm:col-span-2"
              />
              <TextField name="email" label={t.form.email} type="email" autoComplete="email" />
              <TextField name="telephone" label={t.form.phone} type="tel" autoComplete="tel" />
              <AreaField name="message" label={t.form.message} optional className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <ConsentField />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
