/* CONTENU EXEMPLE À REMPLACER : articles et guides rédigés pour la maquette du site. */
import type { ImageName } from "@/lib/assets";
import type { Locale } from "@/i18n/locale";
import { matchesQuery } from "@/lib/text";

import { ol, p, quote, ul, type Block, type Section } from "./article-blocks";
import { articleTextsEn, authorEn, categoryLabelsEn } from "./articles.en";
import type { AreaId } from "./services";

export type { Block, Section };

export type Category = "recrutement-rh" | "carriere" | "management";

/** What changes from one language to the other. */
export type ArticleText = {
  title: string;
  excerpt: string;
  intro: string;
  sections: Section[];
  takeaways: string[];
};

export type Article = ArticleText & {
  slug: string;
  /** Videos and events can be added here later. */
  type: "article" | "guide";
  category: Category;
  /** ISO date */
  date: string;
  image: ImageName;
};

export const authorIn: Record<Locale, string> = { fr: "L’équipe ACROSS", en: authorEn };

const categories: Record<Category, { label: string; area: AreaId }> = {
  "recrutement-rh": { label: "Recrutement et RH", area: "recrutement" },
  carriere: { label: "Carrière", area: "coaching" },
  management: { label: "Management", area: "conseil" },
};

export const categoryArea = (category: Category) => categories[category].area;
export const categoryLabel = (category: Category, locale: Locale) =>
  locale === "en" ? categoryLabelsEn[category] : categories[category].label;

