import type { ChapterData } from '../../types/study'

export const bab4Data: ChapterData = {
  id: 'bab-4',
  number: '04',
  roman: 'BAB IV',
  slug: 'bab-4',
  shortTitle: 'Hasil & Pembahasan',
  title: 'Hasil Penelitian dan Pembahasan',
  subtitle: 'Eksperimen CNN-MFCC Skenario A vs B, analisis kelas lemah & makhraj, pengembangan Tarteel Space (FastAPI, LiteRT, Nuxt, MySQL, Coolify), pengujian Alpha/SUS/Latency, dan 5 keterbatasan.',
  readingMinutes: 14,
  coreObjective:
    'Menguasai seluruh angka hasil eksperimen dan pengujian sistem secara presisi, sekaligus siap menjawab pertanyaan kritis tentang mengapa akurasi naik moderat (+1,27%), mengapa test loss naik, mengapa zha & dzal tertukar, dan mengapa latency ponsel 532 ms lebih lambat dari laptop.',
  alignmentNote:
    'Bab 4 adalah jantung sidang: menjawab tuntas seluruh 7 Pertanyaan Penelitian dari Bab 2 serta mengungkap 5 keterbatasan penelitian secara jujur.',
  keyStats: [
    { label: 'Akurasi Uji Skenario B', value: '85,26%', note: '1.145 / 1.343 benar (+1,27% dari Skenario A 83,99%)' },
    { label: 'Macro F1-Score / Top-3', value: '85,08% / 97,54%', note: 'Naik +1,11% F1; Top-5 mencapai 99,11%' },
    { label: 'Skor SUS (30 Responden)', value: '80,92 (Nilai A)', note: '28/30 > 68; min 62,5; max 100,0; median 77,5' },
    { label: 'Median End-to-End / Inferensi', value: '240,25 ms / 4,61 ms', note: 'Laptop Wi-Fi (ponsel 5G: 772,00 ms / 4,63 ms)' }
  ],
  sections: [
    {
      id: 'bab4-preprocessing-aug',
      code: '4.A.1.a',
      title: 'Preprocessing, Split Partisipan, Augmentasi 6x, & MFCC',
      summary:
        '8.904 berkas WAV 16 kHz mono dibagi bersih tanpa irisan penutur, distandardisasi ke 1,2 detik, diekspansi 6x pada data latih Skenario B, lalu diekstraksi ke tensor (13, 121, 3).',
      points: [
        'Eksplorasi durasi data latih (6.216 file) setelah trim silence (top_db = 20): min 0,22 dtk, max 2,02 dtk, rata-rata 0,48 dtk, P95 0,86 dtk, P99 1,12 dtk. Panjang standar ditetapkan 1,2 detik (19.200 sampel) sehingga hanya 17 berkas (0,27%) terpotong (truncated); sisanya zero-padding dan normalisasi amplitudo [-1, 1].',
        'Split berbasis partisipan (GroupShuffleSplit, seed 42): Latih 6.216 berkas (37 partisipan, 74/kelas), Validasi 1.345 berkas (8 partisipan, ~16/kelas), Uji 1.343 berkas (8 partisipan, ~16/kelas). Irisan partisipan antarsubset = 0.',
        'Augmentasi Skenario B (hanya data latih): 4 salinan pitch shifting (-2, -1, +1, +2 semiton, 12 bin/oktaf) + 1 salinan Gaussian noise (SNR 20 dB, seed 42) = total 6x (6.216 -> 37.296 sampel).',
        'Parameter MFCC: pre-emphasis 0,97; Hamming window 320 sampel (20 ms); hop 160 sampel (10 ms); n_fft 512; n_mels 40; n_mfcc 13; delta_width 9 -> 3 kanal (MFCC, Delta, Delta-Delta) berbentuk (13, 121, 3).',
        'Normalisasi Z-score global dari data latih: Skenario A (mean -9,6694; std 63,9190), Skenario B (mean -9,2670; std 59,9556). Statistik Skenario B disimpan ke .npy untuk dipakai ulang saat inferensi web.'
      ]
    },
    {
      id: 'bab4-arsitektur-training',
      code: '4.A.1.b',
      title: 'Arsitektur CNN 2D (872.564 Parameter) & Dinamika Pelatihan',
      summary:
        'Kedua skenario memakai arsitektur CNN 2D dan hyperparameter identik di GPU NVIDIA Tesla T4 (Google Colab). Skenario B konvergen lebih stabil dan lebih cepat dalam jumlah epoch.',
      points: [
        'Arsitektur CNN: 4 blok konvolusi (kernel 3x3, padding same): Blok 1-3 masing-masing 2x Conv2D (32, 64, 128 filter) + BatchNorm + ReLU + MaxPool 2x2 + Dropout (0,25; 0,25; 0,30); Blok 4: 1x Conv2D (256 filter) + BatchNorm + ReLU + Dropout 0,30 tanpa MaxPool (peta fitur sudah 1x15x256). Dilanjutkan Global Average Pooling (256), Dense 512 (L2 1e-4, BN, ReLU, Dropout 0,50), Dense 256 (L2 1e-4, BN, ReLU, Dropout 0,40), dan Softmax 84 neuron.',
        'Total parameter: 872.564 (869.620 trainable, 2.944 non-trainable). Optimizer Adam (lr 0,001), batch size 64, max 100 epoch, EarlyStopping (patience 15, monitor val_accuracy), ReduceLROnPlateau (factor 0,5, patience 7).',
        'Skenario A (tanpa augmentasi): berhenti di epoch 74 (total 207 detik / 3 mnt 27 dtk), bobot terbaik epoch 59 (train acc 94,13%, val acc 83,64%, gap 10,49%). Val loss sempat melonjak ke 8,1677 pada epoch 2.',
        'Skenario B (dengan augmentasi 6x): berhenti di epoch 58 (total 594 detik / 9 mnt 54 dtk), bobot terbaik epoch 43 (train acc 96,64%, val acc 86,84%, gap 9,80%). Sudah menembus val acc > 80% sejak epoch 7 (Skenario A baru setelah epoch 30).',
        'Model terbaik diekspor ke 3 format: Keras (~10,6 MB), SavedModel, dan TFLite kuantisasi bawaan (~0,90 MB) untuk produksi.'
      ],
      tables: [
        {
          caption: 'Tabel 16. Perbandingan Kinerja Model Skenario A (Tanpa Augmentasi) vs Skenario B (Dengan Augmentasi)',
          headers: ['Metrik Evaluasi', 'Skenario A', 'Skenario B', 'Selisih'],
          rows: [
            ['Jumlah data latih', '6.216', '37.296', '6x'],
            ['Epoch terbaik / total', '59 / 74', '43 / 58', '-16 epoch'],
            ['Waktu komputasi total', '207 detik', '594 detik', '+387 detik'],
            ['Akurasi validasi', '83,64%', '86,84%', '+3,20%'],
            ['Generalization gap (Train - Val)', '10,49%', '9,80%', '-0,69% (menyempit)'],
            ['Akurasi uji (Test Accuracy)', '83,99% (1.128/1.343)', '85,26% (1.145/1.343)', '+1,27% (+17 sampel)'],
            ['Macro Precision', '85,24%', '86,28%', '+1,04%'],
            ['Macro Recall', '84,00%', '85,26%', '+1,26%'],
            ['Macro F1-Score', '83,97%', '85,08%', '+1,11%'],
            ['Top-3 Accuracy', '97,10%', '97,54%', '+0,44%'],
            ['Top-5 Accuracy', '99,40%', '99,11%', '-0,29%'],
            ['Test Loss', '0,6391', '0,7504', '+0,1113']
          ]
        }
      ],
      callout: {
        kind: 'warning',
        title: 'Kenapa Test Loss Skenario B Lebih Tinggi (0,7504 vs 0,6391) Padahal Akurasinya Naik?',
        body: 'Karena variasi data latih yang lebih besar menghasilkan distribusi probabilitas Softmax yang lebih tajam (confident). Akibatnya, saat prediksi benar akurasinya naik, tetapi pada sisa sampel yang masih salah tebak, penalti cross-entropy-nya menjadi lebih besar.'
      }
    },
    {
      id: 'bab4-analisis-kelas',
      code: '4.A.1.b (4-5)',
      title: 'Analisis 84 Kelas, 15 Kelas Terlemah, & Pola Kesalahan Makhraj',
      summary:
        'Augmentasi meningkatkan F1 pada 44 dari 84 kelas dan menambah kelas dengan recall 100% dari 17 menjadi 25 kelas, namun pasangan huruf bermakhraj dekat (terutama zha dan dzal) masih mendominasi kesalahan.',
      points: [
        'Perubahan 84 kelas: F1-score meningkat pada 44 kelas (52,38%), tetap pada 9 kelas, dan menurun pada 31 kelas. Jumlah kelas dengan recall < 70% berkurang dari 16 menjadi 14 kelas.',
        'Pada 15 kelas dengan recall terendah Skenario A: rata-rata recall naik dari 60,42% -> 65,42% (+5,00%) dan rata-rata F1 naik dari 64,43% -> 68,73% (+4,30%). Lonjakan terbesar (+18,75% recall) terjadi pada dal_kasroh, nun_kasroh, dal_fathah, dan dad_dommah.',
        'Penurunan mencolok pada 15 kelas terlemah: dzal_dommah turun dari recall 62,50% menjadi 31,25% (F1 57,14% -> 40,00%).',
        'Pola kesalahan utama: Seluruh pasangan kesalahan terbanyak memiliki HARAKAT YANG SAMA (model sudah sangat akurat mengenali vokal a/i/u; sisa kesalahan murni berasal dari kemiripan konsonan).',
        'Pasangan tersulit: zha dan dzal (keluar dari ujung lidah & ujung gigi seri atas, hanya dibedakan sifat tafkhim/tebal pada zha). Sebaliknya, kekeliruan nun_kasroh -> mim_kasroh (sesama ghunnah) berhasil keluar dari 5 besar setelah augmentasi.'
      ],
      tables: [
        {
          caption: 'Tabel 19. Lima Pasangan Kesalahan Klasifikasi Terbanyak (Confusion Matrix)',
          headers: ['Peringkat', 'Skenario A (Aktual -> Prediksi)', 'Jumlah', 'Skenario B (Aktual -> Prediksi)', 'Jumlah'],
          rows: [
            ['1', 'zah_kasroh -> dzal_kasroh', '7 (43,8%)', 'zah_kasroh -> dzal_kasroh', '7 (43,8%)'],
            ['2', 'dzal_dommah -> zah_dommah', '6 (37,5%)', 'dzal_dommah -> zah_dommah', '5 (31,2%)'],
            ['3', 'zah_dommah -> dzal_dommah', '6 (37,5%)', 'ba_kasroh -> dad_kasroh', '4 (25,0%)'],
            ['4', 'nun_kasroh -> mim_kasroh', '5 (31,2%)', 'dal_dommah -> dad_dommah', '4 (25,0%)'],
            ['5', 'waw_dommah -> ghaiin_dommah', '5 (31,2%)', 'zah_dommah -> dzal_dommah', '4 (25,0%)']
          ]
        }
      ]
    },
    {
      id: 'bab4-sistem-tarteel',
      code: '4.A.2.a - c',
      title: 'Pengembangan Sistem Tarteel Space (Requirement, Design, Implementation)',
      summary:
        'Tarteel Space dibangun dengan arsitektur client-server 4 lapisan, 7 tabel MySQL, FastAPI + LiteRT, Nuxt + Tailwind, serta di-deploy ke VPS via Docker, Coolify, dan Cloudflare.',
      points: [
        'Requirement Analysis (wawancara Kampus Tahfizh): 2 peran pengguna (Santri & Admin), 15 kebutuhan fungsional (10 santri + 5 admin), 5 kebutuhan nonfungsional (latency < 1 dtk, aksesibilitas web, usability, privasi persetujuan donasi audio, keamanan autentikasi + rate limiting).',
        'Arsitektur 4 Lapisan: (1) Client Tier (Nuxt + Tailwind, Web Audio API + AnalyserNode waveform + WAV 16-bit mono); (2) Network Tier (HTTPS REST JSON via Cloudflare DNS, SSL/TLS, Proxy IP masking & mitigasi DDoS); (3) Server Tier (VPS Docker + Coolify, FastAPI JWT/OAuth2 + layanan inferensi LiteRT); (4) Data Tier (MySQL db_tarteel_space utf8mb4 WIB + connection pool 5 koneksi, Cloudinary audio/avatar, Gmail SMTP, Google/GitHub OAuth).',
        'Basis data (7 tabel relasional): users, password_reset_tokens (token 15 menit), sessions, hijaiyah_letters, evaluations, user_feedbacks, dan dataset_pool (1:1 dari evaluations tervalidasi admin untuk pelatihan ulang).',
        'Pipeline evaluasi di FastAPI (POST /evaluate/{letter_id}): model TFLite dimuat sekali saat startup (reload_and_warmup_model), dukung WebM/MP4/OGG/WAV, noise gate (peak/RMS), trim silence (aktif min 0,25 dtk), VAD, spectral flatness, ekstraksi MFCC, inferensi temperature 1,0. Kategori skor: <40% & top <40% = Tidak Dikenali (0%); <40% tapi top >=40% atau 40-59% = Perlu Latihan; 60-79% = Cukup Baik; >=80% = Sangat Baik. Unggah ke Cloudinary dijalankan di BackgroundTasks agar tidak menambah latency.',
        'Frontend Nuxt: aktifkan noise suppression, echo cancellation, auto gain control; validasi durasi 1-5 dtk + VAD klien (tolak jika peak < 0,06 atau RMS < 0,008); normalisasi selektif (0,08 <= peak < 0,85); kirim metrik latency asinkron ke /evaluate/metrics.'
      ]
    },
    {
      id: 'bab4-pengujian-sistem',
      code: '4.A.2.d - e',
      title: 'Hasil Pengujian Sistem (Alpha 100%, SUS 80,92, Latency < 1 Detik) & Maintenance',
      summary:
        'Seluruh target kualitas fungsional, usability, dan waktu respons tercapai pada lingkungan produksi https://tarteelspace.web.id.',
      points: [
        'Alpha Testing (Black-Box EP): 25 dari 25 skenario (K-01 s.d. K-25) berstatus Sesuai di Laptop (Windows 11, Chrome) maupun Ponsel (iPhone 13, iOS 26.2, Safari). Nilai X = 1,00 (100%, Sangat Baik).',
        'Usability Testing (SUS, 30 responden santri/alumni YPIA Academy): total skor 2.427,5 -> rata-rata 80,92 (rentang 80,8-84,0 = Nilai A, setara persentil 90-95). Sebanyak 28/30 responden (93,3%) memberi skor > 68; min 62,5; max 100,0; median 77,5; std 10,41.',
        'Pengukuran Waktu Respons (6 Nov 2026, 60 percobaan di produksi): Laptop Wi-Fi median 240,25 ms (inferensi 4,61 ms); Ponsel 5G XL median 772,00 ms (inferensi 4,63 ms). 100% percobaan (60/60) selesai < 1.000 ms. Selisih ~532 ms pada ponsel disebabkan overhead jaringan seluler, bukan model (inferensi < 2% dari total waktu). Satu lonjakan inferensi 90,30 ms di percobaan 1 laptop adalah efek cold start.',
        'Maintenance: pemantauan Runtime Logs & CPU/RAM di Coolify, auto-deploy via GitHub, serta pengelolaan huruf, audio ustadz, feedback, dan dataset_pool melalui panel admin.'
      ],
      tables: [
        {
          caption: 'Tabel 38. Ringkasan Waktu Respons End-to-End dan Inferensi Model (milidetik)',
          headers: ['Ukuran Statistik', 'Laptop + Wi-Fi (End-to-End)', 'Laptop + Wi-Fi (Inferensi)', 'Ponsel + 5G (End-to-End)', 'Ponsel + 5G (Inferensi)'],
          rows: [
            ['Jumlah percobaan', '30', '30', '30', '30'],
            ['Median (Kriteria Utama)', '240,25 ms', '4,61 ms', '772,00 ms', '4,63 ms'],
            ['Rata-rata', '298,55 ms', '7,51 ms', '715,97 ms', '5,21 ms'],
            ['Simpangan baku', '158,76 ms', '15,64 ms', '129,49 ms', '1,93 ms'],
            ['Persentil ke-95', '574,67 ms', '5,14 ms', '860,95 ms', '7,04 ms'],
            ['Minimum', '167,10 ms', '4,55 ms', '549,00 ms', '4,35 ms'],
            ['Maksimum', '887,20 ms', '90,30 ms', '900,00 ms', '14,68 ms'],
            ['Percobaan < 1 detik', '30 (100%)', '-', '30 (100%)', '-']
          ]
        }
      ]
    },
    {
      id: 'bab4-keterbatasan',
      code: '4.C',
      title: 'Lima Keterbatasan Penelitian (Wajib Jujur & Siap Jawab)',
      summary:
        'Mengakui keterbatasan secara ilmiah justru memperkuat kredibilitas peneliti saat sidang, terutama terkait gap antara data uji dataset dan kondisi rekaman pengguna nyata.',
      points: [
        '1. Model hanya dilatih dan diuji memakai satu dataset sekunder (Muqsith et al., 2025, 53 partisipan laki-laki dewasa) sehingga variasi karakter suara masih terbatas.',
        '2. Akurasi model baru diukur pada data uji dataset tersebut, belum diukur secara kuantitatif pada rekaman pengguna nyata maupun divalidasi langsung oleh pengajar Al-Quran. (Dalam uji SUS, beberapa responden sempat melaporkan hasil evaluasi berbeda dari ucapannya, misalnya banyak huruf terdeteksi sebagai ain karena perbedaan mikrofon/lingkungan dan sifat closed-set Softmax 84 kelas).',
        '3. Cakupan evaluasi masih terbatas pada huruf tunggal dengan 3 harakat dasar.',
        '4. Teknik augmentasi baru mencakup 2 metode (pitch shifting dan Gaussian noise).',
        '5. Alpha testing dan pengukuran waktu respons baru dilakukan pada 1 laptop dan 1 ponsel.'
      ],
      callout: {
        kind: 'warning',
        title: 'Antisipasi Pertanyaan Terberat di Sidang: Domain Shift di Penggunaan Nyata',
        body: 'Jika penguji menyoroti laporan responden SUS yang menyebut huruf sering terdeteksi sebagai ain, akui secara terbuka bahwa itu adalah temuan nyata (domain shift antara rekaman studio dataset laki-laki dewasa vs mikrofon/lingkungan pengguna nyata) dan jelaskan bahwa Tarteel Space sudah menyiapkan fitur Pelaporan Evaluasi + Dataset Pool agar rekaman nyata tervalidasi bisa dipakai melatih ulang model di masa depan.'
      }
    }
  ],
  questions: [
    {
      id: 'q-bab4-1',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Kinerja Model',
      difficulty: 'Kritis',
      question: 'Kenaikan akurasi uji dari Skenario A ke Skenario B hanya +1,27% (83,99% ke 85,26%), padahal data latih digandakan 6 kali lipat dan waktu training hampir 3 kali lebih lama. Apakah augmentasi ini benar-benar efektif?',
      shortAnswer:
        'Efektif secara moderat dan konsisten di seluruh metrik utama, bukan hanya akurasi uji: akurasi validasi naik +3,20%, generalization gap menyempit (10,49% -> 9,80%), konvergensi jauh lebih stabil sejak epoch 7, dan rata-rata recall 15 kelas terlemah naik +5,00%.',
      talkingPoints: [
        'Pada data uji 1.343 sampel (~16 sampel/kelas), +1,27% berarti tambahan 17 sampel benar pada penutur yang belum pernah dilihat, diiringi kenaikan macro precision (+1,04%), macro recall (+1,26%), dan macro F1 (+1,11%).',
        'Dampak terbesar terlihat pada stabilitas pelatihan: Skenario A mengalami lonjakan val_loss ke 8,1677 di epoch 2 dan baru menembus 80% di atas epoch 30, sedangkan Skenario B stabil menembus 80% sejak epoch 7.',
        'Jumlah kelas dengan recall sempurna (100%) melonjak dari 17 menjadi 25 kelas. Di naskah pun peningkatan ini dibaca secara objektif sebagai perbaikan moderat, bukan lonjakan besar.'
      ],
      evidenceRef: 'Bab IV Subbab A.1.b (Tabel 16) & Subbab B.2'
    },
    {
      id: 'q-bab4-2',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Kinerja Model',
      difficulty: 'Kritis',
      question: 'Kenapa nilai Test Loss Skenario B (0,7504) justru lebih tinggi dari Skenario A (0,6391) padahal akurasi Skenario B lebih bagus?',
      shortAnswer:
        'Karena pelatihan dengan data augmentasi 6x membuat distribusi probabilitas Softmax model menjadi lebih tajam (lebih yakin). Ketika prediksi benar skornya naik, tetapi ketika masih terjadi misklasifikasi pada kelas sulit, penalti log-loss cross-entropy menjadi lebih besar.',
      talkingPoints: [
        'Cross-entropy loss sangat sensitif terhadap kesalahan dengan confidence tinggi (overconfident wrong prediction).',
        'Hal ini selaras dengan Top-5 accuracy yang sedikit turun (-0,29%, tetap >99%) sementara akurasi Top-1 (+1,27%) dan Top-3 (+0,44%) meningkat.',
        'Karena keputusan evaluasi di aplikasi berdasar pada ketepatan kelas target dan Top-3, Skenario B tetap lebih unggul untuk produksi.'
      ],
      evidenceRef: 'Bab IV Subbab A.1.b.3 & Subbab B.2'
    },
    {
      id: 'q-bab4-3',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Generalization Gap',
      difficulty: 'Kritis',
      question: 'Generalization gap Skenario B masih 9,80% (train 96,64% vs val 86,84%). Berarti model masih overfitting?',
      shortAnswer:
        'Masih terdapat sisa overfitting moderat karena keragaman penutur asli tetap terbatas pada 37 partisipan di data latih. Augmentasi mampu mempersempit gap dari 10,49% ke 9,80%, tetapi tidak bisa sepenuhnya menggantikan keragaman suara penutur baru yang sesungguhnya.',
      talkingPoints: [
        'Split dilakukan ketat berbasis partisipan (unseen speakers), sehingga gap ~9-10% pada 84 kelas dengan 37 penutur latih adalah indikasi tantangan variasi akustik antarpenutur.',
        'Regularisasi sudah diterapkan berlapis: BatchNorm, Dropout (0,25 hingga 0,50), L2 (1e-4), Global Average Pooling, EarlyStopping, dan ReduceLROnPlateau.',
        'Solusi jangka panjangnya adalah menambah rekaman penutur baru yang beragam, yang sudah difasilitasi melalui fitur Dataset Pool pada Tarteel Space.'
      ],
      evidenceRef: 'Bab IV Subbab B.2 & Bab V Subbab B.1'
    },
    {
      id: 'q-bab4-4',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Analisis Kesalahan',
      difficulty: 'Menengah',
      question: 'Mengapa huruf zha dan dzal masih menjadi pasangan kesalahan tertinggi bahkan setelah augmentasi, dan kenapa dzal_dommah justru turun recall-nya?',
      shortAnswer:
        'Karena zha dan dzal memiliki titik makhraj yang sama persis (ujung lidah bertemu ujung gigi seri atas) dan hanya dibedakan oleh sifat tafkhim (tebal) pada zha. Pitch shifting tidak menambah variasi artikulasi ketebalan lidah tersebut.',
      talkingPoints: [
        'Seluruh 5 pasangan kesalahan terbanyak memiliki harakat yang identik (vokal sudah dikenali baik oleh model; masalah murni di kemiripan konsonan).',
        'Pada kelas kecil (~16 sampel uji per kelas), perubahan 3-5 sampel saja sudah menggeser recall hingga 18-31%. Pada dzal_dommah, pergeseran pitch bisa membuat karakteristik spektralnya lebih dekat ke zah_dommah.',
        'Sebaliknya, pasangan nun_kasroh dan mim_kasroh (sesama ghunnah) berhasil keluar dari 5 besar kesalahan setelah augmentasi.'
      ],
      evidenceRef: 'Bab IV Subbab A.1.b.4-5 (Tabel 18 & 19) & Subbab B.3'
    },
    {
      id: 'q-bab4-5',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Domain Shift',
      difficulty: 'Kritis',
      question: 'Di Bab 4 Anda jujur menyebut sebagian responden SUS merasa hasil evaluasi meleset (banyak terdeteksi sebagai ain). Lalu apa artinya akurasi 85,26% tersebut?',
      shortAnswer:
        'Akurasi 85,26% membuktikan performa model pada data uji yang setipe dengan dataset pelatihan (rekaman terkontrol 53 santri laki-laki), sekaligus menunjukkan adanya domain shift saat berhadapan dengan mikrofon, bising ruangan, dan karakter suara (termasuk perempuan/beragam usia) di dunia nyata.',
      talkingPoints: [
        'Model Softmax 84 kelas bersifat closed-set: ia selalu memilih satu dari 84 kelas meskipun inputnya bising atau tidak sempurna.',
        'Untuk meminimalkan false trigger, backend dan frontend sudah menambahkan lapisan penyaring (VAD, noise gate, spectral flatness, dan kategori Tidak Dikenali jika skor < 40%).',
        'Temuan ini justru menjadi dasar fitur Dataset Pool dan saran penelitian berikutnya agar model dilatih ulang dan divalidasi dengan rekaman pengguna nyata oleh pengajar Al-Quran.'
      ],
      evidenceRef: 'Bab IV Subbab B.3 & Subbab C (Keterbatasan poin 2)'
    },
    {
      id: 'q-bab4-6',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Arsitektur CNN',
      difficulty: 'Menengah',
      question: 'Kenapa Blok Konvolusi ke-4 tidak memakai Max Pooling, dan kenapa memakai Global Average Pooling sebelum Dense?',
      shortAnswer:
        'Karena setelah 3 kali Max Pooling 2x2 dari input 13x121, dimensi spasial peta fitur sudah menyusut menjadi 1x15x256 sehingga tinggi dimensi (1) tidak bisa di-pool lagi; Global Average Pooling dipilih untuk meringkas peta fitur menjadi vektor 256 secara efisien tanpa ledakan parameter seperti Flatten.',
      talkingPoints: [
        'Dimensi tinggi 13 -> MaxPool1 (6) -> MaxPool2 (3) -> MaxPool3 (1). Jika diberi MaxPool 2x2 lagi di Blok 4, dimensinya tidak mencukupi.',
        'Dibanding Flatten (1 x 15 x 256 = 3.840 fitur ke Dense 512 = ~1,96 juta parameter hanya di satu lapisan), Global Average Pooling langsung merangkumnya ke 256 fitur sehingga total seluruh model tetap ramping (872.564 parameter) dan tahan overfitting.'
      ],
      evidenceRef: 'Bab IV Subbab A.1.b.1'
    },
    {
      id: 'q-bab4-7',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Waktu Respons',
      difficulty: 'Menengah',
      question: 'Kenapa median waktu respons di ponsel (772 ms) jauh lebih lambat dibanding laptop (240 ms), padahal waktu inferensi modelnya hampir sama (4,6 ms)?',
      shortAnswer:
        'Karena selisih ~532 ms tersebut berasal dari overhead jaringan data seluler saat mengunggah file audio dan menerima respons, bukan dari komputasi model di server.',
      talkingPoints: [
        'Waktu inferensi TFLite (0,90 MB) di server sangat stabil di ~4,6 ms pada kedua perangkat (< 2% dari total waktu end-to-end).',
        'Pengunggahan audio permanen ke Cloudinary sudah dipindah ke BackgroundTasks FastAPI agar tidak menahan respons ke pengguna.',
        'Percobaan pertama laptop sempat mencatat inferensi 90,30 ms akibat efek cold start saat server baru aktif kembali.'
      ],
      evidenceRef: 'Bab IV Subbab A.2.d.4 (Tabel 38) & Subbab B.7'
    },
    {
      id: 'q-bab4-8',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Teknis Sistem',
      difficulty: 'Menengah',
      question: 'Kenapa arsitektur web memakai Cloudflare Proxy dan HTTPS, serta kenapa Dockerfile harus memasang ffmpeg dan libsndfile1?',
      shortAnswer:
        'HTTPS adalah syarat wajib Secure Context agar browser (terutama iOS Safari & Android Chrome) mengizinkan akses mikrofon (getUserMedia), sementara Cloudflare memberi SSL, IP masking, dan mitigasi DDoS. Di sisi server, ffmpeg dan libsndfile1 dibutuhkan Librosa/PyAV untuk mendekode beragam format audio lintas browser (WebM, MP4, OGG, WAV).',
      talkingPoints: [
        'Tanpa HTTPS, fitur rekam mikrofon akan diblokir otomatis oleh peramban modern.',
        'Parameter --proxy-headers dan --forwarded-allow-ips pada Uvicorn diperlukan agar SlowAPI rate limiter membaca IP asli pengguna di balik reverse proxy Cloudflare dan Coolify.',
        'Pengaturan tzdata Asia/Jakarta dan SET time_zone +07:00 di MySQL menjaga sinkronisasi waktu riwayat latihan ke WIB.'
      ],
      evidenceRef: 'Bab IV Subbab A.2.c.4 (Deployment)'
    },
    {
      id: 'q-bab4-9',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Usability SUS',
      difficulty: 'Dasar',
      question: 'Skor SUS Anda 80,92 (Nilai A), tapi ada responden dengan skor 62,5 (R8) dan 67,5 (R3). Bagaimana Anda menjelaskannya?',
      shortAnswer:
        'Wajar terjadi variasi persepsi di antara 30 responden; 28 dari 30 responden (93,3%) memberi skor di atas ambang 68, median berada di 77,5, dan skor terendah 62,5 masih jauh di atas kategori gagal (F).',
      talkingPoints: [
        'Rata-rata SUS 80,92 berada di persentil 90-95 (Nilai A) pada Sauro-Lewis curved grading scale, melampaui rata-rata situs web publik (67,0) dan aplikasi seluler populer (77,7) menurut Lewis (2018).',
        'Variasi kecil (simpangan baku 10,41) juga dipengaruhi pengalaman awal pengguna yang belum terbiasa atau ketidakcocokan prediksi pada perangkat tertentu.'
      ],
      evidenceRef: 'Bab IV Subbab A.2.d.3 (Tabel 37) & Subbab B.6'
    },
    {
      id: 'q-bab4-10',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Preprocessing Audio',
      difficulty: 'Dasar',
      question: 'Dari mana angka panjang audio standar 1,2 detik (19.200 sampel) diperoleh?',
      shortAnswer:
        'Ditetapkan berdasarkan statistik persentil ke-99 durasi data latih setelah trim silence (1,12 detik), sehingga 99,73% audio latih utuh tanpa terpotong (hanya 17 dari 6.216 berkas yang di-truncate).',
      talkingPoints: [
        'Analisis durasi hanya dilakukan pada subset latih (6.216 berkas) untuk mencegah data snooping.',
        'Pada sample rate 16.000 Hz, 1,2 detik tepat bernilai 19.200 sampel, yang dengan window 320 dan hop 160 menghasilkan tepat 121 frame waktu MFCC.'
      ],
      evidenceRef: 'Bab IV Subbab A.1.a.1 (Tabel 8)'
    },
    {
      id: 'q-bab4-11',
      chapterId: 'bab-4',
      chapterLabel: 'Bab 4',
      category: 'Keterbatasan Penelitian',
      difficulty: 'Kritis',
      question: 'Di Bab IV Subbab C Anda menuliskan 5 poin Keterbatasan Penelitian. Jelaskan alasan metodologis mengapa masing-masing dari 5 keterbatasan tersebut terjadi!',
      shortAnswer:
        'Sesuai Panduan Skripsi UNY 2023, kelima keterbatasan tersebut adalah konsekuensi metodologis dari kontrol eksperimen dan fokus ruang lingkup penelitian (bukan sekadar alasan waktu atau biaya), sekaligus menjadi pijakan langsung bagi Bab V Saran.',
      talkingPoints: [
        'Alasan Poin 1 (Hanya memakai 1 dataset: Muqsith et al., 2025, 53 partisipan): dataset publik 84 kelas huruf hijaiyah yang sudah terseleksi ketepatan makhraj-nya masih sangat terbatas, dan memakai dataset yang sama diperlukan sebagai kontrol eksperimen agar penelitian ini langsung menindaklanjuti rekomendasi augmentasi dari Muqsith et al. (2025).',
        'Alasan Poin 2 (Akurasi belum diuji pada rekaman pengguna nyata & belum divalidasi pengajar Al-Quran): menghitung akurasi kuantitatif pada rekaman nyata membutuhkan pelabelan ulang (ground truth) satu per satu oleh pengajar tahsin bersanad, yang merupakan protokol eksperimen terpisah di luar uji usability SUS. Sebagai jembatan ke depan, sistem sudah menyediakan fitur Pelaporan Evaluasi dan Dataset Pool.',
        'Alasan Poin 3 (Cakupan terbatas pada huruf tunggal 3 harakat dasar): ketepatan makhraj huruf tunggal adalah fondasi paling awal ilmu tajwid sebelum kaidah kompleks (mad, idgham, ikhfa), sekaligus menjaga kompleksitas 84 kelas tetap terukur dan sesuai temuan survei Kemenag (2023) bahwa persoalan literasi muncul sejak level huruf (61,51%).',
        'Alasan Poin 4 (Augmentasi hanya 2 metode: Pitch Shift & Gaussian Noise): dipilih secara selektif pada dua transformasi gelombang mentah yang sah secara tajwid (tidak merusak durasi mad/qashr seperti time stretching) dan langsung menjawab dua masalah inti (variasi 53 penutur & mikrofon web) agar efek augmentasi terisolasi bersih antara Skenario A dan B.',
        'Alasan Poin 5 (Alpha testing & waktu respons hanya pada 1 laptop dan 1 ponsel): uji internal difokuskan pada dua skenario perangkat-jaringan yang paling kontras secara terkontrol (laptop Wi-Fi vs ponsel data seluler, total 60 percobaan) agar pengukuran stabil dan repeatable; sementara variasi perangkat pengguna nyata tetap terwakili secara tidak langsung saat 30 responden mencoba web secara daring di uji SUS.'
      ],
      evidenceRef: 'Bab IV Subbab C (Keterbatasan Penelitian, hal. 142) & Panduan Skripsi UNY 2023',
      trapNote: 'Ingat aturan Panduan Skripsi UNY 2023: jangan pernah menjawab alasan keterbatasan dengan "karena waktu/biaya/tenaga saya terbatas". Selalu jelaskan dari sisi metodologi, kontrol variabel eksperimen, kebutuhan validasi ground truth, dan batas ruang lingkup.'
    }
  ]
}
