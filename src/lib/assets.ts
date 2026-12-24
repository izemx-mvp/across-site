/*
 * Resolves client files by base name, whatever their extension. A missing file returns undefined
 * and the calling component shows its designed fallback; adding the file is enough to use it.
 *
 * Optional lighter versions are picked up too: name them `hero-coaching-640w.webp`,
 * `hero-coaching-1024w.webp`… next to the original and they are served through srcset.
 */
const imageFiles = import.meta.glob<string>(
  "../assets/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, query: "?url", import: "default" },
);
const partnerFiles = import.meta.glob<string>(
  "../assets/partners/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, query: "?url", import: "default" },
);

function indexByName(files: Record<string, string>) {
  const index = new Map<string, string>();
  for (const [path, url] of Object.entries(files)) {
    const file = path.split("/").pop() ?? "";
    index.set(file.replace(/\.[^.]+$/, "").toLowerCase(), url);
  }
  return index;
}

const images = indexByName(imageFiles);
/** Files saved from the current site keep their names: "maghreb accessoires", "ofptt-EMFMBTP"… */
const partners = new Map(
  [...indexByName(partnerFiles)].map(([name, url]) => [
    name.replace(/^ofptt-/, "").replace(/\s+/g, "-"),
    url,
  ]),
);
const WIDTHS = [480, 640, 768, 960, 1024, 1280, 1600, 1920];

export type ImageName =
  | "founder-portrait"
  | `hero-${"recrutement" | "coaching" | "conseil"}`
  | `page-${"recrutement" | "coaching" | "conseil" | "cabinet"}`
  | `article-${"recrutement" | "carriere" | "management"}`;

export type ResolvedImage = { src: string; srcSet: string | undefined };

export function getImage(name: ImageName): ResolvedImage | undefined {
  const variants = WIDTHS.flatMap((width) => {
    const url = images.get(`${name}-${width}w`);
    return url ? [{ width, url }] : [];
  });
  const src = images.get(name) ?? variants.at(-1)?.url;
  if (!src) return undefined;
  return {
    src,
    srcSet: variants.length
      ? variants.map(({ url, width }) => `${url} ${width}w`).join(", ")
      : undefined,
  };
}

export function getPartnerLogo(file: string): string | undefined {
  return partners.get(file.toLowerCase());
}
