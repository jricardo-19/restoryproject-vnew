import { lazy, Suspense } from "react";
import { Header } from "./components/layout/Header";
import { HeroSection } from "./components/sections/HeroSection";
import { useLightbox } from "./hooks/useLightbox";

// Below-the-fold sections di-load secara lazy (code-splitting per section)
const AboutSection = lazy(() => import("./components/sections/AboutSection"));
const TrustedSection = lazy(() => import("./components/sections/TrustedSection"));
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"));
const WisudaSection = lazy(() => import("./components/sections/WisudaSection"));
const GallerySection = lazy(() => import("./components/sections/GallerySection"));
const KolaborasiSection = lazy(() => import("./components/sections/KolaborasiSection"));
const ContactSection = lazy(() => import("./components/sections/ContactSection"));
const Footer = lazy(() => import("./components/layout/Footer"));
const Lightbox = lazy(() => import("./components/modal/Lightbox"));

function SectionFallback() {
  return <div className="section-fallback" aria-hidden="true" />;
}

export default function App() {
  const { lightbox, openLightbox, closeLightbox, nextImage, prevImage } =
    useLightbox();

  return (
    <>
      <Header />

      <main>
        <HeroSection />

        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TrustedSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ProjectsSection onOpenGallery={openLightbox} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <WisudaSection onOpenGallery={openLightbox} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <GallerySection onOpenGallery={openLightbox} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <KolaborasiSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Footer />
        </Suspense>
      </main>

      {lightbox !== null && (
        <Suspense fallback={null}>
          <Lightbox
            images={lightbox.images}
            activeIndex={lightbox.index}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        </Suspense>
      )}
    </>
  );
}
