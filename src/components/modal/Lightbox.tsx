import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface LightboxProps {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const formatIndex = (num: number) => (num < 10 ? `0${num}` : `${num}`);

/** Dialog lightbox dengan fokus awal, kontrol aksesibel, dan backdrop dismissal. */
export function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  if (images.length === 0) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galeri foto"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button ref={closeButtonRef} type="button" className="lb-close" onClick={onClose} aria-label="Tutup galeri">
        <X aria-hidden="true" />
      </button>
      {images.length > 1 && (
        <>
          <button type="button" className="lb-prev" onClick={onPrev} aria-label="Foto sebelumnya">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="lb-next" onClick={onNext} aria-label="Foto berikutnya">
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      )}
      <div className="lb-image">
        <img src={images[activeIndex]} alt={`Foto galeri ${activeIndex + 1}`} decoding="async" />
      </div>
      <span className="lb-count" aria-live="polite" aria-atomic="true">
        {formatIndex(activeIndex + 1)} / {formatIndex(images.length)}
      </span>
    </div>
  );
}

export default Lightbox;
