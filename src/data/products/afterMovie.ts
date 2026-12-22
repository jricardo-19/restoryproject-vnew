import { PRODUCTS_DATA } from "../products";
import reelCover1 from "../../asset/aftermovie-img/@Restory.prjct-36.jpg";
import reelCover2 from "../../asset/aftermovie-img/SMAN5-1.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[0];

export const AFTER_MOVIE_PRODUCT: ProductItem = {
  ...base,
  subtitle:
    "Film pendek dan dokumentasi foto angkatan yang dirancang untuk diputar ulang bertahun-tahun kemudian.",
  overview:
    "Layanan After Movie Restory Project menggabungkan arahan sinematografi, wawancara spontan, momen di balik layar, serta sesi foto angkatan yang terkonsep. Kami memastikan setiap tawa, tangis haru, dan dinamika kelas tertangkap natural tanpa terasa kaku.",
  idealFor: [
    "Angkatan SD, SMP, SMA & SMK",
    "Organisasi Siswa & Ekstrakurikuler",
    "Panitia Perpisahan & Prom Night",
  ],
  deliverables: [
    "Video After Movie Utama (Full HD / 4K)",
    "Teaser Vertikal untuk Instagram & TikTok",
    "Galeri Foto High-Resolution Terkurasi",
    "Arsip Cloud Siap Unduh untuk Seluruh Siswa",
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
        title: "DOCUMENTATION AFTER MOVIE",
        subtitle: "PHOTO + VIDEO",
        originalPrice: "7,5 JT",
        price: "7 JT",
        columns: [
          {
            items: [
              "Dokumentasi Video 4-5 Minute",
              "Videographer",
              "Drone Pilot Aerial",
              "Drone Pilot FPV",
              "Grade A gear",
              "Editing",
              "Request Concept",
              "Full time Documentation",
            ],
            terms: [
              "2X Termin",
              "Revisi video 3x",
              "Editing 4 Days After Documentation",
              "Video Result in Google drive",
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
              "Revisi Max 2x",
              "Editing 1-2 Days After Documentation",
              "Photos Result in Google drive",
            ],
          },
        ],
      },
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "DOCUMENTATION AFTER MOVIE",
        subtitle: "PHOTO + VIDEO + DRONE AERIAL",
        originalPrice: "9 JT",
        price: "8,5JT",
        columns: [
          {
            items: [
              "Dokumentasi Video 4-5 Minute",
              "Videographer",
              "Drone Pilot Aerial",
              "Grade A gear",
              "Editing",
              "Request Concept",
              "Full time Documentation",
            ],
            terms: [
              "2X Termin",
              "Revisi video 3x",
              "Editing 4 Days After Documentation",
              "Video Result in Google drive",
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
              "Revisi Max 2x",
              "Editing 1-2 Days After Documentation",
              "Photos Result in Google drive",
            ],
          },
        ],
      },
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "DOCUMENTATION AFTER MOVIE",
        subtitle: "PHOTO + VIDEO + DRONE AERIAL +FPV",
        originalPrice: "10 JT",
        price: "9,5JT",
        columns: [
          {
            items: [
              "Dokumentasi Video 4-5 Minute",
              "Videographer",
              "Drone Pilot Aerial",
              "Drone Pilot FPV",
              "Grade A gear",
              "Editing",
              "Request Concept",
              "Full time Documentation",
            ],
            terms: [
              "2X Termin",
              "Revisi video 3x",
              "Editing 4 Days After Documentation",
              "Video Result in Google drive",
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
              "Revisi Max 2x",
              "Editing 1-2 Days After Documentation",
              "Photos Result in Google drive",
            ],
          },
        ],
      },
    ],
    notesTitle: "Notes & Terms",
    notes: [
      "Booking tanggal dilakukan setelah pembayaran DP / booking fee sebesar 30% dari total paket.",
      "Sisa pembayaran dilakukan maksimal H+3 setelah acara berlangsung.",
      "Estimasi pengerjaan hasil foto dan video 2-5 hari kerja setelah acara.",
      "Semua file akan dikirim melalui Google Drive.",
      "Harga belum termasuk biaya transportasi dan akomodasi apabila lokasi acara berada di luar kota.",
      "Penambahan durasi coverage akan dikenakan biaya overtime sesuai kesepakatan.",
      "Revisi video maksimal 2 kali revisi minor.",
    ],
  },
  loadImages: async () => {
    const [a2, a3, a4, a5, a6] = await Promise.all([
      import("../../asset/aftermovie-img/@Restory.prjct-36.jpg"),
      import("../../asset/aftermovie-img/@Restory.prjct-61.jpg"),
      import("../../asset/aftermovie-img/REI05037.jpg"),
      import("../../asset/aftermovie-img/REI05298.jpg"),
      import("../../asset/aftermovie-img/SMAN5-1.jpg"),
    ]);
    return [base.cover, a2.default, a3.default, a4.default, a5.default, a6.default];
  },
};
