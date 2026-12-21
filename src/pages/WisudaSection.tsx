import { WISUDA_GALLERY } from "../data/wisuda";
import { PhotoGrid } from "../components/common/PhotoGrid";
import { SectionHead } from "../components/common/SectionHead";

interface WisudaSectionProps {
  onOpenGallery: (images: string[], index?: number) => void;
}

/** Section dokumentasi momen wisuda. */
export function WisudaSection({ onOpenGallery }: WisudaSectionProps) {
  return (
    <section className="wisuda-section" id="wisuda">
      <SectionHead
        eyebrow="DOKUMENTASI WISUDA"
        titleLine1="Momen Kebanggaan"
        titleLine2="yang Terabadikan."
        ctaLabel="Lihat Semua"
      />
      <PhotoGrid
        images={WISUDA_GALLERY}
        gridClassName="wisuda-grid"
        cardClassName="wisuda-card"
        shadeClassName="wisuda-shade"
        altPrefix="Wisuda"
        onSelect={onOpenGallery}
      />
    </section>
  );
}

export default WisudaSection;
