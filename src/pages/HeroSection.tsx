import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "../data/hero";
import { INSTAGRAM_URL } from "../data/navigation";

/** Hero utama dengan foto dokumentasi sebagai pusat perhatian. */
export function HeroSection() {
  const { images } = HERO_DATA;

  return (
    <section className="hero" id="home">
      <div className="hero-photo" aria-hidden="true">
        <div className="hero-main-image">
          <img src={images.main.src} alt="" loading="eager" decoding="async" fetchPriority="high" />
        </div>
        <div className="hero-photo-shade" />
      </div>

      <div className="hero-left">
        <span className="eyebrow">RESTORY PROJECT · BANDUNG — CIMAHI</span>
        <h1>Setiap cerita layak diputar ulang.</h1>
        <p className="hero-tagline">
          Restory Project mengemas cerita dan kenangan menjadi karya yang bisa kamu nikmati lagi.
          <br />{HERO_DATA.taglineLine1} {HERO_DATA.taglineLine2}
        </p>
        <div className="hero-actions">
          <a className="btn primary-button" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Kunjungi Instagram <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="btn dark-button" href="https://www.spotify.com/" target="_blank" rel="noopener noreferrer">
            Buka Spotify <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <a className="scroll-link" href="#about">
          <span className="scroll-icon"><ArrowDown aria-hidden="true" /></span>
          Kenali Restory Project
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
