import type { DefenseQuestion } from '../types/study'

export const panduanMeta = {
  id: 'panduan-uny',
  title: 'Panduan Skripsi UNY 2023 & Rubrik Sidang',
  subtitle:
    'Rujukan resmi Keputusan Rektor UNY (Panduan Penulisan TAS 2023) untuk menyusun argumentasi metodologis saat sidang, mengatur tempo presentasi 10 menit, dan memetakan bobot penilaian penguji.',
  keyStats: [
    { label: 'Total Durasi Ujian TA', value: '60 menit', note: 'Presentasi 10 mnt, Penguji Utama 20 mnt, Sekretaris 10 mnt, Ketua 5 mnt' },
    { label: 'Bobot Dokumen vs Lisan', value: '60% / 40%', note: 'Dokumen 12/20 poin; Ujian Lisan 8/20 poin (Total bobot = 20)' },
    { label: 'Batas Minimal Lulus', value: 'Nilai C (56)', note: 'Rerata akhir tim penguji (3 orang); batas revisi maksimal 3 bulan' },
    { label: 'Validator Instrumen S1', value: 'Pembimbing TA', note: 'Diperbolehkan secara eksplisit di Bab II.B.3 (hal. 5)' }
  ]
}

export const examTimeAllocation = [
  { no: '1', activity: 'Pembukaan oleh Ketua Tim Penguji', duration: '5 menit', tip: 'Pastikan slide, demo live tarteelspace.web.id, dan catatan angka kunci sudah siap.' },
  { no: '2', activity: 'Pemaparan Hasil Penelitian (Presentasi)', duration: '10 menit', tip: 'Fokus 2 mnt Latar Belakang & Gap, 2 mnt Metode 2 Jalur, 4 mnt Hasil Model & Sistem, 2 mnt Simpulan.' },
  { no: '3', activity: 'Tanya Jawab Penguji Utama', duration: '20 menit', tip: 'Porsi terlama: siapkan pembelaan metodologi, data leakage, zha vs dzal, dan domain shift.' },
  { no: '4', activity: 'Tanya Jawab Sekretaris Tim Penguji', duration: '10 menit', tip: 'Biasanya menguji sistematika penulisan, instrumen SUS/Alpha, dan keselarasan Bab I-V.' },
  { no: '5', activity: 'Klarifikasi Ketua Tim Penguji (Pembimbing)', duration: '5 menit', tip: 'Penguatan substansi dan konfirmasi catatan perbaikan.' },
  { no: '6', activity: 'Sidang Penentuan Hasil Ujian', duration: '5 menit', tip: 'Mahasiswa keluar ruangan sementara tim penguji menghitung rerata rubrik.' },
  { no: '7', activity: 'Penutup & Penyampaian Keputusan', duration: '5 menit', tip: 'Catat seluruh revisi tertulis dengan rapi (batas revisi 3 bulan).' }
]

export const tasGradingRubric = [
  { group: 'Dokumen (60%)', component: 'Pemilihan dan perumusan masalah', weight: '2', share: '10%' },
  { group: 'Dokumen (60%)', component: 'Relevansi kerangka/kajian teoretik dengan permasalahan & kemutakhiran sumber', weight: '3', share: '15%' },
  { group: 'Dokumen (60%)', component: 'Ketepatan metodologi kajian (pengumpulan data, analisis, instrumen)', weight: '3', share: '15%' },
  { group: 'Dokumen (60%)', component: 'Kedalaman bahasan dan kelogisan uraian/paparan', weight: '3', share: '15%' },
  { group: 'Dokumen (60%)', component: 'Bahasa dan tata tulis', weight: '1', share: '5%' },
  { group: 'Ujian Lisan (40%)', component: 'Kemampuan menyatakan pendapat secara logis dan benar', weight: '2', share: '10%' },
  { group: 'Ujian Lisan (40%)', component: 'Ketepatan menjawab pertanyaan ujian', weight: '2', share: '10%' },
  { group: 'Ujian Lisan (40%)', component: 'Penguasaan materi (naskah & kode program)', weight: '2', share: '10%' },
  { group: 'Ujian Lisan (40%)', component: 'Tatakrama dan etika selama sidang', weight: '2', share: '10%' }
]

