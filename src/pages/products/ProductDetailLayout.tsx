import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MessageCircle,
  Play,
  ZoomIn,
  Youtube,
} from "lucide-react";
import { PRODUCTS_DATA } from "../../data/products";
import { buildWhatsAppUrl, INSTAGRAM_URL, PHONE_DISPLAY } from "../../data/navigation";
import { LazyImage } from "../../components/common/LazyImage";
import type { ProductItem } from "../../types";

export interface ProductPageProps {
  onNavigateHome: (hash?: string) => void;
  onOpenGallery: (images: string[], index?: number) => void;
}

interface ProductDetailLayoutProps extends ProductPageProps {
  product: ProductItem;
}

/**
 * Template halaman detail untuk 4 produk dengan urutan section:
 * 1. Hero
 * 2. Hasil Karya Kami (Desktop: sticky scroll-linked horizontal track; Mobile/Tablet: swipe horizontal)
 * 3. Cocok Untuk & Yang Didapatkan
 * 4. Spesifikasi Cetak (Yearbook) / Pengalaman Klien (Event)
 * 5. Paket Produk / Price List (#pricelist) + Notes & Terms / Info Sesi Foto
 * 6. CTA Penutup & Navigasi Antar-Produk
 */
export function ProductDetailLayout({
  product,
  onNavigateHome,
  onOpenGallery,
}: ProductDetailLayoutProps) {
  const currentIndex = PRODUCTS_DATA.findIndex((item) => item.id === product.id);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;

  const [gallery, setGallery] = useState<string[]>(() => (product.cover ? [product.cover] : []));
  const [loadingGallery, setLoadingGallery] = useState(true);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);

  const serviceWaUrl = buildWhatsAppUrl(product.id);

  useEffect(() => {
    let active = true;
    setLoadingGallery(true);
    setGallery(product.cover ? [product.cover] : []);

    product
      .loadImages()
      .then((imgs) => {
        if (!active) return;
        const cleanImgs = imgs.filter((src) => Boolean(src));
        if (cleanImgs.length > 0) setGallery(cleanImgs);
      })
      .catch((error) => {
        console.error("Gagal memuat galeri detail produk:", error);
      })
      .finally(() => {
        if (active) setLoadingGallery(false);
      });

    return () => {
      active = false;
    };
  }, [product]);

  // Desktop (>= 1024px): Damped scroll-linked horizontal photo track.
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isDesktopQuery = window.matchMedia("(min-width: 1024px)");

    let rafId = 0;
    let currentTranslateX = 0;

    const resetTrack = () => {
      currentTranslateX = 0;
      if (stageRef.current) stageRef.current.style.removeProperty("height");
      if (trackRef.current) trackRef.current.style.transform = "";
      if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
      viewportRef.current
        ?.querySelectorAll<HTMLElement>(".karya-card")
        .forEach((card) => {
          card.style.removeProperty("--karya-opacity");
          card.style.removeProperty("--karya-scale");
        });
    };

    const updateHorizontalTrack = () => {
      rafId = 0;
      if (reducedMotionQuery.matches || !isDesktopQuery.matches) {
        resetTrack();
        return;
      }

      const stage = stageRef.current;
      const frame = frameRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!stage || !frame || !viewport || !track) return;

      // Batch DOM reads
      const stageRect = stage.getBoundingClientRect();
      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const requiredStageHeight = Math.max(
        window.innerHeight * 3,
        maxTranslate + frame.offsetHeight,
      );
      if (Math.abs(stage.offsetHeight - requiredStageHeight) > 1) {
        stage.style.height = `${requiredStageHeight}px`;
      }
      const maxScroll = Math.max(1, stage.offsetHeight - frame.offsetHeight);

      const stickyTop = 68;
      const rawProgress = (stickyTop - stageRect.top) / maxScroll;
      const progress = Math.min(1, Math.max(0, rawProgress));
      const targetTranslateX = progress * maxTranslate;
      currentTranslateX += (targetTranslateX - currentTranslateX) * 0.16;
      if (Math.abs(targetTranslateX - currentTranslateX) < 0.2) {
        currentTranslateX = targetTranslateX;
      }

      // Batch DOM writes (GPU-only)
      track.style.transform = `translate3d(-${currentTranslateX.toFixed(2)}px, 0, 0)`;
      if (progressRef.current) {
        const visualProgress = maxTranslate > 0 ? currentTranslateX / maxTranslate : 0;
        progressRef.current.style.transform = `scaleX(${visualProgress.toFixed(4)})`;
      }

      const viewportRect = viewport.getBoundingClientRect();
      const viewportCenter = viewportRect.left + viewportRect.width / 2;
      const revealRange = Math.max(1, viewportRect.width / 2);
      track.querySelectorAll<HTMLElement>(".karya-card").forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.abs(cardRect.left + cardRect.width / 2 - viewportCenter);
        const reveal = Math.max(0, 1 - distance / revealRange);
        card.style.setProperty("--karya-opacity", (0.4 + reveal * 0.6).toFixed(3));
        card.style.setProperty("--karya-scale", (0.9 + reveal * 0.1).toFixed(3));
      });

      if (Math.abs(targetTranslateX - currentTranslateX) >= 0.2) {
        rafId = window.requestAnimationFrame(updateHorizontalTrack);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateHorizontalTrack);
      }
    };

    updateHorizontalTrack();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    reducedMotionQuery.addEventListener("change", onScrollOrResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      reducedMotionQuery.removeEventListener("change", onScrollOrResize);
    };
  }, [gallery.length, product.id]);

  const stepKarya = (direction: -1 | 1) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (!prefersReduced && isDesktop && stageRef.current && frameRef.current) {
      const stage = stageRef.current;
      const frame = frameRef.current;
      const stageTopAbs = window.scrollY + stage.getBoundingClientRect().top - 68;
      const maxScroll = Math.max(1, stage.offsetHeight - frame.offsetHeight);
      const currentProgress = Math.min(1, Math.max(0, (window.scrollY - stageTopAbs) / maxScroll));
      const nextProgress = Math.min(1, Math.max(0, currentProgress + direction * 0.34));
      window.scrollTo({
        top: stageTopAbs + nextProgress * maxScroll,
        behavior: "smooth",
      });
      return;
    }

    if (viewportRef.current) {
      const step = Math.round(viewportRef.current.clientWidth * 0.82);
      viewportRef.current.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  const scrollToPriceList = () => {
    document.getElementById("pricelist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <article className="product-detail-page">
      {/* 1. HERO PRODUCT */}
      <section className="detail-hero">
        <div className="detail-hero-inner">
          <div className="detail-topbar">
            <button
              type="button"
              className="detail-back-btn"
              onClick={() => onNavigateHome("#product")}
            >
              <ArrowLeft aria-hidden="true" />
              Kembali ke Halaman Utama
            </button>
            <span className="detail-step">
              PRODUCT {String(safeIndex + 1).padStart(2, "0")} / {String(PRODUCTS_DATA.length).padStart(2, "0")}
            </span>
          </div>

          <div className="detail-hero-grid">
            <div className="detail-hero-copy">
              <span className="eyebrow">{product.badge}</span>
              <h1>{product.title}</h1>
              <p className="detail-subtitle">{product.subtitle}</p>
              <p className="detail-overview">{product.overview}</p>

              <div className="detail-cta-row">
                <button
                  type="button"
                  className="btn primary-button"
                  onClick={scrollToPriceList}
                >
                  Lihat Price List <ArrowRight aria-hidden="true" />
                </button>
                <a className="btn outline-button" href={serviceWaUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Konsultasi WhatsApp
                </a>
              </div>
            </div>

            {product.cover && (
              <div className="detail-hero-cover">
                <LazyImage
                  src={product.cover}
                  alt={`${product.title} — Restory Project Bandung Cimahi`}
                  width={800}
                  height={600}
                  eager
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. HASIL KARYA KAMI — Scroll-linked photo track */}
      <section className="detail-karya-section" id="karya">
        <div className="karya-head">
          <div>
            <span className="eyebrow">KARYA &amp; THE RESULT</span>
            <h2>Hasil Karya Kami</h2>
          </div>

          <div className="karya-controls">
            {loadingGallery && <span className="detail-loading-note">Memuat galeri…</span>}
            <div className="karya-nav-group" role="group" aria-label="Navigasi galeri karya">
              <button
                type="button"
                className="karya-nav-btn"
                onClick={() => stepKarya(-1)}
                aria-label="Geser galeri ke kiri"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                className="karya-nav-btn"
                onClick={() => stepKarya(1)}
                aria-label="Geser galeri ke kanan"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <a className="view-all" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram @restory.prjct <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        {product.featuredVideos && product.featuredVideos.length > 0 && (
          <div
            className={`karya-featured-grid${product.featuredVideos.length === 1 ? " is-single" : ""}`}
            aria-label="Video unggulan"
          >
            {product.featuredVideos.map((video) => (
              <a
                key={video.url}
                className="karya-featured-card"
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${video.label}: ${video.title}`}
              >
                <LazyImage
                  src={video.cover}
                  alt={`Thumbnail ${video.title}`}
                  width={1280}
                  height={720}
                />
                <span className="karya-featured-overlay" aria-hidden="true">
                  <span className="karya-featured-badge">
                    {video.platform === "YouTube" ? <Youtube /> : <Instagram />}
                    {video.platform}
                  </span>
                  <span className="karya-featured-play">
                    <Play fill="currentColor" />
                  </span>
                  <strong>{video.title}</strong>
                </span>
              </a>
            ))}
          </div>
        )}

        <div className="karya-scroll-stage" ref={stageRef}>
          <div className="karya-sticky-frame" ref={frameRef}>
            <div className="karya-viewport" ref={viewportRef}>
              <div className="karya-track" ref={trackRef}>
                {gallery.map((src, index) => (
                  <button
                    type="button"
                    key={`${product.id}-karya-${index}`}
                    className="karya-card karya-photo-card"
                    onClick={() => onOpenGallery(gallery, index)}
                    aria-label={`Perbesar foto ${index + 1} untuk ${product.title}`}
                  >
                    <LazyImage
                      src={src}
                      alt={`Portofolio ${product.title} ${index + 1} Bandung Cimahi`}
                      width={800}
                      height={600}
                    />
                    <span className="detail-gallery-zoom" aria-hidden="true">
                      <ZoomIn />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="karya-progress-wrap" aria-hidden="true">
              <div className="karya-progress-bar">
                <span className="karya-progress-fill" ref={progressRef} />
              </div>
              <span className="karya-swipe-hint">Geser atau scroll untuk melihat karya lainnya</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COCOK UNTUK & DELIVERABLES UTAMA */}
      <section className="detail-specs">
        <div className="detail-specs-inner">
          <div className="detail-spec-col reveal-item">
            <span className="eyebrow">COCOK UNTUK</span>
            <h2>Siapa yang Membutuhkan</h2>
            <ul className="detail-list">
              {product.idealFor.map((item) => (
                <li key={item}>
                  <span className="detail-check" aria-hidden="true"><Check /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-spec-col reveal-item">
            <span className="eyebrow">YANG DIDAPATKAN</span>
            <h2>Deliverables Utama</h2>
            <ul className="detail-list">
              {product.deliverables.map((item) => (
                <li key={item}>
                  <span className="detail-check" aria-hidden="true"><Check /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. SPESIFIKASI CETAK (YEARBOOK) ATAU PENGALAMAN KLIEN (EVENT) */}
      {product.printSpecs && product.printSpecs.length > 0 && (
        <section className="detail-extra-section">
          <div className="detail-extra-inner">
            <span className="eyebrow">SPESIFIKASI CETAK</span>
            <h2>Faktor Penentu Harga &amp; Kualitas Yearbook</h2>
            <div className="print-specs-grid">
              {product.printSpecs.map((spec) => (
                <div className="print-spec-card reveal-item" key={spec.label}>
                  <small>{spec.label}</small>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.clientCases && product.clientCases.length > 0 && (
        <section className="detail-extra-section">
          <div className="detail-extra-inner">
            <span className="eyebrow">PORTFOLIO &amp; KLIEN RESMI</span>
            <h2>Pengalaman Liputan Instansi, BUMN &amp; Komunitas</h2>
            <div className="client-cases-grid">
              {product.clientCases.map((client) => (
                <div className="client-case-card reveal-item" key={client.name}>
                  <small>{client.category}</small>
                  <h3>{client.name}</h3>
                  <p>{client.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. PAKET PRODUK / PRICE LIST + NOTES & TERMS */}
      <section className="detail-pricelist" id="pricelist">
        <div className="detail-pricelist-inner">
          <div className="detail-pricelist-head reveal-item">
            <span className="eyebrow">PRICE LIST</span>
            <h2>{product.priceList ? product.priceList.title : `Paket ${product.title}`}</h2>
          </div>

          {product.priceList ? (
            <>
              <div className="pricelist-grid">
                {product.priceList.packages.map((pkg, idx) => (
                  <div className="pricelist-card reveal-item" key={`${pkg.title}-${idx}`}>
                    <div className="pricelist-card-header">
                      {pkg.area && <span className="pricelist-area">{pkg.area}</span>}
                      <h3>{pkg.title}</h3>
                      {pkg.subtitle && <p className="pricelist-subtitle">{pkg.subtitle}</p>}
                      <div className="pricelist-price-box">
                        <span className="pricelist-old">{pkg.originalPrice}</span>
                        <strong className="pricelist-new">{pkg.price}</strong>
                      </div>
                    </div>

                    <div
                      className={`pricelist-columns ${
                        pkg.columns.length > 1 ? "is-two-col" : "is-single-col"
                      }`}
                    >
                      {pkg.columns.map((col, colIdx) => (
                        <div className="pricelist-col" key={colIdx}>
                          <ul className="pricelist-items">
                            {col.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          {col.terms && col.terms.length > 0 && (
                            <div className="pricelist-col-terms">
                              <strong>Terms:</strong>
                              <ul>
                                {col.terms.map((term) => (
                                  <li key={term}>{term}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="pricelist-card-footer">
                      <a
                        className="btn primary-button"
                        href={buildWhatsAppUrl(product.id, `${pkg.title} (${pkg.price})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle aria-hidden="true" /> Konsultasi Paket Ini
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pricelist-notes reveal-item">
                <h3>{product.priceList.notesTitle}</h3>
                <ul>
                  {product.priceList.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="pricelist-custom reveal-item">
              <div>
                <h3>Penawaran Disesuaikan dengan Kebutuhan Acara</h3>
                <p>
                  Hubungi tim Restory Project via WhatsApp untuk mendapatkan rincian paket, estimasi produksi,
                  serta penawaran resmi untuk {product.title}.
                </p>
              </div>
              <a className="btn primary-button" href={serviceWaUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> Konsultasi via WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 6. CTA PENUTUP */}
      <section className="detail-kolab">
        <div className="detail-kolab-inner">
          <div className="detail-kolab-copy reveal-item">
            <span className="eyebrow">KOLABORASI &amp; BOOKING</span>
            <h2>Siap Mengabadikan Momenmu Bersama Restory Project?</h2>
            <p>
              Diskusikan konsep, jadwal pelaksanaan, dan kebutuhan dokumentasi tim Anda langsung melalui WhatsApp ({PHONE_DISPLAY}) atau Instagram kami.
            </p>
          </div>
          <div className="detail-kolab-cta reveal-item">
            <a className="btn hero-btn-light" href={serviceWaUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> Chat WhatsApp Sekarang
            </a>
            <a className="btn hero-btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram aria-hidden="true" /> @restory.prjct
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
