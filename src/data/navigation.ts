import type { NavLinkItem } from "../types";

export const INSTAGRAM_URL = "https://www.instagram.com/restory.prjct/";
export const PHONE_DISPLAY = "0812-2227-3349";
export const PHONE_E164 = "6281222273349";

// [ISI MANUAL]: Lengkapi alamat studio, email resmi, jam operasional, dan pin Google Maps spesifik
export const STUDIO_ADDRESS = "[ISI MANUAL: Alamat Lengkap Studio / Basecamp Cimahi - Bandung]";
export const STUDIO_EMAIL = "[ISI MANUAL: email@restoryproject.id]";
export const STUDIO_HOURS = "[ISI MANUAL: Senin - Minggu, 09.00 - 20.00 WIB]";
export const LOCATION_URL = "https://maps.google.com/?q=Cimahi+Bandung+Jawa+Barat"; // [ISI MANUAL: Ganti dengan link pin Google Maps studio spesifik]

export function buildWhatsAppUrl(serviceName?: string, packageName?: string): string {
  let message = "Halo Restory Project, saya ingin berkonsultasi mengenai layanan dokumentasi.";
  if (serviceName && packageName) {
    message = `Halo Restory Project, saya tertarik dengan layanan ${serviceName} — paket "${packageName}". Mohon info ketersediaan tanggal dan detailnya.`;
  } else if (serviceName) {
    message = `Halo Restory Project, saya ingin bertanya tentang layanan ${serviceName} di area Bandung / Cimahi.`;
  }
  return `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl();

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Kolaborasi", href: "#kolaborasi" },
  { label: "Contact", href: "#contact" },
];
