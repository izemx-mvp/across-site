import { z } from "zod";

import { getJob, jobPlace } from "@/data/jobs";
import { perLocale, useContent } from "@/i18n";
import {
  consentRule,
  emailRule,
  optionalText,
  phoneRule,
  required,
  serviceIds,
  type ProfileId,
  type ServiceId,
} from "@/lib/forms";

import {
  AreaField,
  ConsentField,
  FilesField,
  RadioField,
  SelectField,
  TextField,
  type Option,
} from "./fields";
import { FormShell } from "./FormShell";

const options = (labels: Record<string, string>): Option[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
const wide = "sm:col-span-2";
const files = z.array(z.custom<File>());

/* ---------------------------------------------------------------- Candidature */
const applicationSchema = perLocale(({ form: { errors } }) =>
  z.object({
    nom: required(errors.lastName),
    prenom: required(errors.firstName),
    email: emailRule(errors),
    telephone: phoneRule(errors),
    ville: required(errors.city),
    poste: required(errors.position),
    experience: required(errors.experience),
    offre: optionalText,
    cv: files.min(1, errors.cv),
    documents: files,
    message: optionalText,
    consentement: consentRule(errors),
  }),
);

export function ApplicationForm({ offer }: { offer?: string | undefined }) {
  const { locale, t } = useContent();
  const text = t.form.application;
  const job = offer ? getJob(offer, locale) : undefined;
  return (
    <>
      {job && (
        <p
          data-area="recrutement"
          className="mb-8 border-l-[5px] border-(--area) bg-tint py-4 pl-5 pr-4"
        >
          <span className="block text-muted-foreground">{text.job}</span>
          <span className="font-serif text-xl">{job.title}</span>
          <span className="block">
            {jobPlace(job)}, {job.labels.contrat}
          </span>
        </p>
      )}
      <FormShell
        kind="candidature"
        area="recrutement"
        schema={applicationSchema[locale]}
        defaultValues={{
          nom: "",
          prenom: "",
          email: "",
          telephone: "",
          ville: "",
          poste: job?.title ?? "",
          experience: "",
          offre: job?.slug ?? "",
          cv: [],
          documents: [],
          message: "",
          consentement: false,
        }}
        submitLabel={text.submit}
        success={text.success}
        steps={[
          {
            title: t.form.details,
            fields: ["nom", "prenom", "email", "telephone", "ville"],
            content: (
              <>
                <TextField name="nom" label={t.form.lastName} autoComplete="family-name" />
                <TextField name="prenom" label={t.form.firstName} autoComplete="given-name" />
                <TextField name="email" label={t.form.email} type="email" autoComplete="email" />
                <TextField name="telephone" label={t.form.phone} type="tel" autoComplete="tel" />
                <TextField name="ville" label={text.city} className={wide} />
              </>
            ),
          },
          {
            title: text.profile,
            fields: ["poste", "experience", "cv", "documents", "message", "consentement"],
            content: (
              <>
                <TextField name="poste" label={text.position} />
                <SelectField
                  name="experience"
                  label={text.experience}
                  options={options(text.experienceOptions)}
                />
                <FilesField name="cv" label={text.cv} className={wide} />
                <FilesField
                  name="documents"
                  label={text.documents}
                  multiple
                  optional
                  className={wide}
                />
                <AreaField name="message" label={t.form.message} optional className={wide} />
                <div className={wide}>
                  <ConsentField />
                </div>
              </>
            ),
          },
        ]}
      />
    </>
  );
}

/* ---------------------------------------------------------------- Coaching */
const coachingSchema = perLocale(({ form: { errors } }) =>
  z.object({
    nom: required(errors.fullName),
    email: emailRule(errors),
    telephone: phoneRule(errors),
    situation: required(errors.situation),
    accompagnement: required(errors.programme),
    objectifs: required(errors.objectives),
    besoin: required(errors.need),
    preference: required(errors.preference),
    consentement: consentRule(errors),
  }),
);

export function CoachingForm({ programme }: { programme?: string | undefined }) {
  const { locale, t, areas } = useContent();
  const text = t.form.coaching;
  return (
    <FormShell
      kind="coaching"
      area="coaching"
      schema={coachingSchema[locale]}
      defaultValues={{
        nom: "",
        email: "",
        telephone: "",
        situation: "",
        accompagnement: programme ?? "",
        objectifs: "",
        besoin: "",
        preference: "email",
        consentement: false,
      }}
      submitLabel={t.form.submitRequest}
      success={text.success}
      steps={[
        {
          title: text.project,
          fields: ["accompagnement", "situation", "objectifs", "besoin"],
          content: (
            <>
              <SelectField
                name="accompagnement"
                label={text.programme}
                options={areas.coaching.offers.map(({ id, title }) => ({
                  value: id,
                  label: title,
                }))}
              />
              <SelectField
                name="situation"
                label={text.situation}
                options={options(text.situationOptions)}
              />
              <TextField name="objectifs" label={text.objectives} className={wide} />
              <AreaField
                name="besoin"
                label={t.form.needDescription}
                hint={text.needHint}
                className={wide}
              />
            </>
          ),
        },
        {
          title: t.form.details,
          fields: ["nom", "email", "telephone", "preference", "consentement"],
          content: (
            <>
              <TextField name="nom" label={t.form.fullName} autoComplete="name" className={wide} />
              <TextField name="email" label={t.form.email} type="email" autoComplete="email" />
              <TextField name="telephone" label={t.form.phone} type="tel" autoComplete="tel" />
              <RadioField
                name="preference"
                legend={text.preference}
                options={options(text.preferenceOptions)}
                className={wide}
              />
              <div className={wide}>
                <ConsentField />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}

/* ---------------------------------------------------------------- Entreprise */
const companySchema = perLocale(({ form: { errors } }) =>
  z.object({
    service: required(errors.service),
    besoin: required(errors.need),
    entreprise: required(errors.company),
    secteur: required(errors.sector),
    ville: required(errors.companyCity),
    interlocuteur: required(errors.name),
    fonction: required(errors.role),
    email: emailRule(errors),
    telephone: phoneRule(errors),
    consentement: consentRule(errors),
  }),
);

export function CompanyForm({ service }: { service?: ServiceId | undefined }) {
  const { locale, t } = useContent();
  const text = t.form.company;
  return (
    <FormShell
      kind="entreprise"
      area={service && service !== "recrutement" ? "conseil" : "recrutement"}
      schema={companySchema[locale]}
      defaultValues={{
        service: service ?? "",
        besoin: "",
        entreprise: "",
        secteur: "",
        ville: "",
        interlocuteur: "",
        fonction: "",
        email: "",
        telephone: "",
        consentement: false,
      }}
      submitLabel={t.form.submitRequest}
      success={text.success}
      steps={[
        {
          title: text.need,
          fields: ["service", "besoin", "entreprise", "secteur", "ville"],
          content: (
            <>
              <RadioField
                name="service"
                legend={text.service}
                options={serviceIds.map((id) => ({ value: id, label: text.serviceOptions[id] }))}
                className={wide}
              />
              <TextField name="entreprise" label={text.name} autoComplete="organization" />
              <SelectField
                name="secteur"
                label={text.sector}
                options={options(text.sectorOptions)}
              />
              <TextField name="ville" label={text.city} className={wide} />
              <AreaField
                name="besoin"
                label={t.form.needDescription}
                hint={text.needHint}
                className={wide}
              />
            </>
          ),
        },
        {
          title: text.contact,
          fields: ["interlocuteur", "fonction", "email", "telephone", "consentement"],
          content: (
            <>
              <TextField name="interlocuteur" label={t.form.fullName} autoComplete="name" />
              <TextField name="fonction" label={text.role} autoComplete="organization-title" />
              <TextField name="email" label={t.form.workEmail} type="email" autoComplete="email" />
              <TextField name="telephone" label={t.form.phone} type="tel" autoComplete="tel" />
              <div className={wide}>
                <ConsentField />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}

/* ---------------------------------------------------------------- Contact général */
const contactSchema = perLocale(({ form: { errors } }) =>
  z.object({
    nom: required(errors.name),
    email: emailRule(errors),
    telephone: phoneRule(errors),
    objet: required(errors.subject),
    message: required(errors.message),
    consentement: consentRule(errors),
  }),
);

export function ContactForm() {
  const { locale, t } = useContent();
  const text = t.form.contact;
  return (
    <FormShell
      kind="contact"
      schema={contactSchema[locale]}
      defaultValues={{
        nom: "",
        email: "",
        telephone: "",
        objet: "",
        message: "",
        consentement: false,
      }}
      submitLabel={text.submit}
      success={text.success}
      steps={[
        {
          title: text.step,
          fields: ["nom", "email", "telephone", "objet", "message", "consentement"],
          content: (
            <>
              <TextField name="nom" label={t.form.name} autoComplete="name" className={wide} />
              <TextField name="email" label={t.form.email} type="email" autoComplete="email" />
              <TextField name="telephone" label={t.form.phone} type="tel" autoComplete="tel" />
              <TextField name="objet" label={text.subject} className={wide} />
              <AreaField name="message" label={t.form.message} className={wide} />
              <div className={wide}>
                <ConsentField />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}

/** The form of a profile, already set with what the address asked for. */
export function ProfileForm({
  profile,
  service,
  programme,
  offer,
}: {
  profile: ProfileId;
  service?: ServiceId | undefined;
  programme?: string | undefined;
  offer?: string | undefined;
}) {
  if (profile === "candidat") return <ApplicationForm key={offer ?? "candidat"} offer={offer} />;
  if (profile === "coaching")
    return <CoachingForm key={programme ?? "coaching"} programme={programme} />;
  if (profile === "entreprise")
    return <CompanyForm key={service ?? "entreprise"} service={service} />;
  return <ContactForm />;
}
