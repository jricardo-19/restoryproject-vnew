import { lazy, Suspense, useEffect } from "react";
import { Play } from "lucide-react";
import { Header } from "./components/layout/Header";
import { HeroSection } from "./pages/HeroSection";
import { useLightbox } from "./hooks/useLightbox";

// Section di bawah lipatan tetap dipecah menjadi chunk terpisah.
const AboutSection = lazy(() => import("./pages/AboutSection"));
const TrustedSection = lazy(() => import("./pages/TrustedSection"));
const ProjectsSection = lazy(() => import("./pages/ProjectsSection"));
const WisudaSection = lazy(() => import("./pages/WisudaSection"));
const GallerySection = lazy(() => import("./pages/GallerySection"));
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
      "main > section, .project-card, .wisuda-card, .gallery-card, .connect-copy"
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
        <Suspense fallback={<SectionFallback />}><AboutSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><TrustedSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><ProjectsSection onOpenGallery={openLightbox} /></Suspense>
        <Suspense fallback={<SectionFallback />}><WisudaSection onOpenGallery={openLightbox} /></Suspense>
        <Suspense fallback={<SectionFallback />}><GallerySection onOpenGallery={openLightbox} /></Suspense>
        <Suspense fallback={<SectionFallback />}><KolaborasiSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><ContactSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><Footer /></Suspense>
      </main>

      <aside className="now-playing" aria-label="Dengarkan Restory Project">
        <div className="now-playing-copy">
          <span className="now-playing-mark" aria-hidden="true">R.</span>
          <div>
            <strong>Restory Project</strong>
            <p>Temani ceritamu dengan musik di Spotify</p>
          </div>
        </div>
        <a className="now-playing-link" href="https://www.spotify.com/" target="_blank" rel="noopener noreferrer" aria-label="Buka Spotify">
          <Play aria-hidden="true" fill="currentColor" />
        </a>
      </aside>

      {lightbox !== null && (
        <Suspense fallback={null}>
          <Lightbox images={lightbox.images} activeIndex={lightbox.index} onClose={closeLightbox} onPrev={prevImage} onNext={nextImage} />
        </Suspense>
      )}
    </>
  );
}
