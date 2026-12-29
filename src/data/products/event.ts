import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/event-img/COVER.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[3];

export const EVENT_PRODUCT: ProductItem = {
  ...base,
  cover: detailCover,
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
  featuredVideos: [
    {
      title: "Dokumentasi Event Restory Project",
      label: "Tonton video lengkap di YouTube",
      url: "https://youtu.be/TijtbLOSLLk?si=Vd8GPuXirDwj7p65",
      cover: detailCover,
      platform: "YouTube",
    },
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
    const [e1, e2, e3, e4, e5, e6, e7, e8] = await Promise.all([
      import("../../asset/event-img/AIM03678.jpg"),
      import("../../asset/event-img/AIM04211.jpg"),
      import("../../asset/event-img/AIM04668.jpg"),
      import("../../asset/event-img/AIM05025.jpg"),
      import("../../asset/event-img/SMK1-293.jpg"),
      import("../../asset/event-img/SMK1-312.jpg"),
      import("../../asset/event-img/SMK1-365.jpg"),
      import("../../asset/event-img/SMK1-410.jpg"),
    ]);
    return [
      detailCover,
      e1.default,
      e2.default,
      e3.default,
      e4.default,
      e5.default,
      e6.default,
      e7.default,
      e8.default,
    ];
  },
};
