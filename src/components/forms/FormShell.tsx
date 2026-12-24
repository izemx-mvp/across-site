import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FormProvider, useForm, type FieldValues, type Resolver } from "react-hook-form";

import { Bars } from "@/components/brand/Bars";
import { buttonClass } from "@/components/common/button-class";
import { FloatingGuard } from "@/components/layout/ui-state";
import type { AreaId } from "@/data/services";
import { useHydrated } from "@/hooks/use-client";
import { useContent } from "@/i18n";
import { submitForm, type FormKind } from "@/lib/forms";
import { cn } from "@/lib/utils";

export type FormStep = { title: string; fields: string[]; content: ReactNode };

/**
 * Shared behaviour of every form: steps with preserved values, inline errors, loading state and
 * success screen. All steps stay mounted, so going back never loses anything.
 */
export function FormShell({
  kind,
  area,
  schema,
  defaultValues,
  steps,
  submitLabel,
  success,
}: {
  kind: FormKind;
  area?: AreaId | undefined;
  schema: Parameters<typeof zodResolver>[0];
  defaultValues: FieldValues;
  steps: FormStep[];
  submitLabel: string;
  success: { title: string; text: string };
}) {
  const form = useForm<FieldValues>({
    resolver: zodResolver(schema) as unknown as Resolver<FieldValues>,
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  const { locale, t } = useContent();
  const hydrated = useHydrated();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"editing" | "sent" | "failed">("editing");
  const heading = useRef<HTMLHeadingElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const sending = form.formState.isSubmitting;
  const last = step === steps.length - 1;

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, [step]);

  useEffect(() => {
    if (status !== "sent") return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: "center" });
  }, [status]);

  // A change of language keeps the answers: only the messages already on screen are rewritten.
  const spoken = useRef(locale);
  const { trigger } = form;
  const invalid = Object.keys(form.formState.errors);
  useEffect(() => {
    if (spoken.current === locale) return;
    spoken.current = locale;
    if (invalid.length) void trigger(invalid);
  }, [locale, invalid, trigger]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const next = async () => {
    const valid = await form.trigger(steps[step]?.fields ?? [], { shouldFocus: true });
    if (valid) go(step + 1);
  };

  const send = form.handleSubmit(
    async (data) => {
      try {
        await submitForm(kind, data);
        form.reset(defaultValues);
        setStatus("sent");
      } catch {
        setStatus("failed");
      }
    },
    (errors) => {
      const target = steps.findIndex(({ fields }) => fields.some((field) => field in errors));
      if (target >= 0 && target !== step) go(target);
    },
  );

  if (status === "sent") {
    return (
      <div
        ref={done}
        tabIndex={-1}
        role="status"
        data-area={area}
        className="on-dark rounded-md bg-night px-6 py-14 text-white outline-none sm:px-12 sm:py-20"
      >
        <Bars rise className="size-20" />
        <p className="title-md mt-8">{success.title}</p>
        <p className="mt-4 max-w-md text-mist">{success.text}</p>
        <button
          type="button"
          onClick={() => {
            moved.current = false;
            setStep(0);
            setStatus("editing");
          }}
          className={cn(buttonClass({ variant: "outlineDark" }), "mt-8")}
        >
          {t.form.another}
        </button>
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <form
        method="post"
        noValidate
        data-area={area}
        onSubmit={(event) => {
          event.preventDefault();
          if (last) void send(event);
          else void next();
        }}
      >
        {steps.length > 1 && (
          <div className="mb-8 flex items-center gap-4">
            <span aria-hidden="true" className="flex items-end gap-1.5">
              {steps.map(({ fields }, index) => (
                <span
                  key={fields[0]}
                  className={cn(
                    "w-2 rounded-full transition-colors",
                    index <= step ? "bg-(--area)" : "bg-mist",
                  )}
                  style={{ height: `${1.1 + index * 0.55}rem` }}
                />
              ))}
            </span>
            <h3
              ref={heading}
              tabIndex={-1}
              className="font-serif text-xl leading-tight outline-none"
            >
              <span className="block font-sans text-[0.95rem] text-muted-foreground">
                {t.form.step(step + 1, steps.length)}
              </span>
              {steps[step]?.title}
            </h3>
          </div>
        )}

        {steps.map(({ fields, content }, index) => (
          <div
            key={fields[0]}
            hidden={index !== step}
            className={cn(index === step && "grid gap-x-5 gap-y-6 sm:grid-cols-2")}
          >
            {content}
          </div>
        ))}

        {status === "failed" && (
          <p role="alert" className="mt-6 font-medium text-destructive">
            {t.form.failed}
          </p>
        )}

        <FloatingGuard className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={sending}
              className={buttonClass({ variant: "outline" })}
            >
              {t.form.back}
            </button>
          )}
          <button
            type="submit"
            disabled={!hydrated || sending}
            aria-busy={sending}
            className={cn(buttonClass(), "sm:min-w-52")}
          >
            {sending ? t.form.sending : last ? submitLabel : t.form.next}
          </button>
        </FloatingGuard>
      </form>
    </FormProvider>
  );
}
