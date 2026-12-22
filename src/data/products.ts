import aftermovieCover from "../asset/aftermovie-img/@Restory.prjct-143.jpg";
import yearbookCover from "../asset/product-cover/BIMASENA1-3.jpg";
import wisudaCover from "../asset/product-cover/FIN05754.jpg";
import eventCover from "../asset/product-cover/IMG_4132.jpg";
import type { ProductSummaryItem } from "../types";

/** Data utama untuk 4 kartu Product di halaman utama (1 file untuk memudahkan pengaturan foto cover). */
export const PRODUCTS_DATA: ProductSummaryItem[] = [
  {
    id: "after-movie",
    badge: "Foto & Vidio Angkatan",
    title: "After Movie — Foto & Vidio Angkatan",
    description:
      "Merangkum kebersamaan, euforia, dan kisah perjalanan satu angkatan menjadi film pendek dan arsip foto yang sinematik.",
    highlights: [
      "Produksi Video Cinematic Angkatan",
      "Sesi Foto Eksklusif Kelas & Angkatan",
      "Storytelling, Audio & Color Grading",
    ],
    cover: aftermovieCover,
  },
  {
    id: "yearbook",
    badge: "Booklet Angkatan",
    title: "Yearbook — Booklet Angkatan",
    description:
      "Mengemas kenangan masa sekolah dari SD, SMP, hingga SMA/SMK ke dalam booklet angkatan berkonsep editorial yang rapi dan tahan lama.",
    highlights: [
      "Konsep Foto Tema & Editorial",
      "Desain Tata Letak Booklet Eksklusif",
      "Arsip Digital & Cetak Berkualitas",
    ],
    cover: yearbookCover,
  },
  {
    id: "wisuda",
    badge: "Momen Kelulusan",
    title: "Wisuda — Momen Kelulusan",
    description:
      "Setiap ekspresi bangga, haru, dan selebrasi kelulusan direkam rapi agar bisa diputar ulang kapan saja bersama keluarga.",
    highlights: [
      "Liputan Prosesi & Panggung Wisuda",
      "Potret Personal & Keluarga",
      "Pengemasan Galeri Siap Unduh",
    ],
    cover: wisudaCover,
  },
  {
    id: "event",
    badge: "Momen Kegiatan Resmi",
    title: "Event — Momen Kegiatan Resmi",
    description:
      "Dokumentasi profesional untuk acara sekolah, seminar, festival, peresmian, hingga kegiatan instansi dan brand secara menyeluruh.",
    highlights: [
      "Liputan Foto & Video Multi-Angle",
      "Dukungan Aerial Drone 4K",
      "Tim Terkoordinasi untuk Skala Besar",
    ],
    cover: eventCover,
  },
];
