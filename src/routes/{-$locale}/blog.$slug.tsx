import { createFileRoute, notFound } from "@tanstack/react-router";
import { m, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { Bars } from "@/components/brand/Bars";
import { AppLink } from "@/components/common/AppLink";
import { articleBar, ArticleEntry } from "@/components/common/ArticleEntry";
import { buttonClass } from "@/components/common/button-class";
import { Photo } from "@/components/common/Photo";
import { CopyLink } from "@/components/common/ShareLink";
import { NotFound } from "@/components/layout/NotFound";
import { site } from "@/config/site";
import {
  articlesIn,
  authorIn,
  categoryArea,
  categoryLabel,
  getArticle,
  readingTime,
  relatedArticles,
  type Article,
  type Block,
} from "@/data/articles";
import { useHydrated } from "@/hooks/use-client";
import { contentIn, localeFromParam, localizePath, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { formatDate } from "@/lib/text";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$locale}/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug, localeFromParam(params.locale));
    if (!article) throw notFound();
    return article;
  },
  head: ({ params, loaderData: article }) => {
    const locale = localeFromParam(params.locale);
    const { missingTitle, missingText } = contentIn[locale].t.post;
    if (!article) {
      return pageHead({ locale, title: missingTitle, description: missingText });
    }
    return {
      ...pageHead({
        locale,
        path: `/blog/${article.slug}`,
        title: article.title,
        description: article.excerpt,
        type: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            inLanguage: locale,
            articleSection: categoryLabel(article.category, locale),
            author: { "@type": "Organization", name: authorIn[locale] },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          }),
        },
      ],
    };
  },
  component: Post,
  notFoundComponent: NotFound,
});

function Post() {
  const article = Route.useLoaderData();
  return <PostContent key={article.slug} article={article} />;
}

