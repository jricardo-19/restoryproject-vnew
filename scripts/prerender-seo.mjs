import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://restoryproject.vercel.app";

const ROUTES = [
  {
    path: "/jasa-aftermovie-bandung-cimahi",
    title: "Jasa Video Aftermovie Sekolah & Kampus Bandung Cimahi | Restory Project",
    description:
      "Jasa pembuatan video aftermovie sekolah, organisasi mahasiswa, dan angkatan di Bandung & Cimahi. Paket lengkap foto, video sinematik, dan drone aerial/FPV.",
  },
  {
    path: "/jasa-yearbook-bandung-cimahi",
    title: "Vendor Yearbook & Buku Tahunan Sekolah Bandung Cimahi | Restory Project",
    description:
      "Vendor yearbook dan booklet angkatan SD, SMP, SMA/SMK di Bandung & Cimahi. Terima beres mulai konsep tema, sesi pemotretan, layout editorial, hingga cetak berkualitas.",
  },
  {
    path: "/jasa-foto-wisuda-bandung-cimahi",
    title: "Jasa Foto Wisuda Outdoor & Keluarga Bandung Cimahi | Restory Project",
    description:
      "Jasa foto wisuda outdoor, kampus, dan keluarga di Bandung & Cimahi mulai Rp350.000. Tone daylight clean & elegan dengan hasil rapi via Google Drive.",
  },
  {
    path: "/jasa-dokumentasi-event-bandung",
    title: "Jasa Dokumentasi Event, Seminar & Konser Bandung Cimahi | Restory Project",
    description:
      "Jasa dokumentasi foto, video multi-angle, dan drone aerial untuk acara resmi, instansi pemerintah, BUMN, bank, seminar, dan festival di Bandung & Cimahi.",
  },
];

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const distDir = path.resolve(process.cwd(), "dist");
const baseHtmlPath = path.join(distDir, "index.html");

if (!fs.existsSync(baseHtmlPath)) {
  console.error("dist/index.html not found; skipping SEO prerender.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");

for (const route of ROUTES) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const targetDir = path.join(distDir, route.path.replace(/^\/+/, ""));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
  console.log(`Prerendered SEO HTML: ${route.path}/index.html`);
}
