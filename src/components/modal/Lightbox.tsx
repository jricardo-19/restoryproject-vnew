import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface LightboxProps {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const formatIndex = (num: number) => (num < 10 ? `0${num}` : `${num}`);

/** Modal lightbox full-screen untuk melihat detail foto proyek, wisuda, dan galeri. */
export function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image">
      <button className="lb-close" onClick={onClose} aria-label="Close">
        <X />
      </button>
      <button className="lb-prev" onClick={onPrev} aria-label="Previous">
        <ChevronLeft />
      </button>
      <div className="lb-image">
        <img src={images[activeIndex]} alt={`Image ${activeIndex + 1}`} decoding="async" />
      </div>
      <button className="lb-next" onClick={onNext} aria-label="Next">
        <ChevronRight />
      </button>
      <span className="lb-count">
        {formatIndex(activeIndex + 1)} / {formatIndex(images.length)}
      </span>
    </div>
  );
}

export default Lightbox;
