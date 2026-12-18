import { useState, type ReactNode } from "react";
import { Coffee } from "lucide-react";

type ImageSlotProps = {
  /** File name inside /public/images (e.g. "02-eight-foot-service-counter.png") */
  file: string;
  /** Folder under /public/images. Defaults to root. */
  folder?: string;
  alt: string;
  width: number;
  height: number;
  /** Visible label shown in the placeholder when the file is missing */
  placeholderTitle: string;
  className?: string;
  priority?: boolean;
  /** Overrides the default placeholder visual */
  placeholder?: ReactNode;
};

/**
 * Loads a real supplied photo from /public/images. If the file is not present,
 * shows a branded placeholder instead of a broken image. Nothing is silently replaced
 * with stock or AI imagery.
 */
export default function ImageSlot({
  file,
  folder = "",
  alt,
  width,
  height,
  placeholderTitle,
  className = "",
  priority = false,
  placeholder,
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false);
  const base = import.meta.env.BASE_URL;
  const src = `${base}images/${folder ? `${folder}/` : ""}${file}`;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-missing-file={file}
        className={`img-fallback flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
      >
        {placeholder ?? (
          <>
            <Coffee className="h-10 w-10 text-gold/80" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-display text-xl font-semibold text-brown">{placeholderTitle}</span>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
