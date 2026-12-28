export interface PresentationSlideScript {
  slideNumber: number
  blockLabel: string
  title: string
  targetSeconds: number
  cues: string[]
  paragraphs: string[]
  defenseTip?: string
}

export const presentationMeta = {
  title: 'Naskah & Latihan Presentasi Sidang (20 Slide)',
  subtitle:
    'Skrip bicara lengkap Slide 1 sampai 20 dengan target total 12 menit 30 detik (aman di jatah 10-15 menit sidang TAS FT UNY), dilengkapi petunjuk pointer dan timer latihan per slide.',
  totalTargetSeconds: 770,
  pacingBlocks: [
    { block: 'Pembukaan & Bab I', slides: 'Slide 1 - 4', topic: 'Salam, Latar Belakang, Gap & Novelty, Rumusan & Tujuan', target: '2 mnt 45 dtk' },
    { block: 'Bab II & Bab III', slides: 'Slide 5 - 8', topic: 'Kajian Teori, Kerangka Pikir & PP, Metode, Pipeline ML', target: '2 mnt 40 dtk' },
    { block: 'Hasil Jalur ML', slides: 'Slide 9 - 10', topic: 'Hasil Skenario A vs B & Analisis Performa per Kelas', target: '1 mnt 45 dtk' },
    { block: 'Hasil Jalur Web', slides: 'Slide 11 - 17', topic: 'Kebutuhan, Desain, Implementasi, UI, Pengujian, Pemeliharaan', target: '3 mnt 40 dtk' },
    { block: 'Penutup & Demo', slides: 'Slide 18 - 20', topic: 'Simpulan & Saran, Demo Singkat, Penutup', target: '1 mnt 40 dtk' }
  ],
  quickTips: [
    'Kecepatan bicara ideal sekitar 125-135 kata per menit (tenang, artikulasi jelas, beri jeda 1 detik setiap ganti poin).',
    'Jika ketua sidang meminta presentasi dipercepat menjadi 10 menit, ringkas Slide 5 (Kajian Teori), Slide 12 (Desain Sistem), dan Slide 17 (Pemeliharaan) masing-masing cukup 15 detik.',
    'Siapkan tab browser https://tarteelspace.web.id yang SUDAH LOGIN sebelum sidang dimulai agar saat diminta demo di Slide 19 tinggal langsung rekam suara tanpa habis waktu mengetik akun.'
  ]
}