export const guidelineDefenses = [
  {
    code: 'Bab II.B.3 (Hal. 5)',
    ruleTitle: 'Validator Instrumen / Media / Produk Penelitian',
    officialRule: 'Validasi instrumen/media/produk penelitian untuk program sarjana dapat dilakukan oleh dosen pembimbing TA.',
    application: 'Validasi penyesuaian redaksi kuesioner SUS bahasa Indonesia ("sistem ini" -> "sistem Tarteel Space") oleh dosen pembimbing (Lampiran 3) sah penuh menurut pedoman resmi UNY.'
  },
  {
    code: 'Bab IV.A.4 (Hal. 12)',
    ruleTitle: 'Ketentuan Abstrak TAS',
    officialRule: 'Maksimal 250 kata, spasi tunggal, mencakup tujuan, metode (termasuk validitas & reliabilitas), hasil, simpulan, dan saran, plus maksimal 5 kata kunci alfabetis.',
    application: 'Abstrak naskah Rizal sudah memuat 2 tujuan, 2 jalur metode, validitas & reliabilitas SUS (alpha 0,841), seluruh angka hasil utama, simpulan, saran, dan 5 kata kunci berurutan alfabetis.'
  },
  {
    code: 'Bab IV.B.1 Bab II.D (Hal. 17)',
    ruleTitle: 'Pertanyaan Penelitian tanpa Hipotesis',
    officialRule: 'Untuk penelitian yang tidak membuktikan hipotesis, cukup menuliskan pertanyaan penelitian yang selaras dan merupakan jabaran dari rumusan masalah.',
    application: 'Penelitian R&D ini tidak melakukan uji hipotesis inferensial, sehingga Bab II menuliskan 7 Pertanyaan Penelitian yang dijawab berurutan pada Bab IV.'
  },
  {
    code: 'Bab IV.B.1 Bab III.C (Hal. 18)',
    ruleTitle: 'Penyesuaian Subbab Subjek Penelitian',
    officialRule: 'Untuk penelitian yang tidak menggunakan populasi dan sampel representatif luas, judul subbab dapat menyesuaikan menjadi sumber data atau subjek penelitian.',
    application: 'Bab III menggunakan judul "Subjek Penelitian" untuk 30 santri aktif dan alumni Kampus Tahfizh yang dipilih dengan teknik purposive sampling sesuai 3 kriteria eksplisit.'
  },
  {
    code: 'Bab IV.B.1 Bab IV (Hal. 19)',
    ruleTitle: 'Pemisahan Hasil, Pembahasan, & Keterbatasan Metodologis',
    officialRule: 'Hasil penelitian disusun menurut urutan pertanyaan penelitian; Pembahasan terpisah dari Hasil dan menelaah kritis memakai teori Bab II; Keterbatasan berkaitan dengan metodologi, bukan waktu/biaya/logistik.',
    application: 'Bab IV memisahkan Hasil (A), Pembahasan 7 poin sesuai urutan PP 1-7 (B), dan 5 Keterbatasan metodologis (C: dataset tunggal, belum diuji rekaman nyata, huruf tunggal, 2 augmentasi, 1 laptop & 1 ponsel).'
  },
  {
    code: 'Bab IV.B.1 Bab V (Hal. 19)',
    ruleTitle: 'Perbedaan Simpulan, Implikasi, dan Saran',
    officialRule: 'Simpulan menjawab rumusan masalah secara esensial; Implikasi adalah konsekuensi lanjutan (belum operasional); Saran bersifat operasional dan ditujukan ke pihak terkait.',
    application: 'Bab V menyajikan 2 Simpulan (selaras 1:1 dengan 2 Rumusan Masalah), 2 Implikasi konseptual, dan 3 kelompok Saran operasional (Ma\'had, Pengembang, Peneliti Selanjutnya).'
  }
]

