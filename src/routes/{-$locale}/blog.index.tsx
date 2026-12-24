import { createFileRoute } from "@tanstack/react-router";

import { AppLink } from "@/components/common/AppLink";
import { ArticleEntry } from "@/components/common/ArticleEntry";
import { buttonClass } from "@/components/common/button-class";
import { PageBand } from "@/components/common/PageBand";
import { SearchInput } from "@/components/common/SearchInput";
import {
  categoryLabel,
  filterArticles,
  usedCategories,
  type ArticleFilters,
} from "@/data/articles";
import { oneOf } from "@/lib/forms";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { searchString } from "@/lib/text";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$locale}/blog/")({
  validateSearch: (search: Record<string, unknown>): ArticleFilters => {
    const q = searchString(search["q"]);
    const categorie = oneOf(search["categorie"], usedCategories);
    return { ...(q && { q }), ...(categorie && { categorie }) };
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/blog", ...contentIn[locale].t.blog.seo });
  },
  component: Blog,
});

function Blog() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const { locale, t } = useContent();
  const text = t.blog;
  const results = filterArticles(filters, locale);
  const [lead, ...others] = results.filter(({ type }) => type === "article");
  const guides = results.filter(({ type }) => type === "guide");
  const filtered = !!(filters.q || filters.categorie);

  const address = (categorie?: string) => {
    const params = new URLSearchParams({
      ...(filters.q ? { q: filters.q } : {}),
      ...(categorie ? { categorie } : {}),
    }).toString();
    return params ? `/blog?${params}` : "/blog";
  };

  return (
    <>
      <PageBand title={text.title} text={text.intro} />
      <div className="wrap pb-28">
        <div className="flex flex-col-reverse justify-between gap-x-12 gap-y-6 border-b border-night/20 py-5 lg:flex-row lg:items-end">
          <nav aria-label={text.categories}>
            <ul className="flex flex-wrap gap-x-7">
              {[undefined, ...usedCategories].map((category) => {
                const current = filters.categorie === category;
                return (
                  <li key={category ?? "tous"}>
                    <AppLink
                      href={address(category)}
                      replace
                      resetScroll={false}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-2.5 text-lg",
                        current ? "font-semibold" : "text-muted-foreground hover:text-night",
                      )}
                    >
                      {current && (
                        <span aria-hidden="true" className="h-4 w-[5px] rounded-full bg-brand" />
                      )}
                      {category ? categoryLabel(category, locale) : text.allTopics}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <SearchInput
            label={text.search}
            placeholder={text.placeholder}
            value={filters.q}
            onCommit={(q) =>
              navigate({
                search: {
                  ...(q && { q }),
                  ...(filters.categorie && { categorie: filters.categorie }),
                },
                replace: true,
                resetScroll: false,
              })
            }
            className="lg:w-96"
          />
        </div>
        <p role="status" className={cn("mt-5", !filtered && "sr-only")}>
          {text.count(results.length)}
        </p>

        {lead && (
          <section aria-label={text.articles} className="mt-12 md:mt-16">
            <ArticleEntry article={lead} variant="lead" level="h2" />
            {others.length > 0 && (
              <div className="mt-16 grid gap-x-16 gap-y-10 border-t border-night/20 pt-10 lg:grid-cols-2">
                {others.map((article) => (
                  <ArticleEntry key={article.slug} article={article} level="h2" />
                ))}
              </div>
            )}
          </section>
        )}

        {guides.length > 0 && (
          <section aria-labelledby="guides" className="mt-20 md:mt-28">
            <h2 id="guides" className="title-lg">
              {text.guides}
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
              {guides.map((article) => (
                <ArticleEntry key={article.slug} article={article} variant="line" />
              ))}
            </div>
          </section>
        )}

        {results.length === 0 && (
          <div className="py-16">
            <h2 className="title-md max-w-[24ch]">{text.emptyTitle}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{text.emptyText}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <AppLink href="/blog" replace resetScroll={false} className={buttonClass()}>
                {text.seeAll}
              </AppLink>
              <AppLink href="/contact?profil=autre" className={buttonClass({ variant: "outline" })}>
                {text.ask}
              </AppLink>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
