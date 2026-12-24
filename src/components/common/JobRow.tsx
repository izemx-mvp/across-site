import { ArrowRight } from "lucide-react";

import { jobPlace, type Job } from "@/data/jobs";
import { cn } from "@/lib/utils";

import { AppLink } from "./AppLink";

export function JobRow({
  job,
  compact = false,
  level: Heading = "h3",
}: {
  job: Job;
  compact?: boolean;
  level?: "h2" | "h3";
}) {
  return (
    <li className="border-b border-night/15">
      <AppLink
        href={`/offres/${job.slug}`}
        className={cn(
          "group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 transition-[padding] md:py-6",
          !compact && "md:grid-cols-[1.7fr_1fr_0.5fr_auto]",
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-4 -left-4 w-[5px] origin-bottom scale-y-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100"
        />
        <span>
          <Heading className="title-sm md:text-[1.45rem]">{job.title}</Heading>
          {!compact && (
            <span className="mt-1 block text-muted-foreground">{job.labels.secteur}</span>
          )}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-2",
            !compact && "md:col-start-2 md:row-start-1 md:text-lg",
          )}
        >
          {jobPlace(job)}
          <span className={cn(!compact && "md:hidden")}>, {job.labels.contrat}</span>
        </span>
        {!compact && (
          <span className="hidden text-lg md:col-start-3 md:row-start-1 md:block">
            {job.labels.contrat}
          </span>
        )}
        <ArrowRight
          aria-hidden="true"
          className={cn(
            "col-start-2 row-span-2 row-start-1 size-5 transition-transform group-hover:translate-x-1",
            !compact && "md:col-start-4 md:row-span-1",
          )}
        />
      </AppLink>
    </li>
  );
}
