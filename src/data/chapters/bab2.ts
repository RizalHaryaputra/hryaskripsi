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
      title: 'Augmentasi Data Audio (Gelombang Mentah vs Matriks Fitur 2D)',
      summary:
        'Augmentasi audio dapat dilakukan pada dua level: gelombang mentah (sebelum ekstraksi fitur) atau matriks fitur 2D (setelah menjadi spektrogram/MFCC). Penelitian ini memilih gelombang mentah dengan pitch shifting dan Gaussian noise agar realistis secara akustik, konsisten dengan 3 kanal MFCC/Delta/Delta-Delta, dan aman menurut kaidah tajwid.',
      points: [
        'Dua level augmentasi audio (Abayomi-Alli et al., 2022): (1) Tingkat sinyal gelombang mentah (raw waveform), seperti pitch shift, penambahan derau, time shift, VTLP, speed augmentation, dan reverberation; (2) Tingkat matriks fitur 2D (spektrogram/MFCC), seperti frequency/time masking (SpecAugment), random erasing, dan scaling.',
        'Alasan memilih gelombang mentah dibanding matriks fitur 2D: (a) Langsung menyimulasikan kondisi fisik nyata pengguna web, yaitu variasi karakter vokal penutur (usia/gender dari 53 partisipan) dan variasi mikrofon/kebisingan ruangan; (b) Menjaga konsistensi matematis antara kanal MFCC, Delta, dan Delta-Delta karena transformasi diproses alami melewati seluruh 7 tahap ekstraksi; (c) Risiko masking pada matriks 2D dapat memotong segmen konsonan makhraj yang sangat singkat pada huruf tunggal; (d) Hasil gelombang mentah bisa diputar ulang untuk diverifikasi secara akustik bahwa identitas huruf tidak rusak.',
        'Dominasi empiris di literatur (Abayomi-Alli et al., 2022): teknik pada sinyal mentah paling banyak dipakai pada klasifikasi suara, yaitu penambahan derau (39,2% / 22 publikasi), time shift (26,7% / 15 publikasi), serta pitch shift dan GAN (masing-masing 21,4% / 12 publikasi).',
        'Alasan memilih Pitch Shifting (bins_per_octave = 12, n_steps = -2, -1, +1, +2 semiton): mengubah tinggi nada tanpa mengubah kecepatan ucapan, menyimulasikan variasi usia/jenis kelamin penutur (Tao et al., 2023). Digeser dua arah dan dibatasi maksimal 2 semiton (dalam rentang -6 s.d. +8 Tao et al.) agar identitas huruf tetap terjaga.',
        'Alasan memilih Gaussian Noise (SNR 20 dB): menambahkan derau acak berdistribusi normal (rata-rata nol) untuk menyimulasikan variasi mikrofon dan lingkungan perekaman pengguna web, sekaligus mengompensasi kelemahan MFCC yang sensitif terhadap derau dibanding RASTA-PLP (Azis & Lestari, 2023).',
        'Rasio & aturan penerapan: tiap 1 sampel latih menghasilkan 5 salinan (4 pitch shift + 1 Gaussian noise) sehingga data latih Skenario B menjadi 6x lipat Skenario A. Augmentasi hanya diterapkan pada data latih; data validasi dan uji tetap asli.',
        'Alasan menolak teknik lain: time stretching / speed augmentation ditolak karena mengubah durasi ucapan yang dalam tajwid membedakan mad (panjang) dan qashr (pendek) (Suwaid, 2018); GAN ditolak karena membangkitkan audio sekuensial yang realistis relatif sulit dan berisiko menghasilkan sampel berkualitas rendah (Abayomi-Alli et al., 2022).'
      ],
      tables: [
        {
          caption: 'Perbandingan Augmentasi Gelombang Mentah vs Matriks Fitur 2D',
          headers: ['Aspek', 'Gelombang Mentah (Dipilih)', 'Matriks Fitur 2D (Spektrogram / MFCC)'],
          rows: [
            ['Tahap Penerapan', 'Sebelum ekstraksi fitur MFCC (domain waktu).', 'Setelah audio menjadi matriks 2D (domain waktu-frekuensi / cepstral).'],
            ['Contoh Teknik', 'Pitch shift, Gaussian noise, time shift, VTLP, speed perturbation.', 'SpecAugment (time/frequency masking), random erasing, scaling.'],
            ['Kesesuaian Fisik', 'Langsung meniru variasi nyata: tinggi nada suara penutur dan derau mikrofon.', 'Lebih bersifat regularisasi visual pada peta fitur, kurang merepresentasikan variasi fisik penutur.'],
            ['Dampak ke MFCC + Delta + Delta-Delta', 'Perubahan sinyal terpropagasi konsisten ke seluruh 3 kanal fitur.', 'Menutup/menghapus blok matriks berisiko memutus kesinambungan antar-frame dan segmen makhraj singkat.'],
            ['Verifikasi Akustik', 'Bisa diputar ulang sebagai audio untuk memastikan lafal huruf tidak berubah.', 'Abstrak pada matriks cepstral, tidak bisa langsung didengar ulang.']
          ]
        }
      ],
      callout: {
        kind: 'justification',
        title: 'Kenapa Gelombang Mentah (Pitch Shift & Gaussian Noise), Bukan Time Stretching atau SpecAugment?',
        body: 'Gelombang mentah dipilih agar simulasi variasi penutur (pitch) dan mikrofon (noise) realistis dan konsisten ke 3 kanal MFCC/Delta/Delta-Delta. Time stretching melanggar hukum durasi mad/qashr (Suwaid, 2018), sedangkan SpecAugment di level matriks 2D berisiko menutupi segmen makhraj singkat dan disarankan sebagai pembanding pada penelitian selanjutnya (Bab V Saran).'
      }
    },
    {
      id: 'bab2-mfcc',
      code: '2.A.1.c',
      title: 'Ekstraksi Fitur MFCC (beserta Delta & Delta-Delta)',
      summary:
        'MFCC merepresentasikan spektrum daya jangka pendek sinyal suara secara non-linear mengikuti persepsi pendengaran manusia (skala Mel), lalu diperkaya turunan pertama (Delta) dan kedua (Delta-Delta) agar dinamika transisi fonem ikut tertangkap.',
      points: [
        'Mengapa pilih MFCC dibanding metode lain? (1) Paling dominan di literatur klasifikasi suara: 25,6% memakai MFCC, mengungguli log-mel spectrogram (18,6%), mel-spectrogram (16,3%), STFT (9,3%), CQT, dan ZCR (Abayomi-Alli et al., 2022).',
        '(2) Unggul secara empiris pada huruf hijaiyah: Azis & Lestari (2023) membandingkan MFCC, RASTA-PLP, dan LPC untuk pelafalan huruf hijaiyah dan menemukan MFCC unggul pada mayoritas label sifat huruf.',
        '(3) Meniru persepsi telinga manusia: skala Mel memetakan frekuensi secara rapat di frekuensi rendah dan melebar di frekuensi tinggi sehingga peka terhadap forman vokal dan konsonan manusia (Abdul & Al-Talabani, 2022).',
        '(4) Mengompensasi kelemahan MFCC: Azis & Lestari (2023) mencatat ketahanan (robustness) MFCC terhadap derau lebih rendah daripada RASTA-PLP; celah ini diatasi langsung melalui augmentasi Gaussian noise SNR 20 dB pada data latih.',
        '(5) Pembeda dari riset hijaiyah terdahulu: Gerhana et al. (2022) hanya memakai MFCC statis dan Muqsith et al. (2025) memakai mel-spectrogram tanpa turunan. Penambahan Delta (kecepatan/velocity) dan Delta-Delta (percepatan/acceleration) mengurangi sensitivitas terhadap penjajaran waktu saat data terbatas (Ouali & El Garouani, 2024; Singh & Zhuang, 2022).'
      ],
      tables: [
        {
          caption: 'Rincian 7 Tahap Ekstraksi Fitur MFCC + Fitur Dinamis (Ubaidi & Dewi, 2020; Abdul & Al-Talabani, 2022)',
          headers: ['Tahap', 'Fungsi & Proses Utama', 'Parameter di Penelitian Ini'],
          rows: [
            ['1. Pre-emphasis', 'Meninggikan energi frekuensi tinggi (seperti high-pass filter) untuk mengompensasi penurunan energi alami suara manusia pada frekuensi tinggi.', 'Koefisien alpha = 0,97'],
            ['2. Frame Blocking', 'Memecah sinyal audio kontinu menjadi potongan frame pendek yang bersifat quasi-stasioner agar pola frekuensinya stabil dianalisis.', 'Panjang 20 ms (320 sampel), hop 10 ms (160 sampel) -> 121 frame'],
            ['3. Windowing', 'Mengalikan tiap frame dengan fungsi jendela untuk meredam diskontinuitas (spectral leakage) di tepi awal dan akhir frame.', 'Hamming window (320 sampel)'],
            ['4. Fast Fourier Transform (FFT)', 'Mengubah sinyal tiap frame dari domain waktu ke domain frekuensi secara cepat (algoritma cepat dari DFT).', 'n_fft = 512 titik'],
            ['5. Mel-Frequency Filtering', 'Melewatkan spektrum daya melalui bank filter segitiga berskala Mel untuk menghitung energi per pita persepsi telinga manusia.', 'n_mels = 40 filter segitiga'],
            ['6. Logaritma', 'Mengambil nilai logaritma dari energi keluaran tiap filter Mel agar mendekati skala persepsi kenyaringan manusia (skala dB).', 'Log-Mel spectrum'],
            ['7. Discrete Cosine Transform (DCT)', 'Mendekorelasi spektrum log-Mel kembali ke domain cepstral sehingga diperoleh koefisien MFCC yang ringkas.', 'n_mfcc = 13 koefisien statis'],
            ['+ Fitur Dinamis (Delta & Delta-Delta)', 'Menghitung turunan pertama (kecepatan perubahan spektrum) dan turunan kedua (percepatan perubahan) antar-frame.', 'delta_width = 9 -> total tensor (3, 13, 121)']
          ]
        }
      ],
      callout: {
        kind: 'justification',
        title: 'Kenapa MFCC + Delta/Delta-Delta, Bukan Mel-Spectrogram Saja atau RASTA-PLP?',
        body: 'MFCC lebih ringkas (13 koefisien dibanding 128 bin mel-spectrogram di Muqsith et al., 2025) sehingga menjaga ukuran model tetap kecil (0,90 MB) dan cepat diinferensi (~4,6 ms), unggul di mayoritas label sifat huruf hijaiyah dibanding RASTA-PLP dan LPC (Azis & Lestari, 2023), serta dilengkapi Delta dan Delta-Delta untuk menangkap transisi konsonan-ke-harakat.'
      }
    },
    {
      id: 'bab2-cnn',
      code: '2.A.1.d',
      title: 'Convolutional Neural Network (CNN) & Kombinasi CNN-MFCC',
      summary:
        'CNN mempelajari hierarki pola spasial-spektral secara otomatis dari masukan dua dimensi. Mengkombinasikan CNN dengan MFCC 3 kanal (MFCC, Delta, Delta-Delta) memungkinkan sinyal suara diolah layaknya citra RGB sehingga pola makhraj dan harakat dikenali secara akurat dan ringan.',
      points: [
        'Mengapa pilih CNN dibanding arsitektur lain? (1) Arsitektur paling dominan untuk klasifikasi audio menurut survei Zaman et al. (2023), sementara RNN/LSTM jarang berdiri sendiri (lebih sering digabung menjadi CNN-LSTM) karena keterbatasan pemrosesan sekuensial dan memori jangka pendek.',
        '(2) Unggul atas machine learning tradisional: Azis & Lestari (2023) membuktikan CNN mengungguli XGBoost pada 10 dari 12 label sifat huruf hijaiyah.',
        '(3) Efisien dibanding Transformer: Spectrogram Transformer atau model besar seperti Wav2Vec2 membutuhkan komputasi dan memori jauh lebih besar, sedangkan CNN 2D menghasilkan model TFLite 0,90 MB dengan waktu inferensi ~4,6 ms yang memenuhi ambang < 1 detik.',
        '(4) Menjaga konsistensi variabel kontrol eksperimen: tiga studi hijaiyah sebelumnya memakai CNN (Gerhana et al., 2022; Azis & Lestari, 2023; Muqsith et al., 2025). Dengan menjaga keluarga arsitektur tetap CNN pada dataset yang sama, peningkatan performa dapat diatribusikan murni ke augmentasi data.',
        'Mengapa mengkombinasikan MFCC dengan CNN? Sinyal audio 1D yang diekstrak menjadi matriks MFCC (13 koefisien x 121 frame) sudah berbentuk peta 2D. Menumpuk MFCC, Delta, dan Delta-Delta membentuk tensor (13, 121, 3) yang analog dengan citra RGB 3 kanal. Kernel konvolusi 3x3 dapat memindai pola lokal frekuensi dan waktu secara bersamaan, lalu lapisan yang lebih dalam merangkainya menjadi representasi makhraj yang invarian terhadap pergeseran waktu kecil (Taye, 2023; Zaman et al., 2023).'
      ],
      tables: [
        {
          caption: 'Tahapan & Lapisan Arsitektur CNN 2D (Zaman et al., 2023; Implementasi Model Final)',
          headers: ['Tahap / Lapisan', 'Peran dalam Pemrosesan Fitur', 'Konfigurasi di Model Final'],
          rows: [
            ['1. Convolutional Layer', 'Menggeser sejumlah filter (kernel) pada peta 2D MFCC untuk mengekstrak pola lokal (tepi spektral, transisi konsonan-vokal) menjadi feature map.', '4 blok Conv2D (32 -> 64 -> 128 -> 256 filter, kernel 3x3, padding same)'],
            ['2. Batch Normalization & Aktivasi ReLU', 'BatchNorm menstabilkan distribusi aktivasi agar pelatihan cepat konvergen; ReLU mengubah nilai negatif menjadi nol untuk memberi non-linearitas.', 'Dipasang setelah setiap Conv2D dan Dense'],
            ['3. Pooling Layer & Global Average Pooling', 'Max Pooling mereduksi dimensi spasial sembari mempertahankan fitur terkuat (invarian translasi kecil); GAP meringkas peta akhir menjadi 1 vektor tanpa ledakan parameter.', 'MaxPool 2x2 di Blok 1-3 (Blok 4 tanpa MaxPool karena tinggi sisa 1), lalu GAP -> 256'],
            ['4. Regularisasi (Dropout & L2)', 'Mematikan sebagian neuron secara acak saat pelatihan dan memberi penalti bobot besar agar model tidak sekadar menghafal suara 37 penutur latih.', 'Dropout 0,25 / 0,30 (Conv) dan 0,50 / 0,40 + L2 1e-4 (Dense)'],
            ['5. Fully Connected (Dense) Layer', 'Menggabungkan seluruh fitur tingkat tinggi dari blok konvolusi untuk memetakan kombinasi ciri akustik ke ruang keputusan tiap huruf.', 'Dense 512 neuron -> Dense 256 neuron'],
            ['6. Softmax Output Layer', 'Mengubah skor logit menjadi distribusi probabilitas bernilai total 1,0 di seluruh kelas target.', '84 neuron (28 huruf x 3 harakat), total 872.564 parameter']
          ]
        }
      ],
      callout: {
        kind: 'connection',
        title: 'Ringkasan 1 Kalimat: Kenapa Kombinasi CNN + MFCC?',
        body: 'MFCC (+ Delta & Delta-Delta) mengubah suara 1D menjadi representasi 2D 3-kanal yang padat, selaras dengan pendengaran manusia, dan memisahkan informasi statis-dinamis; sementara CNN 2D adalah arsitektur paling efektif dan ringan untuk membaca pola lokal 2D tersebut menjadi klasifikasi 84 kelas secara real-time.'
      }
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
      id: 'q-bab2-14',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Augmentasi Audio',
      difficulty: 'Kritis',
      question: 'Augmentasi audio kan bisa dilakukan di gelombang mentah (raw waveform) atau di matriks fitur 2D (spektrogram/MFCC). Mengapa Anda memilih di gelombang mentah, dan mengapa tekniknya Pitch Shift serta Gaussian Noise?',
      shortAnswer:
        'Gelombang mentah dipilih karena langsung menyimulasikan dua variasi fisik nyata (karakter vokal penutur dan derau mikrofon web), menjaga konsistensi matematis 3 kanal MFCC/Delta/Delta-Delta, dan hasilnya bisa didengar ulang untuk memastikan lafal tidak rusak. Pitch shift mengatasi keterbatasan 53 penutur tanpa mengubah durasi tajwid, sedangkan Gaussian noise melatih ketahanan terhadap derau lingkungan sekaligus mengompensasi kelemahan MFCC.',
      talkingPoints: [
        'Alasan gelombang mentah vs matriks fitur 2D: (1) lebih realistis meniru kondisi dunia nyata sebelum suara masuk ekstraksi fitur; (2) transformasi pada gelombang mentah otomatis terpropagasi konsisten ke MFCC statis, Delta, dan Delta-Delta; (3) teknik masking pada matriks 2D (seperti SpecAugment) berisiko menutup segmen konsonan makhraj yang durasinya sangat singkat pada huruf tunggal; (4) file audio hasil augmentasi bisa diputar kembali untuk memverifikasi pelafalan tidak menyimpang.',
        'Alasan memilih Pitch Shift (-2, -1, +1, +2 semiton): dataset Muqsith et al. (2025) hanya memiliki 53 partisipan sehingga variasi nada vokal (usia/jenis kelamin) terbatas. Pitch shift menyimulasikan variasi tersebut tanpa mengubah tempo/durasi (Tao et al., 2023) dan dibatasi 2 semiton agar identitas huruf tetap terjaga.',
        'Alasan memilih Gaussian Noise (SNR 20 dB): menyimulasikan perbedaan kualitas mikrofon dan kebisingan ruangan pengguna website, sekaligus secara langsung mengompensasi kelemahan MFCC yang sensitif terhadap derau dibanding RASTA-PLP (Azis & Lestari, 2023).',
        'Dukungan literatur: pada tinjauan sistematis Abayomi-Alli et al. (2022), penambahan derau (39,2%) dan pitch shift (21,4%) termasuk teknik augmentasi sinyal mentah yang paling banyak digunakan pada klasifikasi suara.'
      ],
      evidenceRef: 'Bab II Subbab A.1.b (Augmentasi Data) & Subbab A.1.c (MFCC)',
      trapNote: 'Jika penguji menanyakan "Apakah SpecAugment tidak bagus?", jangan menjelekkannya. Jawab bahwa SpecAugment bekerja di level spektrogram untuk regularisasi visual dan sudah dicatat sebagai opsi pembanding pada penelitian selanjutnya (Bab V Saran), sedangkan fokus penelitian ini adalah simulasi variasi akustik nyata pada gelombang mentah.'
    },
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
      id: 'q-bab2-9',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Alasan Memilih MFCC',
      difficulty: 'Kritis',
      question: 'Mengapa Anda memilih MFCC dibanding metode ekstraksi fitur lain seperti Mel-Spectrogram (Muqsith et al.), STFT, RASTA-PLP, atau LPC?',
      shortAnswer:
        'Karena MFCC merupakan representasi fitur audio paling dominan di literatur (25,6%), terbukti unggul atas RASTA-PLP dan LPC pada mayoritas label sifat huruf hijaiyah, meniru persepsi pendengaran manusia lewat skala Mel, serta jauh lebih ringkas (13 koefisien vs 128 bin mel-spectrogram) sehingga menjaga inferensi tetap di kisaran 4,6 ms.',
      talkingPoints: [
        'Tinjauan sistematis Abayomi-Alli et al. (2022) mencatat 25,6% studi klasifikasi suara memakai MFCC, mengungguli log-mel spectrogram (18,6%), mel-spectrogram (16,3%), dan STFT (9,3%).',
        'Pada domain huruf hijaiyah secara spesifik, Azis & Lestari (2023) membandingkan MFCC, RASTA-PLP, dan LPC lalu menemukan MFCC unggul pada mayoritas sifat huruf.',
        'Tahap DCT pada MFCC mendekorelasi spektrum log-Mel menjadi 13 koefisien padat, sehingga dimensi masukan (13 x 121 x 3) jauh lebih efisien daripada mel-spectrogram 128 filter.',
        'Kelemahan MFCC yang sensitif terhadap noise dibanding RASTA-PLP (Azis & Lestari, 2023) telah dikompensasi secara langsung melalui augmentasi Gaussian noise SNR 20 dB pada data latih serta penyaring VAD/noise gate di backend.'
      ],
      evidenceRef: 'Bab II Subbab A.1.c (Ekstraksi Fitur MFCC)',
      trapNote: 'Penguji sering mencecar: "Di naskah sendiri disebut RASTA-PLP lebih tahan noise, kenapa tetap pakai MFCC?". Langsung kaitkan dengan keunggulan MFCC di mayoritas sifat huruf + strategi kompensasi Gaussian noise 20 dB.'
    },
    {
      id: 'q-bab2-12',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Tahapan MFCC',
      difficulty: 'Menengah',
      question: 'Coba jelaskan secara runtut 7 tahap ekstraksi MFCC di penelitian Anda, dan apa fungsi khusus Pre-emphasis (0,97) serta Hamming Window (20 ms, hop 10 ms)?',
      shortAnswer:
        'Tujuh tahapnya adalah Pre-emphasis -> Frame Blocking -> Windowing -> FFT -> Mel-Frequency Filtering -> Logaritma -> DCT (ditambah Delta & Delta-Delta). Pre-emphasis (alpha 0,97) mengangkat frekuensi tinggi suara yang melemah secara alami agar ciri konsonan lebih tajam, sedangkan Hamming Window (20 ms, hop 10 ms) meredam patahan sinyal di tepi frame agar tidak memunculkan derau frekuensi palsu saat FFT.',
      talkingPoints: [
        '1. Pre-emphasis (0,97): high-pass filter y[n] = s[n] - 0,97*s[n-1] untuk memperjelas energi frekuensi tinggi (penting bagi konsonan desis seperti sin, syin, shad, tsa).',
        '2. Frame Blocking (20 ms = 320 sampel, hop 10 ms = 160 sampel): memecah audio 1,2 detik (19.200 sampel) menjadi 121 frame pendek dengan overlap 50% agar tidak ada transisi bunyi yang terlewat.',
        '3. Windowing (Hamming): melandaikan ujung tiap frame mendekati nol untuk mencegah diskontinuitas (spectral leakage).',
        '4. FFT (n_fft = 512): mengubah domain waktu ke domain frekuensi.',
        '5. Mel-Frequency Filtering (40 filter segitiga): merangkum energi tiap pita frekuensi sesuai skala persepsi telinga manusia.',
        '6. Logaritma: mengompresi rentang dinamis energi ke skala logaritmik.',
        '7. DCT (13 koefisien): mendekorelasi spektrum log-Mel menjadi 13 koefisien cepstral yang ringkas, lalu dihitung Delta dan Delta-Delta (delta_width = 9).'
      ],
      evidenceRef: 'Bab II Subbab A.1.c (Gambar 1) & Bab IV Tabel 11'
    },
    {
      id: 'q-bab2-10',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Delta & Delta-Delta',
      difficulty: 'Menengah',
      question: 'Mengapa Anda menambahkan fitur turunan Delta dan Delta-Delta? Apakah MFCC statis saja seperti penelitian Gerhana et al. (2022) tidak cukup?',
      shortAnswer:
        'MFCC statis hanya memotret spektrum pada satu jendela waktu sesaat sehingga sensitif terhadap ketepatan penjajaran waktu saat data terbatas. Delta (kecepatan perubahan) dan Delta-Delta (percepatan perubahan) menangkap dinamika transisi dari bunyi konsonan makhraj menuju vokal harakat.',
      talkingPoints: [
        'Pelafalan huruf hijaiyah berharakat (misalnya ba, ta, tsa) bukan bunyi statis, melainkan transisi cepat antara letupan/gesekan konsonan di titik makhraj dan bunyi vokal a/i/u.',
        'Ouali & El Garouani (2024) melaporkan fitur dinamis (Delta dan Delta-Delta) meningkatkan kinerja pengenalan ucapan bahasa Arab dibanding MFCC statis saja.',
        'Singh & Zhuang (2022) menegaskan penambahan Delta menangkap pola temporal lokal jangka pendek yang sangat membantu ketika jumlah sampel pelatihan terbatas.',
        'Secara kebaruan (research gap), Gerhana et al. (2022) hanya memakai MFCC statis dan Muqsith et al. (2025) memakai mel-spectrogram tanpa fitur turunan, sehingga 3 kanal (MFCC + Delta + Delta-Delta) menjadi pembeda utama penelitian ini.'
      ],
      evidenceRef: 'Bab II Subbab A.1.c & Bab II Subbab B.5 (Celah Penelitian 1)'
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
      id: 'q-bab2-11',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Alasan Memilih CNN',
      difficulty: 'Menengah',
      question: 'Audio adalah data berurutan (sekuensial). Mengapa Anda memilih CNN dibanding RNN/LSTM atau algoritma klasik seperti XGBoost?',
      shortAnswer:
        'Karena menurut survei Zaman et al. (2023), CNN adalah arsitektur yang paling banyak dipilih untuk klasifikasi audio 2D, sedangkan RNN/LSTM jarang digunakan berdiri sendiri. Selain itu, pada huruf hijaiyah CNN terbukti mengungguli XGBoost pada 10 dari 12 label sifat huruf (Azis & Lestari, 2023) serta menjaga konsistensi variabel kontrol eksperimen.',
      talkingPoints: [
        'RNN memproses sinyal satu langkah waktu per iterasi (lebih lambat diparalelkan) dan rentan masalah memori jangka pendek, sehingga di literatur audio umumnya hanya dipakai sebagai hibrida CNN-LSTM (Zaman et al., 2023).',
        'XGBoost membutuhkan fitur tabular datar (kehilangan struktur 2D frekuensi-waktu) dan kalah akurasi dari CNN pada 10 dari 12 sifat huruf hijaiyah (Azis & Lestari, 2023).',
        'CNN mempelajari hierarki fitur secara bertingkat dari tepi spektral sederhana di lapisan awal hingga ciri makhraj kompleks di lapisan dalam, sekaligus invarian terhadap pergeseran waktu kecil (Taye, 2023).',
        'Karena variabel bebas penelitian adalah augmentasi data pada dataset Muqsith et al. (2025), mempertahankan keluarga arsitektur CNN membuat perbandingan Skenario A vs B terisolasi murni pada efek augmentasi.'
      ],
      evidenceRef: 'Bab II Subbab A.1.d (Convolutional Neural Network)'
    },
    {
      id: 'q-bab2-8',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Kombinasi CNN-MFCC',
      difficulty: 'Menengah',
      question: 'Mengapa Anda memilih mengkombinasikan MFCC dengan CNN, bukan memakai RASTA-PLP, LPC, atau algoritma klasifikasi lain seperti XGBoost dan RNN?',
      shortAnswer:
        'Karena MFCC secara empiris paling banyak dipakai pada klasifikasi suara (25,6%) dan unggul di mayoritas sifat huruf hijaiyah dibanding RASTA-PLP/LPC, sedangkan CNN unggul atas XGBoost (10/12 sifat huruf), lebih efisien dari Transformer, dan secara alami membaca matriks 2D MFCC+Delta+Delta-Delta (13x121x3) layaknya citra 3 kanal.',
      talkingPoints: [
        'Tinjauan Abayomi-Alli et al. (2022) menempatkan MFCC sebagai representasi fitur audio paling populer (25,6%), dan Azis & Lestari (2023) membuktikan keunggulan MFCC atas RASTA-PLP/LPC serta keunggulan CNN atas XGBoost pada huruf hijaiyah.',
        'Kelemahan MFCC yang sensitif terhadap noise dikompensasi melalui augmentasi Gaussian noise SNR 20 dB.',
        'Kombinasi tensor 2D 3-kanal (MFCC, Delta, Delta-Delta) dengan Conv2D memungkinkan filter 3x3 menangkap pola spektral sekaligus transisi waktu secara hierarkis dengan ukuran model akhir hanya 0,90 MB.'
      ],
      evidenceRef: 'Bab II Subbab A.1.c (MFCC) & Subbab A.1.d (CNN)'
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
      id: 'q-bab2-13',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Tahapan CNN',
      difficulty: 'Menengah',
      question: 'Coba jelaskan alur kerja tiap lapisan CNN di model Anda mulai dari tensor masukan (13, 121, 3) sampai menghasilkan probabilitas 84 kelas!',
      shortAnswer:
        'Tensor (13, 121, 3) masuk ke 4 blok Conv2D (32, 64, 128, 256 filter 3x3) dengan BatchNorm, ReLU, MaxPooling 2x2 (di Blok 1-3), dan Dropout untuk mengekstrak pola akustik bertingkat, lalu diringkas Global Average Pooling menjadi vektor 256, dipetakan lewat 2 lapisan Dense (512 dan 256 dengan L2 & Dropout), dan diakhiri Softmax 84 neuron.',
      talkingPoints: [
        'Convolutional Layer (kernel 3x3, padding same): memindai pola spektral-temporal lokal di seluruh 3 kanal MFCC/Delta/Delta-Delta.',
        'Batch Normalization & ReLU: menstabilkan distribusi aktivasi agar konvergensi cepat dan menambahkan non-linearitas (membuang nilai negatif).',
        'Max Pooling 2x2: mengecilkan dimensi spasial (13x121 -> 6x60 -> 3x30 -> 1x15) agar fitur tahan terhadap pergeseran waktu kecil; Blok 4 tanpa MaxPool karena tinggi peta fitur tinggal 1.',
        'Global Average Pooling (GAP): merata-ratakan tiap feature map 1x15 menjadi 1 nilai -> vektor 256 (mencegah ledakan parameter seperti Flatten).',
        'Dense 512 -> Dense 256 (L2 1e-4, Dropout 0,50 & 0,40): menggabungkan fitur tingkat tinggi untuk klasifikasi sembari menahan overfitting.',
        'Softmax (84 neuron): mengubah skor akhir menjadi distribusi probabilitas 84 kelas yang totalnya 1,0, dengan total 872.564 parameter.'
      ],
      evidenceRef: 'Bab II Subbab A.1.d (Gambar 2) & Bab IV Subbab A.1.b.1'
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
      id: 'q-bab2-15',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Kualitas Sistem (ISO)',
      difficulty: 'Kritis',
      question: 'Mengapa pengujian kualitas sistem Anda tidak menggunakan standar ISO 25010, padahal banyak skripsi TI memakai standar tersebut?',
      shortAnswer:
        'ISO 25010 mencakup 8 karakteristik kualitas secara menyeluruh yang cocok untuk penelitian yang fokus utamanya murni di audit/rekayasa perangkat lunak. Karena skripsi ini terbagi ke dua jalur besar (eksperimen model CNN-MFCC 84 kelas dan pengembangan website), pengujian sistem difokuskan langsung pada 3 aspek paling krusial yang selaras 1-ke-1 dengan Rumusan Masalah 2: fungsionalitas, usability, dan waktu respons.',
      talkingPoints: [
        'Substansinya tetap sejalan dengan pilar utama ISO 25010: tiga aspek yang diuji sejatinya merepresentasikan karakteristik paling penting bagi pengguna web evaluasi suara, yaitu Functional Suitability (lewat Alpha/Black-Box Testing), Usability (lewat SUS), dan Time Behaviour pada Performance Efficiency (lewat pengukuran waktu respons Nielsen).',
        'Fokus ruang lingkup dua jalur: Jalur 1 sudah memikul beban eksperimen deep learning yang luas (EDA, participant-based split, augmentasi 6x, 7 tahap MFCC + Delta/Delta-Delta, pelatihan Skenario A vs B, analisis 84 kelas, konversi TFLite). Memaksakan 8 karakteristik penuh ISO 25010 (seperti security pentest atau maintainability audit) akan melebar di luar rumusan masalah.',
        'Instrumen tetap terstandar di literatur: meski tidak memakai payung ISO 25010 penuh, setiap aspek diukur memakai metode baku yang diakui secara internasional (Black-Box EP Pressman & Maxim 2015, SUS Brooke 1996 / Lewis 2018, dan ambang waktu respons Nielsen 1993).'
      ],
      evidenceRef: 'Bab I Subbab D (Rumusan Masalah 2) & Bab II Subbab A.2.c (Kualitas Sistem)',
      trapNote: 'Jangan menjelekkan ISO 25010. Akui bahwa ISO 25010 memang standar yang baik, lalu tekankan bahwa pemilihan 3 aspek ini adalah keputusan pembatasan ruang lingkup yang presisi mengikuti Rumusan Masalah 2.'
    },
    {
      id: 'q-bab2-16',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Kualitas Sistem',
      difficulty: 'Menengah',
      question: 'Mengapa kualitas sistem yang diuji tepat 3 aspek: Alpha Testing (Black-Box) untuk fungsionalitas, Usability (SUS), dan Waktu Respons?',
      shortAnswer:
        'Karena ketiganya menjawab tiga syarat utama agar website evaluasi pelafalan benar-benar layak dipakai publik: fiturnya berjalan benar tanpa error (fungsionalitas), mudah dipakai secara mandiri oleh santri (usability), dan umpan balik AI-nya cepat sehingga tidak memutus ritme latihan (waktu respons).',
      talkingPoints: [
        'Saling melengkapi dari 3 sudut pandang: Alpha testing memverifikasi kebenaran teknis secara internal oleh pengembang (Pressman & Maxim, 2015), SUS menangkap persepsi kemudahan pakai dari 30 pengguna nyata di luar pengembang, dan pengukuran waktu respons mencatat kinerja nyata end-to-end (jaringan + MFCC + inferensi server) dalam milidetik.',
        'Menjawab celah riset terdahulu (Research Gap 3 & 4): penelitian klasifikasi hijaiyah sebelumnya (Gerhana et al., 2022; Muqsith et al., 2025) hanya fokus pada metrik model AI dan belum mengevaluasi usability maupun menetapkan ambang waktu respons.',
        'Selaras 1-ke-1 dengan Pertanyaan Penelitian di Bab II: fungsionalitas menjawab PP 5, usability (SUS >= 68) menjawab PP 6, dan waktu respons (< 1 detik) menjawab PP 7.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c (Kualitas Sistem) & Subbab D (Pertanyaan Penelitian)'
    },
    {
      id: 'q-bab2-17',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Alpha vs Beta Testing',
      difficulty: 'Menengah',
      question: 'Di naskah Anda ada Alpha Testing, tetapi mengapa tidak ada Beta Testing?',
      shortAnswer:
        'Secara substansi, peran beta testing (pengujian oleh pengguna akhir nyata di luar pengembang pada perangkat dan lingkungan asli mereka) sudah dijalankan melalui tahap pengujian usability menggunakan SUS oleh 30 santri/alumni secara daring. Penelitian ini menamakannya Usability Testing (SUS) alih-alih Beta Testing agar pengukurannya lebih terstruktur dengan instrumen baku dan ambang kelulusan kuantitatif (skor >= 68).',
      talkingPoints: [
        'Alur 2 tahap yang jelas: Alpha testing dijalankan lebih dahulu secara internal oleh pengembang (Obigbesan et al., 2024) untuk memastikan 25 skenario fungsi lolos 100% tanpa error sebelum sistem dibuka ke publik. Setelah lolos, barulah 30 pengguna eksternal mencoba sistem di perangkat dan jaringan masing-masing.',
        'Alasan tidak memakai istilah Beta Testing: di industri, beta testing biasanya bersifat terbuka dan jangka panjang untuk menjaring laporan bug bebas. Dalam penelitian skripsi, pelibatan pengguna akhir diformalkan sebagai pengujian usability (SUS) agar memiliki instrumen valid/reliabel dan kriteria kelulusan yang tegas (Sauro-Lewis Grade C >= 68).',
        'Meski demikian, masukan pengguna pascapublikasi tetap diakomodasi melalui fitur laporan masukan di panel admin pada tahap maintenance.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c & Bab III Subbab B.2.d (Pengujian)'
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
      id: 'q-bab2-18',
      chapterId: 'bab-2',
      chapterLabel: 'Bab 2',
      category: 'Waktu Respons (Nielsen)',
      difficulty: 'Menengah',
      question: 'Mengapa Anda memilih teori batasan waktu respons dari Nielsen (1993)? Apa alasannya memakai rujukan tahun 1993 tersebut?',
      shortAnswer:
        'Karena 3 ambang batas waktu respons Jakob Nielsen (1993) yaitu 0,1 detik, 1 detik, dan 10 detik didasarkan pada psikologi persepsi dan atensi manusia yang bersifat tetap sepanjang waktu (tidak usang oleh perkembangan hardware), sehingga menjadi standar rujukan utama di bidang Human-Computer Interaction (HCI) dan memberi dasar ilmiah objektif untuk target < 1 detik.',
      talkingPoints: [
        'Berakar pada persepsi manusia (tetap relevan meski tahun 1993): komputer dan jaringan memang makin cepat, tetapi batas persepsi otak manusia terhadap jeda tetap sama. Tiga ambang Nielsen (1993): 0,1 detik (terasa instan), 1 detik (alur berpikir pengguna tidak terputus), dan 10 detik (batas menjaga fokus perhatian).',
        'Paling realistis untuk alur web + AI: 0,1 detik tidak realistis karena audio harus dikirim lewat internet ke VPS, diekstrak MFCC, dan diprediksi CNN; sedangkan 10 detik terlalu lama dan akan merusak ritme latihan pelafalan huruf yang dilakukan berulang-ulang. Maka batas 1 detik paling tepat.',
        'Menghindari patokan asal tebak & mengisi Research Gap 4: penetapan ambang < 1.000 ms tidak dibuat secara subjektif, melainkan punya landasan teori HCI yang kuat sekaligus mengisi celah 4 penelitian terdahulu yang belum menetapkan ambang waktu respons berbasis teori.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c.3 (Waktu Respons) & Subbab B.5 (Celah Penelitian 4)',
      trapNote: 'Jika penguji menyinggung "Kok referensinya tua, tahun 1993?", jawab tegas bahwa buku Usability Engineering karya Jakob Nielsen (1993) adalah rujukan primer (seminal work) dalam HCI yang berbasis batas persepsi kognitif manusia sehingga masih dijadikan acuan standar hingga saat ini.'
    }
  ]
}
