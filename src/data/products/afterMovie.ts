import { PRODUCTS_DATA } from "../products";
import reelCover1 from "../../asset/aftermovie-img/cover-reels-sman5.jpg";
import reelCover2 from "../../asset/aftermovie-img/cover-reels-sangkuriang.jpg";
import galleryImage1 from "../../asset/aftermovie-img/aftermovie-1.jpg";
import galleryImage2 from "../../asset/aftermovie-img/aftermovie-2.jpg";
import galleryImage3 from "../../asset/aftermovie-img/aftermovie-3.jpg";
import galleryImage4 from "../../asset/aftermovie-img/aftermovie-4.jpg";
import galleryImage5 from "../../asset/aftermovie-img/aftermovie-5.jpg";
import galleryImage6 from "../../asset/aftermovie-img/aftermovie-6.jpg";
import galleryImage7 from "../../asset/aftermovie-img/aftermovie-7.jpg";
import galleryImage8 from "../../asset/aftermovie-img/aftermovie-8.jpg";
import galleryImage9 from "../../asset/aftermovie-img/aftermovie-9.jpg";
import galleryImage10 from "../../asset/aftermovie-img/aftermovie-10.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[0];

// TODO [ISI MANUAL]: Konfirmasi apakah paket dasar "After Movie Basic (Rp7.000.000)" mencakup Drone Aerial/FPV,
// serta konfirmasi final ketentuan revisi video (2x minor vs 3x) & estimasi editing (4 hari vs 2-5 hari kerja).

export const AFTER_MOVIE_PRODUCT: ProductItem = {
  ...base,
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
  featuredVideos: [
    {
      title: "After Movie — SMAN 5 Cimahi",
      label: "Tonton Reel SMAN 5 Cimahi di Instagram",
      url: "https://www.instagram.com/reel/DZmx8jBSN6N/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA%3D%3D&avpt=MzRlODBiNWFlZA%3D%3D",
      cover: reelCover1,
      platform: "Instagram Reels",
    },
    {
      title: "After Movie — SMK Sangkuriang 1 Cimahi",
      label: "Tonton Reel SMK Sangkuriang 1 Cimahi di Instagram",
      url: "https://www.instagram.com/reel/DZHBR1MTnUH/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA%3D%3D&avpt=MzRlODBiNWFlZA%3D%3D",
      cover: reelCover2,
      platform: "Instagram Reels",
    },
  ],
  priceList: {
    title: "The Class of 2027 — Graduation Documentation",
    packages: [
      {
        area: "AREA CIMAHI - BANDUNG",
        title: "After Movie Basic",
        subtitle: "PHOTO + VIDEO",
        originalPrice: "",
        price: "",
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
              "Up to 250 Photo Edited",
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
        originalPrice: "",
        price: "",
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
              "Up to 250 Photo Edited",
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
        originalPrice: "",
        price: "",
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
              "Up to 300 Photo Edited",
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
  ],
};
