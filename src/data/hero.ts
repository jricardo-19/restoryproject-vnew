import heroMain from "../asset/beranda-img/REI05298.jpg";
import heroArchive from "../asset/beranda-img/SMK1-163.jpg";
import heroExtra1 from "../asset/beranda-img/@Restory.prjct-144.jpg";
import heroExtra2 from "../asset/beranda-img/drone-arial-sman5.jpg";
import heroTornPhoto from "../asset/beranda-img/SMK1-55.jpg";

export const HERO_DATA = {
  titleLine1: "RESTORY",
  titleLine2: "PROJECT.",
  taglineLine1: "Because every moment",
  taglineLine2: "deserves to be retold.",
  archiveCaption: "RESTORY PROJECT",
  archiveSub: "DOCUMENTING MEMORIES",
  locationNote: "BANDUNG — CIMAHI",
  estYear: "EST. MMXXV",
  images: {
    main: { src: heroMain, alt: "Restory Project dokumentasi sekolah" },
    tornPhoto: { src: heroTornPhoto, alt: "Momen dokumentasi" },
    archive: { src: heroArchive, alt: "Arsip dokumentasi hitam putih" },
    extra1: { src: heroExtra1, alt: "Momen sekolah" },
    extra2: { src: heroExtra2, alt: "Drone aerial" },
  },
};
