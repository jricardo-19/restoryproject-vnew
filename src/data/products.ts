import aftermovie1 from "../asset/aftermovie-img/@Restory.prjct-143.jpg";
import projSman51 from "../asset/project-img/SMAN5-1.jpg";
import projBimasena1 from "../asset/project-img/BIMASENA1-1.jpg";
import projSmkn11 from "../asset/project-img/SMKN1-1.jpg";
import wisuda1 from "../asset/wisuda-img/FIN01643.jpg";
import droneAerial from "../asset/beranda-img/drone-arial-sman5.jpg";
import type { ProductItem } from "../types";

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "after-movie",
    badge: "Foto & Vidio Angkatan",
    title: "After Movie — Foto & Vidio Angkatan",
    description:
      "Merangkum kebersamaan, euforia, dan kisah perjalanan satu angkatan menjadi film pendek dan arsip foto yang sinematik.",
    highlights: [
      "Produksi Video Cinematic Angkatan",
      "Sesi Foto Eksklusif Kelas & Angkatan",
      "Storytelling, Audio & Color Grading",
    ],
    cover: aftermovie1,
    loadImages: async () => {
      const [a2, a3, a4, a5, a6] = await Promise.all([
        import("../asset/aftermovie-img/@Restory.prjct-36.jpg"),
        import("../asset/aftermovie-img/@Restory.prjct-61.jpg"),
        import("../asset/aftermovie-img/REI05037.jpg"),
        import("../asset/aftermovie-img/REI05298.jpg"),
        import("../asset/aftermovie-img/SMAN5-1.jpg"),
      ]);
      return [aftermovie1, a2.default, a3.default, a4.default, a5.default, a6.default];
    },
  },
  {
    id: "yearbook",
    badge: "Booklet Angkatan",
    title: "Yearbook — Booklet Angkatan",
    description:
      "Mengemas kenangan masa sekolah dari SD, SMP, hingga SMA/SMK ke dalam booklet angkatan berkonsep editorial yang rapi dan tahan lama.",
    highlights: [
      "Konsep Foto Tema & Editorial",
      "Desain Tata Letak Booklet Eksklusif",
      "Arsip Digital & Cetak Berkualitas",
    ],
    cover: projSman51,
    loadImages: async () => {
      const [b1, b2, s1, s2, sk1, sm1] = await Promise.all([
        import("../asset/project-img/BIMASENA1-2.jpg"),
        import("../asset/project-img/BIMASENA1-3.jpg"),
        import("../asset/project-img/SMAN5-2.jpg"),
        import("../asset/project-img/SMAN5-3.jpg"),
        import("../asset/project-img/SANGKURIANG1-1.jpg"),
        import("../asset/project-img/SMPN2-1.jpg"),
      ]);
      return [projSman51, projBimasena1, b1.default, b2.default, s1.default, s2.default, sk1.default, sm1.default];
    },
  },
  {
    id: "wisuda",
    badge: "Momen Kelulusan",
    title: "Wisuda — Momen Kelulusan",
    description:
      "Setiap ekspresi bangga, haru, dan selebrasi kelulusan direkam rapi agar bisa diputar ulang kapan saja bersama keluarga.",
    highlights: [
      "Liputan Prosesi & Panggung Wisuda",
      "Potret Personal & Keluarga",
      "Pengemasan Galeri Siap Unduh",
    ],
    cover: wisuda1,
    loadImages: async () => {
      const [w2, w3, w4] = await Promise.all([
        import("../asset/wisuda-img/FIN05679.jpg"),
        import("../asset/wisuda-img/FIN05754.jpg"),
        import("../asset/wisuda-img/FIN05782.jpg"),
      ]);
      return [wisuda1, w2.default, w3.default, w4.default];
    },
  },
  {
    id: "event",
    badge: "Momen Kegiatan Resmi",
    title: "Event — Momen Kegiatan Resmi",
    description:
      "Dokumentasi profesional untuk acara sekolah, seminar, festival, peresmian, hingga kegiatan instansi dan brand secara menyeluruh.",
    highlights: [
      "Liputan Foto & Video Multi-Angle",
      "Dukungan Aerial Drone 4K",
      "Tim Terkoordinasi untuk Skala Besar",
    ],
    cover: droneAerial,
    loadImages: async () => {
      const [smk2, smk3, smp2] = await Promise.all([
        import("../asset/project-img/SMKN1-2.jpg"),
        import("../asset/project-img/SMKN1-3.jpg"),
        import("../asset/project-img/SMPN2-2.jpg"),
      ]);
      return [droneAerial, projSmkn11, smk2.default, smk3.default, smp2.default];
    },
  },
];
