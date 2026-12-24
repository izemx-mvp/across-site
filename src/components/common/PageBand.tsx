import type { ReactNode } from "react";

/** The opening of the practical pages: the blue of the logo and its three bars, standing. */
export function PageBand({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark plane-blue relative overflow-hidden text-white [--glow:84%]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[clamp(1.25rem,4.5vw,4.5rem)] flex w-[30%] items-end gap-[6%] max-md:hidden"
      >
        <span className="h-[34%] flex-1 rounded-t-full bg-white/35" />
        <span className="h-[50%] flex-1 rounded-t-full bg-white/65" />
        <span className="h-[66%] flex-1 rounded-t-full bg-white" />
      </div>
      <div className="wrap relative pb-14 pt-32 md:pb-20 md:pt-44">
        <h1 className="title-xl max-w-[12ch]">{title}</h1>
        <p className="lede mt-6 md:max-w-[52%]">{text}</p>
        {children}
      </div>
    </section>
  );
}
