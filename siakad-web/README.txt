SIAKAD UNTAG SURABAYA — Implementasi Front-End
Mata kuliah Pengembangan Antarmuka Pengguna · Kasus 1 (SIAKAD)
=================================================================

CARA MENJALANKAN
1. Ekstrak berkas .zip.
2. Buka index.html dengan Google Chrome (klik dua kali).
   Tidak perlu internet, tidak perlu npm install, tidak perlu server.

   Opsional (untuk uji Lighthouse), jalankan server lokal di folder ini:
     python3 -m http.server 4173
   lalu buka http://localhost:4173

AKUN CONTOH
   NIM        : 2210511042
   Kata sandi : siakad123

TEKNOLOGI
   HTML + CSS + JavaScript murni (tanpa framework).
   Font Inter disimpan lokal di assets/fonts (lisensi SIL OFL).
   Pilihan KRS, status, kata sandi, dan foto disimpan di localStorage peramban.

HALAMAN
   index.html        S01 Masuk
   beranda.html      S02 Beranda
   krs.html          S03 Pengisian KRS          (4 keadaan)
   kelas.html        S04 Detail Mata Kuliah dan Kelas
   status-krs.html   S05 Status KRS dan Perwalian
   jadwal.html       S06 Jadwal Kuliah          (4 keadaan)
   presensi.html     S07 Presensi
   khs.html          S08 KHS                    (4 keadaan)
   tagihan.html      S09 Tagihan Keuangan       (4 keadaan)
   akun.html         S10 Biodata dan Akun
   transkrip.html    S11 Transkrip Nilai        (opsional)
   kuesioner.html    S12 Kuesioner Dosen        (opsional)

ALUR UTAMA
   A  Masuk → Beranda → Pengisian KRS → Detail Kelas → Pengisian KRS
      → Ajukan (dialog konfirmasi) → Status KRS
   B  Beranda → Jadwal → Presensi
   C  Beranda → KHS → Beranda → Tagihan

MODE DEMO (pojok kanan atas)
   Di S03, S06, S08, S09: ganti keadaan Terisi / Kosong / Memuat / Galat.
   Bisa juga lewat alamat, misalnya krs.html?keadaan=galat
   Di S05: simulasikan dosen wali menyetujui KRS.
   Di S03: "Reset KRS (data awal)" untuk mengulang demo.

YANG BISA DICOBA
   - Login salah / kolom kosong → pesan galat validasi.
   - S04: pilih Pengembangan Antarmuka Pengguna kelas B → bentrok dengan
     Basis Data (Senin 08.00). S03 menandai bentrok dan tombol Ajukan mati.
   - Ambil Metodologi Penelitian + Etika Profesi → 25 SKS, melebihi batas.
   - Lepas kelas → muncul toast dengan tombol "Urungkan".
   - S10: ganti kata sandi dengan isian salah → galat validasi per kolom.
   - S10: Keluar → dialog konfirmasi.

Semua data (nama, nilai, jadwal, tagihan, batas SKS) adalah data contoh.

STRUKTUR FOLDER
   *.html                12 halaman
   assets/css/style.css  token design system + komponen + tata letak responsif
   assets/js/data.js     data contoh
   assets/js/app.js      logika halaman
   assets/fonts/         font Inter (woff2)
