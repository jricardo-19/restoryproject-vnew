export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface ProductItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  idealFor: string[];
  highlights: string[];
  deliverables: string[];
  cover: string;
  /** Loader async agar foto detail hanya dimuat saat user membuka detail/lightbox */
  loadImages: () => Promise<string[]>;
}

export interface PartnerItem {
  src: string;
  name: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

export interface LightboxState {
  images: string[];
  index: number;
}
