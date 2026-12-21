import { LazyImage } from "./LazyImage";

interface PhotoGridProps {
  images: string[];
  gridClassName: string;
  cardClassName: string;
  shadeClassName: string;
  altPrefix: string;
  onSelect: (images: string[], index: number) => void;
}

/** Grid foto interaktif yang dapat dibuka dengan mouse maupun keyboard. */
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
        <button
          type="button"
          className={cardClassName}
          key={src}
          onClick={() => onSelect(images, index)}
          aria-label={`Lihat foto ${altPrefix.toLowerCase()} ${index + 1}`}
        >
          <LazyImage src={src} alt={`${altPrefix} ${index + 1}`} />
          <span className={shadeClassName} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
