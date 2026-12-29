import type { NavLinkItem } from "../types";

export const INSTAGRAM_URL =
  import.meta.env.VITE_INSTAGRAM_URL || "https://www.instagram.com/restory.prjct/";

export const PHONE_DISPLAY =
  import.meta.env.VITE_WHATSAPP_DISPLAY || "0812-2227-3349";

export const PHONE_E164 =
  import.meta.env.VITE_WHATSAPP_NUMBER || "6281222273349";

const WHATSAPP_API_BASE =
  import.meta.env.VITE_WHATSAPP_API_URL || `https://wa.me/${PHONE_E164}`;

// [ISI MANUAL]: Lengkapi alamat studio, email resmi, jam operasional, dan pin Google Maps spesifik
export const STUDIO_ADDRESS = "[ISI MANUAL: Alamat Lengkap Studio / Basecamp Cimahi - Bandung]";
export const STUDIO_EMAIL = "[ISI MANUAL: email@restoryproject.id]";
export const STUDIO_HOURS = "[ISI MANUAL: Senin - Minggu, 09.00 - 20.00 WIB]";
export const LOCATION_URL =
  import.meta.env.VITE_LOCATION_URL || "https://maps.google.com/?q=Cimahi+Bandung+Jawa+Barat";

const PRODUCT_WA_TEMPLATES: Record<string, string> = {
  "after-movie":
    "Halo Restory Project, saya ingin menanyakan paket After Movie (Foto & Video Angkatan) untuk sekolah/kampus kami di Bandung & Cimahi.",
  yearbook:
    "Halo Restory Project, saya ingin konsultasi pembuatan Yearbook / Booklet Angkatan untuk sekolah kami di Bandung & Cimahi.",
  wisuda:
    "Halo Restory Project, saya ingin menanyakan paket Foto Wisuda (Graduation Moment) di area Bandung & Cimahi.",
  event:
    "Halo Restory Project, saya ingin konsultasi jasa dokumentasi Event / Kegiatan Resmi di Bandung & Cimahi.",
};

export function buildWhatsAppUrl(productIdOrService?: string, packageName?: string): string {
  let message =
    "Halo Restory Project, saya ingin berkonsultasi mengenai layanan dokumentasi.";

  if (productIdOrService && PRODUCT_WA_TEMPLATES[productIdOrService]) {
    message = packageName
      ? `${PRODUCT_WA_TEMPLATES[productIdOrService]} Saya tertarik dengan paket "${packageName}". Mohon info ketersediaan tanggal dan detailnya.`
      : PRODUCT_WA_TEMPLATES[productIdOrService];
  } else if (productIdOrService && packageName) {
    message = `Halo Restory Project, saya tertarik dengan layanan ${productIdOrService} — paket "${packageName}". Mohon info ketersediaan tanggal dan detailnya.`;
  } else if (productIdOrService) {
    message = `Halo Restory Project, saya ingin bertanya tentang layanan ${productIdOrService} di area Bandung / Cimahi.`;
  }

  const separator = WHATSAPP_API_BASE.includes("?") ? "&" : "?";
  return `${WHATSAPP_API_BASE}${separator}text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl();

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Kolaborasi", href: "#kolaborasi" },
  { label: "Contact", href: "#contact" },
];
