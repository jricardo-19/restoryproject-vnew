import aftermovieCover from "../asset/aftermovie-img/@Restory.prjct-143.jpg";
import yearbookCover from "../asset/project-img/SMAN5-1.jpg";
import wisudaCover from "../asset/wisuda-img/FIN01643.jpg";
import eventCover from "../asset/beranda-img/drone-arial-sman5.jpg";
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
      "Vendor yearbook dan buku tahunan sekolah Bandung & Cimahi berkonsep editorial dari sesi pemotretan, layout, hingga cetak berkualitas.",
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
      "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi dengan tone daylight clean & elegan.",
    highlights: [
      "Sesi Foto Wisuda Outdoor & Kampus",
      "Potret Personal, Sahabat & Keluarga",
      "Pengemasan Galeri Siap Unduh",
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
      "Liputan Foto & Video Multi-Angle",
      "Dukungan Aerial Drone 4K",
      "Tim Terkoordinasi untuk Skala Besar",
    ],
    cover: eventCover,
  },
];
