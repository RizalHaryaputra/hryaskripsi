export interface PresentationSlideScript {
  slideNumber: number
  originalSlideNote?: string
  blockLabel: string
  title: string
  targetSeconds: number
  cues: string[]
  paragraphs: string[]
  defenseTip?: string
}

export const presentationMeta = {
  title: 'Naskah & Latihan Presentasi Sidang (14 Slide Utama)',
  subtitle:
    'Skrip bicara versi tempo santai (~890 kata, estimasi 8 menit 35 detik pada ~105 kata/menit) agar aman dan tidak terburu-buru di bawah batas maksimal 10 menit, dilengkapi 6 slide cadangan (appendix).',
  totalTargetSeconds: 515,
  pacingBlocks: [
    { block: 'Pembukaan & Bab I', slides: 'Slide 1 - 4', topic: 'Sapaan Tim Penguji, Latar Belakang, Gap & Novelty, Rumusan & Tujuan', target: '2 mnt 35 dtk' },
    { block: 'Bab III & Pipeline ML', slides: 'Slide 5 - 6', topic: 'Metode Penelitian & Jalur Machine Learning', target: '1 mnt 30 dtk' },
    { block: 'Hasil Jalur ML', slides: 'Slide 7 - 8', topic: 'Hasil Skenario A vs B & Analisis Performa per Kelas', target: '1 mnt 20 dtk' },
    { block: 'Hasil Jalur Web', slides: 'Slide 9 - 11', topic: 'Implementasi, Ruang Latihan, & Hasil Pengujian Sistem', target: '1 mnt 55 dtk' },
    { block: 'Penutup & Demo', slides: 'Slide 12 - 14', topic: 'Simpulan & Saran, Tawaran Demo, Terima Kasih', target: '1 mnt 15 dtk' }
  ],
  appendixSlides: [
    { original: 'Eks Slide 5', title: 'Kajian Teori', reason: 'Semua teorinya sudah otomatis disebut pada Slide Novelty, Metode, dan Jalur ML.' },
    { original: 'Eks Slide 6', title: 'Kerangka Pikir & 7 PP', reason: 'Dua jalur penelitian sudah terwakili jelas pada Slide 4 (Batasan, Rumusan, & Tujuan).' },
    { original: 'Eks Slide 11', title: 'Hasil Analisis Kebutuhan', reason: 'Dirangkum 1 kalimat saat membuka Slide 9 (Implementasi); siap dibuka jika ditanya rincian 15 fungsi.' },
    { original: 'Eks Slide 12', title: 'Hasil Desain Sistem', reason: '5 diagram kecil lebih efektif dibuka dari slide cadangan saat tanya jawab Arsitektur/ERD/Use Case.' },
    { original: 'Eks Slide 15', title: 'Fitur Pendukung (Dasbor & Admin)', reason: 'Antarmuka inti cukup Slide 10 (Ruang Latihan); Dasbor & Admin bisa ditunjukkan sekilas saat demo.' },
    { original: 'Eks Slide 17', title: 'Pemeliharaan', reason: 'Disinggung ringkas pada Slide 9 (Docker + Coolify untuk pemantauan & pembaruan otomatis).' }
  ],
  quickTips: [
    'Tempo bicara santai sekitar 100-110 kata per menit (~890 kata total) selesai di kisaran 8 menit 30 detik sehingga ada cadangan 1,5 menit sebelum batas 10 menit.',
    'Pindahkan 6 slide cadangan ke belakang Slide "Terima Kasih" di PowerPoint tanpa menghapusnya agar siap dibuka jika penguji menanyakan detail.',
    'Siapkan tab browser https://tarteelspace.web.id yang SUDAH LOGIN sebelum sidang dimulai agar saat diminta demo di Slide 13 tinggal langsung rekam suara.'
  ]
}

