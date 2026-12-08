import { LazyImage } from "./LazyImage";

interface PhotoGridProps {
  images: string[];
  gridClassName: string;
  cardClassName: string;
  shadeClassName: string;
  altPrefix: string;
  onSelect: (images: string[], index: number) => void;
}

/** Grid foto interaktif yang dapat diklik untuk membuka Lightbox. */
export function PhotoGrid({
  images,
  gridClassName,
  cardClassName,
  shadeClassName,
  altPrefix,
  onSelect,
}: PhotoGridProps) {
  return (
    <div className={gridClassName}>
      {images.map((src, index) => (
        <div
          className={cardClassName}
          key={src}
          onClick={() => onSelect(images, index)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(images, index);
            }
          }}
        >
          <LazyImage src={src} alt={`${altPrefix} ${index + 1}`} />
          <div className={shadeClassName} />
        </div>
      ))}
    </div>
  );
}
