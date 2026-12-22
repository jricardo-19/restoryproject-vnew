import { PRODUCTS_DATA } from "../products";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[2];

export const WISUDA_PRODUCT: ProductItem = {
  ...base,
  subtitle:
    "Liputan prosesi kelulusan dan potret personal keluarga yang tertata rapi dan penuh makna.",
  overview:
    "Momen wisuda hanya terjadi sekali untuk setiap jenjang pendidikan. Tim kami bekerja dengan sistem pembagian titik kamera yang disiplin—mengawal momen resmi di panggung, ekspresi orang tua di bangku penonton, hingga sesi potret wisudawan setelah acara.",
  idealFor: [
    "Wisuda Sekolah & Madrasah",
    "Prosesi Pelepasan Siswa & Mahasiswa",
    "Sesi Foto Keluarga & Sahabat Wisuda",
  ],
  deliverables: [
    "Dokumentasi Lengkap Prosesi Panggung",
    "Potret Wisudawan, Orang Tua & Guru",
    "Video Highlight Momen Kelulusan",
    "Galeri Online Terorganisir per Sesi",
  ],
  priceList: {
    title: "Graduation Momment. by restory.prjct",
    packages: [
      {
        title: "Graduation Basic",
        originalPrice: "Price 400.000",
        price: "Price 350.000",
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
        originalPrice: "Price 500.000",
        price: "Price 400.000",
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
        originalPrice: "Price 700.000",
        price: "Price 500.000",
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
  loadImages: async () => {
    const [w2, w3, w4] = await Promise.all([
      import("../../asset/wisuda-img/FIN05679.jpg"),
      import("../../asset/wisuda-img/FIN05754.jpg"),
      import("../../asset/wisuda-img/FIN05782.jpg"),
    ]);
    return [base.cover, w2.default, w3.default, w4.default];
  },
};
