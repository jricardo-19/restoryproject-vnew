import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "../data/navigation";
import { KOLABORASI_DATA } from "../data/kolaborasi";
import { LazyImage } from "../components/common/LazyImage";

/** Section ajakan kolaborasi untuk sekolah, komunitas, dan brand. */
export function KolaborasiSection() {
  const { images, pillars } = KOLABORASI_DATA;

  return (
    <section className="kolaborasi-section" id="kolaborasi">
      <div className="kolab-bg">
        <LazyImage src={images.background.src} alt={images.background.alt} />
        <div className="kolab-overlay" />
      </div>

      <div className="kolab-content">
        <div className="kolab-left">
          <div className="kolab-photo-strip reveal-item">
            <LazyImage src={images.strip.src} alt={images.strip.alt} />
          </div>
          <div className="kolab-copy">
            <span className="eyebrow reveal-item">{KOLABORASI_DATA.eyebrow}</span>
            <h2 className="reveal-item">
              {KOLABORASI_DATA.headingLine1}
              <br />
              {KOLABORASI_DATA.headingLine2}
            </h2>
            <p className="reveal-item">{KOLABORASI_DATA.description}</p>
            <div className="reveal-item">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn hero-btn-light"
              >
                {KOLABORASI_DATA.ctaLabel} <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="kolab-pillars">
          {pillars.map((pillar) => (
            <div className="kolab-pillar-item reveal-item" key={pillar.index}>
              <span className="kolab-pillar-num">{pillar.index}</span>
              <div>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default KolaborasiSection;
