import { AppLink } from "@/components/common/AppLink";
import { ArticleEntry } from "@/components/common/ArticleEntry";
import { JobRow } from "@/components/common/JobRow";
import { articlesIn } from "@/data/articles";
import { featuredJobs } from "@/data/jobs";
import { useContent } from "@/i18n";

export function Latest() {
  const { locale, t } = useContent();
  const latest = articlesIn[locale].filter(({ type }) => type === "article").slice(0, 2);
  return (
    <section className="wrap grid gap-x-20 gap-y-20 border-t border-mist pb-[clamp(4.5rem,10vw,9rem)] pt-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-2">
      <div>
        <h2 className="title-md">{t.common.jobs}</h2>
        <ul className="mt-6 border-t border-night/20">
          {featuredJobs(locale).map((job) => (
            <JobRow key={job.slug} job={job} compact />
          ))}
        </ul>
        <AppLink href="/offres" className="text-link mt-6 inline-block py-2 font-semibold">
          {t.common.seeAllJobs}
        </AppLink>
      </div>
      <div>
        <h2 className="title-md">{t.home.blog}</h2>
        <div className="mt-6 space-y-9 border-t border-night/20 pt-6">
          {latest.map((article) => (
            <ArticleEntry key={article.slug} article={article} />
          ))}
        </div>
        <AppLink href="/blog" className="text-link mt-6 inline-block py-2 font-semibold">
          {t.home.readBlog}
        </AppLink>
      </div>
    </section>
  );
}
