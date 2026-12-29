import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/yearbook-img/yearbook-4.jpg";
import galleryImage1 from "../../asset/yearbook-img/yearbook-1.jpg";
import galleryImage2 from "../../asset/yearbook-img/yearbook-2.jpg";
import galleryImage3 from "../../asset/yearbook-img/yearbook-3.jpg";
import galleryImage5 from "../../asset/yearbook-img/yearbook-5.jpg";
import galleryImage6 from "../../asset/yearbook-img/yearbook-6.jpg";
import galleryImage7 from "../../asset/yearbook-img/yearbook-7.jpg";
import galleryImage8 from "../../asset/yearbook-img/yearbook-8.jpg";
import galleryImage9 from "../../asset/yearbook-img/yearbook-9.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[1];

export const YEARBOOK_PRODUCT: ProductItem = {
  ...base,
  cover: detailCover,
  subtitle:
    "Vendor yearbook dan buku tahunan sekolah Bandung & Cimahi berkonsep editorial dengan fotografi autentik.",
  overview:
    "Kami menangani proses produksi Yearbook dari hulu ke hilir: mulai dari penyusunan konsep tema per kelas, sesi pemotretan di lokasi sekolah maupun outdoor, kurasi profil siswa, hingga desain layout dan cetak yang bersih.",
  idealFor: [
    "Panitia Buku Tahunan Sekolah di Cimahi & Bandung",
    "Kelas Akhir SD, SMP, SMA & SMK",
    "Komunitas & Angkatan Kuliah",
  ],
  deliverables: [
    "Konsep Art Direction & Moodboard Tema",
    "Sesi Pemotretan Individu, Kelas & Guru",
    "Desain Layout Booklet Siap Cetak",
    "Salinan Digital Interaktif & File Master",
  ],
  printSpecs: [
    { label: "Ukuran Buku", value: "A5, B5, atau A4 (Custom sesuai kebutuhan angkatan)" },
    { label: "Jenis Kertas Isi", value: "Art Paper 150 gsm / Matte Paper 150 gsm" },
    { label: "Laminasi Cover", value: "Doff (Matte), Glossy, atau Spot UV" },
    { label: "Pilihan Jilid", value: "Hardcover Jahit Benang, Softcover Binding, atau Spiral" },
  ],
  loadImages: async () => [
    galleryImage1,
    galleryImage2,
    galleryImage3,
    detailCover,
    galleryImage5,
    galleryImage6,
    galleryImage7,
    galleryImage8,
    galleryImage9,
  ],
};
