import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Images } from "lucide-react";
import { PRODUCTS_DATA } from "../data/products";
import type { ProductItem } from "../types";
import { LazyImage } from "../components/common/LazyImage";
import { SectionHead } from "../components/common/SectionHead";
import { INSTAGRAM_URL } from "../data/navigation";

interface ProductSectionProps {
  onOpenGallery: (images: string[], index?: number) => void;
}

/**
 * Section Product dengan efek scroll-stacking ala Spotify:
 * saat di-scroll, kartu berikutnya bergeser ke atas menutupi kartu sebelumnya
 * sementara kartu di belakang mengecil dan mundur ke lapisan belakang.
 */
export function ProductSection({ onOpenGallery }: ProductSectionProps) {
  const [openingId, setOpeningId] = useState<string | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateStack = () => {
      rafId = 0;
      const items = itemRefs.current;
      const cards = cardRefs.current;
      const travel = Math.max(window.innerHeight * 0.52, 260);

      for (let i = 0; i < items.length; i++) {
        const card = cards[i];
        if (!card) continue;

        let depth = 0;
        for (let j = i + 1; j < items.length; j++) {
          const nextItem = items[j];
          if (!nextItem) continue;
          const nextStickyTop = 84 + j * 14;
          const nextTop = nextItem.getBoundingClientRect().top;
          const progress = Math.min(1, Math.max(0, (nextStickyTop + travel - nextTop) / travel));
          depth += progress;
        }

        const clampedDepth = Math.min(depth, 2.5);
        const scale = 1 - clampedDepth * 0.045;
        const translateY = -clampedDepth * 8;
        const brightness = 1 - Math.min(clampedDepth * 0.08, 0.22);

        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStack);
      }
    };

    updateStack();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleOpenGallery = async (product: ProductItem) => {
    if (openingId) return;
    setOpeningId(product.id);
    try {
      const images = await product.loadImages();
      onOpenGallery(images, 0);
    } catch (error) {
      console.error("Gagal memuat galeri produk:", error);
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <section className="product-section" id="product">
      <SectionHead
        eyebrow="PRODUCT & SERVICES"
        titleLine1="Karya & Layanan"
        titleLine2="untuk Setiap Cerita."
        ctaLabel="Lihat Instagram"
        ctaHref={INSTAGRAM_URL}
      />

      <div className="product-stack">
        {PRODUCTS_DATA.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className="product-stack-item"
            style={{
              zIndex: index + 1,
              top: `${84 + index * 14}px`,
            }}
          >
            <article
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="product-card"
            >
              <div className="product-card-body">
                <div className="product-card-top">
                  <span className="product-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="product-badge">{product.badge}</span>
                </div>

                <h3>{product.title}</h3>
                <p className="product-desc">{product.description}</p>

                <ul className="product-highlights">
                  {product.highlights.map((item) => (
                    <li key={item}>
                      <span className="product-check" aria-hidden="true">
                        <Check />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-actions">
                  <button
                    type="button"
                    className="btn primary-button"
                    onClick={() => void handleOpenGallery(product)}
                    disabled={openingId !== null}
                    aria-busy={openingId === product.id}
                  >
                    <Images aria-hidden="true" />
                    {openingId === product.id ? "Memuat Galeri…" : "Lihat Galeri"}
                  </button>
                  <a
                    className="btn outline-button"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tanya Paket <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="product-card-media">
                <LazyImage src={product.cover} alt={product.title} />
                <div className="product-media-shade" aria-hidden="true" />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
