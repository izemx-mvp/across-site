import { fullAddress, siteIn } from "@/config/site";

const site = siteIn.en;
const email = site.contacts.people.email;

export function PrivacyEn() {
  return (
    <>
      <p>
        {site.name} respects your privacy. This page explains what data you may entrust to us, why,
        and what your rights are under Moroccan law No. 09-08 on the protection of individuals with
        regard to the processing of personal data.
      </p>

      <h2>Data controller</h2>
      <p>
        {site.name}, {fullAddress}, {site.address.country}.
      </p>

      <h2>Data concerned</h2>
      <ul>
        <li>Your contact details: surname, first name, email, phone, city and country.</li>
        <li>Your background, for an application: position sought, experience, CV and documents.</li>
        <li>Your needs, for a coaching, consulting or appointment request.</li>
      </ul>
      <p>
        Please do not include sensitive information, for example about your health, opinions or
        beliefs.
      </p>

      <h2>Use</h2>
      <p>This data is used only to:</p>
      <ul>
        <li>review your request and reply to it;</li>
        <li>assess an application and offer you a suitable position;</li>
        <li>arrange an appointment or a coaching programme.</li>
      </ul>
      <p>
        It is processed with your consent, which you may withdraw at any time. It is neither sold
        nor rented.
      </p>

      <h2>Recipients and retention</h2>
      <p>
        Your data is intended for the consultants of {site.shortName}. An application is presented
        to a company only with your agreement. Data is kept for as long as is necessary to process
        your request, then deleted.
      </p>

      <h2>Automated assistant</h2>
      <p>
        The website’s assistant works entirely within your browser. The conversation is neither
        transmitted nor recorded, and disappears when the page is reloaded.
      </p>

      <h2>Browsing</h2>
      <p>
        This website does not use advertising cookies. A temporary marker, limited to your visit,
        prevents the opening animation from being replayed. The contact page displays a Google Maps
        map, a service subject to its own privacy rules.
      </p>

      <h2>Your rights</h2>
      <p>
        You have the right to access, rectify and object to the processing of your data. To exercise
        it, write to <a href={`mailto:${email}`}>{email}</a> or to our postal address. You may also
        contact Morocco’s National Commission for the Control of Personal Data Protection (CNDP).
      </p>
    </>
  );
}
