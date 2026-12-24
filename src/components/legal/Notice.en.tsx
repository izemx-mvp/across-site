import { AppLink } from "@/components/common/AppLink";
import { fullAddress, siteIn } from "@/config/site";

const site = siteIn.en;

export function NoticeEn() {
  return (
    <>
      <h2>Publisher of this website</h2>
      <p>
        This website is published by {site.name}, a recruitment, coaching and consulting firm
        founded by {site.founder.name}.
      </p>
      <p>
        Address: {fullAddress}, {site.address.country}
        <br />
        Phone: <a href={`tel:${site.contacts.companies.tel}`}>{site.contacts.companies.phone}</a>
        <br />
        Email:{" "}
        <a href={`mailto:${site.contacts.companies.email}`}>{site.contacts.companies.email}</a>
      </p>

      <h2>Intellectual property</h2>
      <p>
        The texts, photographs, logo and graphic elements of this website are protected by Moroccan
        intellectual property law. Any reproduction, even partial, requires the written consent of{" "}
        {site.name}.
      </p>
      <p>
        The names and logos of our partners belong to their respective owners. They are mentioned as
        references.
      </p>

      <h2>Content and liability</h2>
      <p>
        We take care to ensure that the information we publish is accurate. It is provided for
        guidance only and may change. A job opening shown on this website does not constitute a
        promise of employment.
      </p>
      <p>
        This website contains links to external services, including LinkedIn, Facebook, WhatsApp and
        Google Maps. {site.name} does not control their content.
      </p>

      <h2>Personal data</h2>
      <p>
        The processing of personal data is described in the{" "}
        <AppLink href="/politique-de-confidentialite">privacy policy</AppLink>, in accordance with
        Moroccan law No. 09-08.
      </p>

      <h2>Applicable law</h2>
      <p>
        This website is governed by Moroccan law. In the event of a disagreement, we invite you to
        contact us first in order to seek an amicable solution.
      </p>
    </>
  );
}
