import type { Locale } from "@/i18n/locale";

import { founderMessageEn, testimonialsEn } from "./testimonials.en";

export type TestimonialId = "haddad" | "aserrar" | "essebbar";
export type Testimonial = { id: string; name: string; role: string; quote: string };

/* Real testimonials, verbatim. Do not add any that has not been supplied by the client. */
const testimonials: Record<TestimonialId, Testimonial> = {
  haddad: {
    id: "haddad",
    name: "Ahmed Haddad",
    role: "PDG, Mr Clim",
    quote:
      "À travers l’accompagnement d’Across Services, j’ai découvert une approche unique du mentorat et du conseil. Chaque échange est riche et inspirant\u00a0: innovation, performance collective, gestion financière et leadership. Grâce à leurs méthodes modernes et pragmatiques, j’ai trouvé des solutions concrètes à mes défis.",
  },
  aserrar: {
    id: "aserrar",
    name: "Abdelatif Aserrar",
    role: "HR Director",
    quote:
      "Across Services a assuré avec succès une formation pour nos équipes sur le thème Techniques de vente et de négociation. La qualité pédagogique et l’efficacité des méthodes ont permis à nos collaborateurs d’acquérir des outils concrets immédiatement applicables. Une vraie réussite.",
  },
  essebbar: {
    id: "essebbar",
    name: "Aïcha Essebbar",
    role: "Cofondatrice, Aile Services",
    quote: "J’ai été impressionnée par leur engagement envers l’avenir des jeunes.",
  },
};

const founderMessage = [
  "Chez ACROSS SERVICES, notre service recrutement repose sur un véritable partenariat de confiance, construit autour d’une approche personnalisée et stratégique. Lorsque vous nous confiez le recrutement de vos postes clés, nous mettons en œuvre une démarche de conseil rigoureuse afin de garantir des recrutements fiables et sécurisés, tout en vous apportant un accompagnement expert dans vos choix finaux.",
  "Parce que chaque contexte est unique, nous adaptons notre méthode pour répondre à vos besoins spécifiques. Grâce à une approche de recrutement combinant analyse psychologique, expertise RH et technique, nous vous proposons des solutions sur mesure, allant de l’étude approfondie de vos besoins jusqu’à l’intégration réussie du candidat retenu au sein de votre équipe.",
  "Notre ambition est claire\u00a0: vous aider à attirer les meilleurs talents et contribuer activement au développement et à la croissance durable de votre entreprise.",
];

export const wordsIn: Record<
  Locale,
  { testimonials: Record<TestimonialId, Testimonial>; founderMessage: string[] }
> = {
  fr: { testimonials, founderMessage },
  en: { testimonials: testimonialsEn, founderMessage: founderMessageEn },
};
