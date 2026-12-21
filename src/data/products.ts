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
    subtitle: "Film pendek dan dokumentasi foto angkatan yang dirancang untuk diputar ulang bertahun-tahun kemudian.",
    description:
      "Merangkum kebersamaan, euforia, dan kisah perjalanan satu angkatan menjadi film pendek dan arsip foto yang sinematik.",
    overview:
      "Layanan After Movie Restory Project menggabungkan arahan sinematografi, wawancara spontan, momen di balik layar, serta sesi foto angkatan yang terkonsep. Kami memastikan setiap tawa, tangis haru, dan dinamika kelas tertangkap natural tanpa terasa kaku.",
    idealFor: [
      "Angkatan SD, SMP, SMA & SMK",
      "Organisasi Siswa & Ekstrakurikuler",
      "Panitia Perpisahan & Prom Night",
    ],
    highlights: [
      "Produksi Video Cinematic Angkatan",
      "Sesi Foto Eksklusif Kelas & Angkatan",
      "Storytelling, Audio & Color Grading",
    ],
    deliverables: [
      "Video After Movie Utama (Full HD / 4K)",
      "Teaser Vertikal untuk Instagram & TikTok",
      "Galeri Foto High-Resolution Terkurasi",
      "Arsip Cloud Siap Unduh untuk Seluruh Siswa",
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
    subtitle: "Buku kenangan berkonsep editorial dengan tata letak modern dan fotografi yang autentik.",
    description:
      "Mengemas kenangan masa sekolah dari SD, SMP, hingga SMA/SMK ke dalam booklet angkatan berkonsep editorial yang rapi dan tahan lama.",
    overview:
      "Kami menangani proses produksi Yearbook dari hulu ke hilir: mulai dari penyusunan konsep tema per kelas, sesi pemotretan di lokasi sekolah maupun outdoor, kurasi profil siswa, hingga desain layout cetak yang bersih dan bebas template generik.",
    idealFor: [
      "Panitia Buku Tahunan Sekolah",
      "Kelas Akhir SD, SMP, SMA/SMK",
      "Komunitas & Angkatan Kuliah",
    ],
    highlights: [
      "Konsep Foto Tema & Editorial",
      "Desain Tata Letak Booklet Eksklusif",
      "Arsip Digital & Cetak Berkualitas",
    ],
    deliverables: [
      "Konsep Art Direction & Moodboard Tema",
      "Sesi Pemotretan Individu, Kelas & Guru",
      "Desain Layout Booklet Siap Cetak",
      "Salinan Digital Interaktif & File Master",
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
    subtitle: "Liputan prosesi kelulusan dan potret personal keluarga yang tertata rapi dan penuh makna.",
    description:
      "Setiap ekspresi bangga, haru, dan selebrasi kelulusan direkam rapi agar bisa diputar ulang kapan saja bersama keluarga.",
    overview:
      "Momen wisuda hanya terjadi sekali untuk setiap jenjang pendidikan. Tim kami bekerja dengan sistem pembagian titik kamera yang disiplin—mengawal momen resmi di panggung, ekspresi orang tua di bangku penonton, hingga sesi potret wisudawan setelah acara.",
    idealFor: [
      "Wisuda Sekolah & Madrasah",
      "Prosesi Pelepasan Siswa & Mahasiswa",
      "Sesi Foto Keluarga & Sahabat Wisuda",
    ],
    highlights: [
      "Liputan Prosesi & Panggung Wisuda",
      "Potret Personal & Keluarga",
      "Pengemasan Galeri Siap Unduh",
    ],
    deliverables: [
      "Dokumentasi Lengkap Prosesi Panggung",
      "Potret Wisudawan, Orang Tua & Guru",
      "Video Highlight Momen Kelulusan",
      "Galeri Online Terorganisir per Sesi",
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
    subtitle: "Dokumentasi terstruktur untuk acara institusi, festival, seminar, dan kegiatan berskala besar.",
    description:
      "Dokumentasi profesional untuk acara sekolah, seminar, festival, peresmian, hingga kegiatan instansi dan brand secara menyeluruh.",
    overview:
      "Untuk kegiatan resmi dan acara berskala besar, kecepatan koordinasi dan kejelasan alur liputan adalah kunci. Kami menyiapkan tim foto, video multi-angle, serta pilot drone berlisensi untuk memastikan seluruh rangkaian acara terarsipkan dengan standar profesional.",
    idealFor: [
      "Instansi Pemerintah, BUMN & Perbankan",
      "Festival Sekolah, Pentas Seni & Konser",
      "Seminar, Peluncuran Produk & Brand Activation",
    ],
    highlights: [
      "Liputan Foto & Video Multi-Angle",
      "Dukungan Aerial Drone 4K",
      "Tim Terkoordinasi untuk Skala Besar",
    ],
    deliverables: [
      "Foto Dokumentasi Liputan Utama & Candid",
      "Video Recap / Aftermovie Acara",
      "Footage Udara Aerial Drone (Opsional)",
      "Same-Day Preview untuk Kebutuhan Publikasi",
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
