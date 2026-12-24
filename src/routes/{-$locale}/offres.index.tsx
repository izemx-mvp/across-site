import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal } from "lucide-react";
import { useId, useState } from "react";

import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { JobRow } from "@/components/common/JobRow";
import { PageBand } from "@/components/common/PageBand";
import { SearchInput } from "@/components/common/SearchInput";
import { Spontaneous } from "@/components/common/Spontaneous";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  filterJobs,
  jobFacetsIn,
  jobsIn,
  readFacets,
  type JobFacet,
  type JobFilters,
} from "@/data/jobs";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";
import { searchString } from "@/lib/text";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/{-$locale}/offres/")({
  validateSearch: (search: Record<string, unknown>): JobFilters => {
    const q = searchString(search["q"]);
    return { ...(q && { q }), ...readFacets(search) };
  },
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/offres", ...contentIn[locale].t.jobs.seo });
  },
  component: Jobs,
});

const ALL = "all";

function Jobs() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const { locale, t } = useContent();
  const text = t.jobs;
  const jobFacets = jobFacetsIn[locale];
  const [sheet, setSheet] = useState(false);
  const results = filterJobs(filters, locale);
  const active = jobFacets.filter(({ key }) => filters[key]).length;
  const filtered = active > 0 || !!filters.q;

  const update = (change: JobFilters) =>
    navigate({
      search: (current: JobFilters) =>
        Object.fromEntries(
          Object.entries({ ...current, ...change }).filter(([, value]) => value),
        ) as JobFilters,
      replace: true,
      resetScroll: false,
    });
  const reset = () => navigate({ search: {}, replace: true, resetScroll: false });
  const count = text.count(results.length);

  const facets = jobFacets.map((facet) => (
    <Facet
      key={facet.key}
      facet={facet}
      value={filters[facet.key]}
      onChange={(value) => update({ [facet.key]: value })}
    />
  ));

  return (
    <>
      <PageBand title={t.common.jobs} text={text.intro} />

      <section className="wrap" aria-label={text.results}>
        <div className="flex items-end gap-3 pt-12 lg:grid lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          <SearchInput
            label={text.search}
            placeholder={text.placeholder}
            value={filters.q}
            onCommit={(q) => update({ q })}
            className="flex-1"
          />
          <div className="hidden lg:contents">{facets}</div>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setSheet(true)}
            className={cn(buttonClass({ variant: "outline" }), "shrink-0 px-4 lg:hidden")}
          >
            <SlidersHorizontal className="size-5" aria-hidden="true" />
            {text.filters}
            {active > 0 && ` (${active})`}
          </button>
        </div>

        <div className="mt-8 flex min-h-12 flex-wrap items-center justify-between gap-x-6">
          <p role="status" className="text-lg">
            <span className="font-semibold">{count}</span>
            {filtered && ` ${text.outOf(jobsIn[locale].length)}`}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="text-link min-h-11 cursor-pointer font-semibold"
            >
              {text.clearAll}
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="border-t border-night/20">
            {results.map((job) => (
              <JobRow key={job.slug} job={job} level="h2" />
            ))}
          </ul>
        ) : (
          <div className="border-y border-night/20 py-16">
            <h2 className="title-md max-w-[24ch]">{text.emptyTitle}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{text.emptyText}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <AppLink href="/contact?profil=candidat" className={buttonClass()}>
                {text.sendSpontaneous}
              </AppLink>
              <button type="button" onClick={reset} className={buttonClass({ variant: "outline" })}>
                {t.common.seeAllJobs}
              </button>
            </div>
          </div>
        )}
      </section>

      <Spontaneous />

      <Sheet open={sheet} onOpenChange={setSheet}>
        <SheetContent
          side="bottom"
          className="max-h-[92dvh] overflow-y-auto rounded-t-lg p-5 data-[state=open]:duration-300 [&>button]:grid [&>button]:size-11 [&>button]:place-items-center [&>button]:right-2 [&>button]:top-2"
        >
          <SheetTitle className="font-serif text-2xl font-normal">{text.filterTitle}</SheetTitle>
          <SheetDescription className="sr-only">{text.filterHint}</SheetDescription>
          <div className="mt-6 grid gap-5">{facets}</div>
          <div className="mt-7 flex gap-3">
            <SheetClose className={cn(buttonClass(), "flex-1")}>{text.show(count)}</SheetClose>
            {active > 0 && (
              <button type="button" onClick={reset} className={buttonClass({ variant: "outline" })}>
                {text.clear}
              </button>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function Facet({
  facet,
  value,
  onChange,
}: {
  facet: JobFacet;
  value: string | undefined;
  onChange: (value: string | undefined) => void;
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block font-semibold">
        {facet.label}
      </label>
      <Select
        value={value ?? ALL}
        onValueChange={(next) => onChange(next === ALL ? undefined : next)}
      >
        <SelectTrigger
          id={id}
          className={cn(
            "h-12 border-input bg-white px-3.5 text-base shadow-none hover:border-night focus:border-night focus:shadow-[0_0_0_3px_var(--brand)] focus:ring-0",
            value && "border-night font-semibold",
          )}
        >
          <SelectValue>
            {facet.options.find((option) => option.value === value)?.label ?? facet.all}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {[{ value: ALL, label: facet.all }, ...facet.options].map((option) => (
            <SelectItem key={option.value} value={option.value} className="min-h-11 text-base">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
