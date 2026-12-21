import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "../data/hero";
import { ABOUT_DATA } from "../data/about";
import { INSTAGRAM_URL } from "../data/navigation";

const HERO_SLIDES = [
  HERO_DATA.images.main.src,
  HERO_DATA.images.extra1.src,
  HERO_DATA.images.extra2.src,
  HERO_DATA.images.archive.src,
  ABOUT_DATA.images.team.src,
];

/**
 * Halaman Beranda & About yang menyatu dalam satu kanvas ala Spotify
 * dengan latar foto dokumentasi yang berganti-ganti secara halus.
 */
export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-about-unified">
      {/* Sticky full-bleed background slideshow across both Home & About */}
      <div className="hero-bg-stage" aria-hidden="true">
        <div className="hero-bg-sticky">
          {HERO_SLIDES.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`hero-bg-slide ${index === activeSlide ? "is-active" : ""}`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ))}
          <div className="hero-bg-scrim" />
        </div>
      </div>

      {/* Bagian 1: Beranda (#home) */}
      <div className="unified-home" id="home">
        <div className="unified-home-inner">
          <span className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            RESTORY PROJECT · BANDUNG — CIMAHI
          </span>
          <h1>Setiap cerita layak diputar ulang.</h1>
          <p className="hero-tagline">
            Restory Project mengemas cerita dan kenangan menjadi karya yang bisa kamu nikmati lagi.{" "}
            {HERO_DATA.taglineLine1} {HERO_DATA.taglineLine2}
          </p>
          <div className="hero-actions">
            <a className="btn hero-btn-light" href="#product">
              Lihat Product <ArrowDown aria-hidden="true" />
            </a>
            <a className="btn hero-btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Kunjungi Instagram <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-bottom-bar">
            <a className="scroll-link" href="#about">
              <span className="scroll-icon"><ArrowDown aria-hidden="true" /></span>
              Kenali Restory Project
            </a>
            <div className="hero-slide-dots" aria-hidden="true">
              {HERO_SLIDES.map((src, index) => (
                <span
                  key={src}
                  className={`hero-slide-dot ${index === activeSlide ? "is-active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 2: About (#about) menyatu saat di-scroll */}
      <div className="unified-about" id="about">
        <div className="unified-about-inner">
          <div className="about-copy">
            <span className="eyebrow">{ABOUT_DATA.eyebrow}</span>
            <h2>
              {ABOUT_DATA.headingLine1}
              <br />
              {ABOUT_DATA.headingLine2}
            </h2>
            <p>{ABOUT_DATA.description}</p>
            <a href={ABOUT_DATA.ctaHref} className="btn hero-btn-light">
              {ABOUT_DATA.ctaLabel} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
