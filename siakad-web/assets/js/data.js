/* =========================================================
   Data contoh SIAKAD (bukan data asli Untag Surabaya).
   Batas SKS, jadwal, nilai, dan tagihan hanya contoh.
   ========================================================= */
window.SIAKAD_DATA = {
  mahasiswa: {
    nama: "Aulia Rahma Putri",
    panggilan: "Aulia",
    nim: "2210511042",
    prodi: "Teknik Informatika",
    fakultas: "Fakultas Teknik",
    email: "aulia.rahma@untag-sby.ac.id",
    angkatan: "2024",
    semester: 5,
    tahunAjaran: "Semester Ganjil 2026/2027",
    batasSks: 24,
    sandiAwal: "siakad123",
    dosenWali: { nama: "Dr. Hendra Wijaya, M.Kom.", nidn: "0714088201" }
  },

  hari: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],

  /* Mata kuliah yang ditawarkan semester ini */
  mataKuliah: [
    { kode: "IF2201", nama: "Basis Data", sks: 3,
      deskripsi: "Perancangan skema relasional, normalisasi, query SQL lanjut, dan manajemen transaksi.",
      prasyarat: { nama: "Struktur Data", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Senin", mulai: "08.00", selesai: "10.30", ruang: "R. 3.12", dosen: "Dr. Rina Kusuma", terisi: 34, kuota: 40 },
        { id: "B", hari: "Rabu", mulai: "10.30", selesai: "13.00", ruang: "R. 2.05", dosen: "Ir. Bima Santoso", terisi: 28, kuota: 40 }
      ] },
    { kode: "IF2202", nama: "Jaringan Komputer", sks: 3,
      deskripsi: "Model OSI dan TCP/IP, pengalamatan IP, routing, serta praktik konfigurasi jaringan.",
      prasyarat: { nama: "Sistem Digital", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Selasa", mulai: "08.00", selesai: "10.30", ruang: "Lab 2", dosen: "Ir. Bima Santoso", terisi: 39, kuota: 40 },
        { id: "B", hari: "Rabu", mulai: "13.00", selesai: "15.30", ruang: "Lab 2", dosen: "Dewi Lestari, M.T.", terisi: 31, kuota: 40 }
      ] },
    { kode: "IF2203", nama: "Pemrograman Web", sks: 3,
      deskripsi: "HTML, CSS, JavaScript, dan dasar framework front-end untuk membangun aplikasi web.",
      prasyarat: { nama: "Algoritma dan Pemrograman", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Senin", mulai: "13.00", selesai: "15.30", ruang: "Lab 1", dosen: "Agus Setiawan, M.Kom.", terisi: 36, kuota: 40 }
      ] },
    { kode: "IF2204", nama: "Rekayasa Perangkat Lunak", sks: 3,
      deskripsi: "Siklus hidup perangkat lunak, analisis kebutuhan, pemodelan UML, dan pengujian.",
      prasyarat: { nama: "Basis Data Dasar", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Selasa", mulai: "13.00", selesai: "15.30", ruang: "R. 3.08", dosen: "Dr. Rina Kusuma", terisi: 30, kuota: 40 },
        { id: "B", hari: "Kamis", mulai: "08.00", selesai: "10.30", ruang: "R. 3.08", dosen: "Yusuf Hidayat, M.T.", terisi: 40, kuota: 40 }
      ] },
    { kode: "IF2205", nama: "Pengembangan Antarmuka Pengguna", sks: 3,
      deskripsi: "Prinsip desain antarmuka, design system, prototipe, dan implementasi front-end.",
      prasyarat: { nama: "Interaksi Manusia dan Komputer", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Kamis", mulai: "13.00", selesai: "15.30", ruang: "Q. 307", dosen: "Dr. Agyl Pratama", terisi: 33, kuota: 40 },
        { id: "B", hari: "Senin", mulai: "08.00", selesai: "10.30", ruang: "Q. 305", dosen: "Dr. Agyl Pratama", terisi: 22, kuota: 40 }
      ] },
    { kode: "IF2206", nama: "Kecerdasan Buatan", sks: 3,
      deskripsi: "Pencarian, representasi pengetahuan, logika, dan pengantar pembelajaran mesin.",
      prasyarat: { nama: "Matematika Diskrit", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Jumat", mulai: "08.00", selesai: "10.30", ruang: "R. 2.10", dosen: "Yusuf Hidayat, M.T.", terisi: 35, kuota: 40 }
      ] },
    { kode: "IF2207", nama: "Sistem Operasi", sks: 3,
      deskripsi: "Proses dan thread, penjadwalan CPU, manajemen memori, dan sistem berkas.",
      prasyarat: { nama: "Organisasi Komputer", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Rabu", mulai: "08.00", selesai: "10.30", ruang: "R. 2.05", dosen: "Dewi Lestari, M.T.", terisi: 29, kuota: 40 }
      ] },
    { kode: "IF2208", nama: "Metodologi Penelitian", sks: 2,
      deskripsi: "Perumusan masalah, tinjauan pustaka, metode penelitian, dan penulisan proposal.",
      prasyarat: { nama: "Tidak ada", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Jumat", mulai: "13.00", selesai: "14.40", ruang: "R. 1.04", dosen: "Dr. Hendra Wijaya", terisi: 18, kuota: 40 }
      ] },
    { kode: "IF2209", nama: "Etika Profesi", sks: 2,
      deskripsi: "Kode etik profesi TI, hak kekayaan intelektual, privasi, dan tanggung jawab sosial.",
      prasyarat: { nama: "Tidak ada", terpenuhi: true },
      kelas: [
        { id: "A", hari: "Selasa", mulai: "10.30", selesai: "12.10", ruang: "R. 1.02", dosen: "Agus Setiawan, M.Kom.", terisi: 25, kuota: 40 }
      ] },
    { kode: "IF2210", nama: "Pembelajaran Mesin", sks: 3,
      deskripsi: "Regresi, klasifikasi, evaluasi model, dan jaringan saraf tiruan dasar.",
      prasyarat: { nama: "Kecerdasan Buatan", terpenuhi: false },
      kelas: [
        { id: "A", hari: "Kamis", mulai: "10.30", selesai: "13.00", ruang: "Lab 3", dosen: "Yusuf Hidayat, M.T.", terisi: 20, kuota: 40 }
      ] }
  ],

  /* Pilihan KRS awal (kode -> kelas) = 21 SKS */
  krsAwal: { IF2201: "A", IF2202: "B", IF2203: "A", IF2204: "A", IF2205: "A", IF2206: "A", IF2207: "A" },

  /* Presensi semester ini: H hadir, I izin, A alpa */
  presensi: {
    IF2201: "HHHHHHIHHHHHHH",
    IF2202: "HHHAHHHHIHHHHH",
    IF2203: "HHHHHHHHHHHHHH",
    IF2204: "HHHHHHHHHHHHAH",
    IF2205: "HHHHHHHIHHHHHH",
    IF2206: "HHIHHHHHHHHHHH",
    IF2207: "HHHHHAHHHIHHHH"
  },

  /* Nilai: bobot huruf */
  bobot: { "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "D": 1.0, "E": 0 },

  /* Hasil studi per semester. Semester 1–2 hanya ringkasan. */
  semester: [
    { no: 1, ringkas: { sks: 17, ips: 3.50 } },
    { no: 2, ringkas: { sks: 17, ips: 3.74 } },
    { no: 3, nilai: [
      { kode: "IF1301", nama: "Struktur Data", sks: 3, huruf: "A" },
      { kode: "IF1302", nama: "Matematika Diskrit", sks: 3, huruf: "A-" },
      { kode: "IF1303", nama: "Sistem Digital", sks: 3, huruf: "B+" },
      { kode: "IF1304", nama: "Statistika", sks: 3, huruf: "B+" },
      { kode: "IF1305", nama: "Pemrograman Berorientasi Objek", sks: 3, huruf: "A-" },
      { kode: "IF1306", nama: "Bahasa Inggris Teknik", sks: 3, huruf: "B+" },
      { kode: "IF1307", nama: "Pancasila", sks: 3, huruf: "A-" }
    ] },
    { no: 4, nilai: [
      { kode: "IF1401", nama: "Basis Data Dasar", sks: 4, huruf: "A" },
      { kode: "IF1402", nama: "Organisasi Komputer", sks: 3, huruf: "A" },
      { kode: "IF1403", nama: "Interaksi Manusia dan Komputer", sks: 3, huruf: "B+" },
      { kode: "IF1404", nama: "Analisis Algoritma", sks: 3, huruf: "B+" },
      { kode: "IF1405", nama: "Aljabar Linear", sks: 3, huruf: "A-" },
      { kode: "IF1406", nama: "Kewarganegaraan", sks: 3, huruf: "B+" },
      { kode: "IF1407", nama: "Probabilitas", sks: 3, huruf: "B+" }
    ] },
    { no: 5, nilai: [
      { kode: "IF2201", nama: "Basis Data", sks: 3, huruf: "A" },
      { kode: "IF2202", nama: "Jaringan Komputer", sks: 3, huruf: "A-" },
      { kode: "IF2203", nama: "Pemrograman Web", sks: 3, huruf: "B+" },
      { kode: "IF2204", nama: "Rekayasa Perangkat Lunak", sks: 3, huruf: "A" },
      { kode: "IF2205", nama: "Pengembangan Antarmuka Pengguna", sks: 3, huruf: "A-" },
      { kode: "IF2206", nama: "Kecerdasan Buatan", sks: 3, huruf: "B+" },
      { kode: "IF2207", nama: "Sistem Operasi", sks: 3, huruf: "A" }
    ] }
  ],

  /* Tagihan semester ini */
  tagihan: [
    { jenis: "UKT Semester 5", jumlah: 2000000, jatuhTempo: "31 Agt 2026", lunas: true, dibayar: "28 Agt 2026" },
    { jenis: "Praktikum", jumlah: 500000, jatuhTempo: "15 Sep 2026", lunas: false },
    { jenis: "Sumbangan Pengembangan (cicilan 2)", jumlah: 2000000, jatuhTempo: "30 Sep 2026", lunas: false }
  ]
};
