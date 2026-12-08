import projBimasena1 from "../asset/project-img/BIMASENA1-1.jpg";
import projSangkuriang1 from "../asset/project-img/SANGKURIANG1-1.jpg";
import projSman51 from "../asset/project-img/SMAN5-1.jpg";
import projSmkn11 from "../asset/project-img/SMKN1-1.jpg";
import projSmpn21 from "../asset/project-img/SMPN2-1.jpg";
import type { ProjectItem } from "../types";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "bimasena",
    cover: projBimasena1,
    title: "SD Bimasena 2026",
    tag: "Dokumentasi Sekolah",
    loadImages: async () => {
      const [img2, img3] = await Promise.all([
        import("../asset/project-img/BIMASENA1-2.jpg"),
        import("../asset/project-img/BIMASENA1-3.jpg"),
      ]);
      return [projBimasena1, img2.default, img3.default];
    },
  },
  {
    id: "sangkuriang",
    cover: projSangkuriang1,
    title: "SMK Sangkuriang 1 Cimahi",
    tag: "Dokumentasi Sekolah",
    loadImages: async () => {
      const [img2, img3] = await Promise.all([
        import("../asset/project-img/SANGKURIANG1-2.jpg"),
        import("../asset/project-img/SANGKURIANG1-3.jpg"),
      ]);
      return [projSangkuriang1, img2.default, img3.default];
    },
  },
  {
    id: "sman5",
    cover: projSman51,
    title: "SMAN 5 Cimahi",
    tag: "Dokumentasi Sekolah",
    loadImages: async () => {
      const [img2, img3] = await Promise.all([
        import("../asset/project-img/SMAN5-2.jpg"),
        import("../asset/project-img/SMAN5-3.jpg"),
      ]);
      return [projSman51, img2.default, img3.default];
    },
  },
  {
    id: "smkn1",
    cover: projSmkn11,
    title: "SMKN 1 Cimahi",
    tag: "Dokumentasi Sekolah",
    loadImages: async () => {
      const [img2, img3] = await Promise.all([
        import("../asset/project-img/SMKN1-2.jpg"),
        import("../asset/project-img/SMKN1-3.jpg"),
      ]);
      return [projSmkn11, img2.default, img3.default];
    },
  },
  {
    id: "smpn2",
    cover: projSmpn21,
    title: "SMPN 2 Cimahi",
    tag: "Dokumentasi Sekolah",
    loadImages: async () => {
      const [img2, img3] = await Promise.all([
        import("../asset/project-img/SMPN2-2.jpg"),
        import("../asset/project-img/SMPN2-3.jpg"),
      ]);
      return [projSmpn21, img2.default, img3.default];
    },
  },
];
