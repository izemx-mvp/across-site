import { Bars } from "@/components/brand/Bars";
import { useContent } from "@/i18n";
import { getImage } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * The founder's portrait, never retouched: only its edges
 * melt into the dark background. Without the file, the bars stand in on the same surface.
 */
export function FounderPortrait({ className }: { className?: string }) {
  const { t, site } = useContent();
  const image = getImage("founder-portrait");
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full max-w-[560px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_62%,transparent),linear-gradient(to_bottom,black_72%,transparent)] [mask-composite:intersect]",
        className,
      )}
    >
      {image ? (
        <img
          src={image.src}
          alt={t.common.founderPortrait(site.founder.name, site.founder.role)}
          width={1131}
          height={1391}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <span className="photo-fallback absolute inset-0 text-soft">
          <Bars className="absolute bottom-0 left-[8%] h-[84%] w-auto opacity-45" />
        </span>
      )}
    </div>
  );
}
