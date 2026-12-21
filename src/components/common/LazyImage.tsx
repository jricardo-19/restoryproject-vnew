import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  eager?: boolean;
}

/**
 * Komponen gambar teroptimasi: mendukung async decoding, lazy loading default,
 * langsung tampil jika sudah di-cache, serta transisi fade-in halus setelah decode.
 */
export function LazyImage({
  eager = false,
  className = "",
  onLoad,
  style,
  ...props
}: LazyImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  return (
    <img
      {...props}
      ref={imgRef}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      className={`lazy-img ${loaded ? "is-loaded" : ""} ${className}`.trim()}
      style={style}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
}
