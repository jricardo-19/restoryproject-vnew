import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/yearbook-img/Cover 1.PNG";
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
  loadImages: async () => {
    const [y1, y2, y3, y4, y5, y6, y7, y8] = await Promise.all([
      import("../../asset/yearbook-img/1.JPG"),
      import("../../asset/yearbook-img/2.JPG"),
      import("../../asset/yearbook-img/1.PNG"),
      import("../../asset/yearbook-img/1-2.PNG"),
      import("../../asset/yearbook-img/5.PNG"),
      import("../../asset/yearbook-img/About_RESTORY_PROJECT.jpg_f321d3a6.jpg"),
      import("../../asset/yearbook-img/BUATKAN_DETAIL_ART_PAPPER_150_3077e5e3_2K.jpg"),
      import("../../asset/yearbook-img/SEKARANG_PERLIHATKAN_KETEBELAN_BOOKLET_415b6fd2_2K.jpg"),
    ]);
    return [
      detailCover,
      y1.default,
      y2.default,
      y3.default,
      y4.default,
      y5.default,
      y6.default,
      y7.default,
      y8.default,
    ];
  },
};
