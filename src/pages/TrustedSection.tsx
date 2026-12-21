import { TRUSTED_PARTNERS } from "../data/partners";
import { LazyImage } from "../components/common/LazyImage";

/** Marquee logo sekolah, instansi, dan partner yang pernah bekerja sama. */
export function TrustedSection() {
  const marqueeItems = [...TRUSTED_PARTNERS, ...TRUSTED_PARTNERS];

  return (
    <section className="trusted" id="trusted">
      <div className="trusted-inner">
        <div className="trusted-head reveal-item">
          <span className="eyebrow">PARTNER &amp; INSTANSI</span>
          <h2>Kepercayaan &amp; Kolaborasi</h2>
        </div>
        <div className="trust-track-wrap">
          <div className="trust-track">
            {marqueeItems.map((partner, index) => (
              <div className="trust-logo" key={`${partner.name}-${index}`}>
                <LazyImage
                  src={partner.src}
                  alt={partner.name}
                  title={partner.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustedSection;
