import { PRODUCTS_DATA } from "../products";
import projBimasena1 from "../../asset/project-img/BIMASENA1-1.jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[1];

export const YEARBOOK_PRODUCT: ProductItem = {
  ...base,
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
    const [b1, b2, s1, s2, sk1, sm1] = await Promise.all([
      import("../../asset/project-img/BIMASENA1-2.jpg"),
      import("../../asset/project-img/BIMASENA1-3.jpg"),
      import("../../asset/project-img/SMAN5-2.jpg"),
      import("../../asset/project-img/SMAN5-3.jpg"),
      import("../../asset/project-img/SANGKURIANG1-1.jpg"),
      import("../../asset/project-img/SMPN2-1.jpg"),
    ]);
    return [
      base.cover,
      projBimasena1,
      b1.default,
      b2.default,
      s1.default,
      s2.default,
      sk1.default,
      sm1.default,
    ];
  },
};