const articles: Article[] = [
  {
    slug: "definir-un-poste-avant-de-recruter",
    type: "article",
    category: "recrutement-rh",
    title: "Bien définir un poste avant de recruter",
    excerpt:
      "Un recrutement difficile commence souvent par un besoin mal formulé. Voici comment poser les bonnes bases avant de publier une annonce.",
    date: "2026-12-08",
    image: "article-recrutement",
    intro:
      "Quand un poste se libère, le réflexe est de reprendre l’ancienne fiche et de lancer la recherche. On gagne une heure, on perd parfois plusieurs semaines. Prendre le temps de définir le besoin permet de chercher moins longtemps et de choisir plus sereinement.",
    sections: [
      {
        id: "partir-du-travail-reel",
        title: "Partir du travail réel",
        blocks: [
          p(
            "Une fiche de poste décrit souvent une fonction idéale. Pour recruter, il faut décrire un travail réel. Commencez par interroger les personnes concernées\u00a0: le responsable direct, les collègues qui travailleront avec la future recrue et, si c’est possible, la personne qui quitte le poste.",
          ),
          p("Trois questions suffisent pour ouvrir la discussion\u00a0:"),
          ul(
            "À quoi ressemble une semaine ordinaire dans ce poste\u00a0?",
            "Quelles situations sont les plus difficiles à gérer\u00a0?",
            "Qu’est-ce qui devra avoir changé après la première année\u00a0?",
          ),
          p(
            "Les réponses ne se recoupent pas toujours, et c’est utile. Un directeur attend peut-être un gestionnaire quand l’équipe espère un appui technique. Mieux vaut découvrir cet écart avant les entretiens que pendant la période d’essai.",
          ),
        ],
      },
      {
        id: "separer-indispensable-et-souhaitable",
        title: "Séparer l’indispensable du souhaitable",
        blocks: [
          p(
            "Une annonce qui demande dix compétences décourage de bons candidats et n’aide pas à trier les autres. Classez vos critères en deux colonnes. Dans la première, ce sans quoi la personne ne pourrait pas tenir le poste. Dans la seconde, ce qui peut s’apprendre dans les premiers mois.",
          ),
          quote("Un critère que personne ne sait évaluer en entretien n’est pas un critère."),
          p(
            "Pour chaque critère indispensable, demandez-vous comment vous allez le vérifier. Un critère que personne ne sait évaluer en entretien n’est pas un critère. «\u00a0Être dynamique\u00a0» ne se mesure pas. «\u00a0Savoir conduire une réunion de chantier avec six sous-traitants\u00a0» peut s’explorer à partir d’un exemple vécu ou d’une mise en situation.",
          ),
          p(
            "Limitez-vous à quatre ou cinq critères indispensables. Au-delà, vous cherchez une personne qui n’existe pas, ou qui n’a aucune raison de quitter son poste actuel.",
          ),
        ],
      },
      {
        id: "decrire-le-contexte",
        title: "Décrire aussi le contexte",
        blocks: [
          p(
            "Les candidats ne choisissent pas seulement un métier. Ils choisissent une équipe, un responsable, un lieu et un rythme. Un ingénieur habitué aux grands groupes ne vivra pas de la même façon une entreprise de vingt personnes où tout se décide dans le couloir.",
          ),
          p("Avant de lancer la recherche, mettez par écrit\u00a0:"),
          ul(
            "la taille de l’équipe et le style de management\u00a0;",
            "les déplacements, les horaires et les contraintes de site\u00a0;",
            "les moyens dont la personne disposera vraiment\u00a0;",
            "les raisons pour lesquelles le poste est ouvert.",
          ),
          p(
            "Présenter honnêtement ces éléments, y compris les moins confortables, évite des départs rapides. Un candidat bien informé qui refuse votre poste vous rend service.",
          ),
        ],
      },
      {
        id: "accorder-les-decideurs",
        title: "Accorder les décideurs avant le premier entretien",
        blocks: [
          p(
            "Beaucoup de recrutements se bloquent à la fin, quand deux décideurs découvrent qu’ils ne cherchaient pas la même personne. Réunissez-les au départ, une demi-heure suffit. Validez ensemble les critères, l’ordre de priorité et la manière de trancher en cas de désaccord.",
          ),
          p(
            "Profitez-en pour fixer les étapes\u00a0: qui rencontre les candidats, dans quel ordre, avec quelles questions. Un processus clair donne une image sérieuse de l’entreprise et permet de répondre à chacun dans un délai correct.",
          ),
          p(
            "Ce travail préparatoire paraît long. Il devient pourtant votre meilleur outil\u00a0: il guide l’annonce, structure les entretiens et sert de référence pour l’intégration. C’est pourquoi l’analyse du besoin est toujours la première étape de notre méthode de recrutement.",
          ),
        ],
      },
    ],
    takeaways: [
      "Interrogez ceux qui connaissent le travail au quotidien, pas seulement la direction.",
      "Gardez quatre ou cinq critères indispensables, tous vérifiables.",
      "Décrivez le contexte avec franchise, contraintes comprises.",
      "Mettez les décideurs d’accord avant de rencontrer le premier candidat.",
    ],
  },
  {
    slug: "preparer-une-evolution-de-carriere",
    type: "article",
    category: "carriere",
    title: "Préparer une évolution de carrière sans se précipiter",
    excerpt:
      "Envie de changement, lassitude, proposition inattendue\u00a0: avant de décider, quelques étapes simples permettent d’y voir plus clair.",
    date: "2026-11-24",
    image: "article-carriere",
    intro:
      "L’envie d’évoluer arrive rarement au bon moment. Elle naît d’une réunion de trop, d’un collègue qui part ou d’une proposition reçue un soir. Elle mérite pourtant mieux qu’une décision prise dans la fatigue ou l’enthousiasme. Voici une façon de préparer la suite avec méthode.",
    sections: [
      {
        id: "comprendre-ce-qui-doit-changer",
        title: "Comprendre ce qui doit changer",
        blocks: [
          p(
            "Vouloir partir n’est pas un projet. C’est un signal, et il faut le traduire. Est-ce le métier qui ne vous convient plus, l’entreprise, la relation avec votre responsable, ou simplement la charge du moment\u00a0? Chaque réponse conduit à une décision différente.",
          ),
          p(
            "Pendant deux semaines, notez chaque soir ce qui vous a donné de l’énergie et ce qui vous en a retiré. L’exercice prend trois minutes. Il fait apparaître des constantes que la mémoire efface. Vous découvrirez peut-être que vous aimez toujours votre métier, mais plus la façon dont vous l’exercez.",
          ),
          quote("Vouloir partir n’est pas un projet."),
        ],
      },
      {
        id: "faire-inventaire-de-ses-acquis",
        title: "Faire l’inventaire de ses acquis",
        blocks: [
          p(
            "Nous décrivons souvent notre parcours par des intitulés de poste. Ils disent peu de choses. Reprenez plutôt cinq réalisations dont vous êtes satisfait et racontez-les simplement\u00a0: la situation de départ, ce que vous avez fait, ce qui a changé.",
          ),
          p("Relisez ensuite ces récits en cherchant\u00a0:"),
          ul(
            "les compétences qui reviennent d’une réalisation à l’autre\u00a0;",
            "les conditions dans lesquelles vous travaillez le mieux\u00a0;",
            "les sujets sur lesquels vos collègues viennent vous consulter.",
          ),
          p(
            "Vous obtenez une matière concrète. Elle nourrira votre CV, vos entretiens et surtout votre réflexion. Demandez aussi à deux ou trois personnes de confiance ce qu’elles voient comme vos points forts\u00a0: leurs réponses surprennent souvent.",
          ),
        ],
      },
      {
        id: "tester-la-cible",
        title: "Tester la cible avant de sauter",
        blocks: [
          p(
            "Un métier vu de loin paraît toujours plus simple. Avant de vous engager, confrontez votre idée au terrain. Rencontrez des personnes qui exercent la fonction visée et posez-leur des questions précises\u00a0: que font-elles le lundi matin, qu’est-ce qui les fatigue, qu’auraient-elles aimé savoir avant\u00a0?",
          ),
          p(
            "Cherchez aussi des façons d’essayer à petite échelle. Un projet transversal, un remplacement, une formation courte ou une mission associative donnent des informations qu’aucune lecture ne remplace.",
          ),
          p(
            "Si l’écart entre votre profil et la cible reste important, ce n’est pas un échec. C’est une distance à parcourir. Listez ce qui vous manque et distinguez ce qui s’apprend de ce qui relève de l’expérience.",
          ),
        ],
      },
      {
        id: "construire-un-plan",
        title: "Construire un plan qui tient dans votre vie",
        blocks: [
          p(
            "Un bon plan est modeste. Il tient compte de votre famille, de vos finances et de votre énergie. Découpez-le en étapes courtes\u00a0:",
          ),
          ol(
            "Choisissez une cible principale et une solution de repli acceptable.",
            "Fixez une action par semaine, comme un appel, une candidature ou une lecture.",
            "Prévoyez un point tous les mois pour ajuster la direction.",
            "Décidez à l’avance de ce qui vous ferait renoncer ou accélérer.",
          ),
          p(
            "Parlez-en aussi dans votre entreprise, si le climat le permet. Une évolution interne se prépare, et votre responsable ne peut pas deviner vos attentes. Présentez ce que vous souhaitez apprendre plutôt que ce que vous voulez quitter.",
          ),
          p(
            "Enfin, ne restez pas seul avec vos questions. Un regard extérieur aide à repérer les fausses évidences et à garder le cap quand le doute revient. C’est précisément le rôle d’un accompagnement\u00a0: non pas décider à votre place, mais vous aider à décider en connaissance de cause.",
          ),
        ],
      },
    ],
    takeaways: [
      "Identifiez ce qui doit changer\u00a0: le métier, l’entreprise, la relation ou la charge.",
      "Décrivez vos réalisations plutôt que vos intitulés de poste.",
      "Rencontrez des personnes qui exercent le métier visé.",
      "Avancez par petites étapes, avec un point régulier.",
    ],
  },
  {
    slug: "premiers-mois-dun-nouveau-manager",
    type: "article",
    category: "management",
    title: "Les premiers mois d’un nouveau manager",
    excerpt:
      "Passer d’expert à responsable d’équipe demande un autre métier. Quelques repères pour prendre sa place sans brûler les étapes.",
    date: "2026-11-05",
    image: "article-management",
    intro:
      "On devient souvent manager parce que l’on était bon dans son métier. Le lendemain de la nomination, les règles changent\u00a0: ce n’est plus votre travail qui compte, c’est celui que vous rendez possible. Cette transition est exigeante, et elle se prépare.",
    sections: [
      {
        id: "ecouter-avant-de-transformer",
        title: "Écouter avant de transformer",
        blocks: [
          p(
            "Les nouveaux responsables ressentent une pression\u00a0: montrer vite qu’ils méritent leur place. Ils changent alors, parfois en quelques jours, une organisation qu’ils ne comprennent pas encore. Résistez à cette tentation. Consacrez vos premières semaines à rencontrer chaque membre de l’équipe en tête-à-tête.",
          ),
          p("Posez les mêmes questions à tous et prenez des notes\u00a0:"),
          ul(
            "Qu’est-ce qui fonctionne bien et qu’il faut absolument garder\u00a0?",
            "Qu’est-ce qui vous fait perdre du temps\u00a0?",
            "Qu’attendez-vous de moi\u00a0?",
          ),
          p(
            "À la fin de ce tour, partagez avec l’équipe ce que vous avez compris. Vous montrez ainsi que la parole a été entendue, et vous corrigez au passage vos erreurs d’interprétation.",
          ),
        ],
      },
      {
        id: "clarifier-les-regles",
        title: "Clarifier les règles du jeu",
        blocks: [
          p(
            "Une équipe supporte bien l’exigence. Elle supporte mal le flou. Dites clairement qui décide de quoi, quels sujets doivent remonter jusqu’à vous et lesquels peuvent être réglés sans vous. Précisez comment vous souhaitez être informé et à quel rythme.",
          ),
          quote("Une équipe supporte bien l’exigence. Elle supporte mal le flou."),
          p(
            "Pour chaque collaborateur, formulez deux ou trois priorités, pas davantage. Une priorité utile décrit un résultat attendu et une échéance. «\u00a0Améliorer le suivi des commandes\u00a0» reste vague. «\u00a0Que chaque client connaisse sa date de livraison dès la commande\u00a0» donne une direction que chacun peut comprendre.",
          ),
        ],
      },
      {
        id: "apprendre-a-deleguer",
        title: "Apprendre à déléguer",
        blocks: [
          p(
            "Le piège le plus courant est de continuer à faire son ancien travail. Il rassure, il est visible et on le fait bien. Pendant ce temps, personne ne s’occupe de l’équipe.",
          ),
          p(
            "Déléguer ne consiste pas à se débarrasser d’une tâche. Procédez en quatre temps\u00a0:",
          ),
          ol(
            "Expliquez le résultat attendu et la raison pour laquelle il compte.",
            "Vérifiez que la personne dispose du temps, de l’information et des moyens nécessaires.",
            "Convenez de points d’étape, puis laissez travailler.",
            "Faites le bilan ensemble, y compris lorsque tout s’est bien passé.",
          ),
          p(
            "Acceptez qu’une tâche soit réalisée autrement que vous ne l’auriez fait. Si le résultat est bon, la méthode appartient à celui qui l’a choisie.",
          ),
        ],
      },
      {
        id: "installer-un-rythme",
        title: "Installer un rythme d’échanges",
        blocks: [
          p(
            "Les retours les plus utiles sont courts et proches des faits. Décrivez ce que vous avez observé, l’effet produit et ce que vous attendez pour la suite. Faites-le aussi pour ce qui va bien\u00a0: une reconnaissance précise vaut mieux qu’un compliment général.",
          ),
          p(
            "Un entretien individuel régulier, même bref, évite que les tensions s’accumulent. Laissez la personne choisir le premier sujet, puis abordez les vôtres. Ce rendez-vous est le sien autant que le vôtre. Évitez de l’annuler\u00a0: c’est souvent là que se disent les choses importantes.",
          ),
          p(
            "Gardez aussi du temps pour vous. Le rôle de manager isole parfois, surtout quand on encadre d’anciens collègues. Échanger avec d’autres responsables, se former ou travailler avec un coach permet de prendre du recul et d’éviter de tout porter seul.",
          ),
        ],
      },
    ],
    takeaways: [
      "Rencontrez chacun avant de modifier l’organisation.",
      "Donnez deux ou trois priorités claires par personne.",
      "Déléguez un résultat, pas une façon de faire.",
      "Maintenez des entretiens individuels réguliers.",
    ],
  },
  {
    slug: "guide-cv",
    type: "guide",
    category: "carriere",
    title: "Rédiger un CV clair et convaincant",
    excerpt:
      "Structure, formulation, relecture\u00a0: l’essentiel pour un CV qui se lit vite et bien.",
    date: "2026-10-20",
    image: "article-carriere",
    intro:
      "Un recruteur parcourt d’abord un CV avant de le lire. Votre objectif est donc simple\u00a0: lui permettre de comprendre en quelques instants qui vous êtes, ce que vous savez faire et ce que vous cherchez.",
    sections: [
      {
        id: "structure",
        title: "Adopter une structure simple",
        blocks: [
          p(
            "Une page suffit pour un début de carrière, deux pages conviennent à un parcours plus long. Choisissez une police lisible, des marges confortables et un ordre qui ne surprend pas\u00a0:",
          ),
          ol(
            "vos coordonnées et l’intitulé du poste recherché\u00a0;",
            "un résumé de trois lignes\u00a0;",
            "vos expériences, de la plus récente à la plus ancienne\u00a0;",
            "votre formation\u00a0;",
            "vos langues, outils et habilitations.",
          ),
          p(
            "Évitez les graphiques de compétences et les jauges. Ils occupent de la place et ne disent rien de votre niveau réel.",
          ),
        ],
      },
      {
        id: "experiences",
        title: "Décrire des résultats, pas des tâches",
        blocks: [
          p(
            "Pour chaque expérience, indiquez l’employeur, le lieu, les dates et une phrase de contexte. Ajoutez ensuite trois à cinq réalisations. Commencez chaque ligne par un verbe\u00a0: piloter, négocier, réduire, former, construire.",
          ),
          p(
            "Comparez «\u00a0Chargé du suivi des chantiers\u00a0» avec «\u00a0Suivi de trois chantiers de logements, de la préparation à la réception\u00a0». La seconde formulation donne une échelle et une responsabilité. Utilisez des chiffres quand ils sont exacts, et seulement dans ce cas.",
          ),
          quote("Utilisez des chiffres quand ils sont exacts, et seulement dans ce cas."),
        ],
      },
      {
        id: "adapter",
        title: "Adapter le CV à chaque offre",
        blocks: [
          p(
            "Relisez l’annonce et relevez les cinq termes les plus importants. S’ils correspondent à votre expérience, ils doivent apparaître dans votre CV, avec les mêmes mots. Remontez les réalisations les plus proches du poste et raccourcissez les autres.",
          ),
          p(
            "Adapter ne veut pas dire embellir. Une compétence exagérée se découvre dès l’entretien technique et fait douter du reste. Si vous débutez dans un domaine, écrivez-le simplement\u00a0: «\u00a0notions\u00a0» est un mot honnête.",
          ),
        ],
      },
      {
        id: "relecture",
        title: "Relire avant d’envoyer",
        blocks: [
          p("Avant l’envoi, prenez dix minutes pour vérifier ces points\u00a0:"),
          ul(
            "les dates se suivent et les interruptions sont expliquées en quelques mots\u00a0;",
            "le numéro de téléphone et l’adresse email sont exacts\u00a0;",
            "le fichier est au format PDF et porte votre nom\u00a0;",
            "une autre personne a relu l’orthographe.",
          ),
          p(
            "Lisez enfin votre CV à voix haute. Une phrase difficile à dire est une phrase à réécrire. Conservez une version complète de votre parcours\u00a0: vous y puiserez à chaque nouvelle candidature, sans repartir de zéro.",
          ),
        ],
      },
    ],
    takeaways: [
      "Une structure classique et aérée se lit mieux qu’une mise en page originale.",
      "Chaque expérience montre un contexte, une action et un résultat.",
      "Les mots de l’annonce doivent se retrouver dans votre CV s’ils sont vrais.",
    ],
  },
  {
    slug: "guide-lettre-de-motivation",
    type: "guide",
    category: "carriere",
    title: "Écrire une lettre de motivation utile",
    excerpt: "Trois paragraphes suffisent, à condition de parler du poste autant que de vous.",
    date: "2026-10-13",
    image: "article-carriere",
    intro:
      "Une lettre de motivation ne répète pas le CV. Elle explique pourquoi ce poste, dans cette entreprise, a du sens pour vous maintenant. Courte et précise, elle peut faire la différence entre deux parcours proches.",
    sections: [
      {
        id: "avant-ecrire",
        title: "Se renseigner avant d’écrire",
        blocks: [
          p(
            "Consacrez un moment à l’entreprise\u00a0: son activité, ses projets récents, ses implantations. Relisez l’annonce et repérez le problème que le recrutement doit résoudre. Une équipe grandit, un site ouvre, un responsable part\u00a0: votre lettre répondra à cette situation.",
          ),
          p(
            "Si vous répondez à un cabinet et que l’entreprise n’est pas nommée, concentrez-vous sur le métier, le secteur et le lieu. Personne ne vous reprochera de ne pas connaître un nom qui n’est pas indiqué.",
          ),
        ],
      },
      {
        id: "trois-paragraphes",
        title: "Construire trois paragraphes",
        blocks: [
          ol(
            "Le poste\u00a0: ce que vous avez compris du besoin et ce qui vous attire.",
            "Vous\u00a0: une ou deux expériences qui répondent directement à ce besoin.",
            "La suite\u00a0: votre disponibilité et votre souhait d’en parler de vive voix.",
          ),
          p(
            "Le deuxième paragraphe est le plus important. Choisissez un exemple et racontez-le en quelques phrases\u00a0: la situation, votre action, ce qui en est résulté. Une seule histoire précise vaut mieux qu’une liste de qualités.",
          ),
          quote("Une seule histoire précise vaut mieux qu’une liste de qualités."),
        ],
      },
      {
        id: "ton",
        title: "Trouver le ton juste",
        blocks: [
          p(
            "Écrivez comme vous parleriez à un responsable que vous respectez\u00a0: poliment, simplement, sans formules anciennes. Remplacez «\u00a0je me permets de vous adresser ma candidature\u00a0» par une phrase qui dit quelque chose du poste.",
          ),
          p("Quelques habitudes à éviter\u00a0:"),
          ul(
            "les adjectifs sans preuve, comme rigoureux, dynamique ou motivé\u00a0;",
            "les flatteries sur l’entreprise\u00a0;",
            "les excuses pour une compétence qui vous manque\u00a0;",
            "la même lettre envoyée partout.",
          ),
          p(
            "Si vous changez de métier, dites pourquoi en une phrase et montrez ce que votre expérience précédente apporte au nouveau poste.",
          ),
        ],
      },
      {
        id: "verifier",
        title: "Vérifier l’essentiel",
        blocks: [
          p(
            "Une lettre tient sur une demi-page à une page. Vérifiez le nom du destinataire, l’intitulé exact du poste et l’orthographe. Laissez reposer le texte quelques heures, puis relisez-le en vous mettant à la place du recruteur\u00a0: comprend-il pourquoi vous\u00a0?",
          ),
          p(
            "Si la candidature se fait par email, placez l’essentiel dans le corps du message, en quelques lignes, et joignez la lettre au format PDF avec votre CV. Indiquez l’intitulé du poste dans l’objet.",
          ),
        ],
      },
    ],
    takeaways: [
      "Parlez du besoin de l’entreprise avant de parler de vous.",
      "Appuyez-vous sur un exemple vécu et précis.",
      "Une page au maximum, relue à tête reposée.",
    ],
  },
  {
    slug: "guide-entretien-embauche",
    type: "guide",
    category: "carriere",
    title: "Réussir son entretien d’embauche",
    excerpt:
      "Préparer ses exemples, écouter, poser des questions\u00a0: un entretien est un échange.",
    date: "2026-10-06",
    image: "article-carriere",
    intro:
      "Un entretien n’est pas un examen. C’est une conversation entre deux parties qui cherchent à savoir si elles peuvent travailler ensemble. Une bonne préparation vous rend plus disponible pour écouter et répondre avec naturel.",
    sections: [
      {
        id: "preparer",
        title: "Préparer cinq exemples",
        blocks: [
          p(
            "Les recruteurs s’intéressent à ce que vous avez réellement fait. Préparez cinq situations professionnelles variées\u00a0: une réussite, une difficulté, un désaccord, une erreur et un travail d’équipe.",
          ),
          p("Pour chacune, retenez quatre éléments\u00a0:"),
          ul(
            "le contexte, en une phrase\u00a0;",
            "votre rôle exact\u00a0;",
            "ce que vous avez décidé ou réalisé\u00a0;",
            "le résultat et ce que vous en avez appris.",
          ),
          p("Ces exemples vous serviront pour la plupart des questions, même inattendues."),
        ],
      },
      {
        id: "pendant",
        title: "Répondre avec précision",
        blocks: [
          p(
            "Écoutez la question jusqu’au bout. Prenez une seconde avant de répondre, et demandez une précision si nécessaire. Une réponse de deux minutes suffit en général\u00a0: votre interlocuteur relancera s’il souhaite en savoir plus.",
          ),
          p(
            "Si vous ne savez pas, dites-le et expliquez comment vous chercheriez la réponse. Reconnaître une limite inspire davantage confiance qu’une réponse approximative.",
          ),
          quote("Reconnaître une limite inspire davantage confiance qu’une réponse approximative."),
          p(
            "Parlez de vos anciens employeurs avec mesure. Vous pouvez expliquer un départ sans accuser personne\u00a0: décrivez ce que vous recherchez désormais, et ce que ces expériences vous ont apporté.",
          ),
        ],
      },
      {
        id: "questions",
        title: "Poser vos propres questions",
        blocks: [
          p(
            "Vos questions montrent votre compréhension du poste. Elles vous aident aussi à décider. Vous pouvez demander, par exemple\u00a0:",
          ),
          ul(
            "Quelles seront les priorités des premiers mois\u00a0?",
            "Comment l’équipe est-elle organisée\u00a0?",
            "Qu’est-ce qui rend ce poste difficile\u00a0?",
            "Quelles sont les prochaines étapes du recrutement\u00a0?",
          ),
          p(
            "Le sujet de la rémunération a sa place dans l’échange. Renseignez-vous avant sur les pratiques du secteur et annoncez une attente réfléchie, sans agressivité ni gêne.",
          ),
        ],
      },
      {
        id: "apres",
        title: "Garder le contact après l’entretien",
        blocks: [
          p(
            "Le jour même, notez vos impressions, les points forts de l’échange et les questions restées ouvertes. Envoyez ensuite un court message de remerciement qui rappelle votre intérêt et complète, si besoin, une réponse.",
          ),
          p(
            "En cas de refus, demandez un retour avec courtoisie. Il vous aidera pour la suite, et une relation bien entretenue peut mener à une autre proposition.",
          ),
        ],
      },
    ],
    takeaways: [
      "Cinq exemples bien préparés couvrent la plupart des questions.",
      "Une réponse courte et honnête vaut mieux qu’un long discours.",
      "Vos questions comptent autant que vos réponses.",
    ],
  },
];

