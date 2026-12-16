import type { ChapterData } from '../../types/study'

export const bab1Data: ChapterData = {
  id: 'bab-1',
  number: '01',
  roman: 'BAB I',
  slug: 'bab-1',
  shortTitle: 'Pendahuluan',
  title: 'Pendahuluan',
  subtitle: 'Latar belakang literasi Al-Quran, keterbatasan model terdahulu, rumusan masalah, tujuan, dan manfaat penelitian.',
  readingMinutes: 6,
  coreObjective:
    'Meyakinkan penguji mengapa masalah ini nyata (data survei Kemenag + celah riset Muqsith & Gerhana) dan mengapa solusinya harus menggabungkan augmentasi data CNN-MFCC dengan platform website publik.',
  alignmentNote:
    'Setiap poin di Rumusan Masalah (2 butir) dipetakan 1:1 ke Tujuan Penelitian (Bab 1), Pertanyaan Penelitian (Bab 2), Desain 2 Jalur (Bab 3), Hasil (Bab 4), dan Simpulan (Bab 5).',
  keyStats: [
    { label: 'Kenal huruf & harakat (Kemenag 2023)', value: '61,51%', note: 'Survei nasional Kemenag, BRIN, dan UI' },
    { label: 'Baca lancar sesuai tajwid', value: '44,57%', note: 'Menunjukkan persoalan muncul sejak level huruf' },
    { label: 'Akurasi Gerhana et al. (2022)', value: '62,45%', note: '28 huruf kasrah saja, localhost:5000' },
    { label: 'Partisipan dataset Muqsith (2025)', value: '53 orang', note: 'Beberapa kelas biner < 40% (alif & ghain dhammah)' }
  ],
  sections: [
    {
      id: 'bab1-latar-belakang',
      code: '1.A',
      title: 'Latar Belakang Masalah',
      summary:
        'Kesalahan makhraj huruf hijaiyah termasuk lahn jaliy yang dapat mengubah makna ayat, sementara kemampuan literasi dasar Al-Quran secara nasional masih perlu ditingkatkan dan pembelajar mandiri membutuhkan umpan balik cepat sebagai pelengkap talaqqi.',
      points: [
        'Survei nasional Kemenag bersama BRIN dan UI (2023): kemampuan mengenali huruf dan harakat baru 61,51%, sedangkan membaca lancar sesuai tajwid hanya 44,57%.',
        'Metode koreksi langsung oleh pengajar (talaqqi dan musyafahah) tetap utama dan tidak tergantikan (Aziz et al., 2025), tetapi memakan waktu dan belum fleksibel bagi pembelajar mandiri di luar jam pertemuan (Al-Fadhli et al., 2023).',
        'Penelitian Gerhana et al. (2022) memakai CNN-MFCC pada 28 huruf kasrah memperoleh akurasi 62,45% dan hanya berjalan di localhost.',
        'Penelitian Muqsith et al. (2025) membangun 84 model biner dengan rata-rata 83,80%, tetapi performanya timpang: alif dhammah 34,88% dan ghain dhammah 39,53%, dengan variasi penutur terbatas pada 53 partisipan.',
        'Celah platform: riset terdahulu masih berupa aplikasi Android (Brata et al., 2022; Muqsith et al., 2025), website localhost (Gerhana et al., 2022), atau berhenti di pemodelan (Azis & Lestari, 2023), serta belum mengevaluasi usability maupun ambang waktu respons.'
      ],
      callout: {
        kind: 'justification',
        title: 'Catatan Penting Saat Ditanya Penguji: Perbandingan dengan Muqsith et al. (2025)',
        body: 'Jangan pernah mengklaim akurasi 85,26% langsung "mengalahkan" 83,80% secara matematis. Di naskah sudah ditegaskan: Muqsith memakai 84 model biner (benar/kurang), sedangkan penelitian ini memakai 1 model multi-kelas 84 kelas. Angka Muqsith dipakai sebagai gambaran ketidakmerataan performa antarkelas, bukan pembanding langsung.'
      }
    },
    {
      id: 'bab1-fenomena',
      code: '1.A+',
      title: 'Fenomena Penelitian (Definisi & Pemetaan pada Skripsi Ini)',
      summary:
        'Fenomena penelitian adalah fakta, gejala, atau peristiwa nyata yang teramati di lapangan maupun sumber data aktual yang memperlihatkan kesenjangan (gap) antara kondisi ideal yang diharapkan (das sollen) dengan kenyataan yang terjadi (das sein), sehingga menjadi pijakan rasional mengapa penelitian layak dan mendesak dilakukan.',
      points: [
        'Definisi inti: Fenomena penelitian bukan sekadar opini atau asumsi pribadi, melainkan gejala empiris yang dapat dibuktikan lewat observasi langsung, wawancara lapangan, laporan lembaga resmi, dan temuan penelitian terdahulu (selaras dengan Panduan Skripsi UNY 2023 hal. 15 mengenai kesenjangan kenyataan vs harapan di Latar Belakang).',
        'Fenomena empiris di lapangan (pembelajaran): Idealnya pembelajar Al-Quran mampu melafalkan makharijul huruf dengan tepat sejak tahap dasar agar terhindar dari lahn jaliy dan memperoleh koreksi cepat saat berlatih mandiri. Kenyataannya, survei Kemenag-BRIN-UI (2023) mencatat pengenalan huruf & harakat baru 61,51% (lancar tajwid 44,57%), dan wawancara di Kampus Tahfizh YPIA Academy menunjukkan latihan mandiri santri masih satu arah lewat pesan suara dengan umpan balik pengajar yang tertunda.',
        'Fenomena teknologis (riset terdahulu): Idealnya sistem evaluasi pelafalan berbasis AI memiliki akurasi merata di seluruh 84 kelas huruf-harakat, tahan terhadap variasi penutur/lingkungan, serta mudah diakses lintas perangkat secara instan (< 1 detik). Kenyataannya, model terdahulu masih terbatas variasi datanya (53 partisipan, beberapa kelas < 40% di Muqsith et al., 2025; 62,45% di Gerhana et al., 2022), belum memakai augmentasi maupun fitur Delta/Delta-Delta, serta belum tersedia sebagai website publik yang teruji usability dan waktu responsnya.'
      ],
      tables: [
        {
          caption: 'Pemetaan 5 Tahap Penemuan Fenomena Penelitian pada Skripsi Tarteel Space',
          headers: ['Tahap', 'Prinsip Umum', 'Penerapan Nyata pada Skripsimu'],
          rows: [
            ['1. Amati lingkungan sekitar', 'Catat hal yang tidak berjalan ideal atau dikeluhkan di lapangan.', 'Wawancara pengurus Kampus Tahfizh YPIA Academy: latihan santri di luar talaqqi masih satu arah lewat voice note dan koreksi ustadz tertunda.'],
            ['2. Baca sumber data aktual', 'Cari angka resmi & riset terdahulu untuk menguatkan gejala.', 'Survei Kemenag-BRIN-UI (2023): kenal huruf/harakat 61,51%, lancar tajwid 44,57%. Gerhana (2022): 62,45% di localhost. Muqsith (2025): 53 partisipan, kelas alif_dommah 34,88% & ghain_dommah 39,53%.'],
            ['3. Identifikasi kesenjangan (Gap)', 'Bandingkan kondisi ideal (das sollen) vs kondisi nyata (das sein).', 'Gap 1 (Pembelajaran): butuh latihan mandiri cepat & objektif, tapi umpan balik konvensional terbatas waktu. Gap 2 (Model & Platform): butuh model 84 kelas general & web publik < 1 dtk, tapi riset lama timpang antarkelas dan terbatas di Android/localhost.'],
            ['4. Persempit fokus', 'Pilih masalah paling relevan & layak diteliti (ada data, terukur).', 'Dibatasi pada 2 fokus: (1) augmentasi pitch-shift & Gaussian noise pada CNN-MFCC 84 kelas huruf tunggal; (2) implementasi web publik Tarteel Space (< 1 dtk, SUS memadai).'],
            ['5. Cek keaslian & urgensi', 'Pastikan ada research gap dan alasan penting diteliti sekarang.', 'Menjawab 4 research gap sekaligus: fitur dinamis Delta/Delta-Delta, augmentasi terkontrol bebas data leakage, web publik lintas perangkat tanpa instalasi, serta uji Alpha + SUS + ambang Nielsen (1993).']
          ]
        }
      ],
      callout: {
        kind: 'connection',
        title: 'Cara Menjawab Cepat (30 Detik) Jika Ditanya "Apa Fenomena Penelitian Anda?"',
        body: 'Sampaikan dua lapis fenomena: (1) Fenomena empiris pembelajaran, yakni masih rendahnya literasi dasar huruf-harakat Al-Quran (61,51%, Kemenag 2023) dan tertundanya umpan balik latihan mandiri santri di Kampus Tahfizh; serta (2) Fenomena celah teknologi, yakni model evaluasi huruf hijaiyah terdahulu masih timpang akibat minimnya variasi penutur dan belum tersedia sebagai website publik lintas perangkat yang responsif di bawah 1 detik.'
      }
    },
    {
      id: 'bab1-identifikasi-batasan',
      code: '1.B - 1.C',
      title: 'Identifikasi & Batasan Masalah',
      summary:
        'Dari 4 masalah yang teridentifikasi, penelitian membatasi ruang lingkup secara tegas pada 2 masalah inti yang paling layak diselesaikan secara terukur.',
      points: [
        '4 Identifikasi Masalah: (1) Rendahnya literasi dasar Al-Quran nasional; (2) Keterbatasan umpan balik cepat bagi pembelajar mandiri; (3) Keterbatasan akurasi & generalisasi model karena variasi data minim (53 partisipan); (4) Keterbatasan platform evaluasi publik lintas perangkat yang responsif (< 1 detik) dan teruji usability-nya.',
        'Batasan 1 (Jalur Model): Fokus pada pengaruh augmentasi data (pitch-shift dan Gaussian noise) terhadap akurasi & generalisasi model klasifikasi 84 kelas (28 huruf x 3 harakat dasar: fathah, kasrah, dhammah) pada huruf tunggal, belum mencakup hukum tajwid lanjutan seperti mad, idgham, atau ikhfa.',
        'Batasan 2 (Jalur Sistem): Fokus pada implementasi model terbaik ke website publik lintas perangkat dengan target waktu respons end-to-end < 1 detik (Nielsen, 1993) dan evaluasi usability (SUS).'
      ]
    },
    {
      id: 'bab1-rumusan-tujuan',
      code: '1.D - 1.E',
      title: 'Rumusan Masalah & Tujuan Penelitian',
      summary:
        'Dua rumusan masalah dan dua tujuan penelitian yang berpasangan secara presisi antara eksperimen model dan implementasi sistem web.',
      points: [
        'Rumusan & Tujuan 1: Mengatasi keterbatasan akurasi dan kemampuan generalisasi model CNN-MFCC dalam mengklasifikasikan 84 kelas huruf hijaiyah akibat minimnya variasi data latih melalui augmentasi data (pitch-shift dan Gaussian noise) dibandingkan baseline tanpa augmentasi.',
        'Rumusan & Tujuan 2: Mengatasi keterbatasan aksesibilitas platform evaluasi pelafalan dengan mengimplementasikan model terbaik ke sistem berbasis website publik lintas perangkat, waktu respons end-to-end di bawah 1 detik (batas menjaga alur berpikir menurut Nielsen, 1993), dan usability memadai berdasarkan SUS.'
      ]
    },
    {
      id: 'bab1-manfaat',
      code: '1.F',
      title: 'Manfaat Penelitian (Teoritis & Praktis)',
      summary:
        'Kontribusi ilmiah pada pemrosesan sinyal wicara fonem Arab dan kontribusi praktis bagi santri, pengajar, dan institusi.',
      points: [
        'Manfaat Teoritis: Menambah rujukan empiris pengaruh augmentasi data pada kombinasi CNN-MFCC untuk speech processing fonem bahasa Arab dengan dataset berskala lokal.',
        'Bagi Pengguna (Santri): Media latihan mandiri makharijul huruf dengan umpan balik cepat dan objektif tanpa menggantikan peran ustadz.',
        'Bagi Pengajar: Instrumen pendukung untuk penugasan latihan mandiri terukur di luar jam tatap muka.',
        'Bagi Institusi: Purwarupa teknologi pendidikan Islam berbasis AI yang mudah diakses lintas perangkat.'
      ]
    }
  ],
  questions: [
    {
      id: 'q-bab1-1',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Latar Belakang',
      difficulty: 'Dasar',
      question: 'Mengapa penelitian ini hanya memfokuskan evaluasi pada huruf hijaiyah tunggal berharakat dasar, belum sampai tingkat kata, ayat, atau hukum tajwid?',
      shortAnswer:
        'Karena ketepatan makhraj pada huruf tunggal berharakat adalah fondasi paling awal sebelum hukum tajwid lanjutan dapat dievaluasi, sekaligus sesuai dengan data survei Kemenag (2023) bahwa pengenalan huruf dan harakat sendiri baru 61,51%.',
      talkingPoints: [
        'Secara ilmu tajwid (Suwaid, 2018), kesalahan makhraj termasuk lahn jaliy yang dapat mengubah makna ayat secara fatal.',
        'Secara empiris, survei Kemenag-BRIN-UI (2023) menunjukkan masalah sudah muncul di level huruf dan harakat (61,51%), bukan hanya di level kelancaran tajwid (44,57%).',
        'Secara teknis, klasifikasi 84 kelas huruf tunggal sudah menantang karena kemiripan akustik makhraj yang berdekatan (seperti zha dan dzal), sehingga menjadi pijakan terukur sebelum diperluas ke kata atau kalimat pada penelitian selanjutnya.'
      ],
      evidenceRef: 'Bab I Subbab A (Latar Belakang) & Bab V Subbab C (Saran)',
      trapNote: 'Hindari menjawab "karena keterbatasan waktu saja". Tekankan urutan pedagogis tajwid dan bukti empiris survei Kemenag.'
    },
    {
      id: 'q-bab1-2',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Latar Belakang',
      difficulty: 'Kritis',
      question: 'Apakah Tarteel Space dimaksudkan untuk menggantikan peran guru atau ustadz dalam belajar membaca Al-Quran?',
      shortAnswer:
        'Tidak. Sistem ini secara tegas diposisikan sebagai sarana pendukung latihan mandiri (pelengkap), bukan pengganti bimbingan langsung guru.',
      talkingPoints: [
        'Dalam tradisi pembelajaran Al-Quran, metode talaqqi dan musyafahah (berhadapan langsung dengan pengajar) tetap merupakan pendekatan utama (Aziz et al., 2025).',
        'Masalah di lapangan (hasil wawancara Kampus Tahfizh) adalah latihan santri di luar jam pertemuan berjalan satu arah lewat voice note dan umpan balik tertunda.',
        'Tarteel Space mengisi celah latihan mandiri harian agar santri mendapat umpan balik instan, lalu hasil akhirnya tetap dikonfirmasi pengajar saat pertemuan talaqqi.'
      ],
      evidenceRef: 'Bab I Subbab A & Bab V Subbab B (Implikasi poin 2)'
    },
    {
      id: 'q-bab1-3',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Komparasi Riset',
      difficulty: 'Kritis',
      question: 'Di Bab 1 disebut akurasi Muqsith et al. (2025) 83,80% dan hasil Anda 85,26%. Berarti model Anda lebih unggul 1,46% dari Muqsith?',
      shortAnswer:
        'Tidak bisa dibandingkan langsung secara angka karena formulasi tugasnya berbeda: Muqsith memakai 84 model klasifikasi biner, sedangkan penelitian ini memakai 1 model multi-kelas 84 kelas.',
      talkingPoints: [
        'Pada Muqsith et al. (2025), setiap kombinasi huruf-harakat dilatih sebagai model biner terpisah ("benar" vs "kurang").',
        'Pada penelitian ini, satu model CNN tunggal harus membedakan sekaligus 84 kelas dengan output Softmax, yang secara ruang keputusan jauh lebih kompleks.',
        'Pembanding yang adil (apple-to-apple) dalam penelitian ini adalah Skenario A (tanpa augmentasi: 83,99%) melawan Skenario B (dengan augmentasi: 85,26%) pada data uji dan arsitektur yang identik.'
      ],
      evidenceRef: 'Bab I Subbab A & Bab II Subbab B (Penelitian Relevan)',
      trapNote: 'Ini jebakan klasik penguji. Mengakui bahwa keduanya tidak bisa dibanding langsung justru menunjukkan pemahaman metodologi yang matang.'
    },
    {
      id: 'q-bab1-4',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Platform & Target',
      difficulty: 'Menengah',
      question: 'Mengapa target waktu respons ditetapkan di bawah 1 detik, bukan di bawah 0,1 detik atau 3 detik?',
      shortAnswer:
        'Mengacu pada tiga ambang batas respons Nielsen (1993): 0,1 detik tidak realistis untuk proses jaringan + inferensi server, sementara 1 detik adalah batas maksimal agar alur berpikir pengguna tidak terputus.',
      talkingPoints: [
        'Nielsen (1993) menetapkan tiga batas: 0,1 detik (terasa seketika), 1 detik (alur berpikir pengguna tetap utuh), dan 10 detik (batas mempertahankan perhatian).',
        'Karena sistem web mengirim audio ke server, mengekstrak MFCC, menjalankan model, dan menyimpan ke MySQL, target 0,1 detik tidak realistis.',
        'Jika melebihi 1 detik, jeda mulai terasa mengganggu ritme latihan pelafalan berulang, sehingga 1 detik adalah ambang teoritis yang paling tepat.'
      ],
      evidenceRef: 'Bab I Subbab E & Bab II Subbab A.2.c (Waktu Respons)'
    },
    {
      id: 'q-bab1-5',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Rumusan Masalah',
      difficulty: 'Dasar',
      question: 'Apa benang merah antara Rumusan Masalah 1 dan Rumusan Masalah 2 dalam skripsi Anda?',
      shortAnswer:
        'Keluaran dari Rumusan Masalah 1 (model CNN-MFCC terbaik dengan augmentasi) menjadi masukan inti yang diintegrasikan pada Rumusan Masalah 2 (sistem website Tarteel Space).',
      talkingPoints: [
        'RM 1 fokus pada kualitas kecerdasan buatan di balik layar: meningkatkan akurasi dan generalisasi klasifikasi 84 kelas melalui augmentasi.',
        'RM 2 fokus pada kebermanfaatan nyata di tangan pengguna: bagaimana model terbaik tersebut bisa diakses publik lintas perangkat secara cepat (< 1 detik) dan mudah digunakan (SUS).',
        'Keduanya menjawab dua celah utama riset sebelumnya yang sering berhenti di pemodelan saja atau di platform terbatas.'
      ],
      evidenceRef: 'Bab I Subbab D & Bab II Subbab C (Kerangka Pikir Gambar 4 & 5)'
    },
    {
      id: 'q-bab1-6',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Aksesibilitas',
      difficulty: 'Menengah',
      question: 'Mengapa memilih platform berbasis website dibanding aplikasi mobile native Android seperti penelitian sebelumnya?',
      shortAnswer:
        'Agar dapat diakses publik lintas perangkat (laptop, Android, iOS) lewat peramban tanpa perlu instalasi dan cukup dikelola dalam satu basis kode.',
      talkingPoints: [
        'Aplikasi native (seperti Android pada Brata et al., 2022 dan Muqsith et al., 2025) bergantung pada satu sistem operasi (device-dependent) dan mengharuskan instalasi (Franchitti, 2024).',
        'Santri Kampus Tahfizh belajar secara daring dengan perangkat beragam (laptop, iPhone/iOS, Android).',
        'Dengan website responsif (Nuxt + Tailwind) di HTTPS publik, cukup buka URL tarteelspace.web.id dan langsung bisa merekam suara lewat browser.'
      ],
      evidenceRef: 'Bab I Subbab A & Bab II Subbab A.2.a'
    },
    {
      id: 'q-bab1-7',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Fenomena Penelitian',
      difficulty: 'Dasar',
      question: 'Apa yang dimaksud dengan fenomena penelitian, dan apa fenomena nyata yang melatarbelakangi skripsi Anda?',
      shortAnswer:
        'Fenomena penelitian adalah fakta atau gejala nyata yang memperlihatkan kesenjangan antara kondisi ideal (das sollen) dan kondisi aktual (das sein). Pada skripsi ini, fenomenanya terdiri dari dua lapis: kesenjangan literasi & umpan balik latihan mandiri huruf hijaiyah di lapangan, serta keterbatasan generalisasi model dan aksesibilitas platform evaluasi pada riset terdahulu.',
      talkingPoints: [
        'Bukti data aktual (fenomena pembelajaran): Survei Kemenag-BRIN-UI (2023) mencatat pengenalan huruf & harakat baru 61,51% dan membaca sesuai tajwid 44,57%, diperkuat wawancara Kampus Tahfizh YPIA Academy bahwa latihan mandiri santri masih satu arah via pesan suara dengan koreksi tertunda.',
        'Bukti riset terdahulu (fenomena teknologi): Model Muqsith et al. (2025) yang hanya memakai 53 partisipan menghasilkan akurasi timpang (alif_dommah 34,88%, ghain_dommah 39,53%) dan berbentuk Android native, sedangkan Gerhana et al. (2022) baru 62,45% pada 28 huruf kasrah di localhost.',
        'Dari kesenjangan tersebut, fokus dipersempit secara terukur pada augmentasi data CNN-MFCC 84 kelas dan implementasi website publik lintas perangkat (Tarteel Space) yang responsif < 1 detik dan teruji usability-nya.'
      ],
      evidenceRef: 'Bab I Subbab A (Latar Belakang) & Panduan Skripsi UNY 2023 hal. 15'
    }
  ]
}
