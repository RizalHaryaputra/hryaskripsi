import type { ChapterData } from '../../types/study'

export const bab3Data: ChapterData = {
  id: 'bab-3',
  number: '03',
  roman: 'BAB III',
  slug: 'bab-3',
  shortTitle: 'Metode Penelitian',
  title: 'Metode Penelitian',
  subtitle: 'Desain R&D dua jalur, prosedur eksperimen bebas data leakage, subjek 30 santri purposive sampling, instrumen, dan rumus analisis data.',
  readingMinutes: 8,
  coreObjective:
    'Menunjukkan bahwa eksperimen model bebas dari kebocoran data (participant-based split & z-score fit di train) serta instrumen dan kriteria kelulusan sistem didefinisikan secara objektif sebelum pengujian.',
  alignmentNote:
    'Bab 3 menetapkan aturan main (threshold): Alpha Testing harus 100% Sesuai, SUS minimal 68 (Grade C), dan Median Latency di bawah 1.000 ms di setiap perangkat.',
  keyStats: [
    { label: 'Desain Penelitian', value: 'R&D (2 Jalur)', note: 'Eksperimen ML + Pengembangan Web Waterfall' },
    { label: 'Rasio Split Partisipan', value: '70 : 15 : 15', note: 'GroupShuffleSplit (seed 42), 0 irisan penutur' },
    { label: 'Subjek Uji Usability', value: '30 santri', note: 'Purposive sampling (santri aktif & alumni YPIA)' },
    { label: 'Percobaan Waktu Respons', value: '60 kali', note: '30 laptop Wi-Fi + 30 ponsel data seluler' }
  ],
  sections: [
    {
      id: 'bab3-desain-prosedur',
      code: '3.A - 3.B',
      title: 'Desain R&D Dua Jalur & Prosedur Pengembangan',
      summary:
        'Penelitian menggunakan metode Research and Development (Putra, 2015) yang dijalankan melalui dua jalur paralel dan saling melengkapi.',
      points: [
        'Jalur 1 (Machine Learning di Google Colab, 2 Notebook): Notebook 1 menangani EDA, participant-based split, preprocessing, augmentasi khusus subset latih Skenario B, ekstraksi MFCC+Delta+Delta-Delta, dan normalisasi Z-score (disimpan ke .npy). Notebook 2 memuat .npy, melatih CNN Skenario A & B dengan arsitektur dan hyperparameter identik, lalu mengekspor model terbaik ke .tflite.',
        'Jalur 2 (Website Tarteel Space, Waterfall 5 Tahap): (1) Requirement Analysis via wawancara pengurus Kampus Tahfizh; (2) System Design (arsitektur 4 lapis, Use Case & Activity UML, ERD MySQL, wireframe Figma); (3) Implementation (MySQL, FastAPI+LiteRT, Nuxt+Tailwind, Docker/Coolify/Cloudflare); (4) Testing (Alpha Testing, Benchmark Latency, SUS); (5) Maintenance (Runtime Logs Coolify, CI/CD GitHub, panel admin).'
      ],
      callout: {
        kind: 'justification',
        title: 'Mengapa Jalur ML Dipisah Menjadi 2 Notebook?',
        body: 'Pemisahan Notebook 1 (preprocessing & ekstraksi fitur) dari Notebook 2 (pelatihan & evaluasi) menjamin reproduksibilitas, mencegah ekstraksi berulang saat tuning, dan memastikan Skenario A dan B dievaluasi pada berkas uji .npy yang benar-benar identik.'
      }
    },
    {
      id: 'bab3-tempat-subjek',
      code: '3.C - 3.D',
      title: 'Tempat, Waktu, & Subjek Penelitian',
      summary:
        'Dilaksanakan selama 4 bulan (September hingga Desember 2026) dengan subjek 30 santri aktif dan alumni Kampus Tahfizh YPIA Academy.',
      points: [
        'Lokasi: Pengembangan lokal + pelatihan GPU di Google Colab + deployment VPS; wawancara kebutuhan di kantor YPIA Academy (Pogung Kidul, Sinduadi, Mlati, Sleman, DIY); pengujian SUS daring karena pembelajaran Kampus Tahfizh bersifat daring.',
        'Teknik sampling: Purposive sampling dengan 3 kriteria: (1) santri aktif atau alumni Kampus Tahfizh, (2) memiliki perangkat bermikrofon dan browser modern, (3) bersedia mencoba sistem dan mengisi kuesioner.',
        'Jumlah subjek ditetapkan 30 orang untuk pengujian usability SUS.'
      ]
    },
    {
      id: 'bab3-pengumpulan-instrumen',
      code: '3.E',
      title: '6 Teknik Pengumpulan Data & 4 Instrumen Penelitian',
      summary:
        'Setiap variabel penelitian diukur dengan teknik dan instrumen yang terstandar serta tervalidasi.',
      points: [
        'Wawancara semiterstruktur (pengurus Kampus Tahfizh) -> daftar kebutuhan fungsional & nonfungsional.',
        'Studi dokumen -> dataset publik Hugging Face Reinjin/Pelafalan_Huruf_Hijaiyah (Muqsith et al., 2025): 8.904 audio, 84 kelas, 53 pelafal laki-laki dewasa santri Pondok Tahfidz Yanbuul Quran Menawan Kudus.',
        'Eksperimen model -> confusion matrix 84x84 via scikit-learn (confusion_matrix, classification_report, top_k_accuracy_score) + heatmap Seaborn.',
        'Observasi Alpha Testing -> checklist skala Guttman 25 skenario (K-01 s.d. K-25, happy path & negative testing).',
        'Kuesioner SUS -> 10 butir skala Likert 1-5 versi Indonesia Sharfina & Santoso (2016), divalidasi expert judgment dosen pembimbing tanpa revisi.',
        'Pengukuran waktu respons -> performance.now() di browser untuk end-to-end latency dan log server FastAPI untuk inference_ms (30x laptop Wi-Fi, 30x ponsel data seluler).'
      ]
    },
    {
      id: 'bab3-analisis-data',
      code: '3.F',
      title: 'Rumus & Kriteria Kelulusan Analisis Data',
      summary:
        'Keempat aspek kualitas memiliki rumus perhitungan dan ambang kelulusan yang tegas.',
      points: [
        'Eksperimen Model: Deskriptif komparatif Skenario A vs B pada accuracy, macro precision/recall/F1, dinamika pelatihan (generalization gap), analisis 15 kelas recall terendah Skenario A, dan pola kesalahan terbanyak.',
        'Alpha Testing: X = I / P dan Persentase = X * 100%. Meskipun 81-100% berkategori Sangat Baik (Lamada et al., 2020), syarat kelulusan sistem ditetapkan WAJIB 100% Sesuai (seluruh 25 skenario lolos).',
        'SUS: Butir ganjil (Q - 1), butir genap (5 - Q), jumlahkan lalu kalikan 2,5 (rentang 0-100). Nilai akhir = rata-rata 30 responden. Syarat memadai: minimal 68 (Grade C pada Sauro-Lewis curved grading scale). Skor per butir tidak dianalisis sendiri karena SUS bermakna sebagai skor gabungan (Brooke, 1996).',
        'Waktu Respons: Ukuran utama menggunakan MEDIAN (bukan rata-rata) agar tahan terhadap outlier seperti cold start. Syarat lulus: median end-to-end < 1.000 ms pada setiap kombinasi perangkat & jaringan.'
      ],
      tables: [
        {
          caption: 'Tabel 7. Sauro-Lewis Curved Grading Scale Skor SUS (Lewis, 2018)',
          headers: ['Rentang Skor SUS', 'Nilai (Grade)', 'Keterangan Acuan'],
          rows: [
            ['84,1 - 100', 'A+', 'Sangat tinggi'],
            ['80,8 - 84,0', 'A', 'Capaian Tarteel Space (80,92)'],
            ['78,9 - 80,7', 'A-', 'Di atas rata-rata'],
            ['74,1 - 78,8', 'B hingga B+', 'Baik'],
            ['65,0 - 74,0', 'C hingga B-', 'Titik tengah rata-rata di skor 68 (Grade C)'],
            ['0 - 64,9', 'F hingga C-', 'Di bawah standar kelayakan (< 68)']
          ]
        }
      ],
      callout: {
        kind: 'formula',
        title: 'Rumus Kunci yang Sering Ditanyakan Penguji',
        body: 'SUS = [(Q1-1) + (5-Q2) + (Q3-1) + (5-Q4) + (Q5-1) + (5-Q6) + (Q7-1) + (5-Q8) + (Q9-1) + (5-Q10)] x 2,5. Alpha Testing: X = I / P (I = jumlah Sesuai, P = 25 skenario).'
      }
    }
  ],
  questions: [
    {
      id: 'q-bab3-1',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Anti Data Leakage',
      difficulty: 'Kritis',
      question: 'Bagaimana Anda memastikan tidak terjadi data leakage saat membagi dataset, melakukan augmentasi, dan normalisasi?',
      shortAnswer:
        'Ada tiga lapis pencegahan: pembagian berbasis partisipan (GroupShuffleSplit) sebelum augmentasi, augmentasi hanya pada data latih, dan statistik Z-score (mean & std) dihitung murni dari data latih.',
      talkingPoints: [
        'Lapis 1 (Split): GroupShuffleSplit berdasarkan participant_id memastikan 1 penutur hanya berada di salah satu subset (37 train, 8 val, 8 test) dengan irisan nol. Jika dibagi acak per file, suara penutur yang sama bocor ke data uji.',
        'Lapis 2 (Augmentasi): Pitch shift dan Gaussian noise diterapkan hanya pada 6.216 sampel latih. Data validasi (1.345) dan uji (1.343) dibiarkan murni asli.',
        'Lapis 3 (Preprocessing & Z-score): Penentuan durasi 1,2 detik (persentil 99) serta perhitungan mean dan std Z-score hanya memakai data latih (mencegah data snooping), lalu nilai tersebut diterapkan ke data val dan test.'
      ],
      evidenceRef: 'Bab III Subbab B.1.a & Bab IV Subbab A.1.a'
    },
    {
      id: 'q-bab3-7',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Variabel Eksperimen',
      difficulty: 'Dasar',
      question: 'Apa variabel bebas, variabel kontrol, dan variabel terikat pada eksperimen model Anda?',
      shortAnswer:
        'Variabel bebasnya adalah penerapan augmentasi data pada data latih (Skenario A tanpa augmentasi vs Skenario B dengan augmentasi); variabel kontrolnya adalah fitur MFCC+Delta+Delta-Delta, arsitektur CNN, hyperparameter, dan data uji; variabel terikatnya adalah performa klasifikasi.',
      talkingPoints: [
        'Dengan menjaga seluruh variabel kontrol tetap identik (termasuk random seed 42 dan data uji 1.343 sampel), perbedaan kinerja antara Skenario A dan B dapat diatribusikan secara bersih ke augmentasi data.'
      ],
      evidenceRef: 'Bab II Subbab C & Bab III Subbab E.1.c'
    },
    {
      id: 'q-bab3-10',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Tempat & Subjek',
      difficulty: 'Menengah',
      question: 'Mengapa Anda memilih Ma\'had Kampus Tahfizh YPIA Academy sebagai tempat penelitian, dan mengapa memilih santri aktif serta alumni sebagai subjek penelitian?',
      shortAnswer:
        'Kampus Tahfizh YPIA Academy dipilih karena program tahsin/tahfizh-nya diselenggarakan sepenuhnya secara daring dengan santri lintas daerah dan perangkat beragam, sehingga selaras dengan solusi website publik lintas perangkat. Adapun santri aktif dan alumni dipilih sebagai subjek uji karena mereka sudah mempelajari tahsin/tahfizh dari berbagai jenjang sehingga mampu menilai kelayakan dan kemudahan pakai fitur evaluasi makhraj secara kritis dan relevan.',
      talkingPoints: [
        'Alasan Tempat Penelitian (Kesesuaian Ekosistem Daring): Program Kampus Tahfizh berjalan daring dengan santri yang tersebar di berbagai lokasi (memakai laptop, Android, maupun iOS). Hal ini persis mencerminkan masalah aksesibilitas lintas perangkat yang diselesaikan oleh Tarteel Space.',
        'Alasan Tempat Penelitian (Kebutuhan Nyata & Izin Resmi): Hasil wawancara pengurus di kantor YPIA Academy (Pogung Kidul, Sleman, DIY) mengonfirmasi bahwa latihan mandiri santri di luar pertemuan masih berjalan satu arah lewat voice note dengan umpan balik tertunda. Lokasi ini juga terjangkau untuk wawancara langsung dan memiliki izin penelitian resmi (Lampiran 50).',
        'Alasan Tempat Teknis (Google Colab & VPS): Pelatihan CNN 84 kelas butuh GPU (Google Colab), sedangkan deployment ke VPS publik wajib dilakukan agar pengujian lintas perangkat dan waktu respons berjalan pada kondisi internet nyata.',
        'Alasan Subjek Penelitian (Santri Aktif & Alumni): Mereka sudah mempelajari tahsin dan tahfizh dari berbagai jenjang sehingga memahami konsep makharijul huruf dan bisa memberi penilaian usability (SUS) yang tajam serta mewakili pengguna sasaran nyata (baik pemula maupun lanjutan).'
      ],
      evidenceRef: 'Bab III Subbab C-D (Tempat, Waktu, & Subjek Penelitian) & Lampiran 50',
      trapNote: 'Pastikan tetap konsisten dengan Bab I: Kampus Tahfizh adalah lokasi penggalian kebutuhan & pengujian usability, bukan berarti Tarteel Space hanya boleh dipakai oleh santri Kampus Tahfizh saja.'
    },
    {
      id: 'q-bab3-8',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Populasi & Sampel',
      difficulty: 'Dasar',
      question: 'Apa itu populasi dan sampel, serta apa bedanya dalam penelitian Anda jika keduanya sama-sama santri/alumni Kampus Tahfizh?',
      shortAnswer:
        'Populasi adalah keseluruhan kelompok sasaran penelitian (seluruh santri aktif dan alumni Kampus Tahfizh dari berbagai angkatan yang jumlahnya banyak dan tersebar daring, termasuk yang tidak ikut uji), sedangkan sampel adalah sebagian kecil dari populasi itu yang benar-benar diambil dan diuji langsung, yaitu 30 orang yang memenuhi 3 kriteria purposive sampling.',
      talkingPoints: [
        'Beda utamanya ada di cakupan (keseluruhan vs sebagian) dan penyaringannya: populasi adalah "keseluruhan kolam besarnya" (seluruh santri aktif & alumni Ma\'had Kampus Tahfizh YPIA Academy), sedangkan sampel adalah 30 orang terpilih yang benar-benar mencoba Tarteel Space dan mengisi kuesioner SUS.',
        'Wajar jika anggota populasi yang memenuhi 3 kriteria jumlahnya lebih dari 30 orang: kriteria purposive berfungsi menentukan siapa yang layak (eligible), bukan berarti yang layak harus pas 30 orang; dari kelompok yang layak tersebut diambil 30 orang yang bersedia di periode uji.',
        'Kenapa di Bab III judul subbabnya "Subjek Penelitian", bukan "Populasi dan Sampel"? Mengacu pada Panduan Skripsi UNY 2023, untuk penelitian pengembangan (R&D) yang fokus menguji produk pada sekelompok pengguna sasaran, penamaan subbab dapat disesuaikan menjadi Subjek Penelitian.'
      ],
      evidenceRef: 'Bab III Subbab D (Subjek Penelitian) & Panduan Skripsi UNY 2023',
      trapNote: 'Analogi gampang: populasi itu satu panci penuh sayur sop (seluruh santri & alumni), sedangkan sampel adalah satu sendok yang diambil untuk dicicipi (30 responden uji). Kriteria 1 (santri/alumni KT) dipakai sebagai pagar batas agar pengisi link daring benar-benar berasal dari dalam populasi, bukan orang luar.'
    },
    {
      id: 'q-bab3-9',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Teknik Sampling',
      difficulty: 'Menengah',
      question: 'Apa saja macam-macam teknik pemilihan sampel, mengapa memilih purposive sampling, dan apa alasan di balik masing-masing 3 kriterianya?',
      shortAnswer:
        'Teknik sampling terbagi menjadi Probability Sampling (peluang terpilih sama) dan Non-Probability Sampling (berdasarkan pertimbangan/tujuan tertentu). Penelitian ini memilih purposive sampling karena responden tidak boleh diambil acak sembarang orang, melainkan harus memenuhi 3 kriteria yang memastikan relevansi profil tahsin, kelayakan teknis perangkat, dan kesukarelaan uji.',
      talkingPoints: [
        '1. Probability Sampling (peluang sama): Simple Random Sampling (acak sederhana), Stratified Random Sampling (berdasarkan tingkatan/strata), Cluster Sampling (berdasarkan kelompok/wilayah), dan Systematic Sampling (interval/kelipatan tertentu).',
        '2. Non-Probability Sampling (peluang tidak sama): Purposive Sampling (berdasarkan kriteria tertentu), Convenience/Accidental Sampling (siapa saja yang mudah ditemui), Quota Sampling (memenuhi kuota tiap kategori), Snowball Sampling (berantai dari rekomendasi), dan Sampling Jenuh/Sensus (seluruh populasi).',
        'Alasan Kriteria 1 (Santri aktif atau alumni Kampus Tahfizh): agar responden punya latar belakang belajar tahsin/tahfizh sehingga paham konteks makharijul huruf dan bisa memberi penilaian usability yang relevan dan kritis (bukan orang awam), sekaligus jadi pagar batas agar pengisi kuesioner daring bukan orang luar.',
        'Alasan Kriteria 2 (Memiliki perangkat bermikrofon dan browser modern): karena pengujian dilakukan daring di perangkat masing-masing dan fitur inti Tarteel Space adalah perekaman suara langsung lewat browser. Tanpa mikrofon dan browser modern, responden tidak bisa mencoba fitur utama sehingga skor SUS-nya tidak valid.',
        'Alasan Kriteria 3 (Bersedia mencoba sistem dan mengisi kuesioner SUS): memenuhi etika kesukarelaan penelitian (informed consent) serta memastikan responden benar-benar menguji fitur sistem secara utuh terlebih dahulu, bukan asal mengisi kuesioner.',
        'Alasan tidak memakai Simple Random Sampling: santri dan alumni belajar daring tersebar luas sehingga tidak semuanya punya ketersediaan waktu atau perangkat bermikrofon yang siap dipakai selama periode pengujian.'
      ],
      evidenceRef: 'Bab III Subbab D (Subjek Penelitian)',
      trapNote: 'Antisipasi cecaran "Bukannya hampir semua santri online punya HP bermikrofon, kenapa bukan Convenience Sampling aja?": pada Convenience Sampling murni, peneliti boleh mengambil siapa saja yang mudah ditemui (teman kelas/orang umum). Di sini tetap Purposive karena peneliti sengaja menyasar kelompok spesifik berpengalaman tahsin/tahfizh + syarat teknis mikrofon/browser, lalu mengambil 30 orang dari kelompok layak tersebut.'
    },
    {
      id: 'q-bab3-2',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Ukuran Sampel (30 Responden)',
      difficulty: 'Menengah',
      question: 'Mengapa jumlah responden pengujian usability (SUS) hanya ditetapkan 30 orang saja?',
      shortAnswer:
        'Ada tiga alasan utama: (1) dalam kaidah penelitian kuantitatif/survei, ukuran minimal 30 responden merupakan batas umum agar estimasi nilai rata-rata mulai stabil; (2) dalam literatur usability SUS, skor SUS sudah konvergen dan stabil pada 12 sampai 30 responden sehingga 30 orang sudah sangat memadai; (3) secara praktis realistis untuk pengujian daring yang mewajibkan responden mencoba perekaman suara secara langsung sebelum mengisi kuesioner.',
      talkingPoints: [
        'Dari sisi literatur SUS: penelitian evaluasi ukuran sampel SUS (seperti Tullis & Stetson, 2004; Lewis, 2018) menunjukkan bahwa mulai 12-14 responden, hasil SUS sudah sangat mendekati hasil sampel besar, sehingga 30 responden memberi margin keamanan yang kuat.',
        'Dari sisi statistik deskriptif: jumlah n = 30 merupakan ambang umum sampel minimal agar perhitungan rata-rata dan simpangan baku lebih stabil dan tidak mudah goyah oleh 1-2 responden ekstrem.',
        'Dari sisi bukti hasil penelitian ini: pada 30 responden, diperoleh rata-rata SUS 80,92 (Grade A), median 77,50, dan simpangan baku 10,41, yang menunjukkan sebaran penilaian cukup konsisten di atas ambang layak 68.',
        'Dari sisi keterlaksanaan: pengujian ini bukan sekadar mengisi angket singkat, melainkan responden harus membuka website, merekam beberapa huruf hijaiyah dengan mikrofon, mengevaluasi umpan balik sistem, baru mengisi 10 butir SUS.'
      ],
      evidenceRef: 'Bab III Subbab D (Subjek Penelitian) & Bab IV Subbab A.2.d.3'
    },
    {
      id: 'q-bab3-4',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Pengujian Fungsional',
      difficulty: 'Kritis',
      question: 'Alpha testing dilakukan oleh peneliti sendiri sebagai pengembang. Bukankah itu rawan bias?',
      shortAnswer:
        'Benar, keterbatasan independensi penguji memang diakui secara terbuka di naskah, dan dimitigasi dengan menyusun 25 skenario beserta output yang diharapkan secara tertulis sebelum diuji serta melengkapinya dengan pengujian pengguna nyata lewat SUS.',
      talkingPoints: [
        'Secara definisi literatur (Obigbesan et al., 2024), alpha testing memang pengujian internal yang dilakukan oleh pengembang sebelum sistem dibuka ke pengguna akhir.',
        'Untuk menekan subjektivitas, seluruh 25 skenario (positif dan negatif) beserta kondisi awal, input, dan output yang diharapkan dirumuskan tertulis sebelum eksekusi pada laptop dan ponsel.',
        'Penilaian objektif dari luar tim pengembang dilengkapi melalui 30 responden pada tahap pengujian SUS.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c.1 & Bab IV Subbab B.5'
    },
    {
      id: 'q-bab3-11',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Validitas & Reliabilitas',
      difficulty: 'Kritis',
      question: 'Apa itu uji validitas dan reliabilitas, dan bagaimana penerapannya pada keempat instrumen di penelitian Anda (kenapa Black-Box Testing, metrik model, dan waktu respons tidak diuji validitas-reliabilitas statistik)?',
      shortAnswer:
        'Validitas adalah ketepatan alat ukur (mengukur apa yang seharusnya diukur), sedangkan reliabilitas adalah kekonsistenan hasil ukur jika diulang pada kondisi yang sama. Uji validitas dan reliabilitas statistik (seperti korelasi butir dan Cronbach\'s alpha) hanya diperlukan pada instrumen persepsi manusia (alat ukur yang menilai perasaan/pendapat subjektif pengguna lewat kuesioner, yaitu SUS); sedangkan 3 instrumen lain mengukur fakta teknis secara objektif sehingga tidak menggunakan uji statistik kuesioner.',
      talkingPoints: [
        'Definisi ringkas: Validitas = tepat sasaran (misalnya mengukur berat pakai timbangan, bukan meteran). Reliabilitas = konsisten/ajeg (jika diukur ulang pada kondisi sama, hasilnya stabil tidak loncat-loncat).',
        'Apa maksud "instrumen persepsi manusia"? Yaitu alat ukur yang menilai hal-hal di pikiran atau perasaan pengguna yang tidak bisa diukur langsung dengan jam atau rumus komputer (contoh: seberapa mudah, nyaman, atau membingungkan sebuah aplikasi). Karena diukur lewat pernyataan kuesioner yang dijawab subjektif oleh manusia, kalimat yang multitafsir bisa membuat hasil bias; itulah kenapa wajib diuji validitas dan reliabilitasnya.',
        '1. Instrumen Eksperimen Model (scikit-learn: confusion_matrix, classification_report, top_k_accuracy_score): Tidak perlu uji validitas-reliabilitas kuesioner karena merupakan perhitungan matematis deterministik dari pustaka standar yang teruji luas; data prediksi yang sama selalu menghasilkan angka metrik persis sama.',
        '2. Instrumen Alpha Testing / Black-Box Testing (Checklist Guttman 25 skenario): Tidak perlu uji validitas korelasi/Cronbach\'s alpha karena bukan mengukur perasaan/pendapat subjektif manusia, melainkan memverifikasi fakta teknis apakah fitur berjalan sesuai rancangan (Sesuai = 1, Tidak Sesuai = 0). Ketepatannya dijamin lewat ketertelusuran (traceability) 1-ke-1 dengan 15 kebutuhan fungsional dan teknik equivalence partitioning.',
        '3. Instrumen Pengukuran Waktu Respons (performance.now() & log FastAPI): Tidak perlu uji validitas-reliabilitas kuesioner karena memakai API pencatat waktu sistem terstandar (milidetik) yang mengukur besaran fisik waktu secara objektif.',
        '4. Instrumen Kuesioner SUS (10 butir skala Likert 1-5): Satu-satunya instrumen persepsi manusia sehingga WAJIB valid dan reliabel. Validitasnya menggunakan adaptasi Indonesia Sharfina & Santoso (2016) + validasi ahli (expert judgment) oleh dosen pembimbing tanpa revisi (Lampiran 3), sedangkan reliabilitasnya merujuk Cronbach\'s alpha = 0,841 pada 108 responden.'
      ],
      evidenceRef: 'Bab III Subbab E.2 (Instrumen Penelitian) & Lampiran 1-3',
      trapNote: 'Pertanyaan ini sering dipakai penguji untuk menguji pemahaman dasar metodologi. Kuncinya: bedakan mana instrumen "persepsi/sikap manusia" (SUS -> butuh validitas & reliabilitas psikometrik) dan mana instrumen "pengukuran teknis/deterministik" (scikit-learn, black-box checklist, timer -> tidak pakai Cronbach\'s alpha).'
    },
    {
      id: 'q-bab3-6',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Validasi Instrumen',
      difficulty: 'Dasar',
      question: 'Mengapa Anda tidak melakukan uji reliabilitas ulang untuk kuesioner SUS?',
      shortAnswer:
        'Karena penelitian ini mengadopsi instrumen baku SUS versi bahasa Indonesia oleh Sharfina & Santoso (2016) yang sudah teruji validitas muka dan reliabilitasnya (Cronbach alpha 0,841 pada 108 responden), serta penyesuaian redaksi kecil sudah divalidasi oleh dosen pembimbing.',
      talkingPoints: [
        'Satu-satunya perubahan redaksi adalah mengganti "sistem ini" menjadi "sistem Tarteel Space".',
        'Lewis (2018) dan Bangor et al. (2009) menyatakan SUS tidak terpengaruh oleh penyesuaian nama produk sekecil itu.',
        'Kesesuaian redaksi tetap diverifikasi lewat lembar validasi ahli (Lampiran 3) dan dinyatakan layak tanpa revisi.'
      ],
      evidenceRef: 'Bab III Subbab E.2.c'
    },
    {
      id: 'q-bab3-5',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Instrumen SUS',
      difficulty: 'Dasar',
      question: 'Mengapa skor SUS per butir (misal rata-rata Q1 atau Q6 saja) tidak dianalisis secara terpisah?',
      shortAnswer:
        'Karena menurut penciptanya (Brooke, 1996), SUS dirancang sebagai skala gabungan 10 butir (positif dan negatif berselang-seling) sehingga butir tunggal tidak bermakna jika berdiri sendiri.',
      talkingPoints: [
        'Butir ganjil bernada positif dan butir genap bernada negatif untuk memastikan responden membaca pernyataan dengan saksama.',
        'Interpretasi validnya hanya dilakukan pada skor komposit 0-100 yang dirata-ratakan dari seluruh responden lalu dibandingkan ke Sauro-Lewis curved grading scale.'
      ],
      evidenceRef: 'Bab II Subbab A.2.c.2 & Bab III Subbab F.3'
    },
    {
      id: 'q-bab3-3',
      chapterId: 'bab-3',
      chapterLabel: 'Bab 3',
      category: 'Statistik Waktu Respons',
      difficulty: 'Menengah',
      question: 'Mengapa kriteria kelulusan waktu respons menggunakan median, bukan rata-rata (mean)?',
      shortAnswer:
        'Karena data waktu respons jaringan dan server cenderung menceng (skewed) oleh sesekali lonjakan ekstrem seperti cold start, sehingga median lebih jujur menggambarkan pengalaman tipikal pengguna.',
      talkingPoints: [
        'Rata-rata sangat sensitif terhadap satu nilai ekstrem (contohnya percobaan pertama laptop yang mengalami cold start inferensi 90,30 ms dengan end-to-end 887,20 ms).',
        'Meski median dipakai sebagai kriteria utama, nilai rata-rata (298,55 ms laptop; 715,97 ms ponsel), persentil ke-95, min, dan max tetap dilaporkan lengkap untuk transparansi.'
      ],
      evidenceRef: 'Bab III Subbab F.4 & Bab IV Subbab A.2.d.4'
    }
  ]
}
