export const SITE_URL = "https://restoryproject.vercel.app";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

export interface RouteSeoMeta {
  path: string;
  productId: string | null;
  title: string;
  description: string;
}

export const ROUTE_SEO: RouteSeoMeta[] = [
  {
    path: "/",
    productId: null,
    title: "Restory Project | Vendor Dokumentasi Aftermovie, Yearbook, Wisuda & Event Bandung Cimahi",
    description:
      "Vendor dokumentasi Bandung & Cimahi untuk pembuatan video aftermovie sekolah dan kampus, yearbook atau booklet angkatan, foto wisuda, serta dokumentasi event resmi. Konsultasi gratis via WhatsApp.",
  },
  {
    path: "/jasa-aftermovie-bandung-cimahi",
    productId: "after-movie",
    title: "Jasa Video Aftermovie Sekolah & Kampus Bandung Cimahi | Restory Project",
    description:
      "Jasa pembuatan video aftermovie sekolah, organisasi mahasiswa, dan angkatan di Bandung & Cimahi. Paket lengkap foto, video sinematik, dan drone aerial/FPV.",
  },
  {
    path: "/jasa-yearbook-bandung-cimahi",
    productId: "yearbook",
    title: "Vendor Yearbook & Buku Tahunan Sekolah Bandung Cimahi | Restory Project",
    description:
      "Vendor yearbook dan booklet angkatan SD, SMP, SMA/SMK di Bandung & Cimahi. Terima beres mulai konsep tema, sesi pemotretan, layout editorial, hingga cetak berkualitas.",
  },
  {
    path: "/jasa-foto-wisuda-bandung-cimahi",
    productId: "wisuda",
    title: "Jasa Foto Wisuda Outdoor & Keluarga Bandung Cimahi | Restory Project",
    description:
      "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi mulai Rp350.000. Tone daylight clean & elegan dengan hasil rapi via Google Drive.",
  },
  {
    path: "/jasa-dokumentasi-event-bandung",
    productId: "event",
    title: "Jasa Dokumentasi Event, Seminar & Konser Bandung Cimahi | Restory Project",
    description:
      "Jasa dokumentasi foto, video multi-angle, dan drone aerial untuk acara resmi, instansi pemerintah, BUMN, bank, seminar, dan festival di Bandung & Cimahi.",
  },
];

export function getSeoByPath(pathname: string): RouteSeoMeta {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_SEO.find((r) => r.path === normalized) ?? ROUTE_SEO[0];
}

export function getPathByProductId(productId: string): string {
  return ROUTE_SEO.find((r) => r.productId === productId)?.path ?? "/";
}
