import { z } from "zod";

import type { UiText } from "@/i18n/fr";

export type FormKind = "candidature" | "coaching" | "entreprise" | "contact" | "rendez-vous";

/**
 * The single exit point of every form. It only simulates a successful request: nothing is sent,
 * stored or logged. Replace the body with a real call when a service is available.
 */
export async function submitForm(_kind: FormKind, _data: unknown): Promise<{ ok: true }> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { ok: true };
}

/* ----- Shared rules, with the messages of the current language ----- */
type Errors = UiText["form"]["errors"];

export const required = (message: string) => z.string().trim().min(1, message);
export const optionalText = z.string().trim();
export const emailRule = (errors: Errors) =>
  z.string().trim().min(1, errors.email).pipe(z.email(errors.emailFormat));
export const phoneRule = (errors: Errors) =>
  z
    .string()
    .trim()
    .min(1, errors.phone)
    .refine(
      (value) => /^\+?[\d\s().-]+$/.test(value) && /^\d{8,15}$/.test(value.replace(/\D/g, "")),
      errors.phoneFormat,
    );
export const consentRule = (errors: Errors) => z.boolean().refine((value) => value, errors.consent);

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const FILE_ACCEPT = ".pdf,.doc,.docx";

export function fileError(file: File, texts: UiText["form"]["files"]): string | undefined {
  if (!/\.(pdf|docx?)$/i.test(file.name)) return texts.wrongType(file.name);
  if (file.size > MAX_FILE_SIZE) return texts.tooBig(file.name);
  if (file.size === 0) return texts.empty(file.name);
  return undefined;
}

/* ----- Preselection through the address ----- */
export const profileIds = ["candidat", "coaching", "entreprise", "autre"] as const;
export type ProfileId = (typeof profileIds)[number];

export const serviceIds = ["recrutement", "conseil-rh", "management", "formation"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Returns the value only if it is one of the allowed ones. */
export function oneOf<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return allowed.find((item) => item === value);
}
