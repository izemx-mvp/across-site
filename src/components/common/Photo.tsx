import { Bars, type BarIndex } from "@/components/brand/Bars";
import { getImage, type ImageName } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * A client photograph with the site's grade. Until the file exists, a Night to deep blue surface
 * with the bars holds its place. The parent gives the size, so nothing shifts.
 */
export function Photo({
  name,
  alt = "",
  bar,
  sizes = "100vw",
  priority = false,
  graded = true,
  className,
  imgClassName,
}: {
  name: ImageName;
  alt?: string;
  bar?: BarIndex | undefined;
  sizes?: string;
  priority?: boolean;
  graded?: boolean;
  className?: string | undefined;
  imgClassName?: string | undefined;
}) {
  const image = getImage(name);
  return (
    <div className={cn("relative overflow-hidden", !image && "photo-fallback on-dark", className)}>
      {image ? (
        <>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.srcSet ? sizes : undefined}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className={cn(
              "absolute inset-0 size-full object-cover",
              graded && "photo-graded",
              imgClassName,
            )}
          />
          {graded && <span aria-hidden="true" className="photo-grade absolute inset-0" />}
        </>
      ) : (
        <Bars
          active={bar}
          className="absolute -bottom-[2%] right-[6%] h-[78%] w-auto max-w-[80%] text-white opacity-30"
        />
      )}
    </div>
  );
}
