import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Instagram, MessageCircle, Play, ZoomIn } from "lucide-react";
import { PRODUCTS_DATA } from "../../data/products";
import { buildWhatsAppUrl, INSTAGRAM_URL } from "../../data/navigation";
import { LazyImage } from "../../components/common/LazyImage";
import type { ProductItem } from "../../types";

export interface ProductPageProps {
  onNavigateHome: (hash?: string) => void;
  onSelectProduct: (productId: string) => void;
  onOpenGallery: (images: string[], index?: number) => void;
}

interface ProductDetailLayoutProps extends ProductPageProps {
  product: ProductItem;
}

/**
 * Layout 4-bagian untuk ke-4 halaman detail product:
 * 1. Hero Product (penjelasan profesional)
 * 2. Karya / The Result (foto galeri + link video Instagram Reels)
 * 3. Price List (sesuai PDF) + spesifikasi cetak/klien
 * 4. Kolaborasi & CTA ke WhatsApp
 */
export function ProductDetailLayout({
  product,
  onNavigateHome,
  onSelectProduct,
  onOpenGallery,
}: ProductDetailLayoutProps) {
  const currentIndex = PRODUCTS_DATA.findIndex((item) => item.id === product.id);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const prevProduct = PRODUCTS_DATA[(safeIndex - 1 + PRODUCTS_DATA.length) % PRODUCTS_DATA.length];
  const nextProduct = PRODUCTS_DATA[(safeIndex + 1) % PRODUCTS_DATA.length];

  const [gallery, setGallery] = useState<string[]>(() => (product.cover ? [product.cover] : []));
  const [loadingGallery, setLoadingGallery] = useState(true);

  const serviceWaUrl = buildWhatsAppUrl(product.title);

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
                <LazyImage src={product.cover} alt={`${product.title} — Restory Project Bandung Cimahi`} eager />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lingkup & Deliverables */}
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

      {/* Spesifikasi Cetak (Yearbook) atau Klien/Studi Kasus (Event) */}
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

      {/* 2. HALAMAN KARYA (Instagram Reels + Galeri Foto) */}
      <section className="detail-gallery" id="karya">
        <div className="detail-gallery-inner">
          <div className="detail-gallery-head reveal-item">
            <div>
              <span className="eyebrow">KARYA &amp; THE RESULT</span>
              <h2>Hasil Karya Kami</h2>
            </div>
            <div className="detail-gallery-actions">
              {loadingGallery && <span className="detail-loading-note">Memuat galeri…</span>}
              <a className="view-all" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram @restory.prjct <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>

          {product.instagramReels && product.instagramReels.length > 0 && (
            <div className="detail-reels-grid">
              {product.instagramReels.map((reel) => (
                <a
                  key={reel.url}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-reel-card reveal-item"
                >
                  <LazyImage src={reel.cover} alt={`${reel.title} — Restory Project`} />
                  <div className="detail-reel-overlay">
                    <span className="detail-reel-badge">
                      <Instagram aria-hidden="true" /> INSTAGRAM REELS
                    </span>
                    <div className="detail-reel-bottom">
                      <div>
                        <strong>{reel.title}</strong>
                        <span>{reel.label}</span>
                      </div>
                      <span className="detail-reel-play" aria-hidden="true">
                        <Play fill="currentColor" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          <div className="detail-gallery-grid">
            {gallery.map((src, index) => (
              <button
                type="button"
                key={`${product.id}-${index}`}
                className="detail-gallery-card reveal-item"
                onClick={() => onOpenGallery(gallery, index)}
                aria-label={`Perbesar foto ${index + 1} untuk ${product.title}`}
              >
                <LazyImage src={src} alt={`Portofolio ${product.title} ${index + 1} Bandung Cimahi`} />
                <span className="detail-gallery-zoom" aria-hidden="true">
                  <ZoomIn />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HALAMAN PRICE LIST (Sesuai PDF) */}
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
                        href={buildWhatsAppUrl(product.title, `${pkg.title} (${pkg.price})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle aria-hidden="true" /> Pilih Paket Ini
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
                <MessageCircle aria-hidden="true" /> Minta Price List via WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 4. KOLABORASI & CTA TO WHATSAPP */}
      <section className="detail-kolab">
        <div className="detail-kolab-inner">
          <div className="detail-kolab-copy reveal-item">
            <span className="eyebrow">KOLABORASI &amp; BOOKING</span>
            <h2>Siap Mengabadikan Momenmu Bersama Restory Project?</h2>
            <p>
              Diskusikan konsep, jadwal pelaksanaan, dan kebutuhan dokumentasi tim Anda langsung melalui WhatsApp (0812-2227-3349) atau Instagram kami.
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
