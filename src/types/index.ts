export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface ProductItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  cover: string;
  /** Loader async agar foto detail hanya dimuat saat user membuka lightbox */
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
