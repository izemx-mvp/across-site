import { categoryArea, categoryLabel, readingTime, type Article } from "@/data/articles";
import { areas } from "@/data/services";
import { useContent, useLocale } from "@/i18n";
import { formatDate } from "@/lib/text";
import { cn } from "@/lib/utils";

import { AppLink } from "./AppLink";
import { Photo } from "./Photo";

export const articleBar = (article: Article) => areas[categoryArea(article.category)].index;

export function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  const { locale, t } = useContent();
  return (
    <p className={cn("text-[0.97rem] text-muted-foreground", className)}>
      <time dateTime={article.date}>{formatDate(article.date, locale)}</time>,{" "}
      {t.post.readingTime(readingTime(article))}
    </p>
  );
}

/** `lead` is the featured article, `side` sits beside it, `line` is a text-first row. */
export function ArticleEntry({
  article,
  variant = "side",
  level: Heading = "h3",
}: {
  article: Article;
  variant?: "lead" | "side" | "line";
  level?: "h2" | "h3";
}) {
  const locale = useLocale();
  const lead = variant === "lead";
  const line = variant === "line";
  return (
    <article
      className={cn(
        "group relative",
        lead && "grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16",
        variant === "side" &&
          "grid items-end grid-cols-[6.5rem_1fr] gap-5 sm:grid-cols-[10rem_1fr] sm:gap-7",
        line && "border-t border-night/20 pt-5",
      )}
    >
      {!line && (
        <Photo
          name={article.image}
          bar={articleBar(article)}
          priority={lead}
          sizes={lead ? "(max-width: 1023px) 100vw, 58vw" : "11rem"}
          className={lead ? "aspect-[16/10] rounded-md" : "column aspect-[3/4]"}
        />
      )}
      <div>
        <p className="font-semibold text-deep">{categoryLabel(article.category, locale)}</p>
        <Heading className={cn("mt-2", lead ? "title-lg" : "title-sm md:text-[1.5rem]")}>
          <AppLink
            href={`/blog/${article.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline group-hover:decoration-2"
          >
            {article.title}
          </AppLink>
        </Heading>
        <p
          className={cn(
            "mt-3 text-pretty text-muted-foreground",
            lead && "lede",
            variant === "side" && "max-sm:hidden",
          )}
        >
          {article.excerpt}
        </p>
        <ArticleMeta article={article} className="mt-3" />
      </div>
    </article>
  );
}
