/* Local matching for the assistant: keywords and synonyms, tolerant, with a score threshold. */
import { getArticle, type Article } from "@/data/articles";
import { chatbotIn, type ChatChoice, type ChatLink } from "@/data/chatbot";
import { jobLabelsIn, jobsIn, type Job, type MetierId, type VilleId } from "@/data/jobs";
import { locales, type Locale } from "@/i18n/locale";

import { normalize } from "./text";

export type ChatReply = {
  text: string;
  choices?: ChatChoice[] | undefined;
  links?: ChatLink[] | undefined;
  jobs?: Job[] | undefined;
  articles?: Article[] | undefined;
};
export type ChatMessage = ChatReply & { id: number; from: "assistant" | "visitor" };

const THRESHOLD = 0.6;

const singular = (word: string) => (word.length > 3 ? word.replace(/[sx]$/, "") : word);
const tokenize = (text: string) => normalize(text).split(" ").filter(Boolean).map(singular);

/** Edit distance between two short words, counting a swap of neighbours as one edit. */
function distance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  const at = (i: number, j: number) => rows[i]?.[j] ?? 0;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      let best = Math.min(
        at(i - 1, j) + 1,
        at(i, j - 1) + 1,
        at(i - 1, j - 1) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, at(i - 2, j - 2) + 1);
      }
      const row = rows[i];
      if (row) row[j] = best;
    }
  }
  return at(a.length, b.length);
}

/** Exact words score 1, words with a small typo a little less, others 0. */
function similarity(word: string, target: string): number {
  if (word === target) return 1;
  const length = Math.min(word.length, target.length);
  if (length < 5 || Math.abs(word.length - target.length) > 2) return 0;
  const gap = distance(word, target);
  return gap === 1 ? 0.8 : gap === 2 && length >= 9 ? 0.65 : 0;
}

/** Every word of the phrase must be found. Longer phrases are more specific and score higher. */
function phraseScore(words: string[], phrase: string): number {
  const targets = tokenize(phrase);
  let total = 0;
  for (const target of targets) {
    const best = Math.max(0, ...words.map((word) => similarity(word, target)));
    if (!best) return 0;
    total += best;
  }
  return total / targets.length + (targets.length - 1) * 0.35;
}

const bestPhrase = (words: string[], phrases: string[]) =>
  Math.max(0, ...phrases.map((phrase) => phraseScore(words, phrase)));

/** City names in every language: "Tangier" and "Tanger" are the same place. */
const cities = (Object.keys(jobLabelsIn.fr.ville) as VilleId[]).map((id) => ({
  id,
  names: locales.map((locale) => singular(normalize(jobLabelsIn[locale].ville[id]))),
}));
const cityWords = new Set(cities.flatMap(({ names }) => names));

function createAssistant(locale: Locale) {
  const { greeting, quickReplies, nodes, intents, replies, ...known } = chatbotIn[locale];
  const labels = jobLabelsIn[locale];

  function searchJobs(words: string[]): ChatReply | undefined {
    const asksForJobs = words.some((word) =>
      known.jobWords.some((target) => similarity(word, singular(target))),
    );
    const short = words.length <= 2;
    if (!asksForJobs && !short) return undefined;

    const city = cities.find(({ names }) =>
      words.some((word) =>
        names.some((name) => (asksForJobs ? similarity(word, name) > 0 : word === name)),
      ),
    )?.id;
    const metier = (Object.keys(known.metierSynonyms) as MetierId[]).find(
      (id) => bestPhrase(words, known.metierSynonyms[id]) > 0,
    );
    if (!asksForJobs && !city) return undefined;

    const { allJobs, spontaneous } = replies;
    if (!city && !metier) {
      // A place or a trade we do not know: say so instead of listing unrelated offers.
      if (!known.place.test(words.join(" "))) return undefined;
      return { text: replies.unknownPlace, links: [allJobs, spontaneous] };
    }

    const found = jobsIn[locale].filter(
      (job) => (!city || job.ville === city) && (!metier || job.metier === metier),
    );
    const label = [
      metier && replies.metier(labels.metier[metier]),
      city && replies.city(labels.ville[city]),
    ]
      .filter(Boolean)
      .join(" ");
    if (!found.length) return { text: replies.none(label), links: [spontaneous, allJobs] };
    const query = new URLSearchParams({
      ...(metier ? { metier } : {}),
      ...(city ? { ville: city } : {}),
    });
    return {
      text: replies.found(found.length, label),
      jobs: found.slice(0, 3),
      links: [{ label: replies.seeOnPage, href: `/offres?${query}` }, spontaneous],
    };
  }

  function searchArticles(words: string[]): ChatReply | undefined {
    const best = known.articleTopics
      .map(({ slug, phrases }) => ({ slug, score: bestPhrase(words, phrases) }))
      .sort((a, b) => b.score - a.score)[0];
    const article = best && best.score > 0 ? getArticle(best.slug, locale) : undefined;
    if (article) return { text: replies.article, articles: [article] };
    if (bestPhrase(words, known.blogWords) > 0) {
      return { text: replies.blog, links: [{ label: replies.readBlog, href: "/blog" }] };
    }
    return undefined;
  }

  const openingReply = (): ChatReply => ({ text: greeting, choices: quickReplies });

  const nodeReply = (id: string): ChatReply => nodes[id] ?? nodes["inconnu"] ?? { text: greeting };

  /** Answers a free question, or says plainly that it was not understood. */
  function answer(input: string): ChatReply {
    const words = tokenize(input);
    if (!words.length) return nodeReply("inconnu");

    // "Rabat" is one letter away from "rabais": city names never count as keywords.
    const keywords = words.filter((word) => !cityWords.has(word));
    const ranked = intents
      .map(({ node, weight = 1, phrases }) => ({
        node,
        score: bestPhrase(keywords, phrases) * weight,
      }))
      .filter(({ score }) => score >= THRESHOLD)
      .sort((a, b) => b.score - a.score);
    const top = ranked[0];

    // Prices always win: the answer must be the same whatever else is in the question.
    const timing = ranked.find(({ node }) => node === "delais");
    if (top?.node === "prix" && !(timing && timing.score > 1.2)) return nodeReply("prix");
    if (timing && timing.score > 1.2) return nodeReply("delais");

    const applying = top && ["postuler", "spontanee"].includes(top.node) && top.score >= 1.4;
    if (applying) return nodeReply(top.node);
    if (!top || top.node !== "recrute") {
      const found = searchJobs(words);
      if (found) return found;
    }
    if (!top || top.score < 1.4) {
      const article = searchArticles(words);
      if (article) return article;
    }
    return nodeReply(top?.node ?? "inconnu");
  }

  return { openingReply, nodeReply, answer };
}

export type Assistant = ReturnType<typeof createAssistant>;
export const assistantIn: Record<Locale, Assistant> = {
  fr: createAssistant("fr"),
  en: createAssistant("en"),
};
