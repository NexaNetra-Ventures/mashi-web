import { css } from "@/lib/css";

/**
 * Photo slot. The design's photos aren't bundled as files yet, so without a `src`
 * this renders a tinted placeholder. Drop images in /public/images and pass `src`.
 */
export function Photo({ src, alt, tint, style }: { src?: string; alt: string; tint: string; style: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} style={css(style)} />;
  }
  return <div role="img" aria-label={alt} style={{ ...css(style), background: tint }} />;
}
