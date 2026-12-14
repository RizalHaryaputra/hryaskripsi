import type { ChapterData } from '../../types/study'

export const bab5Data: ChapterData = {
  id: 'bab-5',
  number: '05',
  roman: 'BAB V',
  slug: 'bab-5',
  shortTitle: 'Simpulan & Saran',
  title: 'Simpulan, Implikasi, dan Saran',
  subtitle: 'Jawaban final atas 2 rumusan masalah, implikasi teoritis dan praktis, serta arah pengembangan bagi Ma\'had, pengembang, dan peneliti selanjutnya.',
  readingMinutes: 5,
  coreObjective:
    'Menutup sidang dengan pernyataan yang tegas, proporsional (tidak overclaim), konsisten dengan Rumusan Masalah di Bab 1, dan menawarkan peta jalan perbaikan yang konkret.',
  alignmentNote:
    'Dua butir Simpulan di Bab 5 menjawab langsung dua butir Rumusan Masalah di Bab 1 dan dua Tujuan Penelitian.',
  keyStats: [
    { label: 'Jumlah Simpulan Utama', value: '2 butir', note: 'Selaras 1:1 dengan 2 Rumusan Masalah Bab 1' },
    { label: 'Jumlah Implikasi', value: '2 butir', note: 'Implikasi pemodelan AI & implementasi latihan mandiri' },
    { label: 'Kelompok Saran', value: '3 pihak', note: "Ma'had Kampus Tahfizh, Pengembang Sistem, Peneliti Selanjutnya" },
    { label: 'Posisi Sistem', value: 'Pelengkap Talaqqi', note: 'Bukan pengganti bimbingan langsung pengajar' }
  ],
  sections: [
    {
      id: 'bab5-simpulan',
      code: '5.A',
      title: 'Simpulan Penelitian',
      summary:
        'Kedua tujuan penelitian tercapai dengan bukti kuantitatif yang jelas sekaligus catatan objektif mengenai batasan yang tersisa.',
      points: [
        'Simpulan 1 (Model CNN-MFCC): Augmentasi pitch shifting dan Gaussian noise mengatasi keterbatasan akurasi dan generalisasi model 84 kelas sehingga ditetapkan sebagai konfigurasi terbaik. Akurasi uji naik dari 83,99% menjadi 85,26% dan generalization gap menyempit dari 10,49% menjadi 9,80%. Namun peningkatannya masih relatif kecil dan huruf bermakhraj dekat (zha dan dzal) masih sering tertukar.',
        'Simpulan 2 (Sistem Website Tarteel Space): Keterbatasan aksesibilitas berhasil diatasi dengan mengimplementasikan model terbaik ke Tarteel Space (https://tarteelspace.web.id) menggunakan model Waterfall tanpa instalasi tambahan. Seluruh 60 percobaan waktu respons selesai < 1 detik (median 240,25 ms laptop & 772,00 ms ponsel), alpha testing 100% Sesuai (25/25), dan SUS 80,92 (Nilai A).'
      ]
    },
    {
      id: 'bab5-implikasi',
      code: '5.B',
      title: 'Implikasi Penelitian',
      summary:
        'Dampak nyata hasil penelitian terhadap strategi pelatihan model dataset kecil dan posisi teknologi dalam pembelajaran Al-Quran.',
      points: [
        'Implikasi 1 (Pemodelan): Augmentasi data layak dipertimbangkan sejak tahap persiapan data untuk dataset audio berskala kecil karena meningkatkan generalisasi tanpa perlu rekaman baru. Meski begitu, untuk membedakan bunyi bermakhraj sangat dekat, peningkatan lanjutan tetap harus bertumpu pada penambahan data penutur yang lebih beragam.',
        'Implikasi 2 (Pembelajaran): Sistem web yang responsif (< 1 detik) dan mudah digunakan (SUS A) layak menjadi sarana latihan mandiri santri di luar jadwal tatap muka. Karena performa pada data uji belum sepenuhnya mencerminkan kondisi rekaman nyata, hasil evaluasi tetap harus diposisikan sebagai pelengkap talaqqi, bukan pengganti pengajar.'
      ]
    },
    {
      id: 'bab5-saran',
      code: '5.C',
      title: 'Saran (Ma\'had, Pengembang, & Peneliti Selanjutnya)',
      summary:
        'Tiga kelompok rekomendasi operasional dan ilmiah berdasarkan temuan serta keterbatasan di Bab 4.',
      points: [
        "Bagi Ma'had Kampus Tahfizh: Memanfaatkan Tarteel Space sebagai sarana latihan mandiri santri di antara jadwal talaqqi, dengan tetap mengonfirmasi hasil evaluasi kepada pengajar pada pertemuan berikutnya.",
        'Bagi Pengembang Sistem: (a) Menguji performa model menggunakan rekaman suara pengguna nyata dan memvalidasinya bersama pengajar Al-Quran; (b) Menambahkan materi makhraj tiap huruf lengkap dengan ilustrasi visual posisi lidah.',
        'Bagi Peneliti Selanjutnya: (a) Menambah variasi data latih dari rekaman pengguna langsung atau integrasi dataset lain agar huruf bermakhraj dekat (zha & dzal) lebih terbedakan; (b) Membandingkan teknik augmentasi lain seperti time stretching dan SpecAugment; (c) Memperluas cakupan ke tingkat kata, kalimat, dan hukum tajwid.'
      ],
      callout: {
        kind: 'connection',
        title: 'Cara Menjawab Pertanyaan Penutup Sidang: "Apa kontribusi paling utama skripsi Anda?"',
        body: 'Jawab ringkas dalam 2 kalimat: (1) Secara keilmuan, membuktikan secara terkontrol (bebas data leakage antarpenutur) bahwa augmentasi pitch-shift dan Gaussian noise bersama fitur dinamis Delta/Delta-Delta meningkatkan generalisasi CNN-MFCC 84 kelas; (2) Secara rekayasa, menghadirkan sistem web publik lintas perangkat (Tarteel Space) dengan inferensi TFLite ~4,6 ms, respons < 1 detik, dan usability Grade A.'
      }
    }
  ],
  questions: [
    {
      id: 'q-bab5-1',
      chapterId: 'bab-5',
      chapterLabel: 'Bab 5',
      category: 'Keselarasan Simpulan',
      difficulty: 'Dasar',
      question: 'Apakah simpulan Anda sudah menjawab seluruh rumusan masalah di Bab 1?',
      shortAnswer:
        'Ya, tepat 1 banding 1: Simpulan 1 menjawab Rumusan Masalah 1 (peningkatan akurasi 83,99% -> 85,26% dan penyempitan gap 10,49% -> 9,80% lewat augmentasi), dan Simpulan 2 menjawab Rumusan Masalah 2 (website publik lintas perangkat < 1 detik, alpha 100%, SUS 80,92).',
      talkingPoints: [
        'Tidak ada simpulan baru yang keluar dari rumusan masalah, dan setiap angka di simpulan diturunkan langsung dari hasil Bab 4.',
        'Simpulan juga memuat catatan proporsional mengenai huruf bermakhraj dekat (zha dan dzal).'
      ],
      evidenceRef: 'Bab I Subbab D & Bab V Subbab A'
    },
    {
      id: 'q-bab5-2',
      chapterId: 'bab-5',
      chapterLabel: 'Bab 5',
      category: 'Saran & Kontradiksi',
      difficulty: 'Kritis',
      question: 'Di Bab 2 Anda menolak time stretching karena menyangkut hukum mad/qashr, tapi di Bab 5 Saran poin 3b Anda menyarankan peneliti selanjutnya membandingkan time stretching. Bukankah itu kontradiktif?',
      shortAnswer:
        'Tidak kontradiktif, karena pada penelitian ini time stretching memang sengaja tidak dipakai demi menjaga kemurnian kaidah durasi tajwid di tahap awal; di Bab 5 disarankan sebagai eksperimen komparatif terukur (misal dengan rentang kecil seperti 0,95x-1,05x) bersama SpecAugment untuk melihat apakah efeknya positif atau justru menurunkan akurasi.',
      talkingPoints: [
        'Pada penelitian ini fokusnya mengisolasi dua teknik yang paling aman secara fonetik tajwid (pitch shift dan Gaussian noise).',
        'Menyarankan perbandingan empiris dengan SpecAugment atau time stretching ringan pada penelitian lanjutan bertujuan membuka ruang pembuktian data, bukan langsung menerapkannya tanpa uji.'
      ],
      evidenceRef: 'Bab II Subbab A.1.b & Bab V Subbab C.3.b',
      trapNote: 'Pertanyaan detail seperti ini sangat mungkin muncul dari penguji yang teliti membaca Bab 2 dan Bab 5 sekaligus.'
    },
    {
      id: 'q-bab5-3',
      chapterId: 'bab-5',
      chapterLabel: 'Bab 5',
      category: 'Pengembangan Lanjutan',
      difficulty: 'Menengah',
      question: 'Jika diberi waktu 6 bulan lagi untuk mengembangkan Tarteel Space, prioritas pertama apa yang akan Anda kerjakan?',
      shortAnswer:
        'Prioritas pertama adalah mengumpulkan dan memvalidasi rekaman suara pengguna nyata (laki-laki, perempuan, berbagai mikrofon) melalui fitur Dataset Pool yang sudah ada bersama pengajar Al-Quran, lalu melakukan fine-tuning/pelatihan ulang untuk mengatasi domain shift.',
      talkingPoints: [
        'Infrastruktur pengumpulan data sudah tersedia di Tarteel Space (persetujuan privasi donasi audio + validasi admin + ekspor CSV/JSON di Dataset Pool).',
        'Prioritas kedua adalah menambahkan panduan visual makhraj (posisi lidah/titik artikulasi) pada kartu huruf agar pengguna tahu cara memperbaiki pelafalan saat skor rendah.'
      ],
      evidenceRef: 'Bab V Subbab C.2 & C.3'
    },
    {
      id: 'q-bab5-4',
      chapterId: 'bab-5',
      chapterLabel: 'Bab 5',
      category: 'Kontribusi',
      difficulty: 'Dasar',
      question: 'Apa kebaruan (novelty) utama dari skripsi Anda dibandingkan penelitian sebelumnya?',
      shortAnswer:
        'Menggabungkan empat hal sekaligus yang belum ada bersamaan di riset terdahulu: fitur dinamis Delta & Delta-Delta pada MFCC, augmentasi pitch-shift + Gaussian noise dengan split bebas data leakage antarpenutur untuk 84 kelas Softmax tunggal, implementasi web publik lintas perangkat (Tarteel Space), serta pengujian lengkap Alpha + SUS + ambang waktu respons < 1 detik (Nielsen, 1993).',
      talkingPoints: [
        'Gerhana (2022): hanya 28 kelas kasrah, MFCC statis, tanpa augmentasi, localhost.',
        'Muqsith (2025): 84 model biner, mel-spectrogram tanpa turunan, tanpa augmentasi, Android native.',
        'Penelitian ini menyatukan perbaikan model sekaligus pembuktian kualitas sistem di produksi publik.'
      ],
      evidenceRef: 'Bab II Subbab B.5 (Tabel 1) & Bab V Subbab A'
    },
    {
      id: 'q-bab5-5',
      chapterId: 'bab-5',
      chapterLabel: 'Bab 5',
      category: 'Penerapan Nyata',
      difficulty: 'Menengah',
      question: 'Bagaimana jaminan privasi rekaman suara santri jika sistem ini dipakai rutin di Ma\'had Kampus Tahfizh?',
      shortAnswer:
        'Rekaman suara pengguna hanya digunakan untuk pengembangan dataset pelatihan ulang apabila pengguna memberikan persetujuan eksplisit (opt-in) saat melaporkan evaluasi, seluruh transmisi dienkripsi HTTPS, dan akses akun dilindungi autentikasi JWT/OAuth serta pembatasan peran.',
      talkingPoints: [
        'Kebutuhan nonfungsional privasi sudah diuji pada skenario Alpha Testing K-15 (pengiriman laporan evaluasi wajib mencentang persetujuan donasi dataset audio).',
        'Akses halaman admin dan dataset pool dibatasi ketat untuk role admin (diuji pada skenario K-25).'
      ],
      evidenceRef: 'Bab IV Subbab A.2.a.2 (Tabel 22) & Lampiran 1 (K-15, K-25)'
    }
  ]
}