export const presentationSlides: PresentationSlideScript[] = [
  {
    slideNumber: 1,
    blockLabel: 'Pembukaan',
    title: 'Judul & Pembukaan Sidang',
    targetSeconds: 35,
    cues: ['Berdiri tegap, pandang ketiga Bapak Dewan Penguji secara bergantian dengan tenang'],
    paragraphs: [
      'Assalamualaikum warahmatullahi wabarakatuh. Selamat pagi/siang Bapak-Bapak Dewan Penguji.',
      'Yang saya hormati Bapak Handaru Jati, S.T., M.M., M.T., Ph.D. selaku Ketua Penguji sekaligus Dosen Pembimbing; Bapak Dr. Ir. Drs. Eko Marpanaji, M.T., IPU, ASEAN Eng. selaku Penguji Utama; serta Bapak Herjuna Artanto, S.Pd., M.Pd. selaku Sekretaris Penguji.',
      'Saya Rizal Haryaputra, NIM 23051130013. Izinkan saya mempresentasikan skripsi saya yang berjudul Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk Evaluasi Pelafalan Huruf Hijaiyah Berbasis Website, atau Tarteel Space.'
    ]
  },
  {
    slideNumber: 2,
    blockLabel: 'Bab I · Pendahuluan',
    title: 'Latar Belakang Masalah',
    targetSeconds: 45,
    cues: ['Tunjuk 3 kartu dari kiri ke kanan secara perlahan (Kemenag -> Tantangan Belajar Mandiri -> Penelitian Terdahulu)'],
    paragraphs: [
      'Penelitian ini dilatarbelakangi tiga hal utama. Pertama, survei Kemenag, BRIN, dan UI tahun 2023 menunjukkan kemampuan mengenali huruf dan harakat baru 61,51%, sedangkan membaca lancar sesuai tajwid baru 44,57%. Artinya masalah sudah muncul sejak ketepatan lafal huruf.',
      'Kedua, bimbingan langsung pengajar sangat efektif, tetapi waktunya terbatas bagi pembelajar mandiri. Sementara aplikasi tajwid yang beredar umumnya masih pasif tanpa koreksi otomatis.',
      'Ketiga, pada riset terdahulu seperti Muqsith (2025), performa model masih timpang: rata-rata 83,80%, tetapi alif dhammah hanya 34,88% karena variasi data terbatas dari 53 partisipan. Selain itu, sistem sebelumnya masih terbatas di localhost atau aplikasi Android.'
    ]
  },
  {
    slideNumber: 3,
    blockLabel: 'Bab I - II · Posisi Riset',
    title: 'Penelitian Relevan, Research Gap, dan Novelty',
    targetSeconds: 40,
    cues: ['Tunjuk 4 poin Research Gap di kanan atas, lalu kotak Novelty di kanan bawah'],
    paragraphs: [
      'Dari telaah empat penelitian terdahulu, ditemukan empat celah penelitian: belum digunakannya fitur dinamis Delta dan Delta-Delta, belum diujinya augmentasi data, belum adanya website evaluasi berbasis deep learning yang publik tanpa instalasi, serta belum adanya ambang waktu respons berbasis teori.',
      'Maka kebaruan penelitian ini menggabungkan augmentasi pitch shift dan Gaussian noise, fitur MFCC beserta Delta dan Delta-Delta pada satu model Softmax 84 kelas, lalu diimplementasikan ke website publik dengan target respons di bawah 1 detik menurut Nielsen (1993).'
    ],
    defenseTip:
      'Ingat: jangan klaim akurasi 85,26% langsung mengalahkan 83,80% Muqsith karena Muqsith memakai 84 model biner sedangkan penelitianmu memakai 1 model multi-kelas 84 kelas.'
  },
  {
    slideNumber: 4,
    blockLabel: 'Bab I · Fokus Penelitian',
    title: 'Batasan, Rumusan Masalah, dan Tujuan',
    targetSeconds: 35,
    cues: ['Tunjuk kotak Tujuan 1 dan Tujuan 2 di sisi kanan'],
    paragraphs: [
      'Masalah dibatasi pada dua fokus teknis, yang diturunkan menjadi dua tujuan utama:',
      'Pertama, pada jalur model: mengatasi keterbatasan akurasi dan generalisasi model CNN-MFCC 84 kelas huruf tunggal berharakat dasar melalui augmentasi pitch shift dan Gaussian noise dibandingkan model tanpa augmentasi.',
      'Kedua, pada jalur sistem: mengimplementasikan model terbaik ke website publik lintas perangkat yang fungsional, memiliki usability memadai, dan merespons di bawah 1 detik.'
    ]
  },
  {
    slideNumber: 5,
    originalSlideNote: 'Eks Slide 7',
    blockLabel: 'Bab III · Metodologi',
    title: 'Metode Penelitian',
    targetSeconds: 45,
    cues: ['Sapu singkat baris atas (Jenis, Tempat & Waktu, Subjek), lalu baris bawah (Pengumpulan Data, Instrumen, Analisis Data)'],
    paragraphs: [
      'Penelitian ini menggunakan metode R&D melalui dua jalur paralel, yaitu machine learning dan website waterfall, selama September hingga Desember 2026.',
      'Pengembangan dilakukan di kediaman peneliti, wawancara di YPIA Academy Sleman, dan pengujian SUS secara daring pada 30 santri aktif dan alumni Kampus Tahfizh secara purposive sampling.',
      'Data dikumpulkan melalui wawancara, studi dokumen, eksperimen, observasi, kuesioner, dan pengukuran waktu respons menggunakan instrumen confusion matrix, 25 skenario black-box Guttman, 10 butir SUS, serta performance.now(). Analisisnya membandingkan dua skenario model, dengan batas kelulusan sistem: fungsional 100%, SUS minimal 68, dan median waktu respons di bawah 1 detik.'
    ]
  },
  {
    slideNumber: 6,
    originalSlideNote: 'Eks Slide 8',
    blockLabel: 'Bab III - IV · Pipeline AI',
    title: 'Jalur Machine Learning',
    targetSeconds: 55,
    cues: ['Tunjuk 7 ikon lingkaran satu per satu dari kiri ke kanan, lalu angka 6.216 -> 37.296 dan diagram CNN di bawah'],
    paragraphs: [
      'Jalur machine learning berjalan melalui tujuh tahap berurutan. Pertama, eksplorasi dataset untuk memeriksa kelengkapan 8.904 audio, 84 kelas, dan 53 partisipan. Kedua, split 70 : 15 : 15 berbasis partisipan agar tidak terjadi data leakage antarpenutur. Ketiga, preprocessing berupa pemotongan bagian hening, penyeragaman durasi 1,2 detik, dan normalisasi amplitudo.',
      'Keempat, augmentasi khusus data latih Skenario B dengan pitch shift ±1, ±2 semiton dan noise 20 dB, sehingga data latih naik 6 kali lipat dari 6.216 menjadi 37.296 sampel. Kelima, ekstraksi fitur MFCC, Delta, dan Delta-Delta berukuran 13 x 121 x 3.',
      'Keenam, pelatihan CNN 2D identik dengan 4 blok konvolusi dan Softmax 84 kelas (872.564 parameter). Ketujuh, model terbaik diekspor ke TFLite berukuran 0,90 MB untuk diintegrasikan ke back-end FastAPI.'
    ]
  },
  {
    slideNumber: 7,
    originalSlideNote: 'Eks Slide 9',
    blockLabel: 'Bab IV · Hasil Eksperimen',
    title: 'Hasil Eksperimen Model: Skenario A vs B',
    targetSeconds: 45,
    cues: ['Tunjuk 4 kartu metrik di atas satu per satu'],
    paragraphs: [
      'Berikut hasil perbandingan Skenario A (tanpa augmentasi) dan Skenario B (dengan augmentasi) pada data uji penutur baru yang identik.',
      'Akurasi uji naik 1,27 poin, dari 83,99% menjadi 85,26% atau bertambah 17 prediksi benar. Kenaikan ini konsisten pada Macro F1-Score dari 83,97% ke 85,08%, dan Top-3 Accuracy mencapai 97,54%.',
      'Selain itu, generalization gap menyempit dari 10,49% ke 9,80%. Maka Skenario B ditetapkan sebagai model terbaik untuk diintegrasikan ke sistem.'
    ]
  },
  {
    slideNumber: 8,
    originalSlideNote: 'Eks Slide 10',
    blockLabel: 'Bab IV · Evaluasi Mendalam',
    title: 'Analisis Performa per Kelas',
    targetSeconds: 30,
    cues: ['Tunjuk grafik Recall & Precision di kiri, lalu kotak Masih sering tertukar di kanan'],
    paragraphs: [
      'Jika dilihat per kelas pada 15 kelas terlemah Skenario A, augmentasi menaikkan rata-rata recall sebesar 5 poin, dan jumlah kelas ber-recall sempurna 100% naik dari 17 menjadi 25 kelas.',
      'Namun, pasangan huruf dengan makhraj berdekatan seperti zha dan dzal masih menjadi sumber kesalahan utama, sejalan dengan temuan Gerhana tahun 2022.'
    ]
  },
  {
    slideNumber: 9,
    originalSlideNote: 'Eks Slide 13',
    blockLabel: 'Bab IV · Implementasi Web',
    title: 'Hasil Implementasi',
    targetSeconds: 45,
    cues: ['Tunjuk 8 kartu tech stack urut baris per baris (kiri ke kanan), lalu kartu QR tarteelspace.web.id di kanan'],
    paragraphs: [
      'Pada jalur website dengan Waterfall, dari analisis kebutuhan dan desain, sistem Tarteel Space diimplementasikan dengan delapan komponen utama.',
      'Pertama, antarmuka responsif memakai Nuxt.js dan Tailwind, terhubung ke back-end FastAPI untuk REST API dan inferensi. Kedua, model CNN Skenario B dijalankan dengan TensorFlow Lite, dan data aplikasi disimpan di MySQL dengan tujuh tabel serta connection pool.',
      'Ketiga, rekaman audio disimpan di Cloudinary, sedangkan SMTP Google menangani pengiriman email seperti reset kata sandi. Terakhir, sistem di-deploy dengan Docker dan Coolify di VPS serta diamankan HTTPS dan reverse proxy Cloudflare, dan sudah online publik di tarteelspace.web.id.'
    ]
  },
  {
    slideNumber: 10,
    originalSlideNote: 'Eks Slide 14',
    blockLabel: 'Bab IV · Antarmuka Utama',
    title: 'Ruang Latihan dan Hasil Evaluasi',
    targetSeconds: 30,
    cues: ['Tunjuk angka 1, 2, 3 serta tampilan desktop dan ponsel'],
    paragraphs: [
      'Ini tampilan Ruang Latihan pada laptop dan ponsel. Alurnya sederhana dalam tiga langkah:',
      'Pertama, santri memilih satu dari 84 huruf-harakat dan mendengar audio contoh ustadz. Kedua, santri merekam suara langsung dari browser. Ketiga, dalam waktu kurang dari satu detik tampil skor akurasi, umpan balik, serta 3 huruf termirip.'
    ]
  },
  {
    slideNumber: 11,
    originalSlideNote: 'Eks Slide 16',
    blockLabel: 'Bab IV · Evaluasi Kualitas',
    title: 'Hasil Pengujian Sistem',
    targetSeconds: 45,
    cues: ['Tunjuk 3 kartu hasil pengujian dari kiri ke kanan (Alpha -> Latency -> SUS)'],
    paragraphs: [
      'Hasil pengujian sistem pada lingkungan produksi nyata memenuhi seluruh kriteria kelulusan. Pertama, Alpha Testing dengan 25 skenario black-box mencapai 100% Sesuai di laptop maupun ponsel.',
      'Kedua, dari 60 percobaan waktu respons, seluruhnya selesai di bawah batas 1 detik Nielsen, dengan median 240,25 milidetik di laptop Wi-Fi dan 772,00 milidetik di iPhone jaringan 5G, sedangkan inferensi murni server hanya 4,6 milidetik.',
      'Ketiga, pengujian SUS pada 30 santri aktif dan alumni meraih skor rata-rata 80,92, masuk kategori Grade A.'
    ]
  },
  {
    slideNumber: 12,
    originalSlideNote: 'Eks Slide 18',
    blockLabel: 'Bab V · Penutup Ilmiah',
    title: 'Simpulan dan Saran',
    targetSeconds: 45,
    cues: ['Tunjuk Simpulan 1 & 2 di kiri, lalu ringkas 3 kotak Saran di kanan'],
    paragraphs: [
      'Sebagai simpulan, kedua tujuan penelitian telah tercapai. Pertama, augmentasi pitch shift dan Gaussian noise meningkatkan akurasi uji CNN-MFCC dari 83,99% menjadi 85,26% dan menyempitkan generalization gap dari 10,49% ke 9,80%, walau pasangan makhraj dekat seperti zha dan dzal masih menjadi tantangan.',
      'Kedua, Tarteel Space berhasil diakses publik lintas perangkat dengan alpha testing 100%, seluruh 60 percobaan respons di bawah 1 detik, dan skor SUS 80,92 (Grade A).',
      'Untuk saran: sistem dapat dimanfaatkan Kampus Tahfizh sebagai pelengkap latihan mandiri di antara jadwal talaqqi; sedangkan penelitian lanjutan disarankan menguji model pada rekaman pengguna nyata yang divalidasi pengajar, membandingkan augmentasi lain seperti SpecAugment, serta memperluas ke tingkat kata dan hukum tajwid.'
    ]
  },
  {
    slideNumber: 13,
    originalSlideNote: 'Eks Slide 19',
    blockLabel: 'Sesi Demo',
    title: 'Demo Sistem (Latihan Pelafalan)',
    targetSeconds: 60,
    cues: [
      'Beralih ke tab browser https://tarteelspace.web.id/dashboard/practice yang sudah login',
      '1. Klik "Pilih Huruf" -> pilih Ba Fathah -> klik "Dengarkan Contoh Ustadz"',
      '2. Klik tombol mikrofon biru -> lafalkan "Ba" jelas (~1,5 detik) -> klik berhenti',
      '3. Tunjuk skor akurasi, predikat warna, Top-3 Kemiripan CNN, dan tombol Laporkan Koreksi'
    ],
    paragraphs: [
      'Selanjutnya, izinkan saya mendemokan secara singkat fitur inti Tarteel Space, yaitu Ruang Latihan Pelafalan, langsung di tarteelspace.web.id.',
      'Pertama, di sisi kiri santri dapat memilih satu dari 84 kombinasi huruf dan harakat, misalnya huruf Ba Fathah, lalu mendengarkan audio contoh pelafalan dari ustadz sebagai acuan makhraj sebelum berlatih.',
      'Kedua, santri menekan tombol mikrofon untuk merekam suara langsung dari browser. Selama merekam, tampil gelombang suara real-time dengan batas durasi 1 sampai 5 detik. Saya coba lafalkan: "Ba".',
      'Ketiga, dalam waktu kurang dari satu detik, sistem langsung menampilkan skor akurasi pelafalan, predikat umpan balik, serta grafik Analisis Kemiripan CNN berisi 3 huruf termirip agar santri mengetahui bacaannya terdengar mendekati huruf apa.',
      'Selain itu, di bawah hasil evaluasi tersedia tombol Laporkan Koreksi Prediksi AI apabila santri merasa prediksi kurang sesuai akibat faktor mikrofon atau ruangan, sehingga rekaman dapat ditinjau admin ke Dataset Pool.'
    ],
    defenseTip:
      'Plan B jika skor pas demo kebetulan meleset karena mic/ruangan sidang: tetap tenang dan katakan, "Nah Bapak, kondisi seperti ini yang juga kami temukan di keterbatasan penelitian akibat perbedaan mikrofon dan kebisingan ruangan. Di sinilah fungsi tombol Laporkan Koreksi Prediksi AI agar rekaman nyata ini bisa divalidasi admin masuk ke Dataset Pool untuk pelatihan ulang model." Jika penguji ingin melihat negative test, coba rekam hening 1 detik untuk menunjukkan penolakan otomatis oleh filter VAD.'
  },
  {
    slideNumber: 14,
    originalSlideNote: 'Eks Slide 20',
    blockLabel: 'Penutup',
    title: 'Terima Kasih',
    targetSeconds: 15,
    cues: ['Tundukkan kepala sopan setelah salam penutup'],
    paragraphs: [
      'Demikian pemaparan Tugas Akhir Skripsi saya. Saya sangat mengharapkan saran dan masukan dari Bapak-Bapak Dewan Penguji. Terima kasih, wassalamualaikum warahmatullahi wabarakatuh.'
    ]
  }
]
