import { AppLink } from "@/components/common/AppLink";
import { fullAddress, site } from "@/config/site";

export function NoticeFr() {
  return (
    <>
      <h2>Éditeur du site</h2>
      <p>
        Ce site est édité par {site.name}, cabinet de recrutement, de coaching et de conseil fondé
        par le {site.founder.name}.
      </p>
      <p>
        Adresse&nbsp;: {fullAddress}, {site.address.country}
        <br />
        Téléphone&nbsp;:{" "}
        <a href={`tel:${site.contacts.companies.tel}`}>{site.contacts.companies.phone}</a>
        <br />
        Email&nbsp;:{" "}
        <a href={`mailto:${site.contacts.companies.email}`}>{site.contacts.companies.email}</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, les photographies, le logo et les éléments graphiques de ce site sont protégés
        par la législation marocaine sur la propriété intellectuelle. Toute reproduction, même
        partielle, nécessite l’accord écrit de {site.name}.
      </p>
      <p>
        Les noms et les logos des partenaires appartiennent à leurs propriétaires respectifs. Ils
        sont cités à titre de référence.
      </p>

      <h2>Contenu et responsabilité</h2>
      <p>
        Nous veillons à l’exactitude des informations publiées. Elles sont données à titre indicatif
        et peuvent évoluer. Une offre d’emploi présentée sur le site ne constitue pas une promesse
        d’embauche.
      </p>
      <p>
        Le site contient des liens vers des services extérieurs, notamment LinkedIn, Facebook,
        WhatsApp et Google Maps. {site.name} ne contrôle pas leur contenu.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données personnelles est décrit dans la{" "}
        <AppLink href="/politique-de-confidentialite">politique de confidentialité</AppLink>,
        conformément à la loi marocaine n° 09-08.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Le présent site est soumis au droit marocain. En cas de désaccord, nous vous invitons à nous
        contacter d’abord pour rechercher une solution amiable.
      </p>
    </>
  );
}
