import { PRODUCTS_DATA } from "../products";
import projSmkn11 from "../../asset/project-img/SMKN1-1.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[3];

export const EVENT_PRODUCT: ProductItem = {
  ...base,
  subtitle:
    "Dokumentasi terstruktur untuk acara institusi, festival, seminar, dan kegiatan berskala besar.",
  overview:
    "Untuk kegiatan resmi dan acara berskala besar, kecepatan koordinasi dan kejelasan alur liputan adalah kunci. Kami menyiapkan tim foto, video multi-angle, serta pilot drone berlisensi untuk memastikan seluruh rangkaian acara terarsipkan dengan standar profesional.",
  idealFor: [
    "Instansi Pemerintah, BUMN & Perbankan",
    "Festival Sekolah, Pentas Seni & Konser",
    "Seminar, Peluncuran Produk & Brand Activation",
  ],
  deliverables: [
    "Foto Dokumentasi Liputan Utama & Candid",
    "Video Recap / Aftermovie Acara",
    "Footage Udara Aerial Drone (Opsional)",
    "Same-Day Preview untuk Kebutuhan Publikasi",
  ],
  loadImages: async () => {
    const [smk2, smk3, smp2] = await Promise.all([
      import("../../asset/project-img/SMKN1-2.jpg"),
      import("../../asset/project-img/SMKN1-3.jpg"),
      import("../../asset/project-img/SMPN2-2.jpg"),
    ]);
    return [base.cover, projSmkn11, smk2.default, smk3.default, smp2.default];
  },
};
