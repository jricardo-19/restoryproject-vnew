import { useCallback, useEffect, useState } from "react";
import type { LightboxState } from "../types";

/**
 * Mengelola state galeri lightbox, penguncian scroll body, dan navigasi keyboard.
 */
export function useLightbox() {
  const [state, setState] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((images: string[], index = 0) => {
    setState({ images, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setState(null);
  }, []);

  const nextImage = useCallback(() => {
    setState((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
    );
  }, []);

  const prevImage = useCallback(() => {
    setState((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : null
    );
  }, []);

  useEffect(() => {
    document.body.style.overflow = state !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state]);

  useEffect(() => {
    if (state === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [state, closeLightbox, nextImage, prevImage]);

  return {
    lightbox: state,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
  };
}
