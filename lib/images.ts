import manifest from "./images.json";

export type ImageName = keyof typeof manifest;

type Entry = { w: number; h: number; widths: number[] };

export function imageEntry(name: ImageName): Entry {
  return (manifest as Record<string, Entry>)[name];
}

/** Pre-generated WebP variants live in /public/img as `<name>-<width>.webp`. */
export function srcFor(name: ImageName, width?: number) {
  const { widths } = imageEntry(name);
  const w = width ? widths.find((x) => x >= width) ?? widths[widths.length - 1] : widths[widths.length - 1];
  return `/img/${name}-${w}.webp`;
}

export function srcSetFor(name: ImageName) {
  return imageEntry(name)
    .widths.map((w) => `/img/${name}-${w}.webp ${w}w`)
    .join(", ");
}
