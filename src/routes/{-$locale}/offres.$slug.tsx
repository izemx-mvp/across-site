import { createFileRoute, notFound } from "@tanstack/react-router";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { JobRow } from "@/components/common/JobRow";
import { CopyLink } from "@/components/common/ShareLink";
import { Spontaneous } from "@/components/common/Spontaneous";
import { NotFound } from "@/components/layout/NotFound";
import { getJob, jobPlace, similarJobs } from "@/data/jobs";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$locale}/offres/$slug")({
  loader: ({ params }) => {
    const job = getJob(params.slug, localeFromParam(params.locale));
    if (!job) throw notFound();
    return job;
  },
  head: ({ params, loaderData: job }) => {
    const locale = localeFromParam(params.locale);
    const text = contentIn[locale].t.job;
    if (!job) {
      return pageHead({ locale, title: text.missingTitle, description: text.missingText });
    }
    return pageHead({
      locale,
      path: `/offres/${job.slug}`,
      title: text.seoTitle(job.title, jobPlace(job)),
      description: text
        .seoDescription(job.labels.contrat, job.experience, job.mission)
        .slice(0, 158),
    });
  },
  component: JobPage,
  notFoundComponent: NotFound,
});

function JobPage() {
  const job = Route.useLoaderData();
  const { locale, t } = useContent();
  const text = t.job;
  const apply = `/contact?profil=candidat&offre=${job.slug}`;
  const facts = [
    [text.place, jobPlace(job)],
    [text.contract, job.labels.contrat],
    [text.experience, job.experience],
    [text.sector, job.labels.secteur],
  ];
  return (
    <>
      <article>
        <header className="border-b border-mist bg-tint">
          <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
            <AppLink href="/offres" className="text-link inline-block py-2 font-medium">
              {text.all}
            </AppLink>
            <h1 className="title-xl mt-6 max-w-[18ch]">{job.title}</h1>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 md:flex md:gap-x-16">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>
        <div className="wrap grid gap-x-20 gap-y-12 py-14 md:py-20 lg:grid-cols-[1fr_18rem]">
          <div className="max-w-[44rem] space-y-12">
            <section>
              <h2 className="title-md">{text.mission}</h2>
              <p className="mt-4 text-lg">{job.mission}</p>
            </section>
            {[
              { title: text.responsibilities, items: job.responsibilities },
              { title: text.profile, items: job.profile },
            ].map(({ title, items }) => (
              <section key={title}>
                <h2 className="title-md">{title}</h2>
                <ul className="mt-5">
                  {items.map((item) => (
                    <li key={item} className="flex gap-4 border-t border-mist py-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-4 w-[5px] shrink-0 rounded-full bg-brand"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <AppLink href={apply} className={cn(buttonClass(), "hidden w-full lg:inline-flex")}>
              {text.apply}
            </AppLink>
            <p className="text-muted-foreground lg:mt-5">{text.applyNote}</p>
            <CopyLink className="mt-3" />
          </aside>
        </div>
      </article>

      <section className="wrap" aria-labelledby="similaires">
        <h2 id="similaires" className="title-md">
          {text.similar}
        </h2>
        <ul className="mt-6 border-t border-night/20">
          {similarJobs(job, locale).map((other) => (
            <JobRow key={other.slug} job={other} />
          ))}
        </ul>
      </section>
      <Spontaneous />

      <div className="sticky bottom-0 z-20 border-t border-mist bg-white px-5 py-3 lg:hidden">
        <AppLink href={apply} className={cn(buttonClass(), "w-full")}>
          {text.apply}
        </AppLink>
      </div>
    </>
  );
}
