import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Header } from "./components/layout/Header";
import { HeroSection } from "./pages/HeroSection";
import { getPathByProductId, getSeoByPath, SITE_URL } from "./data/seo";
import { useLightbox } from "./hooks/useLightbox";

const TrustedSection = lazy(() => import("./pages/TrustedSection"));
const ProductSection = lazy(() => import("./pages/ProductSection"));
const KolaborasiSection = lazy(() => import("./pages/KolaborasiSection"));
const ContactSection = lazy(() => import("./pages/ContactSection"));
const AfterMoviePage = lazy(() => import("./pages/products/AfterMoviePage"));
const YearbookPage = lazy(() => import("./pages/products/YearbookPage"));
const WisudaPage = lazy(() => import("./pages/products/WisudaPage"));
const EventPage = lazy(() => import("./pages/products/EventPage"));
const Footer = lazy(() => import("./components/layout/Footer"));
const Lightbox = lazy(() => import("./components/modal/Lightbox"));

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

function updateHeadMetadata(pathname: string) {
  const meta = getSeoByPath(pathname);
  const canonicalUrl = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;

  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute("content", content);
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);
}

export default function App() {
  const { lightbox, openLightbox, closeLightbox, nextImage, prevImage } = useLightbox();
  const [currentProductId, setCurrentProductId] = useState<string | null>(
    () => getSeoByPath(window.location.pathname).productId
  );

  useEffect(() => {
    updateHeadMetadata(window.location.pathname);

    const onPopState = () => {
      setCurrentProductId(getSeoByPath(window.location.pathname).productId);
      updateHeadMetadata(window.location.pathname);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateToProduct = useCallback((productId: string) => {
    const targetPath = getPathByProductId(productId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
    setCurrentProductId(productId);
    updateHeadMetadata(targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navigateToHome = useCallback((targetHash = "#home") => {
    const targetUrl = targetHash && targetHash !== "#home" ? `/${targetHash}` : "/";
    if (window.location.pathname !== "/") {
      window.history.pushState(null, "", targetUrl);
      setCurrentProductId(null);
      updateHeadMetadata("/");
    }
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (!targetHash || targetHash === "#home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = document.querySelector(targetHash);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    });
  }, []);

  // Animasi scroll ringan yang menjaga semua teks tetap terlihat oleh crawler & DOM
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.documentElement.classList.add("motion-enabled");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    const observed = new WeakSet<Element>();
    const observeNode = (root: ParentNode) => {
      root.querySelectorAll(".reveal-item").forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    observeNode(document);

    const mainEl = document.querySelector("main");
    const mutationObserver = mainEl
      ? new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            mutation.addedNodes.forEach((node) => {
              if (node instanceof Element) {
                if (node.classList.contains("reveal-item") && !observed.has(node)) {
                  observed.add(node);
                  observer.observe(node);
                }
                observeNode(node);
              }
            });
          }
        })
      : null;

    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      document.documentElement.classList.remove("motion-enabled");
    };
  }, [currentProductId]);

  return (
    <>
      <Header currentProductId={currentProductId} onNavigateHome={navigateToHome} />
      <main>
        {currentProductId ? (
          <Suspense fallback={<SectionFallback />}>
            {currentProductId === "after-movie" && (
              <AfterMoviePage
                onNavigateHome={navigateToHome}
                onSelectProduct={navigateToProduct}
                onOpenGallery={openLightbox}
              />
            )}
            {currentProductId === "yearbook" && (
              <YearbookPage
                onNavigateHome={navigateToHome}
                onSelectProduct={navigateToProduct}
                onOpenGallery={openLightbox}
              />
            )}
            {currentProductId === "wisuda" && (
              <WisudaPage
                onNavigateHome={navigateToHome}
                onSelectProduct={navigateToProduct}
                onOpenGallery={openLightbox}
              />
            )}
            {currentProductId === "event" && (
              <EventPage
                onNavigateHome={navigateToHome}
                onSelectProduct={navigateToProduct}
                onOpenGallery={openLightbox}
              />
            )}
          </Suspense>
        ) : (
          <>
            <HeroSection />
            <Suspense fallback={<SectionFallback />}><TrustedSection /></Suspense>
            <Suspense fallback={<SectionFallback />}><ProductSection onSelectProduct={navigateToProduct} /></Suspense>
            <Suspense fallback={<SectionFallback />}><KolaborasiSection /></Suspense>
            <Suspense fallback={<SectionFallback />}><ContactSection /></Suspense>
          </>
        )}
        <Suspense fallback={<SectionFallback />}><Footer /></Suspense>
      </main>

      {lightbox !== null && (
        <Suspense fallback={null}>
          <Lightbox images={lightbox.images} activeIndex={lightbox.index} onClose={closeLightbox} onPrev={prevImage} onNext={nextImage} />
        </Suspense>
      )}
    </>
  );
}
