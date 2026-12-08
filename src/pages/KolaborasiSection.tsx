import { ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "../data/navigation";
import { KOLABORASI_DATA } from "../data/kolaborasi";
import { LazyImage } from "../components/common/LazyImage";

/** Section ajakan kolaborasi untuk sekolah, komunitas, dan brand. */
export function KolaborasiSection() {
  const { images } = KOLABORASI_DATA;

  return (
    <section className="kolaborasi-section" id="kolaborasi">
      <div className="kolab-bg">
        <LazyImage src={images.background.src} alt={images.background.alt} />
        <div className="kolab-overlay" />
      </div>
      <div className="kolab-content">
        <div className="kolab-photo-strip">
          <LazyImage src={images.strip.src} alt={images.strip.alt} />
        </div>
        <div className="kolab-copy">
          <span className="eyebrow">{KOLABORASI_DATA.eyebrow}</span>
          <h2>
            {KOLABORASI_DATA.headingLine1}
            <br />
            {KOLABORASI_DATA.headingLine2}
          </h2>
          <p>{KOLABORASI_DATA.description}</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="outline-button"
          >
            {KOLABORASI_DATA.ctaLabel} <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}

export default KolaborasiSection;
