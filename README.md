# Dear Jogja: paket PWA + Google Apps Script

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Aplikasi Dear Jogja (satu file) |
| `manifest.json` | Nama, warna, dan ikon aplikasi saat dipasang di HP |
| `sw.js` | Service worker, supaya aplikasi bisa dibuka offline |
| `icons/` | Ikon 192, 512, maskable, apple-touch, favicon |
| `photos/` | 31 foto lokasi (Wikimedia Commons, kreditnya tampil di aplikasi) |
| `Code.gs` | Backend Google Apps Script: database Google Sheets + foto di Google Drive |
| `appsscript.json` | Pengaturan proyek Apps Script (zona waktu, izin, web app) |

## A. Jalankan di Google Apps Script

1. Buka script.google.com, lalu buat **New project** dan beri nama "Dear Jogja".
2. Salin isi `Code.gs` ke file `Code.gs` di editor.
3. Klik **+ → HTML**, beri nama `index` (tanpa .html), lalu salin isi `index.html`.
4. Opsional: di **Project Settings**, centang "Show appsscript.json", lalu salin isi `appsscript.json`.
5. Pilih fungsi `setup` dan klik **Run**. Izinkan akses yang diminta. Spreadsheet "Dear Jogja Database" dan folder "Dear Jogja - Foto Pengguna" akan dibuat otomatis.
6. Klik **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Salin URL Web App (berakhiran `/exec`). Aplikasi sudah jalan, dan Rekomendasi Pengguna serta Forum tersimpan bersama di Google Sheets.

Di mode ini, foto lokasi dimuat dari Wikimedia Commons karena Apps Script tidak bisa menyimpan file gambar.

## B. Pasang sebagai PWA (ikon di layar HP dan bisa offline)

Apps Script tidak mendukung manifest dan service worker, jadi untuk PWA penuh, unggah folder ini ke hosting statis gratis:

1. Buat repository GitHub, lalu unggah semua file **kecuali** `Code.gs` dan `appsscript.json`.
2. Buka **Settings → Pages → Deploy from branch (main / root)**.
3. Agar PWA memakai database yang sama, buka `index.html` dan cari `const GAS_API_URL='';`. Isi dengan URL dari langkah A.7, contoh:
   `const GAS_API_URL='https://script.google.com/macros/s/XXXX/exec';`
   Jika dibiarkan kosong, aplikasi berjalan di mode lokal (data hanya di perangkat itu).
4. Buka link GitHub Pages di HP:
   - Android (Chrome): menu ⋮ → **Install app / Tambahkan ke layar utama**
   - iPhone (Safari): tombol Share → **Add to Home Screen**

Netlify Drop (app.netlify.com/drop) juga bisa dipakai: cukup seret foldernya.

## Catatan keamanan dan privasi

- Setiap perangkat mendapat ID dan kunci acak (disimpan di browser). Kunci disimpan di Sheets dalam bentuk hash, sehingga satu perangkat tidak bisa mengubah atau menghapus data perangkat lain.
- Foto yang diunggah pengguna disimpan di Google Drive pemilik script dan dibagikan "siapa saja yang punya link", supaya bisa tampil di aplikasi. Jangan unggah foto pribadi.
- Isi Forum dan Rekomendasi bisa dibaca semua pengguna aplikasi. Data login dan langganan Premium masih simulasi dan tersimpan di perangkat masing-masing; belum ada pembayaran sungguhan.
- Setelah mengubah `Code.gs`, buat versi baru lewat **Deploy → Manage deployments → Edit → New version**.
