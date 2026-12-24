import { describe, expect, it } from "vitest";

import { articlesIn, articleText, filterArticles, wordCount } from "@/data/articles";
import { chatbotIn } from "@/data/chatbot";
import { filterJobs, getJob, jobFacetsIn, jobsIn, readFacets } from "@/data/jobs";
import { contentIn, locales, localeOf, localizePath, stripLocale } from "@/i18n";
import { assistantIn } from "@/lib/chatbot";
import { fileError, MAX_FILE_SIZE } from "@/lib/forms";
import { formatDate, formatNumber } from "@/lib/text";

const { answer, nodeReply } = assistantIn.fr;
const english = assistantIn.en;
const slugs = (question: string) => answer(question).jobs?.map((job) => job.slug);

describe("assistant", () => {
  it.each(locales)(
    "answers every quick reply and never points to a missing step (%s)",
    (locale) => {
      const { intents, nodes, quickReplies } = chatbotIn[locale];
      for (const { node } of quickReplies) expect(nodes[node], node).toBeDefined();
      for (const { node } of intents) expect(nodes[node], node).toBeDefined();
      for (const [id, node] of Object.entries(nodes)) {
        for (const choice of node.choices ?? []) expect(nodes[choice.node], id).toBeDefined();
        expect(node.text).not.toContain("undefined");
      }
    },
  );

  it("finds offers by city and métier", () => {
    const rabat = ["conducteur-de-travaux-tce-rabat", "charge-de-recrutement-rabat"];
    expect(slugs("offres à Rabat")).toEqual(rabat);
    expect(slugs("OFFRE a rabatt")).toEqual(rabat);
    expect(slugs("Avez-vous un poste d'ingénieur à Casablanca ?")).toEqual([
      "ingenieur-genie-civil-casablanca",
    ]);
    expect(slugs("offres à Casablanca")).toHaveLength(3);
  });

  it("says so when no offer matches", () => {
    expect(answer("offres à Oujda").jobs).toBeUndefined();
    expect(answer("offres à Oujda").text).toMatch(/pas trouvé/);
  });

  it.each([
    ["vos horaires ?", "horaires"],
    ["Vous êtes ouverts le samedi ?", "horaires"],
    ["c'est combien ?", "prix"],
    ["quel est le tarif d'un coaching", "prix"],
    ["un rabais ?", "prix"],
    ["Où êtes-vous situés ?", "adresse"],
    ["je veux prendre rdv", "rendez-vous"],
    ["nous voulons recruter un directeur", "recrute"],
    ["candidature spontanée", "spontanee"],
    ["comment postuler ?", "postuler"],
    ["je cherche un emploi", "poste"],
    ["reconvertion professionnelle", "coaching-reconversion"],
    ["qui est le fondateur ?", "fondateur"],
    ["audit rh", "conseil-rh"],
    ["formation pour mes équipes", "formation"],
    ["Bonjour", "bonjour"],
    ["merci beaucoup", "merci"],
    ["au revoir", "au-revoir"],
    ["quelle est la capitale du Japon ?", "inconnu"],
    ["Quel temps fait-il à Casablanca ?", "inconnu"],
    ["xyz", "inconnu"],
  ])("%s", (question, node) => {
    expect(answer(question).text).toBe(nodeReply(node).text);
  });

  it("suggests a guide", () => {
    expect(answer("comment faire un cv").articles?.[0]?.slug).toBe("guide-cv");
    expect(answer("lettre de motivation").articles?.[0]?.slug).toBe("guide-lettre-de-motivation");
  });
});

describe("English assistant", () => {
  const found = (question: string) => english.answer(question).jobs?.map((job) => job.slug);

  it("finds offers by city and profession", () => {
    const rabat = ["conducteur-de-travaux-tce-rabat", "charge-de-recrutement-rabat"];
    expect(found("jobs in Rabat")).toEqual(rabat);
    expect(found("Do you have any engineer positions in Casablanca?")).toEqual([
      "ingenieur-genie-civil-casablanca",
    ]);
    expect(found("job openings in Tangier")).toEqual([
      "responsable-maintenance-industrielle-tanger",
    ]);
    expect(english.answer("jobs in Oujda").text).toMatch(/could not find/);
  });

  it.each([
    ["What are your opening hours?", "horaires"],
    ["Are you open on Saturday?", "horaires"],
    ["how much does it cost?", "prix"],
    ["what is the price of coaching", "prix"],
    ["Where are you located?", "adresse"],
    ["I would like to book an appointment", "rendez-vous"],
    ["we want to hire a director", "recrute"],
    ["speculative application", "spontanee"],
    ["how do I apply?", "postuler"],
    ["I am looking for a job", "poste"],
    ["career change", "coaching-reconversion"],
    ["who is the founder?", "fondateur"],
    ["hr audit", "conseil-rh"],
    ["training for my teams", "formation"],
    ["how long does it take?", "delais"],
    ["Hello", "bonjour"],
    ["thank you very much", "merci"],
    ["goodbye", "au-revoir"],
    ["what is the capital of Japan?", "inconnu"],
    ["What is the weather like in Casablanca?", "inconnu"],
    ["xyz", "inconnu"],
  ])("%s", (question, node) => {
    expect(english.answer(question).text).toBe(english.nodeReply(node).text);
  });

  it("suggests a guide", () => {
    expect(english.answer("how do I write a CV").articles?.[0]?.slug).toBe("guide-cv");
    expect(english.answer("covering letter").articles?.[0]?.slug).toBe(
      "guide-lettre-de-motivation",
    );
  });
});