export const panduanQuestions: DefenseQuestion[] = [
  {
    id: 'q-uny-1',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Validasi Instrumen',
    difficulty: 'Kritis',
    question: 'Mengapa validasi instrumen kuesioner SUS hanya dilakukan oleh dosen pembimbing Anda sendiri, bukan oleh validator eksternal di luar pembimbing?',
    shortAnswer:
      'Mengacu secara eksplisit pada Panduan Skripsi UNY 2023 Bab II Subbab B.3 (halaman 5), validasi instrumen, media, maupun produk penelitian untuk program sarjana memang diperbolehkan dilakukan oleh dosen pembimbing TA.',
    talkingPoints: [
      'Selain sesuai Panduan UNY 2023 hal. 5, instrumen SUS yang dipakai adalah instrumen baku adaptasi bahasa Indonesia (Sharfina & Santoso, 2016) yang sudah teruji face validity dan reliabilitasnya (Cronbach alpha 0,841 pada 108 responden).',
      'Validasi ahli di Lampiran 3 berfokus memastikan perubahan redaksi minor ("sistem ini" -> "sistem Tarteel Space") tetap menjaga makna butir asli.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab II.B.3 (hal. 5) & Bab III Subbab E.2.c'
  },
  {
    id: 'q-uny-2',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Sistematika Bab II',
    difficulty: 'Menengah',
    question: 'Di Bab II Anda tidak mencantumkan hipotesis penelitian (H0 dan H1), padahal di Bab IV ada perbandingan Skenario A dan Skenario B. Apa dasarnya?',
    shortAnswer:
      'Berdasarkan Panduan Skripsi UNY 2023 Bab IV Bagian Inti Bab II.D (halaman 17), untuk penelitian yang tidak membuktikan hipotesis statistik, peneliti cukup menuliskan Pertanyaan Penelitian yang selaras dan menjabarkan rumusan masalah.',
    talkingPoints: [
      'Penelitian ini merupakan R&D (pengembangan model & sistem web) dengan analisis deskriptif komparatif, bukan penelitian eksperimen inferensial dengan uji t atau ANOVA.',
      'Ketujuh Pertanyaan Penelitian di Bab II menjabarkan dua Rumusan Masalah di Bab I dan dijawab satu per satu secara berurutan di Bab IV.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab IV.B.1 Bab II.D (hal. 17)'
  },
  {
    id: 'q-uny-3',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Sistematika Bab III',
    difficulty: 'Dasar',
    question: 'Mengapa pada Bab III Anda memakai subbab "Subjek Penelitian" (30 orang), bukan "Populasi dan Sampel"?',
    shortAnswer:
      'Sesuai Panduan Skripsi UNY 2023 Bab IV Bagian Inti Bab III.C (halaman 18), subbab Populasi dan Sampel digunakan bila penelitian menarik sampel representatif dari populasi luas untuk generalisasi statistik; untuk penelitian yang tidak menggunakan kerangka populasi-sampel tersebut, judul subbab dapat menyesuaikan menjadi "Subjek Penelitian".',
    talkingPoints: [
      'Penelitian ini menetapkan 30 santri aktif dan alumni Kampus Tahfizh secara purposive sampling berdasarkan 3 kriteria spesifik (status santri/alumni, punya perangkat bermikrofon & browser modern, bersedia mengisi SUS).',
      'Tujuannya mengevaluasi usability sistem Tarteel Space pada pengguna sasaran nyata, bukan menggeneralisasi parameter populasi secara inferensial.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab IV.B.1 Bab III.C (hal. 18) & Bab III Subbab D'
  },
  {
    id: 'q-uny-4',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Sistematika Bab IV',
    difficulty: 'Menengah',
    question: 'Mengapa di Bab IV Anda memisahkan subbab Hasil Penelitian dan Pembahasan, serta apa kriteria Keterbatasan Penelitian yang Anda tulis?',
    shortAnswer:
      'Mengikuti Panduan Skripsi UNY 2023 halaman 19: Hasil Penelitian disusun mengikuti urutan Pertanyaan Penelitian (PP 1-7), Pembahasan diletakkan terpisah untuk menelaah kritis temuan memakai teori Bab II, dan Keterbatasan Penelitian wajib berkaitan dengan aspek metodologis, bukan alasan waktu, biaya, atau logistik.',
    talkingPoints: [
      'Lima keterbatasan di Bab IV.C murni bersifat metodologis: ketergantungan pada satu dataset sekunder (53 partisipan), belum adanya pengujian kuantitatif pada rekaman pengguna nyata/validasi ustadz, cakupan huruf tunggal, 2 teknik augmentasi, dan uji lintas perangkat terbatas pada 1 laptop serta 1 ponsel.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab IV.B.1 Bab IV (hal. 19)'
  },
  {
    id: 'q-uny-5',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Sistematika Bab V',
    difficulty: 'Dasar',
    question: 'Apa perbedaan mendasar antara Implikasi dan Saran yang Anda tulis di Bab V?',
    shortAnswer:
      'Sesuai Panduan Skripsi UNY 2023 halaman 19, Implikasi adalah konsekuensi logis lanjutan dari temuan dalam simpulan yang sifatnya masih konseptual (belum operasional), sedangkan Saran adalah rekomendasi tindakan operasional yang ditujukan secara spesifik kepada pihak-pihak terkait.',
    talkingPoints: [
      'Implikasi di Bab V.B membahas konsekuensi bagi pengembangan model dataset kecil (perlu augmentasi sejak awal namun tetap butuh data beragam untuk huruf mirip) dan posisi sistem web sebagai pelengkap talaqqi.',
      'Saran di Bab V.C bersifat operasional untuk 3 pihak spesifik: Ma\'had Kampus Tahfizh, Pengembang Sistem, dan Peneliti Selanjutnya.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab IV.B.1 Bab V (hal. 19) & Bab V Subbab B-C'
  },
  {
    id: 'q-uny-6',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Sistematika Bab I',
    difficulty: 'Dasar',
    question: 'Bagaimana alur logis penyempitan masalah dari Latar Belakang, Identifikasi Masalah, Batasan Masalah, hingga Rumusan Masalah di Bab I Anda?',
    shortAnswer:
      'Sesuai Panduan Skripsi UNY 2023 halaman 15-16: Latar Belakang mengungkap kesenjangan kenyataan (survei Kemenag 61,51% & riset terdahulu) vs harapan; Identifikasi menjabarkan 4 akar masalah; Batasan Masalah menyaring secara metodologis menjadi 2 masalah layak teliti; dan Rumusan Masalah menegaskannya dalam 2 kalimat tanya.',
    talkingPoints: [
      'Pemilihan 2 batasan masalah (akurasi/generalisasi model 84 kelas + aksesibilitas platform web responsif < 1 dtk & usable) menjaga kelayakan penelitian tanpa mengorbankan kebermaknaan topik.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab IV.B.1 Bab I (hal. 15-16)'
  },
  {
    id: 'q-uny-7',
    chapterId: 'panduan-uny',
    chapterLabel: 'Panduan UNY',
    category: 'Strategi Ujian Lisan',
    difficulty: 'Dasar',
    question: 'Bagaimana strategi Anda memanfaatkan waktu presentasi 10 menit dan memaksimalkan bobot 40% ujian lisan sesuai Rubrik Penilaian TAS UNY?',
    shortAnswer:
      'Membagi 10 menit secara disiplin (2 menit masalah & gap, 2 menit metode 2 jalur, 4 menit hasil model & sistem Tarteel Space, 2 menit simpulan & keterbatasan), lalu saat tanya jawab menjawab dengan struktur: jawaban inti 1 kalimat -> bukti angka/bab/kode -> pengakuan jujur atas batasan jika relevan.',
    talkingPoints: [
      'Rubrik TAS UNY (Tabel 3 hal. 44-45) memberi bobot 8 dari 20 (40%) untuk ujian lisan: logika pendapat (2), ketepatan jawaban (2), penguasaan materi (2), dan tatakrama & etika (2).',
      'Menjawab singkat, berbasis data/panduan, tidak defensif saat dikritik, dan mencatat masukan penguji menjaga skor maksimal di keempat aspek lisan tersebut.'
    ],
    evidenceRef: 'Panduan Skripsi UNY 2023 Bab VI Tabel 2 & Tabel 3 (hal. 43-45)'
  }
]
