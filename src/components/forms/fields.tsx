import { FileText, Upload, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";

import { AppLink } from "@/components/common/AppLink";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useContent, type UiText } from "@/i18n";
import { FILE_ACCEPT, fileError } from "@/lib/forms";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-md border border-input bg-white px-3.5 text-base text-night transition-[border-color,box-shadow] placeholder:text-muted-foreground hover:border-night focus:border-night focus:shadow-[0_0_0_3px_var(--area)] focus:outline-none focus-visible:outline-none aria-invalid:border-destructive aria-invalid:border-2";

export type Option = { value: string; label: string };

function useField(name: string) {
  const form = useFormContext<FieldValues>();
  const id = useId();
  const error = form.getFieldState(name, form.formState).error;
  const message = error?.message;
  return { ...form, id, message, errorId: `${id}-erreur`, hintId: `${id}-aide` };
}

function Label({
  htmlFor,
  id,
  children,
  optional,
}: {
  htmlFor?: string;
  id?: string;
  children: ReactNode;
  optional?: boolean | undefined;
}) {
  const { t } = useContent();
  const content = (
    <>
      {children}
      {optional && <span className="font-normal text-muted-foreground"> {t.form.optional}</span>}
    </>
  );
  const className = "mb-2 block text-base font-semibold leading-snug";
  return htmlFor ? (
    <label htmlFor={htmlFor} id={id} className={className}>
      {content}
    </label>
  ) : (
    <span id={id} className={className}>
      {content}
    </span>
  );
}

export function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-[0.95rem] font-medium leading-snug text-destructive">
      {children}
    </p>
  );
}

export function TextField({
  name,
  label,
  type = "text",
  autoComplete,
  optional,
  className,
}: {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  optional?: boolean;
  className?: string;
}) {
  const { register, id, message, errorId } = useField(name);
  return (
    <div className={className}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!message}
        aria-required={!optional}
        aria-describedby={message ? errorId : undefined}
        className={cn(control, "h-12")}
        {...register(name)}
      />
      <ErrorText id={errorId}>{message}</ErrorText>
    </div>
  );
}

export function AreaField({
  name,
  label,
  optional,
  hint,
  className,
}: {
  name: string;
  label: string;
  optional?: boolean;
  hint?: string;
  className?: string;
}) {
  const { register, id, message, errorId, hintId } = useField(name);
  return (
    <div className={className}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      {hint && (
        <p id={hintId} className="-mt-1 mb-2 text-[0.95rem] text-muted-foreground">
          {hint}
        </p>
      )}
      <textarea
        id={id}
        rows={5}
        aria-invalid={!!message}
        aria-required={!optional}
        aria-describedby={cn(hint && hintId, message && errorId) || undefined}
        className={cn(control, "min-h-32 resize-y py-3")}
        {...register(name)}
      />
      <ErrorText id={errorId}>{message}</ErrorText>
    </div>
  );
}

export function SelectField({
  name,
  label,
  options,
  optional,
  className,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  optional?: boolean;
  className?: string;
}) {
  const { t } = useContent();
  const { control: formControl, id, message, errorId } = useField(name);
  return (
    <div className={className}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <Controller
        control={formControl}
        name={name}
        render={({ field }) => (
          <Select value={(field.value as string) ?? ""} onValueChange={field.onChange}>
            <SelectTrigger
              id={id}
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={!!message}
              aria-describedby={message ? errorId : undefined}
              className={cn(control, "h-12 shadow-none focus:ring-0")}
            >
              <SelectValue placeholder={t.form.choose}>
                {options.find((option) => option.value === field.value)?.label}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="min-h-11 text-base focus:bg-accent"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      <ErrorText id={errorId}>{message}</ErrorText>
    </div>
  );
}

/** Native radio buttons drawn as a row of options. */
export function RadioField({
  name,
  legend,
  options,
  large,
  className,
}: {
  name: string;
  legend: string;
  options: readonly Option[];
  large?: boolean;
  className?: string;
}) {
  const { register, message, errorId } = useField(name);
  return (
    <fieldset className={className} aria-describedby={message ? errorId : undefined}>
      <legend className="mb-2 text-base font-semibold leading-snug">{legend}</legend>
      <div className={cn("flex flex-wrap gap-2.5", large && "grid sm:grid-cols-3")}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-input px-4 py-2.5 transition-colors hover:border-night has-checked:border-night has-checked:bg-night has-checked:text-white has-focus-visible:shadow-[0_0_0_3px_white,0_0_0_6px_var(--area)]",
              large && "font-serif text-xl sm:min-h-20",
            )}
          >
            <input type="radio" value={option.value} className="peer sr-only" {...register(name)} />
            <span
              aria-hidden="true"
              className="h-4 w-[5px] shrink-0 rounded-full bg-soft peer-checked:bg-gold"
            />
            {option.label}
          </label>
        ))}
      </div>
      <ErrorText id={errorId}>{message}</ErrorText>
    </fieldset>
  );
}

