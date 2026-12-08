import type { ResponsiveImage } from "@/content/types";
import Image from "next/image";

interface EditorialImageProps {
  src?: string;
  responsive?: ResponsiveImage;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function EditorialImage({
  src,
  responsive,
  alt,
  sizes,
  className,
  eager,
}: EditorialImageProps) {
  const loading = eager ? "eager" : "lazy";
  const fetchPriority = eager ? "high" : undefined;

  if (responsive) {
    return (
      // The upload pipeline already generates and serves responsive WebP candidates.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt={alt}
        src={responsive.src}
        srcSet={responsive.srcSet}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={`editorial-image${className ? ` ${className}` : ""}`}
      />
    );
  }

  if (!src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      className={className}
    />
  );
}
