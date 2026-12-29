import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/event-img/cover-depan.jpg";
import youtubeCover from "../../asset/event-img/cover-youtube.jpg";
import galleryImage1 from "../../asset/event-img/event-1.jpg";
import galleryImage2 from "../../asset/event-img/event-2.jpg";
import galleryImage3 from "../../asset/event-img/event-3.jpg";
import galleryImage4 from "../../asset/event-img/event-4.jpg";
import galleryImage5 from "../../asset/event-img/event-5.jpg";
import galleryImage6 from "../../asset/event-img/event-6.jpg";
import galleryImage7 from "../../asset/event-img/event-7.jpg";
import galleryImage8 from "../../asset/event-img/event-8.jpg";
import galleryImage9 from "../../asset/event-img/event-9.jpg";
import galleryImage10 from "../../asset/event-img/event-10.jpg";
import galleryImage11 from "../../asset/event-img/event-11.jpg";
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
      cover: youtubeCover,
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
  loadImages: async () => [
    galleryImage1,
    galleryImage2,
    galleryImage3,
    galleryImage4,
    galleryImage5,
    galleryImage6,
    galleryImage7,
    galleryImage8,
    galleryImage9,
    galleryImage10,
    galleryImage11,
  ],
};
