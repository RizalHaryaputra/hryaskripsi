import type { ChapterData } from '../../types/study'

export const bab2Data: ChapterData = {
  id: 'bab-2',
  number: '02',
  roman: 'BAB II',
  slug: 'bab-2',
  shortTitle: 'Kajian Pustaka',
  title: 'Kajian Pustaka',
  subtitle: 'Landasan teori makhraj, augmentasi audio, 7 tahap MFCC, CNN, metrik macro, CAPT, Waterfall, SUS, Nielsen 1993, dan 4 research gap.',
  readingMinutes: 10,
  coreObjective:
    'Mempertanggungjawabkan setiap pilihan teknis dan metodologis dengan landasan teori serta perbandingan empiris terhadap 4 penelitian terdahulu.',
  alignmentNote:
    'Bab 2 menurunkan 4 celah penelitian (research gap) dari Tabel 1 dan menutup dengan 7 Pertanyaan Penelitian yang semuanya dijawab tuntas di Bab 4.',
  keyStats: [
    { label: 'Kelompok Makhraj Utama', value: '5 tempat', note: 'Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatain, Al-Khaisyum' },
    { label: 'Tahapan Ekstraksi MFCC', value: '7 tahap', note: 'Pre-emphasis hingga DCT + fitur Delta & Delta-Delta' },
    { label: 'Penelitian Relevan Dibandingkan', value: '4 studi', note: 'Gerhana (2022), Muqsith (2025), Kadarisman (2023), Mahisarani (2023)' },
    { label: 'Pertanyaan Penelitian', value: '7 butir', note: 'PP 1-3 jalur model, PP 4-7 jalur website' }
  ],
  sections: [
    {
      id: 'bab2-makhraj',
      code: '2.A.1.a',
      title: 'Lafal Huruf Hijaiyah, Makhraj, & Lahn',
      summary:
        'Kombinasi 28 huruf hijaiyah dengan 3 harakat dasar (fathah, kasrah, dhammah) membentuk 84 kelas lafal yang dibedakan terutama oleh makhraj.',
      points: [
        '5 kelompok makhraj utama (Kurnaedi & Jabal, 2019): al-jauf (rongga mulut & tenggorokan), al-halq (tenggorokan), al-lisan (lidah), asy-syafatain (kedua bibir), dan al-khaisyum (pangkal hidung).',
        'Dua kategori kesalahan tajwid (Suwaid, 2018): lahn jaliy (kesalahan jelas yang menyimpang dari makhraj dan dapat merusak makna) dan al-lahnul khafiy (kesalahan tersembunyi pada kesempurnaan sifat huruf).',
        'Penelitian ini memfokuskan evaluasi pada identitas huruf dan harakat (dimensi makhraj), bukan sifat huruf secara terpisah.'
      ]
    },
    {
      id: 'bab2-augmentasi',
      code: '2.A.1.b',
      title: 'Augmentasi Data Audio (Pitch Shift & Gaussian Noise)',
      summary:
        'Transformasi sinyal mentah dipilih secara selektif agar tetap sah menurut kaidah tajwid sekaligus mengatasi keterbatasan 53 penutur.',
      points: [
        'Pitch shifting (bins_per_octave = 12, n_steps = -2, -1, +1, +2 semiton): mengubah tinggi nada tanpa mengubah kecepatan ucapan, menyimulasikan variasi usia/jenis kelamin penutur (Tao et al., 2023). Dibatasi maksimal 2 semiton agar identitas huruf tidak rusak.',
        'Gaussian noise (SNR 20 dB): menambahkan derau acak berdistribusi normal untuk menyimulasikan variasi mikrofon dan lingkungan perekaman pengguna web.',
        'Alasan menolak time stretching / speed augmentation: durasi pelafalan adalah hukum krusial dalam tajwid (mad panjang vs qashr pendek), sehingga memanipulasi tempo berisiko merusak label tajwid.',
        'Alasan menolak GAN: membangkitkan audio sintetis yang realistis secara sekuensial relatif sulit dan berisiko menghasilkan sampel berkualitas rendah (Abayomi-Alli et al., 2022).'
      ],
      callout: {
        kind: 'justification',
        title: 'Kenapa tidak pakai Time Stretching atau SpecAugment?',
        body: 'Time stretching mengubah panjang-pendek durasi ucapan yang dalam tajwid membedakan mad dan qashr (Suwaid, 2018). Sementara SpecAugment bekerja di level spektrogram dan bisa dijadikan pembanding pada penelitian selanjutnya (tercantum di Bab V Saran).'
      }
    },
    {
      id: 'bab2-mfcc-cnn',
      code: '2.A.1.c - d',
      title: 'Ekstraksi Fitur MFCC (Delta & Delta-Delta) dan Arsitektur CNN',
      summary:
        'MFCC meniru persepsi pendengaran manusia melalui skala Mel, diperkaya fitur dinamis Delta (kecepatan) dan Delta-Delta (percepatan) sebagai 3 kanal masukan CNN 2D.',
      points: [
        '7 tahap MFCC: (1) Pre-emphasis (alpha 0,97), (2) Frame blocking, (3) Windowing (Hamming 20 ms, hop 10 ms), (4) Fast Fourier Transform (FFT), (5) Mel-Frequency Filtering (40 filter), (6) Logaritma energi, (7) Discrete Cosine Transform (DCT) menghasilkan 13 koefisien.',
        'Pembeda dari riset terdahulu: Gerhana (2022) hanya pakai MFCC statis dan Muqsith (2025) pakai mel-spectrogram tanpa turunan. Penambahan Delta (velocity) dan Delta-Delta (acceleration) menangkap dinamika transisi temporal suara (Ouali & El Garouani, 2024; Singh & Zhuang, 2022).',
        'Alasan memilih CNN 2D: matriks MFCC + Delta + Delta-Delta (13 x 121 x 3) analog dengan citra RGB 3 kanal; CNN juga arsitektur paling dominan untuk klasifikasi audio (Zaman et al., 2023) dan unggul atas XGBoost pada 10 dari 12 sifat huruf (Azis & Lestari, 2023).',
        'Lapisan CNN meliputi Convolutional Layer, aktivasi ReLU, Pooling Layer, Fully Connected Layer, dan Softmax 84 kelas.'
      ]
    },
    {
      id: 'bab2-metrik',
      code: '2.A.1.e',
      title: 'Metrik Evaluasi & Alasan Macro-Averaging',
      summary:
        'Evaluasi model memakai accuracy serta macro-averaged precision, recall, dan F1-score pada data uji murni, dilengkapi confusion matrix 84x84.',
      points: [
        'Mengapa tidak pakai micro-averaging? Pada klasifikasi multi-kelas single-label, micro-averaged precision, recall, dan F1 secara matematis identik dengan overall accuracy sehingga redundan (Farhadpour et al., 2024).',
        'Mengapa pakai macro-averaging meski dataset seimbang (106 sampel/kelas)? Agar setiap kelas dari 84 kelas mendapat bobot setara pada angka ringkasan dan kegagalan kelas lemah tidak tertutupi oleh kelas lain.',
        'Fungsi loss tidak dijadikan metrik keputusan akhir karena perannya memandu optimasi saat pelatihan (backpropagation), bukan ukuran langsung ketepatan klasifikasi di data uji.'
      ]
    },
    {
      id: 'bab2-waterfall-kualitas',
      code: '2.A.2',
      title: 'CAPT Berbasis Web, Model Waterfall, & 3 Pilar Kualitas Sistem',
      summary:
        'Tarteel Space adalah sistem Computer-Assisted Pronunciation Training (CAPT) yang dibangun dengan SDLC Waterfall dan diuji melalui fungsionalitas, usability, serta waktu respons.',
      points: [
        'Alasan memilih Waterfall (5 tahap: Requirement Analysis, System Design, Implementation, Testing, Maintenance): kebutuhan dan lingkup sistem sudah jelas sejak awal, dokumentasi terstruktur, serta integrasi model CNN ke web tidak membutuhkan iterasi perubahan kebutuhan seperti Agile atau Spiral (Alam et al., 2022; Yas et al., 2023).',
        'Pilar 1 Fungsionalitas: Alpha testing menggunakan black-box testing teknik Equivalence Partitioning (EP) dengan skala Guttman (Sesuai / Tidak Sesuai). BVA dan graph-based tidak dipilih karena kelas input sudah terwakili jelas oleh kelas valid dan tidak valid.',
        'Pilar 2 Usability: System Usability Scale (SUS) 10 butir versi bahasa Indonesia adaptasi Sharfina & Santoso (2016) dengan Cronbach alpha 0,841. Lebih ringkas dari PSSUQ (16 butir) atau USE (30 butir), dengan titik tengah rata-rata 68 (Grade C) pada Sauro-Lewis curved grading scale.',
        'Pilar 3 Waktu Respons: Ambang < 1 detik secara end-to-end berdasarkan Nielsen (1993) agar alur berpikir pengguna tetap terjaga.'
      ]
    },
    {
      id: 'bab2-relevan-gap',
      code: '2.B - 2.D',
      title: 'Perbandingan Penelitian Relevan, 4 Research Gap, & 7 Pertanyaan Penelitian',
      summary:
        'Empat penelitian terdahulu dipetakan untuk menunjukkan secara eksplisit posisi kebaruan penelitian ini.',
      points: [
        'Celah 1: Penelitian klasifikasi huruf hijaiyah sebelumnya belum memanfaatkan fitur dinamis Delta dan Delta-Delta.',
        'Celah 2: Dataset belum diperkaya augmentasi data, padahal Muqsith et al. (2025) secara eksplisit merekomendasikan augmentasi untuk mengatasi kelas lemah.',
        'Celah 3: Belum ada sistem evaluasi pelafalan berbasis deep learning yang dapat diakses publik lintas perangkat tanpa instalasi.',
        'Celah 4: Keempat studi terdahulu belum menetapkan ambang waktu respons berdasarkan landasan teori (Nielsen, 1993).',
        '7 Pertanyaan Penelitian: PP 1 (pengembangan CNN-MFCC 84 kelas), PP 2 (pengaruh augmentasi A vs B), PP 3 (performa model terbaik & analisis per kelas), PP 4 (pengembangan web Waterfall), PP 5 (fungsionalitas alpha testing), PP 6 (usability SUS), PP 7 (waktu respons vs Nielsen 1993).'
      ],
      tables: [
        {
          caption: 'Tabel 1. Ringkasan Perbandingan 4 Penelitian Terdahulu vs Penelitian Ini',
          headers: ['Aspek', 'Gerhana et al. (2022)', 'Muqsith et al. (2025)', 'Kadarisman et al. (2023)', 'Mahisarani et al. (2023)', 'Penelitian Ini'],
          rows: [
            ['Topik', 'Klasifikasi hijaiyah', 'Klasifikasi hijaiyah', 'Penilaian esai otomatis', 'Media belajar tajwid', 'Evaluasi lafal hijaiyah'],
            ['Model & Fitur', 'CNN 1D + MFCC statis', 'CNN + Mel-spectrogram', 'IndoBERT + CNN-LSTM', 'Tanpa model AI', 'CNN 2D + MFCC, Delta, Delta-Delta'],
            ['Cakupan', '28 huruf kasrah', '84 model biner', 'Teks esai', 'Hukum nun mati/tanwin', '1 model Softmax 84 kelas'],
            ['Augmentasi', 'Tidak', 'Tidak', 'Tidak dibahas', 'Tidak berlaku', 'Pitch-shift + Gaussian noise'],
            ['Platform', 'Web (localhost)', 'Android native', 'Website', 'Website (WordPress)', 'Web publik lintas perangkat'],
            ['Hasil Utama', 'Akurasi 62,45%', 'Rata-rata 83,80% (timpang)', 'QWK 0,451', 'Validitas 96,52%, N-Gain 0,76', 'Acc 85,26%, Alpha 100%, SUS 80,92, 240-772 ms']
          ]
        }
      ]
    }
  ],
  questions: [
    {
      id: 'q-bab2-1',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Augmentasi Audio',
      difficulty: 'Kritis',
      question: 'Mengapa Anda hanya memakai pitch shifting dan Gaussian noise, tidak memakai time stretching atau speed perturbation yang juga populer di audio?',
      shortAnswer:
        'Karena mengubah durasi atau kecepatan ucapan bertentangan dengan kaidah tajwid (membedakan mad panjang dan qashr pendek), sedangkan pitch shift dan noise aman secara fonetik tajwid.',
      talkingPoints: [
        'Pitch shifting mengubah tinggi nada (simulasi perbedaan suara antarusia/gender) tanpa mengubah kecepatan/durasi pelafalan.',
        'Gaussian noise menyimulasikan variasi kondisi mikrofon dan kebisingan ruangan pengguna web.',
        'Time stretching mengubah tempo ucapan, padahal durasi harakat merupakan pembeda hukum bacaan dalam ilmu tajwid (Suwaid, 2018).'
      ],
      evidenceRef: 'Bab II Subbab A.1.b (Augmentasi Data)'
    },
    {
      id: 'q-bab2-2',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Ekstraksi Fitur',
      difficulty: 'Menengah',
      question: 'Apa bedanya MFCC statis dengan Delta dan Delta-Delta, dan mengapa ketiganya dimasukkan sebagai 3 kanal ke CNN?',
      shortAnswer:
        'MFCC menangkap spektrum suara pada tiap frame, Delta menangkap kecepatan perubahannya (turunan pertama), dan Delta-Delta menangkap percepatannya (turunan kedua). Ketiganya ditumpuk menjadi 3 kanal seperti citra RGB agar CNN 2D bisa membaca pola spektral sekaligus transisi temporal.',
      talkingPoints: [
        'MFCC saja sensitif terhadap penjajaran waktu (alignment) saat data terbatas (Singh & Zhuang, 2022).',
        'Delta (velocity) dan Delta-Delta (acceleration) merekam dinamika transisi bunyi konsonan ke vokal harakat.',
        'Ketiganya berukuran sama (13 koefisien x 121 frame), sehingga sangat cocok ditumpuk menjadi tensor (13, 121, 3) untuk masukan Conv2D.'
      ],
      evidenceRef: 'Bab II Subbab A.1.c & A.1.d'
    },
    {
      id: 'q-bab2-3',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Arsitektur Model',
      difficulty: 'Kritis',
      question: 'Sekarang ada model audio modern seperti Wav2Vec2 atau Whisper (Transformer). Mengapa penelitian ini tetap memakai CNN-MFCC?',
      shortAnswer:
        'Ada dua alasan utama: menjaga kendali eksperimen agar efek augmentasi bisa diisolasi pada dataset yang sama dengan riset sebelumnya, serta menjaga ukuran model sangat ringan (0,90 MB) untuk inferensi real-time < 1 detik di VPS.',
      talkingPoints: [
        'Variabel bebas penelitian ini adalah augmentasi data. Dengan memakai keluarga arsitektur CNN yang sudah mapan pada dataset Muqsith et al. (2025), perubahan performa murni terisolasi pada augmentasi.',
        'Model Transformer audio berukuran ratusan MB dan berat di CPU VPS tanpa GPU, berisiko melanggar target waktu respons < 1 detik.',
        'Dengan CNN-MFCC berformat TFLite (0,90 MB), waktu inferensi di server hanya ~4,6 ms.'
      ],
      evidenceRef: 'Bab II Subbab A.1.d & Bab IV Subbab A.2.d (Waktu Respons)'
    },
    {
      id: 'q-bab2-4',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Metrik Evaluasi',
      difficulty: 'Menengah',
      question: 'Dataset Anda kan seimbang (106 sampel per kelas). Kenapa tetap memakai Macro-Averaging untuk Precision, Recall, dan F1-Score?',
      shortAnswer:
        'Bukan untuk mengoreksi ketidakseimbangan data, melainkan karena micro-averaging pada multi-kelas redundan dengan overall accuracy, sedangkan macro-averaging memastikan setiap kelas dari 84 kelas ditimbang setara.',
      talkingPoints: [
        'Secara matematis, micro-averaged P/R/F1 pada klasifikasi multi-kelas single-label sama persis dengan accuracy (Farhadpour et al., 2024).',
        'Riset terdahulu (Muqsith et al., 2025) menunjukkan ketimpangan performa antarkelas meski jumlah sampelnya sama.',
        'Dengan macro-averaging plus laporan per kelas, performa kelas sulit seperti zha dan dzal tetap terlihat transparan.'
      ],
      evidenceRef: 'Bab II Subbab A.1.e (Akurasi dan Generalisasi Model)'
    },
    {
      id: 'q-bab2-5',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'SDLC',
      difficulty: 'Menengah',
      question: 'Mengapa pengembangan Tarteel Space menggunakan model Waterfall, bukan Agile atau Scrum yang populer di industri?',
      shortAnswer:
        'Karena seluruh kebutuhan fungsional dan teknologi inti sudah terdefinisi jelas sejak awal dan dikerjakan oleh satu pengembang dengan dokumentasi akademik yang terstruktur per tahap.',
      talkingPoints: [
        'Agile cocok untuk proyek yang kebutuhannya sering berubah dan melibatkan tim kolaboratif dengan sprint berulang (Alam et al., 2022).',
        'Pada penelitian ini, lingkup fitur sudah dipetakan dari wawancara awal dan fokus utamanya adalah mengintegrasikan model CNN-MFCC ke antarmuka web.',
        'Waterfall memberikan keluaran yang jelas dan dapat diperiksa pada tiap tahap (Requirement -> Design -> Implementation -> Testing -> Maintenance).'
      ],
      evidenceRef: 'Bab II Subbab A.2.b (Model Pengembangan Waterfall)'
    },
    {
      id: 'q-bab2-6',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Usability',
      difficulty: 'Dasar',
      question: 'Mengapa memilih kuesioner SUS dibanding instrumen usability lain seperti PSSUQ atau USE Questionnaire, dan apakah validitasnya terjamin?',
      shortAnswer:
        'SUS hanya terdiri dari 10 butir sehingga cepat diisi responden tanpa kelelahan, menghasilkan skor tunggal 0-100 yang mudah ditafsirkan dengan curved grading scale, dan versi bahasa Indonesianya telah teruji valid dan reliabel (alpha 0,841).',
      talkingPoints: [
        'PSSUQ memiliki 16 butir dan USE memiliki 30 butir; SUS lebih ringkas (10 butir) dengan reliabilitas tinggi (Moulaei et al., 2024; Lewis, 2018).',
        'Penelitian ini memakai adaptasi bahasa Indonesia oleh Sharfina & Santoso (2016) yang diuji pada 108 mahasiswa dengan Cronbach alpha 0,841.',
        'Penyesuaian kecil ("sistem ini" -> "sistem Tarteel Space") sudah divalidasi melalui expert judgment oleh dosen pembimbing tanpa revisi.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c.2 & Bab III Subbab E.2.c'
    },
    {
      id: 'q-bab2-7',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Pengujian',
      difficulty: 'Menengah',
      question: 'Kenapa pada Black-Box Testing Anda memilih Equivalence Partitioning (EP), bukan Boundary Value Analysis (BVA)?',
      shortAnswer:
        'Karena tujuan pengujian adalah memvalidasi seluruh kebutuhan fungsional secara efisien dengan mengelompokkan domain masukan ke kelas valid dan tidak valid tanpa perlu memecah batas tepi berlebihan.',
      talkingPoints: [
        'EP membagi domain masukan menjadi kelas ekuivalen sehingga satu kasus uji sudah mewakili satu kelas kesalahan (Pressman & Maxim, 2015).',
        'Batas masukan berentang seperti durasi rekaman (1-5 detik) sudah terwakili oleh kelas valid (1-5 detik) dan kelas tidak valid (< 1 detik).',
        'Dengan EP, seluruh 15 kebutuhan fungsional (pengguna dan admin) dapat tercakup rapi dalam 25 skenario positif dan negatif.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c.1 (Alpha Testing)'
    }
  ]
}
