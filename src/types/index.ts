export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface ProjectItem {
  id: string;
  cover: string;
  title: string;
  tag: string;
  /** Loader async agar foto detail (2-3MB/foto) hanya dimuat saat user membuka lightbox */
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
