const MEDIA_PREFIXES = ["/media/", "/hero/", "/clips/", "/about/"] as const;

// The media files are not in the repo, so a build without the env var must still point at Google Cloud Storage.
const DEFAULT_MEDIA_BASE = "https://storage.googleapis.com/victaman_images";

/** Widths used for responsive `srcSet` (mobile → desktop). Includes ~400 for phone tiles. */
export const MEDIA_SRCSET_WIDTHS = [400, 480, 720, 960, 1200] as const;

/** Media storage origin for preconnect (no path). */
export function mediaOrigin(): string {
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE || DEFAULT_MEDIA_BASE;
  try {
    return new URL(base).origin;
  } catch {
    return DEFAULT_MEDIA_BASE;
  }
}

export type MediaUrlOptions = {
  /** Requested delivery width in CSS pixels (images only). Ignored by Google Cloud Storage. */
  width?: number;
};

function isMediaPath(path: string): boolean {
  return (
    typeof path === "string" &&
    MEDIA_PREFIXES.some((prefix) => path.startsWith(prefix)) &&
    !/\.json$/i.test(path)
  );
}

/** Resolve a public media path to its Google Cloud Storage URL. NEXT_PUBLIC_MEDIA_BASE overrides the default base. */
export function mediaUrl(path: string, options?: MediaUrlOptions): string {
  void options;
  if (!isMediaPath(path)) {
    return path;
  }

  const base = process.env.NEXT_PUBLIC_MEDIA_BASE || DEFAULT_MEDIA_BASE;
  return `${base}${path}`;
}

/** Build a `srcSet` for a media path. Google Cloud Storage does not resize, so this returns an empty string. */
export function mediaSrcSet(
  path: string,
  widths: readonly number[] = MEDIA_SRCSET_WIDTHS,
): string {
  void path;
  void widths;
  return "";
}
