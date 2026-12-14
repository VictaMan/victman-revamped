const MEDIA_PREFIXES = ["/media/", "/hero/", "/clips/", "/about/"] as const;

// The media files are not in the repo, so a build without the env var must still point at Cloudinary.
const DEFAULT_MEDIA_BASE = "https://res.cloudinary.com/equncevz";

/** Default max width for delivery. Caps download size for full-bleed / hero tiles. */
const DEFAULT_IMAGE_WIDTH = 1200;

/** Widths used for responsive `srcSet` (mobile → desktop). Includes ~400 for phone tiles. */
export const MEDIA_SRCSET_WIDTHS = [400, 480, 720, 960, 1200] as const;

/** Cloudinary origin for preconnect (no path). */
export function mediaOrigin(): string {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE || DEFAULT_MEDIA_BASE;
  try {
    return new URL(base).origin;
  } catch {
    return DEFAULT_MEDIA_BASE;
  }
}

export type MediaUrlOptions = {
  /** Cloudinary `w_` in CSS pixels (images only). Clamped 64–2400. */
  width?: number;
};

function clampImageWidth(width: number | undefined): number {
  const w = width ?? DEFAULT_IMAGE_WIDTH;
  return Math.min(2400, Math.max(64, Math.round(w)));
}

function isMediaPath(path: string): boolean {
  return (
    typeof path === "string" &&
    MEDIA_PREFIXES.some((prefix) => path.startsWith(prefix)) &&
    !/\.json$/i.test(path)
  );
}

/** Resolve a public media path to its Cloudinary URL. NEXT_PUBLIC_MEDIA_BASE overrides the default base. */
export function mediaUrl(path: string, options?: MediaUrlOptions): string {
  if (!isMediaPath(path)) {
    return path;
  }

  const base = process.env.NEXT_PUBLIC_MEDIA_BASE || DEFAULT_MEDIA_BASE;

  if (/\.(mp4|webm)$/i.test(path)) {
    return `${base}/video/upload/q_auto${path}`;
  }

  const width = clampImageWidth(options?.width);
  // c_limit: never upscale; shrink wide masters so Lighthouse "image delivery" stays sane.
  return `${base}/image/upload/f_auto,q_auto,c_limit,w_${width}${path}`;
}

/** Build a Cloudinary `srcSet` for a media path. Empty string if path is not a local media path. */
export function mediaSrcSet(
  path: string,
  widths: readonly number[] = MEDIA_SRCSET_WIDTHS,
): string {
  if (!isMediaPath(path) || /\.(mp4|webm)$/i.test(path)) {
    return "";
  }
  return widths
    .map((w) => {
      const clamped = clampImageWidth(w);
      return `${mediaUrl(path, { width: clamped })} ${clamped}w`;
    })
    .join(", ");
}