function PostContent({ article }: { article: Article }) {
  const { locale, t, areas } = useContent();
  const text = t.post;
  const articles = articlesIn[locale];
  const body = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: body, offset: ["start 0.4", "end 0.8"] });
  const area = areas[categoryArea(article.category)];
  const closing = text.closings[area.id];
  const position = articles.findIndex(({ slug }) => slug === article.slug);
  const newer = articles[position - 1];
  const older = articles[position + 1];
  const toc = [
    ...article.sections.map(({ id, title }) => ({ id, title })),
    { id: "a-retenir", title: text.takeaways },
  ];
  const active = useActiveSection(toc.map(({ id }) => id).join(" "));

  return (
    <>
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-18 z-30 h-[3px] origin-left bg-brand md:top-20"
      />
      <article>
        <header className="wrap pt-10 md:pt-14">
          <nav aria-label={text.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-x-2.5 text-muted-foreground">
              <li>
                <AppLink href="/" className="text-link inline-block py-1.5">
                  {text.home}
                </AppLink>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <AppLink href="/blog" className="text-link inline-block py-1.5">
                  {text.blog}
                </AppLink>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <AppLink
                  href={`/blog?categorie=${article.category}`}
                  className="text-link inline-block py-1.5"
                >
                  {categoryLabel(article.category, locale)}
                </AppLink>
              </li>
            </ol>
          </nav>
          <h1 className="title-xl mt-7 max-w-[19ch]">{article.title}</h1>
          <p className="lede mt-6 max-w-[42rem]! text-muted-foreground">{article.excerpt}</p>
          <p className="mt-6 text-muted-foreground">
            {authorIn[locale]},{" "}
            <time dateTime={article.date}>{formatDate(article.date, locale)}</time>.{" "}
            {text.readingTime(readingTime(article))}
          </p>
          <Photo
            name={article.image}
            bar={articleBar(article)}
            priority
            className="mt-10 aspect-[16/10] rounded-md md:aspect-[21/9]"
          />
        </header>

        <div className="wrap grid gap-x-16 pt-12 md:pt-16 lg:grid-cols-[15rem_minmax(0,68ch)_1fr] xl:grid-cols-[17rem_minmax(0,68ch)_1fr]">
          <aside className="mb-10 lg:sticky lg:top-32 lg:mb-0 lg:self-start">
            <details className="group border-y border-night/20 lg:hidden">
              <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                {text.contents}
                <span
                  aria-hidden="true"
                  className="h-4 w-[5px] rounded-full bg-brand transition-transform group-open:rotate-90"
                />
              </summary>
              <Toc entries={toc} active={active} className="pb-4" />
            </details>
            <nav aria-label={text.contents} className="hidden lg:block">
              <p className="mb-3 font-semibold">{text.contents}</p>
              <Toc entries={toc} active={active} />
            </nav>
          </aside>

          <div ref={body} className="text-[1.125rem] leading-[1.75]">
            <p className="text-pretty font-serif text-[1.35rem] leading-[1.55]">{article.intro}</p>
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="pt-11">
                <h2 className="title-md">{section.title}</h2>
                {section.blocks.map((block, index) => (
                  <PostBlock key={index} block={block} />
                ))}
              </section>
            ))}
            <section id="a-retenir" className="pt-12">
              <div className="rounded-md bg-tint px-6 py-8 sm:px-9">
                <h2 className="title-md">{text.takeaways}</h2>
                <ul className="mt-5 space-y-3">
                  {article.takeaways.map((item) => (
                    <li key={item} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-4 w-[5px] shrink-0 rounded-full bg-brand"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <Share article={article} />
          </div>
        </div>
      </article>

      <section data-area={area.id} className="on-dark mt-20 bg-night text-white">
        <div className="wrap grid items-center gap-x-14 gap-y-8 py-16 md:grid-cols-[auto_1fr_auto] md:py-20">
          <Bars active={area.index} className="size-20" />
          <div>
            <h2 className="title-lg">{closing.title}</h2>
            <p className="mt-3 text-lg text-mist">{closing.text}</p>
          </div>
          <AppLink href={area.action.href} className={buttonClass({ variant: "gold" })}>
            {area.action.label}
          </AppLink>
        </div>
      </section>

      <div className="wrap py-16 md:py-24">
        <nav
          aria-label={text.others}
          className="grid gap-x-10 border-b border-night/20 pb-10 md:grid-cols-2"
        >
          {[
            { label: text.previous, item: older },
            { label: text.next, item: newer },
          ].map(({ label, item }, index) =>
            item ? (
              <AppLink
                key={label}
                href={`/blog/${item.slug}`}
                className={cn("group block py-4", index === 1 && "md:col-start-2 md:text-right")}
              >
                <span className="text-muted-foreground">{label}</span>
                <span className="title-sm mt-1 block underline-offset-4 group-hover:underline">
                  {item.title}
                </span>
              </AppLink>
            ) : null,
          )}
        </nav>
        <h2 className="title-md mt-14">{text.related}</h2>
        <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          {relatedArticles(article, locale).map((other) => (
            <ArticleEntry key={other.slug} article={other} />
          ))}
        </div>
      </div>
    </>
  );
}

function PostBlock({ block }: { block: Block }) {
  if (block.type === "quote") {
    return (
      <aside className="my-9 border-l-[5px] border-gold pl-6">
        <p className="text-balance font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.25]">
          {block.text}
        </p>
      </aside>
    );
  }
  if (block.type === "p") return <p className="mt-5">{block.text}</p>;
  if (block.type === "ol") {
    return (
      <ol className="mt-5 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-brand">
        {block.items.map((item) => (
          <li key={item} className="pl-2">
            {item}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="mt-5 space-y-2.5">
      {block.items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden="true" className="mt-2 h-4 w-[5px] shrink-0 rounded-full bg-soft" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Toc({
  entries,
  active,
  className,
}: {
  entries: { id: string; title: string }[];
  active: string | undefined;
  className?: string;
}) {
  return (
    <ol className={cn("text-base leading-snug", className)}>
      {entries.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "flex items-center gap-3 py-2 transition-colors hover:text-night",
              active === id ? "font-semibold text-night" : "text-muted-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-5 w-[5px] shrink-0 rounded-full transition-colors",
                active === id ? "bg-brand" : "bg-mist",
              )}
            />
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

function useActiveSection(ids: string) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const sections = ids
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((node) => node !== null);
    const update = () => {
      const line = window.innerHeight * 0.35;
      setActive(sections.filter((node) => node.getBoundingClientRect().top <= line).at(-1)?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);
  return active;
}

function Share({ article }: { article: Article }) {
  const { locale, t } = useContent();
  const hydrated = useHydrated();
  const url = `${hydrated ? window.location.origin : site.url}${localizePath(`/blog/${article.slug}`, locale)}`;
  const link = "inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline";
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-7 border-t border-night/20 pt-5 text-base">
      <p className="text-muted-foreground">{t.post.share}</p>
      <AppLink
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        className={link}
      >
        LinkedIn
      </AppLink>
      <AppLink
        href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${url}`)}`}
        className={link}
      >
        WhatsApp
      </AppLink>
      <CopyLink />
    </div>
  );
}
