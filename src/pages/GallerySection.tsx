import { AFTERMOVIE_GALLERY } from "../data/gallery";
import { PhotoGrid } from "../components/common/PhotoGrid";
import { SectionHead } from "../components/common/SectionHead";

interface GallerySectionProps {
  onOpenGallery: (images: string[], index?: number) => void;
}

/** Section galeri foto & aftermovie acara. */
export function GallerySection({ onOpenGallery }: GallerySectionProps) {
  return (
    <section className="gallery-section" id="gallery">
      <SectionHead
        eyebrow="AFTERMOVIE & GALLERY"
        titleLine1="Behind Every Shoot,"
        titleLine2="A Story Unfolds."
        ctaLabel="View All"
      />
      <PhotoGrid
        images={AFTERMOVIE_GALLERY}
        gridClassName="gallery-grid"
        cardClassName="gallery-card"
        shadeClassName="gallery-shade"
        altPrefix="Gallery"
        onSelect={onOpenGallery}
      />
    </section>
  );
}

export default GallerySection;
