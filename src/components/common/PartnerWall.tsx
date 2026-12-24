import type { Partner } from "@/data/partners";
import { getPartnerLogo } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * Partner logos in equal white tiles, so files of any shape or background sit well together.
 * A missing file shows the name in the same tile. The parent sets the number of columns.
 */
export function PartnerWall({ partners, className }: { partners: Partner[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3 md:gap-4", className)}>
      {partners.map((partner) => {
        const logo = getPartnerLogo(partner.file);
        return (
          <li
            key={partner.file}
            className="group flex h-28 items-center justify-center rounded-xl border border-mist bg-white p-2.5 transition-colors duration-300 hover:border-brand md:h-32 md:p-3"
          >
            {logo ? (
              <img
                src={logo}
                alt={partner.name}
                loading="lazy"
                decoding="async"
                className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="text-balance text-center font-serif text-lg leading-tight">
                {partner.name}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
