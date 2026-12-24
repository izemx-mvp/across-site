import { fullAddress, site } from "@/config/site";

const email = site.contacts.people.email;

export function PrivacyFr() {
  return (
    <>
      <p>
        {site.name} respecte votre vie privée. Cette page explique quelles données peuvent nous être
        confiées, pourquoi, et quels sont vos droits au titre de la loi marocaine n° 09-08 relative
        à la protection des personnes physiques à l’égard du traitement des données à caractère
        personnel.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        {site.name}, {fullAddress}, {site.address.country}.
      </p>

      <h2>Données concernées</h2>
      <ul>
        <li>Vos coordonnées&nbsp;: nom, prénom, email, téléphone, ville et pays.</li>
        <li>
          Votre parcours, pour une candidature&nbsp;: poste recherché, expérience, CV et documents.
        </li>
        <li>Votre besoin, pour une demande de coaching, de conseil ou de rendez-vous.</li>
      </ul>
      <p>
        Merci de ne pas indiquer d’informations sensibles, par exemple sur votre santé, vos opinions
        ou vos convictions.
      </p>

      <h2>Utilisation</h2>
      <p>Ces données servent uniquement à&nbsp;:</p>
      <ul>
        <li>étudier votre demande et y répondre&nbsp;;</li>
        <li>évaluer une candidature et vous proposer un poste adapté&nbsp;;</li>
        <li>organiser un rendez-vous ou un accompagnement.</li>
      </ul>
      <p>
        Elles sont traitées avec votre consentement, que vous pouvez retirer à tout moment. Elles ne
        sont ni vendues ni louées.
      </p>

      <h2>Destinataires et conservation</h2>
      <p>
        Vos données sont destinées aux consultants d'{site.shortName}. Une candidature n’est
        présentée à une entreprise qu’avec votre accord. Les données sont conservées pendant le
        temps nécessaire au traitement de votre demande, puis supprimées.
      </p>

      <h2>Assistant automatique</h2>
      <p>
        L’assistant du site fonctionne entièrement dans votre navigateur. La conversation n’est ni
        transmise ni enregistrée, et disparaît au rechargement de la page.
      </p>

      <h2>Navigation</h2>
      <p>
        Le site n’utilise pas de cookies publicitaires. Un repère temporaire, limité à votre visite,
        évite de rejouer l’animation d’accueil. La page de contact affiche une carte Google Maps, un
        service soumis à ses propres règles de confidentialité.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d’un droit d’accès, de rectification et d’opposition. Pour l’exercer, écrivez
        à <a href={`mailto:${email}`}>{email}</a> ou à notre adresse postale. Vous pouvez aussi vous
        adresser à la Commission nationale de contrôle de la protection des données à caractère
        personnel (CNDP).
      </p>
    </>
  );
}
