import { PRODUCTS_DATA } from "../products";
import detailCover from "../../asset/wisuda-img/COVER DEPAN .jpg";
import type { ProductItem } from "../../types";

const base = PRODUCTS_DATA[2];

export const WISUDA_PRODUCT: ProductItem = {
  ...base,
  cover: detailCover,
  subtitle:
    "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi (Unjani, Polban, ITB, UPI, Telkom, dan sekolah).",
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
        originalPrice: "Harga Normal: Rp400.000",
        price: "Rp350.000",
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
        originalPrice: "Harga Normal: Rp500.000",
        price: "Rp400.000",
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
        originalPrice: "Harga Normal: Rp700.000",
        price: "Rp500.000",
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
    const [w1, w2, w3, w4, w5, w6, w7, w8, w9] = await Promise.all([
      import("../../asset/wisuda-img/FIN01516.jpg"),
      import("../../asset/wisuda-img/FIN01619.jpg"),
      import("../../asset/wisuda-img/HADIAN_wisuda RS-2.jpg"),
      import("../../asset/wisuda-img/HADIAN_wisuda RS-4.jpg"),
      import("../../asset/wisuda-img/ITB_ARQ-33.jpg"),
      import("../../asset/wisuda-img/ITB_ARQ-36.jpg"),
      import("../../asset/wisuda-img/RS_Wisuda ariq moment-21.jpg"),
      import("../../asset/wisuda-img/wisuda EBI_ RS-16.jpg"),
      import("../../asset/wisuda-img/wisuda EBI_ RS-23.jpg"),
    ]);
    return [
      detailCover,
      w1.default,
      w2.default,
      w3.default,
      w4.default,
      w5.default,
      w6.default,
      w7.default,
      w8.default,
      w9.default,
    ];
  },
};
