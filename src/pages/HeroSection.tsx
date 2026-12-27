import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "../data/hero";
import { ABOUT_DATA } from "../data/about";
import { INSTAGRAM_URL } from "../data/navigation";
import logoRsWhite from "../asset/logo-rs/logo-rs.png";

interface SlideItem {
  src: string;
  alt: string;
}

const INITIAL_SLIDE: SlideItem = {
  src: HERO_DATA.images.main.src,
  alt: "Dokumentasi foto angkatan siswa SMA di Bandung dan Cimahi oleh Restory Project",
};

const loadExtraSlides = (): Promise<SlideItem[]> =>
  Promise.all([
    import("../asset/beranda-img/@Restory.prjct-144.jpg"),
    import("../asset/beranda-img/drone-arial-sman5.jpg"),
    import("../asset/beranda-img/SMK1-163.jpg"),
    import("../asset/beranda-img/@Restory.prjct-149.jpg"),
  ]).then(([s1, s2, s3, s4]) => [
    { src: s1.default, alt: "Sesi foto kebersamaan aftermovie sekolah di Cimahi oleh Restory Project" },
    { src: s2.default, alt: "Foto udara drone aerial dokumentasi angkatan SMAN 5 Cimahi oleh Restory Project" },
    { src: s3.default, alt: "Dokumentasi acara perpisahan dan yearbook SMKN 1 Cimahi oleh Restory Project" },
    { src: s4.default, alt: "Tim kreatif fotografi dan videografi Restory Project Bandung Cimahi" },
  ]);

/**
 * Halaman Beranda & About yang menyatu dalam satu kanvas full-screen.
 * Hanya slide pertama yang dimuat saat initial paint; slide berikutnya dimuat saat idle.
 */
export function HeroSection() {
  const [slides, setSlides] = useState<SlideItem[]>([INITIAL_SLIDE]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let cancelled = false;
    let intervalId: number | undefined;

    const startSlideshow = () => {
      loadExtraSlides()
        .then((extra) => {
          if (cancelled) return;
          setSlides([INITIAL_SLIDE, ...extra]);
          intervalId = window.setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % (1 + extra.length));
          }, 4500);
        })
        .catch(() => {
          // Abaikan jika preload slide tambahan gagal
        });
    };

    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(startSlideshow, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
        if (intervalId) window.clearInterval(intervalId);
      };
    }

    const timeoutId = globalThis.setTimeout(startSlideshow, 800);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timeoutId);
      if (intervalId) globalThis.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="hero-about-unified">
      <div className="hero-bg-stage">
        <div className="hero-bg-sticky">
          {slides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`hero-bg-slide ${index === activeSlide ? "is-active" : ""}`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "low"}
            />
          ))}
          <div className="hero-bg-scrim" aria-hidden="true" />
        </div>
      </div>

      {/* Bagian 1: Beranda (#home) */}
      <div className="unified-home" id="home">
        <div className="unified-home-inner">
          <span className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            RESTORY PROJECT · BANDUNG — CIMAHI
          </span>
          <h1>Jasa Aftermovie, Yearbook, Foto Wisuda &amp; Dokumentasi Event Bandung Cimahi.</h1>
          <p className="hero-tagline">
            Setiap cerita layak diputar ulang. Restory Project mengemas momen sekolah, wisuda, dan acara resmi menjadi karya yang bisa kamu nikmati lagi.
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
              {slides.map((slide, index) => (
                <span
                  key={slide.src}
                  className={`hero-slide-dot ${index === activeSlide ? "is-active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 2: About (#about) */}
      <div className="unified-about" id="about">
        <div className="unified-about-grid">
          <div className="unified-about-brand reveal-item">
            <img src={logoRsWhite} alt="Logo Restory Project Bandung Cimahi" className="unified-about-logo" decoding="async" />
            <span className="unified-about-est">{HERO_DATA.estYear} · {HERO_DATA.locationNote}</span>
          </div>

          <div className="about-copy">
            <span className="eyebrow reveal-item">{ABOUT_DATA.eyebrow}</span>
            <h2 className="reveal-item">
              {ABOUT_DATA.headingLine1}
              <br />
              {ABOUT_DATA.headingLine2}
            </h2>
            <p className="reveal-item">{ABOUT_DATA.description}</p>
            <div className="reveal-item">
              <a href={ABOUT_DATA.ctaHref} className="btn hero-btn-light">
                {ABOUT_DATA.ctaLabel} <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
