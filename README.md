# Restory Project — Landing Page

Landing page resmi **Restory Project** (*"Because every moment deserves to be retold"*), dibangun menggunakan **React 19**, **TypeScript**, dan **Vite** dengan arsitektur modular dan optimasi pemuatan aset agar halaman tetap ringan dan responsif.

---

## Prasyarat & Teknologi

- **Runtime**: Node.js `>= 26.13.1`
- **Framework**: React `19.2.0` + React DOM `19.2.0`
- **Bahasa**: TypeScript `~5.9.3`
- **Bundler**: Vite `^7.2.0`
- **Ikon**: `lucide-react` `^0.468.0`
- **Tipografi**: `Archivo Black` & `DM Sans` (Google Fonts di `index.html`)

---

## Cara Menjalankan Proyek

1. **Install dependencies** (jika belum dilakukan):
   ```bash
   npm install
   ```

2. **Jalankan server development**:
   ```bash
   npm run dev
   ```
   Akses di browser melalui URL lokal yang tampil di terminal (misalnya `http://localhost:5173/`).

3. **Type-check & Build produksi**:
   ```bash
   npm run build
   ```
   Menjalankan `tsc -b` untuk pemeriksaan tipe TypeScript dan `vite build` untuk menghasilkan bundle produksi di folder `dist/`.

4. **Preview hasil build produksi**:
   ```bash
   npm run preview
   ```

---

## Struktur Folder

```text
restoryproject_v3/
├── docs/
│   └── ARCHITECTURE.md          # Dokumentasi arsitektur teknis & panduan pengembangan
├── public/
│   └── assets/                  # Catatan panduan aset lama (ASSET-GUIDE.txt)
├── src/
│   ├── asset/                   # Seluruh aset gambar proyek (dikelompokkan per kategori)
│   │   ├── aftermovie-img/      # Foto galeri & aftermovie
│   │   ├── beranda-img/         # Foto hero, torn-photo, dan about
│   │   ├── contact-img/         # Foto section contact
│   │   ├── footer-img/          # Gambar latar footer
│   │   ├── kolaborasi-img/      # Foto section kolaborasi
│   │   ├── project-img/         # Cover & foto detail proyek per sekolah
│   │   ├── trust-img/           # Logo partner & sekolah (Trusted By)
│   │   └── wisuda-img/          # Foto dokumentasi wisuda
│   ├── components/
│   │   ├── common/              # Komponen UI reusable
│   │   │   ├── LazyImage.tsx    # Gambar dengan lazy-loading, async decoding & fade-in
│   │   │   ├── PhotoGrid.tsx    # Grid foto interaktif yang membuka Lightbox
│   │   │   ├── SectionHead.tsx  # Header standar section (eyebrow, judul, link)
│   │   │   └── TornEdge.tsx     # Elemen dekoratif tepi kertas sobek
│   │   ├── layout/              # Komponen tata letak utama
│   │   │   ├── Footer.tsx       # Footer halaman
│   │   │   └── Header.tsx       # Navbar & menu mobile drawer
│   │   ├── modal/
│   │   │   └── Lightbox.tsx     # Modal preview foto full-screen + navigasi keyboard
│   │   └── sections/            # Section landing page (masing-masing terpisah)
│   │       ├── HeroSection.tsx
│   │       ├── AboutSection.tsx
│   │       ├── TrustedSection.tsx
│   │       ├── ProjectsSection.tsx
│   │       ├── WisudaSection.tsx
│   │       ├── GallerySection.tsx
│   │       ├── KolaborasiSection.tsx
│   │       └── ContactSection.tsx
│   ├── data/                    # Data konten & import aset per section
│   │   ├── about.ts
│   │   ├── contact.ts
│   │   ├── footer.ts
│   │   ├── gallery.ts
│   │   ├── hero.ts
│   │   ├── kolaborasi.ts
│   │   ├── navigation.ts
│   │   ├── partners.ts
│   │   ├── projects.ts
│   │   └── wisuda.ts
│   ├── hooks/
│   │   └── useLightbox.ts       # State management lightbox & keyboard listener
│   ├── styles/                  # CSS modular
│   │   ├── base.css             # Variabel, reset, animasi lazy image, utilitas bersama
│   │   ├── layout.css           # Gaya Header & Footer
│   │   ├── sections.css         # Gaya seluruh section + content-visibility
│   │   ├── modal.css            # Gaya Lightbox modal
│   │   ├── responsive.css       # Breakpoints (1400px+, 760px, 420px, reduced-motion)
│   │   └── index.css            # Entry point CSS
│   ├── types/
│   │   └── index.ts             # Definisi TypeScript interfaces
│   ├── App.tsx                  # Root orchestrator dengan React.lazy & Suspense
│   ├── main.tsx                 # Entry point React DOM
│   └── vite-env.d.ts            # Deklarasi tipe Vite client
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts               # Konfigurasi Vite + manualChunks vendor splitting
```

---

## Optimasi Performa yang Diterapkan

1. **Code Splitting per Section (`React.lazy` + `Suspense`)**
   - `Header` dan `HeroSection` dimuat langsung (*eager*) agar tampilan awal (*First Contentful Paint*) langsung siap.
   - Seluruh section di bawah lipatan (*below-the-fold*) dan modal `Lightbox` dimuat secara *lazy* sehingga JavaScript terpecah menjadi chunk-chunk kecil.
2. **Dynamic Import untuk Foto Detail Proyek**
   - Pada `src/data/projects.ts`, hanya foto sampul (`cover`) yang di-import langsung untuk kartu proyek. Foto detail lainnya (`*-2.jpg`, `*-3.jpg`) dimuat secara dinamis lewat `loadImages()` hanya ketika pengguna mengklik kartu proyek untuk membuka Lightbox.
3. **Optimasi Gambar (`LazyImage` & Native Hints)**
   - Foto hero utama menggunakan `loading="eager"` dan `fetchPriority="high"` agar cepat tampil.
   - Gambar pada section lainnya menggunakan `loading="lazy"` dan `decoding="async"` agar tidak memblokir *main thread* atau menghabiskan bandwidth saat awal dibuka.
4. **CSS `content-visibility: auto`**
   - Section di bawah lipatan memakai `content-visibility: auto` beserta `contain-intrinsic-size` sehingga browser menunda proses *layout* & *paint* section tersebut hingga mendekati viewport.
5. **Vendor Chunk Splitting (`vite.config.ts`)**
   - Library `react` / `react-dom` dan `lucide-react` dipisah menjadi chunk vendor tersendiri agar browser dapat meng-cache-nya secara terpisah dari kode aplikasi.

---

## Panduan Singkat Mengubah Konten

- **Menambah/mengedit daftar menu navigasi**: edit `src/data/navigation.ts`.
- **Mengubah teks atau foto Hero**: edit `src/data/hero.ts`.
- **Menambah/mengubah daftar proyek sekolah**: edit `src/data/projects.ts` (letakkan gambar baru di `src/asset/project-img/`).
- **Mengubah logo partner**: edit `src/data/partners.ts` (letakkan logo PNG di `src/asset/trust-img/`).
- **Menambah foto wisuda atau galeri**: edit `src/data/wisuda.ts` atau `src/data/gallery.ts`.

Untuk penjelasan teknis lebih lanjut mengenai alur komponen, styling, dan optimasi aset, lihat [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
