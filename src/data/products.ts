import aftermovieCover from "../asset/product-cover/cover-aftermovie.jpg";
import yearbookCover from "../asset/product-cover/cover-yearbook.jpg";
import wisudaCover from "../asset/product-cover/cover-wisuda.jpg";
import eventCover from "../asset/product-cover/cover-event.jpg";
import type { ProductSummaryItem } from "../types";

/** Data utama untuk 4 kartu Product di halaman utama (1 file untuk memudahkan pengaturan foto cover). */
export const PRODUCTS_DATA: ProductSummaryItem[] = [
  {
    id: "after-movie",
    badge: "Foto & Video Angkatan",
    title: "After Movie — Foto & Video Angkatan",
    description:
      "Jasa video aftermovie sekolah dan kampus di Bandung & Cimahi untuk merangkum kebersamaan angkatan menjadi film pendek sinematik.",
    highlights: [
      
    ],
    cover: aftermovieCover,
  },
  {
    id: "yearbook",
    badge: "Booklet Angkatan",
    title: "Yearbook — Booklet Angkatan",
    description:
      "Vendor yearbook dan buku tahunan sekolah Bandung & Cimahi berkonsep editorial dari sesi pemotretan, layout, hingga cetak berkualitas.",
    highlights: [
      
    ],
    cover: yearbookCover,
  },
  {
    id: "wisuda",
    badge: "Momen Kelulusan",
    title: "Wisuda — Momen Kelulusan",
    description:
      "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi dengan tone daylight clean & elegan.",
    highlights: [
      
    ],
    cover: wisudaCover,
  },
  {
    id: "event",
    badge: "Momen Kegiatan Resmi",
    title: "Event — Momen Kegiatan Resmi",
    description:
      "Jasa dokumentasi event, seminar, konser, dan kegiatan instansi resmi di Bandung & Cimahi dengan tim foto, video, dan drone.",
    highlights: [
      
    ],
    cover: eventCover,
  },
];