export const presentationSlides: PresentationSlideScript[] = [
  {
    slideNumber: 1,
    blockLabel: 'Pembukaan',
    title: 'Judul & Pembukaan Sidang',
    targetSeconds: 40,
    cues: ['Berdiri tegap, pandang ketiga Bapak Dewan Penguji secara bergantian dengan senyum sopan'],
    paragraphs: [
      'Assalamualaikum warahmatullahi wabarakatuh. Selamat pagi/siang Bapak-Bapak Dewan Penguji. Terima kasih atas kesempatan yang diberikan kepada saya.',
      'Yang saya hormati Bapak Handaru Jati, S.T., M.M., M.T., Ph.D. selaku Ketua Penguji sekaligus Dosen Pembimbing; yang saya hormati Bapak Dr. Ir. Drs. Eko Marpanaji, M.T., IPU, ASEAN Eng. selaku Penguji Utama; serta yang saya hormati Bapak Herjuna Artanto, S.Pd., M.Pd. selaku Sekretaris Penguji.',
      'Perkenalkan, saya Rizal Haryaputra, NIM 23051130013 dari Program Studi Teknologi Informasi. Pada kesempatan ini, izinkan saya mempresentasikan hasil Tugas Akhir Skripsi saya yang berjudul Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk Evaluasi Pelafalan Huruf Hijaiyah Berbasis Website, yang diimplementasikan ke dalam sistem bernama Tarteel Space.'
    ]
  },
  {
    slideNumber: 2,
    blockLabel: 'Bab I · Pendahuluan',
    title: 'Latar Belakang Masalah',
    targetSeconds: 50,
    cues: [
      'Tunjuk kartu kiri (Survei Kemenag 2023)',
      'Tunjuk kartu tengah (Kondisi di Kampus Tahfizh)',
      'Tunjuk kartu kanan (Penelitian Terdahulu)'
    ],
    paragraphs: [
      'Penelitian ini berangkat dari tiga permasalahan nyata. Pertama, dalam ilmu tajwid, kesalahan tempat keluarnya huruf atau makharijul huruf termasuk lahn jaliy yang dapat mengubah makna ayat. Namun, survei nasional Kementerian Agama bersama BRIN dan UI tahun 2023 menunjukkan kemampuan mengenali huruf dan harakat Al-Quran baru mencapai 61,51%, dan membaca lancar sesuai tajwid hanya 44,57%. Artinya, persoalan sudah muncul sejak level paling dasar, yaitu ketepatan lafal huruf.',
      'Kedua, berdasarkan wawancara di Mahad Kampus Tahfizh, latihan santri di luar jam tatap muka masih berjalan satu arah melalui pesan suara sehingga umpan balik pengajar sering tertunda dan belum ada media latihan mandiri dengan koreksi otomatis.',
      'Ketiga, pada penelitian terdahulu, performa model klasifikasi huruf hijaiyah masih belum merata. Misalnya pada Muqsith dan kawan-kawan tahun 2025, rata-rata akurasinya 83,80%, tetapi beberapa kelas seperti alif dhammah hanya 34,88% akibat variasi data latih yang terbatas dari 53 partisipan. Selain itu, sistem sebelumnya masih terbatas di localhost atau aplikasi Android yang wajib diinstal.'
    ]
  },
  {
    slideNumber: 3,
    blockLabel: 'Bab I - II · Posisi Riset',
    title: 'Penelitian Relevan, Research Gap, dan Novelty',
    targetSeconds: 45,
    cues: [
      'Tunjuk ringkas 4 kartu kiri (penelitian terdahulu)',
      'Tunjuk 4 butir Research Gap di kanan atas',
      'Tunjuk kotak Novelty di kanan bawah'
    ],
    paragraphs: [
      'Dari telaah empat penelitian terdahulu, yaitu Gerhana (2022), Muqsith (2025), Kadarisman (2023), dan Mahisarani (2023), ditemukan empat celah penelitian yang belum dijawab secara bersamaan: (1) fitur akustik belum memanfaatkan fitur dinamis Delta dan Delta-Delta, (2) dataset belum diperkaya augmentasi data untuk mengatasi ketimpangan performa antarkelas, (3) belum tersedia sistem evaluasi berbasis deep learning yang dapat diakses publik lintas perangkat tanpa instalasi, dan (4) belum ada penetapan ambang waktu respons yang berlandaskan teori.',
      'Oleh karena itu, kebaruan penelitian ini menggabungkan augmentasi pitch shift dan Gaussian noise, ekstraksi fitur MFCC beserta Delta dan Delta-Delta pada satu model Softmax 84 kelas, serta implementasi ke website publik lintas perangkat dengan target waktu respons di bawah 1 detik mengacu pada Nielsen (1993).'
    ],
    defenseTip:
      'Ingat: jangan klaim akurasi 85,26% langsung mengalahkan 83,80% Muqsith karena Muqsith memakai 84 model biner sedangkan penelitianmu memakai 1 model multi-kelas 84 kelas.'
  },
  {
    slideNumber: 4,
    blockLabel: 'Bab I · Fokus Penelitian',
    title: 'Batasan, Rumusan Masalah, dan Tujuan',
    targetSeconds: 35,
    cues: ['Tunjuk kotak Batasan Masalah di atas, lalu Tujuan 1 dan Tujuan 2 di kanan'],
    paragraphs: [
      'Agar penelitian terfokus dan terukur, masalah dibatasi pada dua aspek teknis: keterbatasan akurasi dan generalisasi model pada 84 kelas huruf tunggal berharakat dasar, serta keterbatasan aksesibilitas platform evaluasi.',
      'Dari batasan tersebut dirumuskan dua tujuan utama yang saling berpasangan: (1) Jalur Model, mengatasi keterbatasan akurasi dan generalisasi model CNN-MFCC 84 kelas melalui augmentasi pitch shift dan Gaussian noise dibandingkan model tanpa augmentasi; dan (2) Jalur Sistem, mengimplementasikan model terbaik ke website publik lintas perangkat yang fungsional, memiliki usability memadai, dan merespons di bawah 1 detik.'
    ]
  },
  {
    slideNumber: 5,
    blockLabel: 'Bab II · Kajian Pustaka',
    title: 'Kajian Teori',
    targetSeconds: 30,
    cues: ['Sapu singkat baris atas (01-03: Model AI) lalu baris bawah (04-06: Sistem Web)'],
    paragraphs: [
      'Enam landasan teori utama yang menopang penelitian ini adalah: MFCC beserta Delta dan Delta-Delta untuk menangkap karakteristik spektral suara manusia sekaligus dinamika transisi konsonan ke vokal harakat; Convolutional Neural Network 2D yang membaca tumpukan 3 kanal fitur tersebut layaknya citra RGB; serta augmentasi gelombang mentah dengan pitch shift dan Gaussian noise yang aman secara kaidah tajwid karena tidak mengubah panjang-pendek durasi harakat.',
      'Di sisi sistem, pengembangan mengacu pada SDLC Waterfall, evaluasi fungsi Black-Box, kemudahan pakai System Usability Scale (SUS), dan ambang waktu respons 1 detik Nielsen (1993).'
    ]
  },
  {
    slideNumber: 6,
    blockLabel: 'Bab II · Kerangka Pikir',
    title: 'Kerangka Pikir dan Pertanyaan Penelitian',
    targetSeconds: 35,
    cues: ['Tunjuk alur Variabel Input -> Proses -> Output di atas, lalu blok P1-P3 dan P4-P7'],
    paragraphs: [
      'Kerangka pikir penelitian berjalan berurutan dari pengembangan model klasifikasi hingga menghasilkan model konfigurasi terbaik sebagai masukan pengembangan website dengan 5 tahap Waterfall, lalu diuji dari sisi fungsi, usability, dan waktu respons.',
      'Seluruh alur ini diturunkan menjadi 7 Pertanyaan Penelitian: Pertanyaan 1 sampai 3 mengevaluasi jalur machine learning (pengembangan model, pengaruh augmentasi, dan analisis kelas tersulit), sedangkan Pertanyaan 4 sampai 7 mengevaluasi jalur sistem website (implementasi Waterfall, alpha testing, skor SUS, dan waktu respons end-to-end).'
    ]
  },
  {
    slideNumber: 7,
    blockLabel: 'Bab III · Metodologi',
    title: 'Metode Penelitian',
    targetSeconds: 40,
    cues: ['Tunjuk ringkas Jenis, Tempat/Subjek (30 santri), dan Analisis Data'],
    paragraphs: [
      'Metode yang digunakan adalah Research and Development (R&D) dengan dua jalur paralel selama September hingga Desember 2026. Pelatihan model dijalankan pada GPU Google Colab menggunakan dataset publik 8.904 audio dari 53 partisipan, sedangkan sistem disebarkan ke VPS produksi.',
      'Wawancara kebutuhan dilaksanakan di kantor YPIA Academy Sleman, dan subjek uji usability melibatkan 30 santri aktif dan alumni Kampus Tahfizh yang dipilih secara purposive sampling.',
      'Untuk kriteria kelulusan: alpha testing 25 skenario skala Guttman wajib mencapai 100% sesuai, skor SUS minimal 68 (Grade C), dan median waktu respons end-to-end wajib di bawah 1.000 milidetik pada tiap perangkat.'
    ]
  },
  {
    slideNumber: 8,
    blockLabel: 'Bab III - IV · Pipeline AI',
    title: 'Jalur Machine Learning',
    targetSeconds: 55,
    cues: [
      'Tunjuk alur 7 lingkaran dari kiri ke kanan',
      'Tunjuk kartu 6.216 -> 37.296 di kiri bawah',
      'Tunjuk diagram 4 blok konvolusi di kanan bawah'
    ],
    paragraphs: [
      'Pada jalur machine learning, pencegahan data leakage dijaga ketat melalui tiga lapis. Pertama, pembagian data 70 : 15 : 15 berbasis partisipan (GroupShuffleSplit), sehingga tidak ada suara penutur yang sama bocor antara data latih (37 penutur), validasi (8 penutur), dan uji (8 penutur).',
      'Kedua, setelah preprocessing ke 16 kHz mono berdurasi 1,2 detik, augmentasi hanya diterapkan pada data latih Skenario B. Setiap audio latih menghasilkan 5 variasi: pitch shift -2, -1, +1, +2 semiton dan Gaussian noise SNR 20 dB, sehingga data latih bertambah 6 kali lipat dari 6.216 menjadi 37.296 sampel, sementara data uji tetap murni 1.343 audio asli. Ketiga, fitur diekstraksi menjadi tensor 13 x 121 x 3 dan dinormalisasi Z-score murni dari statistik data latih.',
      'Kedua skenario dilatih pada arsitektur CNN 2D yang identik: 4 blok konvolusi (32, 64, 128, hingga 256 filter), Global Average Pooling, 2 lapisan Dense, dan Softmax 84 kelas dengan total 872.564 parameter, lalu diekspor ke TFLite berukuran hanya 0,90 MB.'
    ]
  },
  {
    slideNumber: 9,
    blockLabel: 'Bab IV · Hasil Eksperimen',
    title: 'Hasil Eksperimen Model: Skenario A vs B',
    targetSeconds: 55,
    cues: ['Tunjuk 4 kartu metrik di atas satu per satu, lalu kotak Makna Hasil'],
    paragraphs: [
      'Berikut hasil perbandingan Skenario A (tanpa augmentasi) dan Skenario B (dengan augmentasi) pada data uji penutur baru yang identik.',
      'Akurasi uji meningkat sebesar 1,27 poin persentase, dari 83,99% menjadi 85,26% (bertambah 17 prediksi benar dari 1.343 sampel uji). Peningkatan ini konsisten pada Macro F1-Score yang naik dari 83,97% ke 85,08%, serta Top-3 Accuracy yang mencapai 97,54%, artinya huruf yang benar hampir selalu berada dalam 3 prediksi teratas model.',
      'Selain itu, generalization gap antara akurasi latih dan validasi menyempit dari 10,49% menjadi 9,80% dengan konvergensi yang jauh lebih stabil. Berdasarkan konsistensi di seluruh metrik utama tersebut, model Skenario B ditetapkan sebagai model terbaik untuk diintegrasikan ke website.'
    ]
  },
  {
    slideNumber: 10,
    blockLabel: 'Bab IV · Evaluasi Mendalam',
    title: 'Analisis Performa per Kelas',
    targetSeconds: 50,
    cues: ['Tunjuk grafik Recall/Precision di kiri, lalu kotak Masih sering tertukar & Implikasi di kanan'],
    paragraphs: [
      'Jika dibedah per kelas, pada 15 kelas terlemah Skenario A, augmentasi menaikkan rata-rata recall sebesar 5 poin persentase, dan jumlah kelas dengan recall sempurna 100% naik dari 17 menjadi 25 kelas. Misalnya pasangan nun kasrah dan mim kasrah berhasil keluar dari lima besar pasangan kesalahan.',
      'Namun secara objektif, peningkatan ini masih bersifat moderat. Pasangan huruf yang memiliki titik makhraj sama persis seperti zha dan dzal (sama-sama di ujung lidah dan gigi seri atas, hanya berbeda sifat tebal/tafkhim) masih menjadi sumber kesalahan utama.',
      'Temuan ini menegaskan implikasi penting bahwa sistem diposisikan sebagai alat bantu latihan mandiri, bukan pengganti penilaian langsung pengajar.'
    ]
  },
  {
    slideNumber: 11,
    blockLabel: 'Bab IV · Jalur Website',
    title: 'Hasil Analisis Kebutuhan',
    targetSeconds: 30,
    cues: ['Tunjuk angka 2, 15, 5 di kiri, lalu blok Santri, Admin, dan Nonfungsional'],
    paragraphs: [
      'Masuk ke jalur kedua, pengembangan website Tarteel Space dengan metode Waterfall. Dari wawancara kebutuhan, teridentifikasi 2 kategori pengguna (Santri dan Administrator), 15 kebutuhan fungsional (10 fungsi santri mulai dari login SSO, perekaman suara, skor evaluasi, analisis 3 huruf termirip, riwayat, hingga pelaporan hasil evaluasi; serta 5 fungsi admin termasuk pengelolaan dataset pool), ditambah 5 kebutuhan nonfungsional meliputi waktu respons di bawah 1 detik dan akses lintas perangkat tanpa instalasi.'
    ]
  },
  {
    slideNumber: 12,
    blockLabel: 'Bab IV · Perancangan',
    title: 'Hasil Desain Sistem',
    targetSeconds: 25,
    cues: ['Sebutkan 5 kolom desain dari kiri ke kanan secara ringkas'],
    paragraphs: [
      'Kebutuhan tersebut diterjemahkan ke dalam lima artefak perancangan: Arsitektur sistem 4 lapisan (klien, jaringan Cloudflare HTTPS, server VPS Docker, serta data MySQL dan Cloudinary), Use Case Diagram untuk 2 aktor, ERD MySQL dengan 7 tabel saling berelasi, Activity Diagram alur latihan dan evaluasi, serta Wireframe antarmuka di Figma sebelum implementasi.'
    ]
  },
  {
    slideNumber: 13,
    blockLabel: 'Bab IV · Implementasi',
    title: 'Hasil Implementasi',
    targetSeconds: 35,
    cues: ['Tunjuk komponen tech stack di kiri, lalu kartu QR tarteelspace.web.id di kanan'],
    paragraphs: [
      'Pada tahap implementasi, antarmuka dibangun menggunakan Nuxt (Vue.js) dan Tailwind CSS dengan perekaman Web Audio API lintas peramban. Sisi back-end menggunakan FastAPI yang memuat model TFLite Skenario B sekali ke RAM saat startup, dilengkapi penyaring Voice Activity Detection (VAD) agar derau atau keheningan tidak langsung dinilai model, serta BackgroundTasks untuk mengunggah audio ke Cloudinary di belakang layar tanpa menahan respons pengguna.',
      'Sistem dikemas dengan Docker, dikelola melalui Coolify di VPS, diamankan HTTPS Cloudflare agar izin mikrofon dibuka oleh browser modern, dan sudah online publik di tarteelspace.web.id.'
    ]
  },
  {
    slideNumber: 14,
    blockLabel: 'Bab IV · Antarmuka Utama',
    title: 'Ruang Latihan dan Hasil Evaluasi',
    targetSeconds: 30,
    cues: ['Tunjuk langkah 1, 2, 3 serta tampilan desktop dan ponsel'],
    paragraphs: [
      'Berikut tampilan antarmuka inti Ruang Latihan di laptop/tablet maupun ponsel: pertama santri memilih salah satu dari 84 huruf-harakat dan dapat memutar audio contoh ustadz; kedua santri merekam suara langsung lewat mikrofon browser dengan visualisasi gelombang suara; dan ketiga dalam waktu kurang dari satu detik tampil skor akurasi, umpan balik warna, serta diagram Top-3 huruf termirip.'
    ]
  },
  {
    slideNumber: 15,
    blockLabel: 'Bab IV · Fitur Pendukung',
    title: 'Fitur Pendukung: Pantau Kemajuan dan Laporan',
    targetSeconds: 30,
    cues: ['Tunjuk mockup Dasbor santri di kiri dan Laporan feedback admin di kanan'],
    paragraphs: [
      'Untuk mendukung keberlanjutan belajar, Dasbor Santri menampilkan ringkasan jumlah latihan, rata-rata akurasi, grafik perkembangan, dan rekomendasi huruf yang masih lemah.',
      'Di sisi kanan terdapat panel Feedback dan Dataset Pool Admin: jika santri melaporkan prediksi AI yang dirasa kurang tepat akibat faktor mikrofon, admin dapat memvalidasi rekaman tersebut lalu memasukkannya ke Dataset Pool untuk pelatihan ulang model ke depan.'
    ]
  },
  {
    slideNumber: 16,
    blockLabel: 'Bab IV · Evaluasi Kualitas',
    title: 'Hasil Pengujian Sistem',
    targetSeconds: 50,
    cues: [
      'Tunjuk kartu Alpha Testing 100% di kiri',
      'Tunjuk grafik Median Waktu Respons di tengah',
      'Tunjuk kartu SUS 80,92 Grade A di kanan'
    ],
    paragraphs: [
      'Sistem kemudian diuji pada tiga aspek kualitas di lingkungan produksi nyata. Pertama, pada Alpha Testing dengan Black-Box Equivalence Partitioning, seluruh 25 dari 25 skenario positif dan negatif dinyatakan 100% Sesuai di laptop maupun ponsel.',
      'Kedua, pada pengujian waktu respons end-to-end sebanyak 60 percobaan (30 di laptop Wi-Fi dan 30 di iPhone 13 jaringan 5G), seluruh 60 percobaan selesai di bawah batas 1 detik Nielsen, dengan median 240,25 milidetik di laptop dan 772,00 milidetik di ponsel, di mana waktu inferensi murni model di server hanya sekitar 4,6 milidetik.',
      'Ketiga, pengujian usability menggunakan SUS pada 30 santri aktif dan alumni Kampus Tahfizh menghasilkan skor rata-rata 80,92 yang masuk kategori Grade A, dengan 28 dari 30 responden berada di atas batas minimal 68.'
    ]
  },
  {
    slideNumber: 17,
    blockLabel: 'Bab IV · Pascapublikasi',
    title: 'Pemeliharaan',
    targetSeconds: 20,
    cues: ['Sebutkan ringkas pemantauan teknis Coolify/GitHub dan pemeliharaan konten admin'],
    paragraphs: [
      'Tahap kelima Waterfall, yaitu pemeliharaan, dijalankan melalui pemantauan runtime logs dan sumber daya VPS di Coolify, perbaikan kompatibilitas mikrofon lintas peramban, pembaruan otomatis terintegrasi GitHub tanpa menghapus data, serta pengelolaan konten huruf, audio ustadz, dan laporan pengguna lewat panel admin.'
    ]
  },
  {
    slideNumber: 18,
    blockLabel: 'Bab V · Penutup Ilmiah',
    title: 'Simpulan dan Saran',
    targetSeconds: 45,
    cues: ['Tunjuk Simpulan 1 & 2 di kiri, lalu ringkas 3 kotak Saran di kanan'],
    paragraphs: [
      'Sebagai simpulan, kedua tujuan penelitian telah tercapai. Pertama, augmentasi pitch shift dan Gaussian noise terbukti meningkatkan akurasi uji model CNN-MFCC 84 kelas dari 83,99% menjadi 85,26% serta mempersempit generalization gap dari 10,49% ke 9,80%, meskipun huruf bermakhraj sangat dekat seperti zha dan dzal masih sering tertukar.',
      'Kedua, implementasi model terbaik ke website Tarteel Space berhasil diakses publik lintas perangkat tanpa instalasi, lolos alpha testing 100%, merespons di bawah 1 detik pada seluruh 60 percobaan, dan meraih skor SUS 80,92 (Grade A).',
      'Untuk saran ke depan: bagi Kampus Tahfizh sistem dapat digunakan sebagai sarana latihan mandiri pelengkap talaqqi; sedangkan bagi pengembang dan peneliti selanjutnya disarankan menguji model pada rekaman pengguna nyata yang divalidasi pengajar Al-Quran, membandingkan teknik augmentasi lain seperti SpecAugment, serta memperluas evaluasi ke tingkat kata dan hukum tajwid.'
    ],
    defenseTip:
      'Jika penguji menanyakan kenapa "time stretching" tertulis di kotak Saran padahal ditolak di Bab II: jawab bahwa di penelitian ini time stretching tidak dipakai karena perubahan tempo besar berisiko mengaburkan batas durasi harakat/mad, namun di Bab V Saran dicantumkan sebagai eksplorasi peneliti selanjutnya apabila ingin menguji perubahan tempo sangat kecil atau membandingkannya dengan augmentasi spektrogram seperti SpecAugment.'
  },
  {
    slideNumber: 19,
    blockLabel: 'Sesi Demo',
    title: 'Demo Sistem',
    targetSeconds: 15,
    cues: ['Tunjuk alamat tarteelspace.web.id dan QR Code'],
    paragraphs: [
      'Bapak-Bapak Dewan Penguji juga dapat mencoba sistem secara langsung melalui tarteelspace.web.id atau memindai kode QR pada layar. Apabila Bapak berkenan, saya juga telah menyiapkan tab browser untuk mendemokan perekaman suara secara langsung setelah pemaparan ini.'
    ],
    defenseTip:
      'Urutan demo paling efektif (60-90 detik): (1) putar contoh audio ustadz huruf Ba Fathah, (2) rekam suara jelas ~1,5 detik -> tunjukkan skor hijau + Top-3 muncul < 1 detik, (3) contohkan rekam hening/ketukan singkat -> tunjukkan sistem menolak lewat filter VAD.'
  },
  {
    slideNumber: 20,
    blockLabel: 'Penutup',
    title: 'Terima Kasih',
    targetSeconds: 15,
    cues: ['Tundukkan kepala sopan setelah salam penutup'],
    paragraphs: [
      'Demikian pemaparan Tugas Akhir Skripsi yang dapat saya sampaikan. Saya menyadari penelitian ini masih memiliki keterbatasan, oleh karena itu saya sangat mengharapkan saran dan masukan dari Bapak-Bapak Dewan Penguji.',
      'Terima kasih atas perhatiannya, mohon maaf apabila terdapat tutur kata yang kurang berkenan. Wassalamualaikum warahmatullahi wabarakatuh.'
    ]
  }
]
