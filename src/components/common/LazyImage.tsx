import { useState, type ImgHTMLAttributes } from "react";

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  eager?: boolean;
}

/**
 * Komponen gambar teroptimasi: mendukung async decoding, lazy loading default,
 * serta transisi fade-in halus setelah gambar selesai di-decode.
 */
export function LazyImage({
  eager = false,
  className = "",
  onLoad,
  style,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...props}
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
