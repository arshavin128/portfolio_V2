# Portofolio Digital — Arshavin Dega Nazaro (Ega)

Website portofolio pribadi yang menampilkan profil, keahlian, sertifikat, dan proyek di bidang **jaringan komputer (MikroTik), basis data, dan pemrograman web**. Dibuat sebagai tugas *Project Portfolio Bootstrap* (Tahap 2).

**Live demo:** https://arshavin128.github.io/NAMA-REPO/
<!-- Ganti NAMA-REPO dengan nama repository ini setelah GitHub Pages aktif -->

## Teknologi

- **HTML5** — struktur halaman semantik
- **CSS3** — styling kustom (`styles.css`), variabel warna, animasi, dan mode gelap
- **JavaScript (vanilla)** — interaksi dan animasi (`script.js`)
- **Bootstrap 5.3.3** (via CDN) — grid, navbar responsif, modal, toast, tooltip, progress bar, tombol, dan form
- **Google Fonts** — tipografi
- **Formspree** — pengiriman pesan dari form kontak

## Section

| Section | Isi |
|---|---|
| Home | Hero dengan foto profil dan efek sketsa |
| About | Profil singkat dan keahlian (progress bar) |
| Skill (Tools) | Tech stack: web & programming, database & server, networking & tools |
| Education | Riwayat pendidikan |
| Certificate | Galeri sertifikat dengan coverflow 3D dan modal zoom |
| Project | Kartu proyek (2 bisa dikunjungi, 2 berlabel *Offline*) |
| Contact | Form kontak dan tautan sosial |

## Fitur Interaktif JavaScript

- **Mode gelap / terang** dengan pilihan tersimpan di `localStorage`
- **Dua bahasa (ID / EN)** dengan transisi animasi
- **Smooth scroll** dan **scrollspy** pada navbar
- **Form kontak tanpa pindah halaman** (`fetch`) dengan pesan sukses/gagal
- Coverflow sertifikat, animasi muncul saat scroll, tombol musik latar, dan preloader (tampil sekali per sesi)

## Responsif

Dibangun dengan grid Bootstrap sehingga tampilan menyesuaikan **mobile, tablet, dan desktop**. Efek yang bergantung pada mouse (kursor kustom dan efek sketsa) hanya aktif di perangkat dengan kursor.

## Struktur File

```
.
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/        # foto profil, sertifikat, gambar proyek, dan bgm.mp3
```

## Menjalankan Secara Lokal

1. Clone atau unduh repository ini.
2. Buka `index.html` di browser (atau pakai Live Server di VS Code).
3. Koneksi internet dibutuhkan untuk memuat Bootstrap, font, dan form kontak.

## Deploy ke GitHub Pages

1. Upload semua file (termasuk folder `assets`) ke repository GitHub.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`.
4. Tunggu beberapa menit, lalu buka link yang muncul.

## Penulis

**Arshavin Dega Nazaro (Ega)** — [GitHub](https://github.com/arshavin128)
