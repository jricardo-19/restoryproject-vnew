import { PRODUCTS_DATA } from "../products";
import projSmkn11 from "../../asset/project-img/SMKN1-1.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[3];

export const EVENT_PRODUCT: ProductItem = {
  ...base,
  subtitle:
    "Jasa dokumentasi terstruktur untuk acara instansi pemerintah, BUMN, bank, seminar, festival, dan konser di Bandung & Cimahi.",
  overview:
    "Untuk kegiatan resmi dan acara berskala besar, kecepatan koordinasi dan kejelasan alur liputan adalah kunci. Kami menyiapkan tim foto, video multi-angle, serta pilot drone berlisensi untuk memastikan seluruh rangkaian acara terarsipkan dengan standar profesional.",
  idealFor: [
    "Instansi Pemerintah, BUMN & Perbankan",
    "Seminar, Workshop, Peluncuran Produk & Brand Activation",
    "Festival, Pentas Seni & Konser Musik Bandung — Cimahi",
  ],
  deliverables: [
    "Foto Dokumentasi Liputan Utama & Candid",
    "Video Recap / Aftermovie Acara",
    "Footage Udara Aerial Drone (Opsional)",
    "Same-Day Preview untuk Kebutuhan Publikasi",
  ],
  clientCases: [
    {
      name: "Bank BCA & Bank BTN",
      category: "Perbankan & Korporasi",
      detail: "Dokumentasi kegiatan resmi, gathering, dan aktivasi program perbankan.",
    },
    {
      name: "Kementerian Perindustrian RI & Bawaslu",
      category: "Instansi Pemerintah",
      detail: "Liputan agenda formal kenegaraan, sosialisasi, dan kegiatan kelembagaan.",
    },
    {
      name: "Google Developer Groups (GDG)",
      category: "Komunitas Teknologi & Seminar",
      detail: "Dokumentasi konferensi developer, sesi keynote, dan workshop teknis.",
    },
    {
      name: "SMKN 1 Cimahi & SMAN 5 Cimahi",
      category: "Institusi Pendidikan",
      detail: "Dokumentasi acara besar sekolah, pentas seni, dan kegiatan angkatan.",
    },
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
