import { lazy, Suspense, useEffect } from "react";
import { Header } from "./components/layout/Header";
import { HeroSection } from "./pages/HeroSection";
import { useLightbox } from "./hooks/useLightbox";

// Section di bawah lipatan tetap dipecah menjadi chunk terpisah.
const TrustedSection = lazy(() => import("./pages/TrustedSection"));
const ProductSection = lazy(() => import("./pages/ProductSection"));
const KolaborasiSection = lazy(() => import("./pages/KolaborasiSection"));
const ContactSection = lazy(() => import("./pages/ContactSection"));
const Footer = lazy(() => import("./components/layout/Footer"));
const Lightbox = lazy(() => import("./components/modal/Lightbox"));

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

export default function App() {
  const { lightbox, openLightbox, closeLightbox, nextImage, prevImage } = useLightbox();

  useEffect(() => {
    const motionTargets = document.querySelectorAll(
      "main > section:not(.product-section):not(.hero-about-unified), .unified-about .about-copy, .kolab-copy, .connect-copy"
    );
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("motion-enabled");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    motionTargets.forEach((target) => {
      target.classList.add("motion-item");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-enabled");
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <Suspense fallback={<SectionFallback />}><TrustedSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><ProductSection onOpenGallery={openLightbox} /></Suspense>
        <Suspense fallback={<SectionFallback />}><KolaborasiSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><ContactSection /></Suspense>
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