export const articlesIn: Record<Locale, Article[]> = {
  fr: articles,
  en: articles.map((article) => ({ ...article, ...articleTextsEn[article.slug] })),
};

export const getArticle = (slug: string, locale: Locale) =>
  articlesIn[locale].find((article) => article.slug === slug);

export function articleText(article: Article): string {
  return [
    article.intro,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.blocks
        .filter((block) => block.type !== "quote")
        .flatMap((block) => ("items" in block ? block.items : [block.text])),
    ]),
    ...article.takeaways,
  ].join(" ");
}

export const wordCount = (article: Article) =>
  articleText(article)
    .split(/\s+/)
    .filter((word) => /[\p{L}\d]/u.test(word)).length;

export const readingTime = (article: Article) => Math.max(1, Math.round(wordCount(article) / 200));

export const usedCategories = (Object.keys(categories) as Category[]).filter((category) =>
  articles.some((article) => article.category === category),
);

export type ArticleFilters = { q?: string | undefined; categorie?: Category | undefined };

export function filterArticles({ q, categorie }: ArticleFilters, locale: Locale): Article[] {
  return articlesIn[locale].filter(
    (article) =>
      (!categorie || article.category === categorie) &&
      (!q ||
        matchesQuery(
          [
            article.title,
            article.excerpt,
            categoryLabel(article.category, locale),
            articleText(article),
          ].join(" "),
          q,
        )),
  );
}

export function relatedArticles(article: Article, locale: Locale, count = 2): Article[] {
  const score = (other: Article) =>
    (other.category === article.category ? 2 : 0) + (other.type === article.type ? 1 : 0);
  return articlesIn[locale]
    .filter((other) => other.slug !== article.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}
