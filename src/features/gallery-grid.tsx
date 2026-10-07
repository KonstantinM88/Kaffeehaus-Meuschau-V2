import Image from "next/image";
import type { GalleryImage } from "@/content/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <div className="gallery-grid">
      {images.map((image, index) => (
        <figure className={`gallery-card gallery-card--${(index % 3) + 1}`} key={image.src}>
          <div className="gallery-card__image">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
            <span className="visualization-label">Visualisierung</span>
          </div>
          <figcaption>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
