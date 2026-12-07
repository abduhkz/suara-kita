# SUARA Kita — SMA Negeri 17 Makassar

**SUARA Kita** (*Sahabat Unggul untuk Aspirasi dan Rasa Aman*) adalah website ruang aman lapor dan curhat anonim murid **SMA Negeri 17 Makassar**, dibangun menggunakan **Astro** + **Tailwind CSS** sesuai rancangan LK-1, LK-2, LK-3 serta **Pedoman Desain & Visual SMA Negeri 17 Makassar (Jubel)**.

## Fitur Sesuai Rancangan LK
1. **Beranda & Jaminan Kerahasiaan:** Identitas SUARA Kita, tagline *"Berani bersuara, bangga berkarakter"*, dua tombol utama, dan 3 kartu jaminan (Tanpa identitas, Hanya guru BK, Didengar dan ditindaklanjuti).
2. **Lapor Kita:** Daftar kategori kejadian, 3 langkah melapor, dan tombol **Buat laporan** menuju Google Formulir anonim.
3. **Curhat Kita:** Penjelasan ruang cerita bebas, opsi ingin ditanggapi / hanya ingin didengar, dan tombol **Mulai curhat** menuju Google Formulir curhat.
4. **Panduan Aman:** 3 kartu panduan (*Apa itu perundungan?*, *Kalau melihat temanmu dirundung*, *Dalam keadaan darurat*).
5. **Kabar Baik & Cek Status Laporan:** Ajakan berbagi kabar positif dan kotak informasi **Cek Status Laporan (Segera hadir)**.
6. **Responsif HP & Mode Gelap:** Ukuran teks nyaman dibaca (minimal 16px) dan tombol pengubah mode terang/gelap.

## Langkah Sebelum Deploy ke Cloudflare Pages
1. Letakkan file logo resmi sekolah (PNG transparan) di **`public/logo-sman17.png`**.
2. Buka **`src/pages/index.astro`**, lalu ganti:
   - `LINK_FORM_LAPOR` dengan tautan Google Formulir **Lapor Kita** (pastikan tanpa login & tanpa pengumpulan email).
   - `LINK_FORM_CURHAT` dengan tautan Google Formulir **Curhat Kita**.
3. Pastikan alamat `site` di **`astro.config.mjs`** sesuai dengan subdomain Anda.
4. Unggah ke repositori GitHub yang terhubung ke Cloudflare Pages (`Build command: npm run build`, `Output directory: dist`).
