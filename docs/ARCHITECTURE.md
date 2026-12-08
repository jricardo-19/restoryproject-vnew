# Dokumentasi Arsitektur & Panduan Pengembangan

Dokumen ini menjelaskan arsitektur kode, alur data, strategi performa, dan cara memperluas fitur pada proyek landing page **Restory Project**.

---

## 1. Prinsip Desain Arsitektur

Sebelumnya, seluruh tampilan, data aset, dan logika lightbox berada dalam satu file `src/App.tsx` (~380 baris) dan satu file `src/styles.css` (~924 baris). Struktur baru memisahkan tanggung jawab menjadi 5 lapisan utama:

1. **Data (`src/data/`)**: Menyimpan konfigurasi teks, link, serta referensi aset gambar untuk tiap section secara terpisah.
2. **Types (`src/types/`)**: Mendefinisikan kontrak tipe TypeScript (`ProjectItem`, `PartnerItem`, `NavLinkItem`, `LightboxState`, `GalleryItem`).
3. **Hooks (`src/hooks/`)**: Mengenkapsulasi state UI yang bersifat reusable (saat ini `useLightbox`).
4. **Components & Pages (`src/components/` & `src/pages/`)**:
   - `components/common/` — komponen UI kecil yang dipakai lintas section (`LazyImage`, `PhotoGrid`, `SectionHead`, `TornEdge`).
   - `components/layout/` — struktur global halaman (`Header`, `Footer`).
   - `components/modal/` — dialog interaktif (`Lightbox`).
   - `pages/` — blok konten section landing page yang berdiri sendiri (`HeroSection`, `AboutSection`, `TrustedSection`, `ProjectsSection`, `WisudaSection`, `GallerySection`, `KolaborasiSection`, `ContactSection`).
5. **Styles (`src/styles/`)**: Pemisahan stylesheet berdasarkan lingkup (`base`, `layout`, `sections`, `modal`, `responsive`) yang digabung di `src/styles/index.css`.

---

## 2. Alur Komponen & Code Splitting

```text
main.tsx
 └── App.tsx
      ├── Header (eager)
      ├── <main>
      │    ├── HeroSection (eager — Above the fold)
      │    ├── Suspense -> AboutSection (lazy)
      │    ├── Suspense -> TrustedSection (lazy)
      │    ├── Suspense -> ProjectsSection (lazy) ──[onClick]──▶ project.loadImages() ──▶ openLightbox()
      │    ├── Suspense -> WisudaSection (lazy)   ──[onClick]──────────────────────────▶ openLightbox()
      │    ├── Suspense -> GallerySection (lazy)  ──[onClick]──────────────────────────▶ openLightbox()
      │    ├── Suspense -> KolaborasiSection (lazy)
      │    ├── Suspense -> ContactSection (lazy)
      │    └── Suspense -> Footer (lazy)
      └── [lightbox !== null] Suspense -> Lightbox (lazy on demand)
```

### Mengapa data tidak digabung dalam satu barrel file (`data/index.ts`)?
Setiap file data (`hero.ts`, `about.ts`, `projects.ts`, `wisuda.ts`, `gallery.ts`, dll.) hanya di-import oleh section yang bersangkutan. Dengan cara ini, Vite otomatis memaketkan aset referensi masing-masing section bersama chunk section-nya, bukan ke dalam satu file indeks besar.

---

## 3. Detail Optimasi Performa

### A. Pemuatan Gambar (`LazyImage`)
Komponen `src/components/common/LazyImage.tsx` menerapkan:
- `loading="lazy"` secara default (kecuali `eager={true}`), sehingga browser tidak mengunduh foto di bagian bawah halaman sebelum user melakukan scroll.
- `decoding="async"` agar proses dekode gambar beresolusi tinggi (banyak file ber ukuran 1 MB – 3,6 MB di `src/asset/`) tidak membuat UI lag saat scroll.
- Class `.lazy-img` dan `.is-loaded` untuk memberikan transisi opacity halus (`0.35s ease`) ketika gambar siap ditampilkan.

### B. Dynamic Import Foto Detail Proyek
Di `src/data/projects.ts`, setiap objek `ProjectItem` hanya meng-import 1 gambar sampul (`cover`) secara statis. Gambar ke-2 dan ke-3 dimuat lewat:
```ts
loadImages: async () => {
  const [img2, img3] = await Promise.all([
    import("../asset/project-img/SMAN5-2.jpg"),
    import("../asset/project-img/SMAN5-3.jpg"),
  ]);
  return [projSman51, img2.default, img3.default];
}
```
Saat pengguna mengklik kartu proyek di `ProjectsSection.tsx`, gambar detail tersebut di-resolve dan langsung dikirim ke `Lightbox`.

### C. Rendering Browser (`content-visibility: auto`)
Pada `src/styles/sections.css` dan `src/styles/layout.css`, section di bawah lipatan diberi `content-visibility: auto` serta `contain-intrinsic-size` agar browser dapat melewati rendering layout & paint elemen di luar layar.

### D. Tips Tambahan untuk Ukuran File Gambar
Sebagian foto mentah di `src/asset/` saat ini berukuran **1 MB – 3.6 MB** per file (misalnya `drone-arial-sman5.jpg` 3.6 MB, `SMAN5-3.jpg` 3.4 MB). Walaupun kode sudah menerapkan lazy loading dan code splitting, untuk kecepatan loading maksimal di jaringan seluler disarankan mengompresi foto di `src/asset/` ke format `.webp` atau `.jpg` terkompresi (lebar maksimal ~1600–1920px, target ukuran `< 300 KB` per foto).

---

## 4. Cara Menambah Section Baru

1. Tambahkan gambar yang diperlukan ke folder yang sesuai di `src/asset/`.
2. Buat file data baru di `src/data/<nama-section>.ts`.
3. Buat komponen section di `src/pages/<NamaSection>.tsx` dengan `export default` dan `export function`.
4. Tambahkan styling section di `src/styles/sections.css` (dan aturan responsifnya di `src/styles/responsive.css`).
5. Daftarkan dengan `lazy(() => import("./pages/<NamaSection>"))` di `src/App.tsx` di dalam `<Suspense fallback={<SectionFallback />}>`.
6. Jika perlu link navigasi di navbar, tambahkan entri baru pada `NAV_LINKS` di `src/data/navigation.ts`.

---

## 5. Cara Menambah Proyek Sekolah Baru

Buka `src/data/projects.ts`:
1. Import gambar sampul (`cover`) di bagian atas file.
2. Tambahkan objek baru ke array `PROJECTS_DATA`:
   ```ts
   {
     id: "nama-unik",
     cover: projBaru1,
     title: "Nama Sekolah",
     tag: "Dokumentasi Sekolah",
     loadImages: async () => {
       const [img2, img3] = await Promise.all([
         import("../asset/project-img/BARU-2.jpg"),
         import("../asset/project-img/BARU-3.jpg"),
       ]);
       return [projBaru1, img2.default, img3.default];
     },
   }
   ```
   *(Catatan: pada layout desktop saat ini `.project-row` menggunakan 5 kolom grid; sesuaikan `grid-template-columns` di `src/styles/sections.css` jika jumlah kartu melebihi 5).*