describe("languages", () => {
  /** Every text of a structure with the path that leads to it. */
  const texts = (value: unknown, path = ""): [string, string][] => {
    if (typeof value === "string") return [[path, value]];
    if (typeof value === "function") return [[path, String(value(2, 3, 4))]];
    if (value instanceof RegExp || !value || typeof value !== "object") return [];
    return Object.entries(value).flatMap(([key, item]) => texts(item, `${path}.${key}`));
  };
  const everything = (locale: (typeof locales)[number]) => ({
    ...contentIn[locale],
    jobs: jobsIn[locale],
    facets: jobFacetsIn[locale],
    articles: articlesIn[locale],
  });

  it("reads and writes the language in the address", () => {
    expect(localeOf("/en")).toBe("en");
    expect(localeOf("/en/coaching")).toBe("en");
    expect(localeOf("/entreprise")).toBe("fr");
    expect(stripLocale("/en")).toBe("/");
    expect(stripLocale("/en/offres/")).toBe("/offres/");
    expect(localizePath("/", "en")).toBe("/en");
    expect(localizePath("/coaching", "en")).toBe("/en/coaching");
    expect(localizePath("/coaching", "fr")).toBe("/coaching");
  });

  it("has the same structure in both languages", () => {
    const paths = (locale: (typeof locales)[number]) =>
      texts(everything(locale)).map(([path]) => path);
    expect(paths("en").sort()).toEqual(paths("fr").sort());
  });

  it("leaves no French in the English texts", () => {
    const names = /Côte d’Ivoire|Ministère de la Culture et de la Communication|Aïcha/g;
    // Addresses, slugs and ids are shared by both languages: they are not texts.
    const address = /^[/a-z0-9?=&#-]+$/;
    const written = [...texts(everything("en")), ...texts(chatbotIn.en)].filter(
      ([, text]) => !address.test(text),
    );
    const suspects = written.filter(([, text]) =>
      /[«»]|[àâçèêëîïôùûœ]|\u00a0|\b(?:le|la|les|des|une|et|vous|nous|votre|nos|pour|avec|dans|sur)\b/i.test(
        text.replace(names, ""),
      ),
    );
    expect(suspects).toEqual([]);
  });

  it("keeps slugs, dates and section addresses identical", () => {
    const shape = (locale: (typeof locales)[number]) => [
      jobsIn[locale].map(({ slug, metier, ville, contrat }) => [slug, metier, ville, contrat]),
      articlesIn[locale].map(({ slug, date, sections }) => [
        slug,
        date,
        sections.map(({ id, blocks }) => [id, blocks.map(({ type }) => type)]),
      ]),
    ];
    expect(shape("en")).toEqual(shape("fr"));
  });

  it("uses neutral filters and still understands older addresses", () => {
    for (const { options } of jobFacetsIn.fr)
      for (const { value } of options) expect(value).toMatch(/^[a-z-]+$/);
    expect(readFacets({ ville: "tanger", contrat: "fixed-term" })).toEqual({
      ville: "tanger",
      contrat: "fixed-term",
    });
    expect(readFacets({ contrat: "CDI", ville: "Kénitra", secteur: "x" })).toEqual({
      contrat: "permanent",
      ville: "kenitra",
    });
  });
});

describe("content", () => {
  it("keeps posts within the agreed length, with a quote taken from the text", () => {
    for (const article of articlesIn.fr) {
      const [min, max] = article.type === "guide" ? [350, 500] : [500, 700];
      const words = wordCount(article);
      expect(words, article.slug).toBeGreaterThanOrEqual(min);
      expect(words, article.slug).toBeLessThanOrEqual(max);
      const quotes = article.sections.flatMap(({ blocks }) =>
        blocks.flatMap((block) => (block.type === "quote" ? [block.text] : [])),
      );
      expect(quotes).toHaveLength(1);
      expect(articleText(article)).toContain(quotes[0]);
    }
  });

  it("filters offers and posts", () => {
    expect(jobsIn.fr).toHaveLength(10);
    expect(filterJobs({ ville: "rabat" }, "fr")).toHaveLength(2);
    expect(filterJobs({ q: "genie CIVIL" }, "fr")[0]?.slug).toBe(
      "ingenieur-genie-civil-casablanca",
    );
    expect(filterJobs({ q: "civil ENGINEER" }, "en")[0]?.slug).toBe(
      "ingenieur-genie-civil-casablanca",
    );
    expect(filterJobs({ ville: "rabat", contrat: "assignment" }, "fr")).toHaveLength(0);
    expect(getJob("inconnue", "en")).toBeUndefined();
    expect(filterArticles({ categorie: "management" }, "en")).toHaveLength(1);
  });

  it("formats dates and figures", () => {
    expect(formatDate("2026-12-01", "fr")).toBe("1er décembre 2026");
    expect(formatNumber(2000, "fr")).toBe("2\u00a0000");
    expect(formatDate("2026-12-01", "en")).toBe("1 December 2026");
    expect(formatNumber(2000, "en")).toBe("2,000");
  });

  it("checks files", () => {
    const file = (name: string, size: number) => {
      const item = new File(["x"], name);
      Object.defineProperty(item, "size", { value: size });
      return item;
    };
    expect(fileError(file("cv.pdf", 1000), contentIn.fr.t.form.files)).toBeUndefined();
    expect(fileError(file("cv.DOCX", 1000), contentIn.fr.t.form.files)).toBeUndefined();
    expect(fileError(file("cv.png", 1000), contentIn.fr.t.form.files)).toMatch(/PDF ou Word/);
    expect(fileError(file("cv.pdf", MAX_FILE_SIZE + 1), contentIn.fr.t.form.files)).toMatch(/5 Mo/);
    expect(fileError(file("cv.png", 1000), contentIn.en.t.form.files)).toMatch(/PDF or Word/);
  });
});
