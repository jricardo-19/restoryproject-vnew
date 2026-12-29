import { PRODUCTS_DATA } from "../products";
import reelCover1 from "../../asset/aftermovie-img/@Restory.prjct-10.jpg";
import reelCover2 from "../../asset/aftermovie-img/DJI_20260503153656_0077_D.jpg";
import detailCover from "../../asset/aftermovie-img/COVER.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[0];

// TODO [ISI MANUAL]: Konfirmasi apakah paket dasar "After Movie Basic (Rp7.000.000)" mencakup Drone Aerial/FPV,
// serta konfirmasi final ketentuan revisi video (2x minor vs 3x) & estimasi editing (4 hari vs 2-5 hari kerja).

export const AFTER_MOVIE_PRODUCT: ProductItem = {
  ...base,
  cover: detailCover,
  subtitle:
    "Film pendek dan dokumentasi foto angkatan di Bandung & Cimahi yang dirancang untuk diputar ulang bertahun-tahun kemudian.",
  overview:
    "Layanan After Movie Restory Project menggabungkan arahan sinematografi, wawancara spontan, momen di balik layar, serta sesi foto angkatan yang terkonsep. Kami memastikan setiap tawa, tangis haru, dan dinamika kelas tertangkap natural tanpa terasa kaku.",
  idealFor: [
    "Angkatan SD, SMP, SMA & SMK di Bandung & Cimahi",
    "Organisasi Siswa, BEM & UKM Kampus",
    "Panitia Perpisahan & Prom Night",
  ],
  deliverables: [
    "Video After Movie Utama (4–5 Menit, Full HD / 4K)",
    "Teaser Vertikal untuk Instagram & TikTok",
    "Up to 150 Foto Teredit Resolusi Tinggi",
    "Arsip Google Drive Siap Unduh untuk Seluruh Angkatan",
  ],
  instagramReels: [
    {
      title: "After Movie — Highlight Angkatan",
      label: "Tonton Reel di Instagram",
      url: "https://www.instagram.com/reel/DZmx8jBSN6N/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      cover: reelCover1,
    },
    {
      title: "Graduation Documentation — Class Story",
      label: "Tonton Reel di Instagram",
      url: "https://www.instagram.com/reel/DZHBR1MTnUH/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      cover: reelCover2,
    },
  ],
  priceList: {
    title: "The Class of 2027 — Graduation Documentation",
    packages: [
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "After Movie Basic",
        subtitle: "PHOTO + VIDEO",
        originalPrice: "Rp7.500.000",
        price: "Rp7.000.000",
        columns: [
          {
            items: [
              "Dokumentasi Video 4–5 Menit",
              "Videographer",
              "Grade A Gear",
              "Editing",
              "Request Concept",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi video maksimal 2x minor",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Video Result in Google Drive",
            ],
          },
          {
            items: [
              "Up to 150 Photo Edited",
              "Photographer",
              "Grade A+ Gear",
              "Editing",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi foto maksimal 2x",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Photos Result in Google Drive",
            ],
          },
        ],
      },
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "After Movie Aerial",
        subtitle: "PHOTO + VIDEO + DRONE AERIAL",
        originalPrice: "Rp9.000.000",
        price: "Rp8.500.000",
        columns: [
          {
            items: [
              "Dokumentasi Video 4–5 Menit",
              "Videographer",
              "Drone Pilot Aerial",
              "Grade A Gear",
              "Editing",
              "Request Concept",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi video maksimal 2x minor",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Video Result in Google Drive",
            ],
          },
          {
            items: [
              "Up to 150 Photo Edited",
              "Photographer",
              "Grade A+ Gear",
              "Editing",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi foto maksimal 2x",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Photos Result in Google Drive",
            ],
          },
        ],
      },
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "After Movie Complete",
        subtitle: "PHOTO + VIDEO + DRONE AERIAL + FPV",
        originalPrice: "Rp10.000.000",
        price: "Rp9.500.000",
        columns: [
          {
            items: [
              "Dokumentasi Video 4–5 Menit",
              "Videographer",
              "Drone Pilot Aerial",
              "Drone Pilot FPV",
              "Grade A Gear",
              "Editing",
              "Request Concept",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi video maksimal 2x minor",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Video Result in Google Drive",
            ],
          },
          {
            items: [
              "Up to 150 Photo Edited",
              "Photographer",
              "Grade A+ Gear",
              "Editing",
              "Full Time Documentation",
            ],
            terms: [
              "2x Termin",
              "Revisi foto maksimal 2x",
              "Estimasi pengerjaan 2–5 hari kerja",
              "Photos Result in Google Drive",
            ],
          },
        ],
      },
    ],
    notesTitle: "Notes & Terms",
    notes: [
      "Booking tanggal dilakukan setelah pembayaran DP / booking fee sebesar 30% dari total paket.",
      "Sisa pembayaran dilakukan maksimal H+3 setelah acara berlangsung.",
      "Estimasi pengerjaan hasil foto dan video 2–5 hari kerja setelah acara.",
      "Semua file akan dikirim melalui Google Drive.",
      "Harga belum termasuk biaya transportasi dan akomodasi apabila lokasi acara berada di luar kota.",
      "Penambahan durasi coverage akan dikenakan biaya overtime sesuai kesepakatan.",
      "Revisi video maksimal 2 kali revisi minor.",
    ],
  },
  loadImages: async () => {
    const [a1, a2, a3, a4, a5, a6, a7, a8] = await Promise.all([
      import("../../asset/aftermovie-img/@Restory.prjct-27.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-52.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-86.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-95.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-115.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-124.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-144.jpg"),
      import("../../asset/aftermovie-img/REI05207.jpg"),
    ]);
    return [
      detailCover,
      a1.default,
      a2.default,
      a3.default,
      a4.default,
      a5.default,
      a6.default,
      a7.default,
      a8.default,
    ];
  },
};
