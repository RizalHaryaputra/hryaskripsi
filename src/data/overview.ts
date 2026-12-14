import type { AlignmentRow, KeyMetric } from '../types/study'

export const thesisMeta = {
  title:
    'Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk Evaluasi Pelafalan Huruf Hijaiyah Berbasis Website',
  englishTitle:
    'Development of a CNN-MFCC Model with Data Augmentation for Website-Based Hijaiyah Letter Pronunciation Evaluation',
  author: 'Rizal Haryaputra',
  nim: '23051130013',
  program: 'Teknologi Informasi',
  department: 'Departemen Pendidikan Teknik Elektronika dan Informatika',
  faculty: 'Fakultas Teknik, Universitas Negeri Yogyakarta',
  year: '2026',
  advisor: 'Handaru Jati, S.T., M.M., M.T., Ph.D.',
  coordinator: 'Nurkhamid, S.Si., M.Kom., Ph.D.',
  systemName: 'Tarteel Space',
  productionUrl: 'https://tarteelspace.web.id',
  location: "Ma'had Kampus Tahfizh YPIA Academy, Pogung Kidul, Sleman, DIY",
  period: 'September hingga Desember 2026'
}

export const cheatSheetMetrics: KeyMetric[] = [
  {
    id: 'metric-acc',
    label: 'Akurasi Uji Model (Skenario B)',
    value: '85,26%',
    detail: 'Naik +1,27% dari Skenario A (83,99%), setara tambahan 17 sampel benar dari 1.343 data uji.',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4',
    highlight: true
  },
  {
    id: 'metric-gap',
    label: 'Generalization Gap',
    value: '9,80%',
    detail: 'Menyempit dari 10,49% pada Skenario A (train 94,13% vs val 83,64%) menjadi 9,80% (train 96,64% vs val 86,84%).',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4'
  },
  {
    id: 'metric-dataset',
    label: 'Dataset & Kelas',
    value: '8.904 audio / 84 kelas',
    detail: '53 partisipan (Muqsith et al., 2025), seimbang 106 sampel/kelas, split berbasis partisipan 37:8:8.',
    chapterSlug: 'bab-3',
    chapterLabel: 'Bab 3'
  },
  {
    id: 'metric-aug',
    label: 'Ekspansi Data Latih',
    value: '6.216 -> 37.296 (6x)',
    detail: '4 salinan pitch shifting (-2, -1, +1, +2 semiton) + 1 salinan Gaussian noise (SNR 20 dB) hanya pada data latih.',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4'
  },
  {
    id: 'metric-sus',
    label: 'Skor Usability (SUS)',
    value: '80,92 (Nilai A)',
    detail: '30 responden santri & alumni YPIA Academy; 28/30 (93,3%) di atas batas 68 (Sauro-Lewis curved grading scale).',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4',
    highlight: true
  },
  {
    id: 'metric-latency',
    label: 'Median Waktu Respons',
    value: '240,25 ms / 772,00 ms',
    detail: 'Laptop Wi-Fi 240,25 ms dan Ponsel 5G 772,00 ms; 60/60 percobaan di bawah 1 detik (Nielsen, 1993). Inferensi TFLite ~4,6 ms.',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4'
  },
  {
    id: 'metric-alpha',
    label: 'Kelengkapan Fungsi (Alpha)',
    value: '100% (25/25)',
    detail: 'Seluruh 25 skenario black-box testing (equivalence partitioning) berstatus Sesuai di laptop dan ponsel.',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4'
  },
  {
    id: 'metric-model',
    label: 'Ukuran Model & Parameter',
    value: '0,90 MB / 872.564 param',
    detail: 'Model CNN 2D 4 blok konvolusi diekspor ke TFLite 0,90 MB (dari Keras 10,6 MB) untuk inferensi ringan di FastAPI.',
    chapterSlug: 'bab-4',
    chapterLabel: 'Bab 4'
  }
]

export const thesisAlignment: AlignmentRow[] = [
  {
    rumusan: 'RM 1: Mengatasi keterbatasan akurasi & generalisasi model 84 kelas melalui augmentasi data (pitch-shift & Gaussian noise).',
    pertanyaan: 'PP 1, PP 2, PP 3: Pengembangan CNN-MFCC (Delta & Delta-Delta), pengaruh augmentasi A vs B, serta performa per kelas & pola kesalahan.',
    metode: 'Eksperimen komparatif 2 skenario pada dataset 8.904 audio dengan participant-based split 70:15:15, MFCC (13x121x3), CNN 4 blok, evaluasi confusion matrix 84x84.',
    hasil: 'Akurasi uji naik 83,99% -> 85,26%, macro F1 naik 83,97% -> 85,08%, generalization gap turun 10,49% -> 9,80%, Top-3 97,54%. Zha dan dzal masih paling sering tertukar.',
    simpulan: 'Simpulan 1: Augmentasi meningkatkan akurasi dan generalisasi secara moderat sehingga Skenario B dipilih sebagai model terbaik.',
    chapterSlug: 'bab-4'
  },
  {
    rumusan: 'RM 2: Mengatasi keterbatasan aksesibilitas platform evaluasi agar responsif (< 1 detik), usability memadai, dan publik lintas perangkat.',
    pertanyaan: 'PP 4, PP 5, PP 6, PP 7: Pengembangan web Waterfall, kualitas alpha testing, skor SUS, dan waktu respons terhadap ambang Nielsen (1993).',
    metode: 'SDLC Waterfall 5 tahap (FastAPI + LiteRT + Nuxt + Tailwind + MySQL + Docker/Coolify + Cloudflare), alpha testing 25 skenario, SUS 30 responden, benchmark 60 percobaan.',
    hasil: 'Sistem publik di tarteelspace.web.id, alpha testing 100% (25/25 laptop & ponsel), SUS 80,92 (Nilai A), median latency 240,25 ms (laptop) dan 772,00 ms (ponsel).',
    simpulan: 'Simpulan 2: Platform Tarteel Space memenuhi kriteria fungsionalitas, usability, dan waktu respons < 1 detik lintas perangkat tanpa instalasi.',
    chapterSlug: 'bab-5'
  }
]

export const phaseRoadmap = [
  {
    phase: 'Fase 1 (Aktif)',
    title: 'Penguasaan Naskah Skripsi Bab 1 hingga Bab 5',
    status: 'Selesai dibangun',
    items: [
      'Ringkasan sidang, angka keramat, dan benang merah penelitian',
      'Halaman khusus Bab 1, Bab 2, Bab 3, Bab 4, dan Bab 5 dengan tabel & justifikasi',
      'Pertanyaan & pembahasan penguji di setiap bab + halaman Bank Soal & Simulasi ber-timer'
    ]
  },
  {
    phase: 'Fase 2 (Lengkap)',
    title: 'Bedah Kode Program (Model, Backend, & Frontend)',
    status: 'Selesai dibangun',
    items: [
      'Model AI (model_final): /kode/model (kode asli 3 notebook, 7 grafik, explorer 84 kelas, 9 soal)',
      'Backend (tarteel-space-api): /kode/backend (FastAPI, VAD 3 lapis, LiteRT, MySQL pool, Dockerfile, 6 soal)',
      'Frontend (tarteel-space-frontend): /kode/frontend (Nuxt 4, Web Audio API iOS/Android, WAV encoder, SSR cookie, 6 soal)'
    ]
  }
]
