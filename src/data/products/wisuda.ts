import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/wisuda-img/wisuda-1.jpg";
import galleryImage2 from "../../asset/wisuda-img/wisuda-2.jpg";
import galleryImage3 from "../../asset/wisuda-img/wisuda-3.jpg";
import galleryImage4 from "../../asset/wisuda-img/wisuda-4.jpg";
import galleryImage5 from "../../asset/wisuda-img/wisuda-5.jpg";
import galleryImage6 from "../../asset/wisuda-img/wisuda-6.jpg";
import galleryImage7 from "../../asset/wisuda-img/wisuda-7.jpg";
import galleryImage8 from "../../asset/wisuda-img/wisuda-8.jpg";
import galleryImage9 from "../../asset/wisuda-img/wisuda-9.jpg";
import galleryImage10 from "../../asset/wisuda-img/wisuda-10.jpg";
import galleryImage11 from "../../asset/wisuda-img/wisuda-11.jpg";
import galleryImage12 from "../../asset/wisuda-img/wisuda-12.jpg";
import galleryImage13 from "../../asset/wisuda-img/wisuda-13.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[2];

export const WISUDA_PRODUCT: ProductItem = {
  ...base,
  cover: detailCover,
  subtitle:
    "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi.",
  overview:
    "Momen wisuda hanya terjadi sekali untuk setiap jenjang pendidikan. Kami melayani sesi foto wisuda personal, sahabat, hingga keluarga di area kampus atau hotel pilihan Anda dengan tone daylight yang bersih, natural, dan elegan.",
  idealFor: [
    "Wisudawan Universitas di Bandung & Cimahi",
    "Sesi Foto Keluarga & Sahabat Wisuda",
    "Kelulusan Sekolah (Paket Liputan Sekolah via Konsultasi)",
  ],
  deliverables: [
    "Sesi Foto Outdoor / Kampus / Hotel (1 Lokasi)",
    "20–40 Foto Terbaik Terkurasi Sesuai Paket",
    "Tone Daylight Clean & Elegan + Retouch Basic",
    "File Rapi & Aman via Google Drive (± 3–7 Hari Kerja)",
  ],
  priceList: {
    title: "Graduation Moment by restory.prjct",
    packages: [
      {
        title: "Graduation Basic",
        originalPrice: "",
        price: "",
        columns: [
          {
            items: [
              "1 lokasi (Kampus atau Hotel)",
              "Durasi ± 1 jam",
              "20 foto terbaik (sudah dikurasi)",
              "Tone daylight clean & elegan",
              "Retouch basic (kulit & warna)",
              "File rapi & aman via Google Drive",
              "Revisi warna maksimal 1x",
            ],
          },
        ],
      },
      {
        title: "Graduation Plus",
        originalPrice: "",
        price: "",
        columns: [
          {
            items: [
              "1 lokasi (Kampus atau Hotel)",
              "Durasi ± 1 jam",
              "30 foto terbaik (sudah dikurasi)",
              "Tone daylight clean & elegan",
              "Retouch basic (kulit & warna)",
              "File rapi & aman via Google Drive",
              "Revisi warna maksimal 1x",
            ],
          },
        ],
      },
      {
        title: "Graduation Complete",
        originalPrice: "",
        price: "",
        columns: [
          {
            items: [
              "1 lokasi (Kampus atau Hotel)",
              "Durasi ± 2 jam",
              "40 foto terbaik (sudah dikurasi)",
              "Tone daylight clean & elegan",
              "Retouch basic (kulit & warna)",
              "File rapi & aman via Google Drive",
              "Revisi warna maksimal 2x",
            ],
          },
        ],
      },
    ],
    notesTitle: "Info Sesi Foto",
    notes: [
      "DP 50% sebelum sesi dimulai, Pelunasan sesudah sesi foto",
      "Foto yang diterima adalah hasil final terbaik, bukan file RAW",
      "Revisi hanya mencakup warna (sesuai paket)",
      "Durasi dihitung sejak sesi foto dimulai",
      "Sesi foto dilakukan di 1 lokasi",
      "Izin kampus / tiket lokasi menjadi tanggung jawab client",
      "Hasil foto dikirim via Google Drive (± 3–7 hari kerja)",
    ],
  },
  loadImages: async () => [
    detailCover,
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
    galleryImage12,
    galleryImage13,
  ],
};
