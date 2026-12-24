import type { BarIndex } from "@/components/brand/Bars";
import type { ImageName } from "@/lib/assets";
import { cn } from "@/lib/utils";

import { Photo } from "./Photo";

/**
 * A photograph standing in one of the logo's bars. It always rests on the floor of its section
 * and, where the browser supports it, rises with the scroll.
 */
export function ColumnPhoto({
  name,
  bar,
  rise = true,
  priority,
  sizes = "(max-width: 1023px) 100vw, 45vw",
  className,
  imgClassName,
}: {
  name: ImageName;
  bar?: BarIndex;
  rise?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("column", rise && "column-rise", className)}>
      <Photo
        name={name}
        bar={bar}
        sizes={sizes}
        priority={priority ?? false}
        className="absolute! inset-0"
        imgClassName={imgClassName}
      />
    </div>
  );
}