export function ConsentField() {
  const { t } = useContent();
  const { control: formControl, id, message, errorId } = useField("consentement");
  return (
    <div>
      <div className="flex items-start gap-3">
        <Controller
          control={formControl}
          name="consentement"
          render={({ field }) => (
            <Checkbox
              id={id}
              ref={field.ref}
              checked={!!field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              onBlur={field.onBlur}
              aria-invalid={!!message}
              aria-describedby={message ? errorId : undefined}
              className="mt-0.5 size-6 border-input shadow-none focus-visible:shadow-[0_0_0_3px_var(--area)] focus-visible:ring-0 aria-invalid:border-2 aria-invalid:border-destructive data-[state=checked]:border-night"
            />
          )}
        />
        <p className="text-[0.98rem] leading-relaxed">
          <label htmlFor={id} className="cursor-pointer">
            {t.form.consent}
          </label>{" "}
          <AppLink href="/politique-de-confidentialite" className="text-link font-medium">
            {t.form.privacy}
          </AppLink>
          .
        </p>
      </div>
      <ErrorText id={errorId}>{message}</ErrorText>
    </div>
  );
}

const size = (bytes: number, { kilobytes, megabytes }: UiText["form"]["files"]) =>
  bytes < 1024 * 1024
    ? kilobytes(Math.max(1, Math.round(bytes / 1024)))
    : megabytes(bytes / 1024 / 1024);

export function FilesField({
  name,
  label,
  multiple = false,
  optional,
  className,
}: {
  name: string;
  label: string;
  multiple?: boolean;
  optional?: boolean;
  className?: string;
}) {
  const { control: formControl, id, message, errorId, hintId } = useField(name);
  const { files: texts } = useContent().t.form;
  const [refused, setRefused] = useState<File>();
  const rejected = refused && fileError(refused, texts);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement | null>(null);

  return (
    <div className={className}>
      <Label htmlFor={id} optional={optional}>
        {label}
      </Label>
      <Controller
        control={formControl}
        name={name}
        render={({ field }) => {
          const files = (field.value as File[] | undefined) ?? [];
          const accept = (list: FileList | null) => {
            const incoming = [...(list ?? [])].slice(0, multiple ? 5 : 1);
            const valid = incoming.filter((file) => !fileError(file, texts));
            setRefused(incoming.find((file) => !valid.includes(file)));
            if (valid.length) field.onChange(multiple ? [...files, ...valid].slice(0, 5) : valid);
          };
          return (
            <>
              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setOver(true);
                }}
                onDragLeave={() => setOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setOver(false);
                  accept(event.dataTransfer.files);
                }}
                className={cn(
                  "relative rounded-md border border-dashed border-input bg-tint px-4 py-5 transition-colors hover:border-night has-focus-visible:border-night has-focus-visible:shadow-[0_0_0_3px_var(--area)]",
                  over && "border-solid border-night bg-mist",
                  (message || rejected) && "border-destructive",
                )}
              >
                <div className="flex items-center gap-3">
                  <Upload className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  <p id={hintId} className="leading-snug">
                    <span className="font-semibold underline underline-offset-4">
                      {multiple ? texts.several : texts.one}
                    </span>{" "}
                    {texts.drop}
                    <span className="block text-[0.95rem] text-muted-foreground">{texts.hint}</span>
                  </p>
                </div>
                <input
                  id={id}
                  ref={(node) => {
                    input.current = node;
                    field.ref(node);
                  }}
                  type="file"
                  accept={FILE_ACCEPT}
                  multiple={multiple}
                  aria-invalid={!!(message || rejected)}
                  aria-describedby={cn(hintId, (message || rejected) && errorId)}
                  onBlur={field.onBlur}
                  onChange={(event) => {
                    accept(event.target.files);
                    event.target.value = "";
                  }}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
              </div>
              {files.length > 0 && (
                <ul className="mt-2">
                  {files.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className="flex items-center gap-3 border-b border-mist py-1.5"
                    >
                      <FileText className="size-5 shrink-0 text-brand" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{file.name}</span>
                      <span className="shrink-0 text-[0.95rem] text-muted-foreground">
                        {size(file.size, texts)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          field.onChange(files.filter((_, i) => i !== index));
                          input.current?.focus();
                        }}
                        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md hover:bg-tint"
                      >
                        <X className="size-5" aria-hidden="true" />
                        <span className="sr-only">
                          {texts.remove} {file.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          );
        }}
      />
      <div aria-live="polite">
        <ErrorText id={errorId}>{rejected ?? message}</ErrorText>
      </div>
    </div>
  );
}
