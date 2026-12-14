const MEDIA_PREFIXES = ["/media/", "/hero/", "/clips/", "/about/"] as const;

// The media files are not in the repo, so a build without the env var must still point at Cloudinary.
const DEFAULT_MEDIA_BASE = "https://res.cloudinary.com/equncevz";

/** Default max width for delivery. Caps download size for full-bleed / hero tiles. */
const DEFAULT_IMAGE_WIDTH = 1600;

export type MediaUrlOptions = {
  /** Cloudinary `w_` in CSS pixels (images only). Clamped 64–2400. */
  width?: number;
};

function clampImageWidth(width: number | undefined): number {
  const w = width ?? DEFAULT_IMAGE_WIDTH;
  return Math.min(2400, Math.max(64, Math.round(w)));
}

/** Resolve a public media path to its Cloudinary URL. NEXT_PUBLIC_MEDIA_BASE overrides the default base. */
export function mediaUrl(path: string, options?: MediaUrlOptions): string {
  if (
    typeof path !== "string" ||
    !MEDIA_PREFIXES.some((prefix) => path.startsWith(prefix)) ||
    /\.json$/i.test(path)
  ) {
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
