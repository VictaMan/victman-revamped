import { mediaSrcSet, mediaUrl } from "@/lib/media";

type MediaImgProps = {
  /** Public media path (`/hero/...`) or already-resolved URL. */
  src: string;
  alt?: string;
  className?: string;
  /** Intrinsic width used for layout + default `src` candidate. */
  width?: number;
  /** Intrinsic height used for layout (aspect only; CSS can still cover). */
  height?: number;
  /** `sizes` hint for responsive selection. Required for useful srcSet. */
  sizes?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  /** Override srcSet width list. */
  widths?: readonly number[];
};

/**
 * Cloudinary-backed `<img>` with responsive srcSet. Same visual as a plain img
 * when CSS uses object-cover / fill; smaller files on mobile.
 */
export function MediaImg({
  src,
  alt = "",
  className,
  width = 1600,
  height = 900,
  sizes = "100vw",
  loading = "lazy",
  fetchPriority,
  widths,
}: MediaImgProps) {
  const resolved = mediaUrl(src, { width });
  const srcSet = mediaSrcSet(src, widths);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- Cloudinary does sizing; keep plain img for video/poster parity
    <img
      src={resolved}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}
