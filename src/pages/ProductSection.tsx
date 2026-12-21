import { useEffect, useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS_DATA } from "../data/products";
import { LazyImage } from "../components/common/LazyImage";
import { SectionHead } from "../components/common/SectionHead";
import { INSTAGRAM_URL } from "../data/navigation";

interface ProductSectionProps {
  onSelectProduct: (productId: string) => void;
}

/**
 * Section Product dengan efek scroll-stacking ala Spotify:
 * menggunakan pola batch read-then-write & GPU-composited transform/opacity
 * agar scroll tetap 60fps tanpa layout thrashing maupun filter repaint.
 */
export function ProductSection({ onSelectProduct }: ProductSectionProps) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const veilRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateStack = () => {
      rafId = 0;
      const items = itemRefs.current;
      const cards = cardRefs.current;
      const veils = veilRefs.current;
      const travel = Math.max(window.innerHeight * 0.52, 260);

      // Phase 1: Batch DOM reads
      const tops = items.map((el) => (el ? el.getBoundingClientRect().top : 0));

      // Phase 2: Batch DOM writes (GPU transform + opacity only)
      for (let i = 0; i < items.length; i++) {
        const card = cards[i];
        if (!card) continue;

        let depth = 0;
        for (let j = i + 1; j < items.length; j++) {
          if (!items[j]) continue;
          const nextStickyTop = 84 + j * 14;
          const progress = Math.min(1, Math.max(0, (nextStickyTop + travel - tops[j]) / travel));
          depth += progress;
        }

        const clampedDepth = Math.min(depth, 2.5);
        const scale = 1 - clampedDepth * 0.045;
        const translateY = -clampedDepth * 8;
        const veilOpacity = Math.min(clampedDepth * 0.1, 0.24);

        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        const veil = veils[i];
        if (veil) {
          veil.style.opacity = veilOpacity.toFixed(3);
        }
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

  return (
    <section className="product-section" id="product">
      <div className="reveal-item">
        <SectionHead
          eyebrow="PRODUCT & SERVICES"
          titleLine1="Karya & Layanan"
          titleLine2="untuk Setiap Cerita."
          ctaLabel="Lihat Instagram"
          ctaHref={INSTAGRAM_URL}
        />
      </div>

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
                    onClick={() => onSelectProduct(product.id)}
                  >
                    Lihat Detail Product <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="product-card-media">
                <LazyImage src={product.cover} alt={product.title} />
              </div>

              <span
                ref={(el) => {
                  veilRefs.current[index] = el;
                }}
                className="product-card-veil"
                aria-hidden="true"
              />
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
