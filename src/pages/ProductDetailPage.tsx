import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Instagram, MessageCircle, ZoomIn } from "lucide-react";
import { PRODUCTS_DATA } from "../data/products";
import { INSTAGRAM_URL, WHATSAPP_URL } from "../data/navigation";
import { LazyImage } from "../components/common/LazyImage";

interface ProductDetailPageProps {
  productId: string;
  onNavigateHome: (hash?: string) => void;
  onSelectProduct: (productId: string) => void;
  onOpenGallery: (images: string[], index?: number) => void;
}

/** Halaman detail produk terpisah dengan galeri interaktif & navigasi kembali ke beranda. */
export function ProductDetailPage({
  productId,
  onNavigateHome,
  onSelectProduct,
  onOpenGallery,
}: ProductDetailPageProps) {
  const currentIndex = PRODUCTS_DATA.findIndex((item) => item.id === productId);
  const product = PRODUCTS_DATA[currentIndex >= 0 ? currentIndex : 0];
  const prevProduct = PRODUCTS_DATA[(currentIndex - 1 + PRODUCTS_DATA.length) % PRODUCTS_DATA.length];
  const nextProduct = PRODUCTS_DATA[(currentIndex + 1) % PRODUCTS_DATA.length];

  const [gallery, setGallery] = useState<string[]>([product.cover]);
  const [loadingGallery, setLoadingGallery] = useState(true);

  useEffect(() => {
    let active = true;
    setLoadingGallery(true);
    setGallery([product.cover]);

    product
      .loadImages()
      .then((imgs) => {
        if (active && imgs.length > 0) setGallery(imgs);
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

  return (
    <article className="product-detail-page">
      {/* Hero Banner Detail Produk */}
      <section className="detail-hero">
        <div className="detail-hero-inner">
          <div className="detail-topbar reveal-item">
            <button
              type="button"
              className="detail-back-btn"
              onClick={() => onNavigateHome("#product")}
            >
              <ArrowLeft aria-hidden="true" />
              Kembali ke Halaman Utama
            </button>
            <span className="detail-step">
              PRODUCT {String(currentIndex + 1).padStart(2, "0")} / {String(PRODUCTS_DATA.length).padStart(2, "0")}
            </span>
          </div>

          <div className="detail-hero-grid">
            <div className="detail-hero-copy">
              <span className="eyebrow reveal-item">{product.badge}</span>
              <h1 className="reveal-item">{product.title}</h1>
              <p className="detail-subtitle reveal-item">{product.subtitle}</p>
              <p className="detail-overview reveal-item">{product.overview}</p>

              <div className="detail-cta-row reveal-item">
                <a className="btn primary-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Konsultasi WhatsApp
                </a>
                <a className="btn outline-button" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Instagram aria-hidden="true" /> Lihat Portofolio IG
                </a>
              </div>
            </div>

            <div className="detail-hero-cover reveal-item">
              <LazyImage src={product.cover} alt={product.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan Lingkup & Deliverables */}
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

      {/* Galeri Karya Produk */}
      <section className="detail-gallery">
        <div className="detail-gallery-inner">
          <div className="detail-gallery-head reveal-item">
            <div>
              <span className="eyebrow">GALERI DOKUMENTASI</span>
              <h2>Cuplikan Hasil Karya</h2>
            </div>
            {loadingGallery && <span className="detail-loading-note">Memuat galeri…</span>}
          </div>

          <div className="detail-gallery-grid">
            {gallery.map((src, index) => (
              <button
                type="button"
                key={`${product.id}-${index}`}
                className="detail-gallery-card reveal-item"
                onClick={() => onOpenGallery(gallery, index)}
                aria-label={`Perbesar foto ${index + 1} untuk ${product.title}`}
              >
                <LazyImage src={src} alt={`${product.title} — ${index + 1}`} />
                <span className="detail-gallery-zoom" aria-hidden="true">
                  <ZoomIn />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Navigasi Antar-Produk & Kembali ke Beranda */}
      <section className="detail-pager">
        <div className="detail-pager-inner">
          <button
            type="button"
            className="detail-pager-card reveal-item"
            onClick={() => onSelectProduct(prevProduct.id)}
          >
            <span className="eyebrow"><ArrowLeft aria-hidden="true" /> PRODUCT SEBELUMNYA</span>
            <strong>{prevProduct.title}</strong>
          </button>

          <button
            type="button"
            className="detail-pager-home reveal-item"
            onClick={() => onNavigateHome("#home")}
          >
            Kembali ke Beranda
          </button>

          <button
            type="button"
            className="detail-pager-card detail-pager-next reveal-item"
            onClick={() => onSelectProduct(nextProduct.id)}
          >
            <span className="eyebrow">PRODUCT BERIKUTNYA <ArrowRight aria-hidden="true" /></span>
            <strong>{nextProduct.title}</strong>
          </button>
        </div>
      </section>
    </article>
  );
}

export default ProductDetailPage;
