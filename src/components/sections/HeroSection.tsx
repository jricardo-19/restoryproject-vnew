import { ArrowDown } from "lucide-react";
import { HERO_DATA } from "../../data/hero";

/** Hero section (above-the-fold): dimuat langsung agar LCP cepat. */
export function HeroSection() {
  const { images } = HERO_DATA;

  return (
    <section className="hero" id="home">
      <div className="hero-left">
        {/* Shape terpisah dari teks agar clip-path tidak memotong tulisan */}
        <div className="hero-left-shape" />
        <div className="hero-paper-grain" />
        <div className="hero-title">
          <h1>
            {HERO_DATA.titleLine1}
            <br />
            {HERO_DATA.titleLine2}
          </h1>
        </div>
        <p className="hero-tagline">
          {HERO_DATA.taglineLine1}
          <br />
          {HERO_DATA.taglineLine2}
        </p>
        <span className="short-rule" />
        <a className="scroll-link" href="#about">
          <span className="scroll-icon">
            <ArrowDown />
          </span>
          Scroll to explore
        </a>
      </div>

      <div className="hero-photo">
        <div className="hero-main-image">
          <img
            src={images.main.src}
            alt={images.main.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="hero-photo-shade" />
        <div className="hero-archive">
          {HERO_DATA.archiveCaption} <span>·</span> {HERO_DATA.archiveSub}
        </div>
      </div>

      <div className="hero-left-tear tear-light">
        <div className="torn-photo-wrap">
          <img
            src={images.tornPhoto.src}
            alt={images.tornPhoto.alt}
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div className="hero-right-archive">
        <img
          src={images.archive.src}
          alt={images.archive.alt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="hero-extra-strip">
        <img
          src={images.extra1.src}
          alt={images.extra1.alt}
          loading="lazy"
          decoding="async"
        />
        <img
          src={images.extra2.src}
          alt={images.extra2.alt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="hero-bottom-note">
        {HERO_DATA.locationNote} <span>{HERO_DATA.estYear}</span>
      </div>
    </section>
  );
}

export default HeroSection;
