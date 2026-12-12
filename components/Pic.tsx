import type { CSSProperties } from "react";
import { imageEntry, srcFor, srcSetFor, type ImageName } from "@/lib/images";

/** Section content height on desktop: screen − header − top/bottom padding. */
export const HS = "(89vh - 72px)";

/**
 * The box an image fills with object-fit: cover, as CSS lengths.
 * dw/dh = desktop (≥1024px) width/height, mw/mh = mobile width/height.
 */
export type Box = { dw: string; dh: string; mw: string; mh: string };

type Props = {
  name: ImageName;
  alt: string;
  box: Box;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  position?: string;
};

/** A cover-cropped image needs max(box width, box height × aspect) pixels of width. */
function coverSizes(box: Box, aspect: number) {
  const a = aspect.toFixed(3);
  return `(min-width: 1024px) max(${box.dw}, calc(${box.dh} * ${a})), max(${box.mw}, calc(${box.mh} * ${a}))`;
}

/**
 * Responsive image without the Next.js optimisation service:
 * pre-sized WebP files + srcset/sizes, lazy below the fold, intrinsic size set to avoid layout shift.
 */
export default function Pic({ name, alt, box, priority, className, style, position }: Props) {
  const { w, h, widths } = imageEntry(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={srcFor(name, widths[0])}
      srcSet={srcSetFor(name)}
      sizes={coverSizes(box, w / h)}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      className={className}
      style={{ objectPosition: position, ...style }}
    />
  );
}
