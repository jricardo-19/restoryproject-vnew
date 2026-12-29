export interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface FeaturedVideoItem {
  title: string;
  label: string;
  url: string;
  cover: string;
  platform: "Instagram Reels" | "YouTube";
}

export interface PriceListColumn {
  heading?: string;
  items: string[];
  terms?: string[];
}

export interface PriceListPackage {
  area?: string;
  title: string;
  subtitle?: string;
  originalPrice: string;
  price: string;
  columns: PriceListColumn[];
}

export interface ProductPriceList {
  title: string;
  packages: PriceListPackage[];
  notesTitle: string;
  notes: string[];
}

export interface ProductSummaryItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  cover: string;
}

export interface PrintSpecItem {
  label: string;
  value: string;
}

export interface ClientCaseItem {
  name: string;
  category: string;
  detail: string;
}

export interface ProductItem extends ProductSummaryItem {
  subtitle: string;
  overview: string;
  idealFor: string[];
  deliverables: string[];
  featuredVideos?: FeaturedVideoItem[];
  priceList?: ProductPriceList;
  printSpecs?: PrintSpecItem[];
  clientCases?: ClientCaseItem[];
  /** Loader async agar foto detail hanya dimuat saat user membuka halaman detail/lightbox */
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
