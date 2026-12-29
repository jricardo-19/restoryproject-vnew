import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import highlight1 from "../asset/dashboard-img/highlight-1.jpg";
import { HERO_DATA } from "../data/hero";
import { ABOUT_DATA } from "../data/about";
import { INSTAGRAM_URL } from "../data/navigation";
import logoRsWhite from "../asset/logo-rs/logo-rs.png";

interface SlideItem {
  src: string;
  alt: string;
}

const HIGHLIGHT_1: SlideItem = {
  src: highlight1,
  alt: "Highlight 1 dokumentasi foto dan video angkatan di Bandung dan Cimahi oleh Restory Project",
};

const loadExtraHighlights = (): Promise<SlideItem[]> =>
  Promise.all([
    import("../asset/dashboard-img/highlight-2.jpg"),
    import("../asset/dashboard-img/highlight-3.jpg"),
    import("../asset/dashboard-img/highlight-4.jpg"),
    import("../asset/dashboard-img/highlight-5.jpg"),
    import("../asset/dashboard-img/highlight-6.jpg"),
    import("../asset/dashboard-img/highlight-7.jpg"),
  ]).then(([s2, s3, s4, s5, s6, s7]) => [
    { src: s2.default, alt: "Highlight 2 dokumentasi aftermovie dan yearbook Bandung Cimahi oleh Restory Project" },
    { src: s3.default, alt: "Highlight 3 dokumentasi kebersamaan angkatan sekolah oleh Restory Project" },
    { src: s4.default, alt: "Highlight 4 liputan momen wisuda dan acara resmi oleh Restory Project" },
    { src: s5.default, alt: "Highlight 5 dokumentasi kreatif siswa Bandung dan Cimahi oleh Restory Project" },
    { src: s6.default, alt: "Highlight 6 fotografi dan videografi acara oleh Restory Project" },
    { src: s7.default, alt: "Highlight 7 dokumentasi aerial dan event resmi Bandung Cimahi oleh Restory Project" },
  ]);

/**
 * Halaman Beranda & About yang menyatu dalam satu kanvas full-screen.
 * Highlight 1 tampil langsung saat initial paint, lalu highlight 2–7 dimuat saat idle.
 */
export function HeroSection() {
  const [slides, setSlides] = useState<SlideItem[]>([HIGHLIGHT_1]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let cancelled = false;
    let intervalId: number | undefined;

    const startSlideshow = () => {
      loadExtraHighlights()
        .then((extra) => {
          if (cancelled) return;
          const allSlides = [HIGHLIGHT_1, ...extra];
          setSlides(allSlides);
          intervalId = globalThis.setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % allSlides.length);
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
        if (intervalId) globalThis.clearInterval(intervalId);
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
          {/* H1 semantik untuk Google (1 baris di atas slogan) */}
          <h1 className="hero-subtitle reveal-item">
            Vendor Dokumentasi Bandung &amp; Cimahi — Aftermovie, Yearbook, Foto Wisuda &amp; Event
          </h1>

          {/* Visual utama (paling besar) */}
          <p className="hero-slogan">
            Setiap cerita layak
            <br />
            diputar ulang.
          </p>

          {/* Kalimat pendukung singkat */}
          <p className="hero-desc reveal-item">
            Membantu sekolah, organisasi mahasiswa, keluarga, hingga instansi mengabadikan momen menjadi karya foto, video sinematik, dan buku kenangan yang siap dinikmati kembali.
          </p>

          <div className="hero-actions reveal-item">
            <a className="btn hero-btn-light" href="#product">
              Lihat Product <ArrowDown aria-hidden="true" />
            </a>
            <a className="btn hero-btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Kunjungi Instagram <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-bottom-bar reveal-item">
            <a className="scroll-link" href="#about">
              <span className="scroll-icon"><ArrowDown aria-hidden="true" /></span>
              Kenali Restory Project
            </a>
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
            <p className="reveal-item">
              {ABOUT_DATA.description.map((segment, index) => {
                if (segment.emphasis === "strong") {
                  return <strong key={index}>{segment.text}</strong>;
                }
                if (segment.emphasis === "em") {
                  return <em key={index}>{segment.text}</em>;
                }
                return segment.text;
              })}
            </p>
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
