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
      category: 'Rumusan & Tujuan',
      difficulty: 'Dasar',
      question: 'Apa itu rumusan masalah dan tujuan penelitian, bagaimana cara Anda menuliskannya, serta apa benang merah antara Rumusan Masalah 1 dan 2?',
      shortAnswer:
        'Sesuai Panduan Skripsi UNY 2023 (hal. 16), rumusan masalah adalah penegasan masalah hasil pembatasan yang ditulis dalam bentuk kalimat tanya, sedangkan tujuan penelitian adalah target capaian yang dirumuskan selaras 1 banding 1 dengan rumusan masalah. Benang merahnya: keluaran RM 1 (model CNN-MFCC terbaik) menjadi masukan inti RM 2 (website Tarteel Space).',
      talkingPoints: [
        'Cara menuliskannya: 2 Batasan Masalah di Bab 1.C diturunkan langsung menjadi 2 kalimat tanya di Rumusan Masalah ("Bagaimana mengatasi keterbatasan..."), lalu diubah menjadi 2 kalimat pernyataan target terukur di Tujuan Penelitian ("Mengatasi keterbatasan... dengan...").',
        'RM 1 & Tujuan 1 fokus pada sisi model: mengatasi keterbatasan akurasi dan generalisasi 84 kelas melalui augmentasi pitch-shift dan Gaussian noise dibandingkan baseline.',
        'RM 2 & Tujuan 2 fokus pada sisi sistem: mengatasi keterbatasan aksesibilitas melalui website publik lintas perangkat dengan waktu respons < 1 detik (Nielsen, 1993) dan usability memadai (SUS).'
      ],
      evidenceRef: 'Bab I Subbab D-E & Panduan Skripsi UNY 2023 (hal. 16)'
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
      category: 'Urgensi & Judul',
      difficulty: 'Dasar',
      question: 'Mengapa Anda memilih judul penelitian ini, dan mengapa penelitian ini penting dilakukan?',
      shortAnswer:
        'Judul ini dipilih karena menyatukan tiga komponen kunci yang langsung menjawab masalah nyata dan celah riset: (1) persoalan literasi dasar huruf hijaiyah nasional yang baru 61,51%, (2) celah akurasi & generalisasi model terdahulu yang belum diuji augmentasinya, serta (3) ketiadaan platform web publik lintas perangkat yang cepat (< 1 detik) untuk latihan mandiri pelengkap talaqqi.',
      talkingPoints: [
        'Urgensi keagamaan & sosial: kesalahan makhraj termasuk lahn jaliy yang dapat mengubah makna ayat (Suwaid, 2018), sementara survei Kemenag-BRIN-UI (2023) menunjukkan 38,49% responden belum menguasai pengenalan huruf/harakat dan hanya 44,57% lancar sesuai tajwid.',
        'Urgensi ilmiah: Muqsith et al. (2025) mencatat ketimpangan performa antarkelas pada dataset 53 partisipan dan secara eksplisit merekomendasikan teknik augmentasi data; penelitian ini menindaklanjuti rekomendasi tersebut secara terkontrol.',
        'Urgensi praktis: santri dan pembelajar mandiri butuh media latihan harian di luar jam tatap muka yang bisa langsung diakses lewat browser laptop maupun ponsel tanpa instalasi.'
      ],
      evidenceRef: 'Bab I Subbab A (Latar Belakang) & Subbab F (Manfaat Penelitian)'
    },
    {
      id: 'q-bab1-8',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Metodologi Bab I',
      difficulty: 'Menengah',
      question: 'Apa definisi fenomena, data, dan fakta, serta apa wujud ketiganya dalam konteks penelitian Anda?',
      shortAnswer:
        'Fenomena adalah gejala atau keadaan nyata yang teramati di lapangan, fakta adalah kejadian atau kondisi objektif yang benar-benar terjadi dan dapat diverifikasi, sedangkan data adalah catatan, angka, atau bukti terukur yang merepresentasikan fakta tersebut.',
      talkingPoints: [
        'Fenomena dalam penelitian ini: masih banyaknya umat Muslim dan pembelajar mandiri yang kesulitan melatih ketepatan makhraj huruf hijaiyah secara benar di luar jam pertemuan tatap muka dengan pengajar, sementara aplikasi belajar tajwid yang beredar umumnya masih pasif (hanya menampilkan huruf atau memutar audio).',
        'Fakta dalam penelitian ini: (1) di Kampus Tahfizh, latihan santri di luar pertemuan masih berjalan satu arah lewat pesan suara dengan umpan balik tertunda; (2) riset klasifikasi huruf hijaiyah terdahulu masih berjalan di localhost (Gerhana et al., 2022), terbatas di Android (Muqsith et al., 2025), atau berhenti di tahap pemodelan (Azis & Lestari, 2023), dan belum menguji augmentasi maupun usability.',
        'Data dalam penelitian ini: (1) survei nasional Kemenag-BRIN-UI (2023): pengenalan huruf & harakat 61,51% dan membaca lancar sesuai tajwid 44,57%; (2) akurasi Gerhana et al. (2022) 62,45% pada 28 huruf kasrah; (3) akurasi Muqsith et al. (2025) timpang hingga alif dhammah 34,88% dan ghain dhammah 39,53% dari 53 partisipan (8.904 audio).'
      ],
      evidenceRef: 'Bab I Subbab A & Panduan Skripsi UNY 2023 (hal. 15)',
      trapNote: 'Jangan tertukar antara fakta (kondisi kualitatif/peristiwa terverifikasi) dan data (angka/rekaman terukur). Menyebut definisi singkat dulu lalu langsung memberi contoh konkret dari skripsimu membuat jawaban sangat kuat.'
    },
    {
      id: 'q-bab1-9',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Alur Latar Belakang',
      difficulty: 'Menengah',
      question: 'Jelaskan secara singkat alur penulisan Latar Belakang Masalah dari paragraf pertama hingga terakhir beserta keterkaitan antarparagrafnya!',
      shortAnswer:
        'Latar belakang terdiri dari 9 paragraf yang disusun dengan alur deduktif (piramida terbalik), bergerak sistematis dari urgensi fundamental makharijul huruf, fakta survei nasional, keterbatasan metode konvensional, celah model AI & dataset, celah platform web & usability, penetapan ruang lingkup, hingga usulan solusi dan harapan penelitian.',
      talkingPoints: [
        'Paragraf 1 (Urgensi Fundamental / Kondisi Ideal): menekankan bahwa penguasaan makharijul huruf adalah fondasi membaca Al-Quran karena kesalahan makhraj berisiko mengubah makna (lahn jaliy, Suwaid 2018).',
        'Paragraf 2 (Kesenjangan Empiris -> menyambung P1 dengan kata "Namun"): membenturkan kondisi ideal P1 dengan data survei Kemenag, BRIN, dan UI (2023) yang menunjukkan kemampuan kenal huruf & harakat baru 61,51% dan lancar tajwid 44,57%, lalu menutup dengan tantangan pembelajar mandiri.',
        'Paragraf 3 (Keterbatasan Metode Konvensional & Peluang Teknologi -> menyambung isu belajar mandiri di P2): menjelaskan bahwa koreksi langsung ustadz efektif tetapi memakan waktu dan kurang fleksibel (Al-Fadhli et al., 2023), sehingga speech recognition berpeluang menjadi media umpan balik cepat sebagai pelengkap latihan mandiri.',
        'Paragraf 4 (Potensi & Celah Performa Deep Learning -> mengerucutkan speech recognition di P3): meninjau riset CNN-MFCC terdahulu yang potensial tetapi belum optimal, yaitu Gerhana et al. (2022) sebesar 62,45% (28 huruf kasrah) dan Muqsith et al. (2025) yang 84 model binernya timpang (< 40% pada alif & ghain dhammah).',
        'Paragraf 5 (Akar Masalah Dataset & Dasar Augmentasi -> menjelaskan sebab celah performa di P4): mengaitkan performa rendah tersebut dengan variasi suara terbatas (hanya 53 partisipan pada dataset Muqsith) dan sistem rule-based yang kaku (Al-Fadhli et al., 2023), sehingga menjadi dasar penerapan augmentasi pitch-shift dan Gaussian noise.',
        'Paragraf 6 (Celah Implementasi Platform & Usability -> menyambung sisi teknis model P5 ke sisi pengguna): memaparkan bahwa aplikasi umum masih pasif (audio playback), riset evaluasi terdahulu terbatas di Android/localhost/pemodelan saja, dan belum ada uji usability sehingga dibutuhkan website publik yang diuji kebergunaannya.',
        'Paragraf 7 (Fokus Ruang Lingkup Awal -> membatasi luasnya tajwid sebelum masuk ke solusi): menegaskan bahwa penelitian difokuskan pada huruf hijaiyah tunggal berharakat dasar sebagai fondasi makhraj sebelum kaidah tajwid lanjutan (mad, idgham, ikhfa).',
        'Paragraf 8 (Usulan Solusi & Batas Peran Sistem -> merangkum P1 sampai P7 dengan "Berdasarkan uraian tersebut"): merumuskan perlunya pengembangan model CNN-MFCC ber-augmentasi data yang diimplementasikan ke website publik sebagai sarana pendukung latihan mandiri, bukan pengganti talaqqi dan musyafahah (Aziz et al., 2025).',
        'Paragraf 9 (Penutup & Harapan Kontribusi): menutup latar belakang dengan harapan hadirnya solusi inovatif pembelajaran tajwid berbasis teknologi untuk membantu masyarakat membaca Al-Quran sesuai kaidah.'
      ],
      evidenceRef: 'Bab I Subbab A (Latar Belakang Masalah, 9 Paragraf)'
    },
    {
      id: 'q-bab1-10',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Batasan Masalah',
      difficulty: 'Menengah',
      question: 'Bagaimana cara Anda membatasi masalah, dan mengapa dari 4 identifikasi masalah hanya 2 yang dipilih untuk diselesaikan?',
      shortAnswer:
        'Sesuai Panduan Skripsi UNY 2023 (hal. 15), pembatasan masalah dilakukan dengan memilih masalah yang paling layak diteliti sesuai jangkauan peneliti tanpa mengurangi makna topik. Masalah 1 dan 2 cakupannya terlalu luas di masyarakat dan tidak mungkin diselesaikan oleh satu skripsi saja, sedangkan masalah 3 dan 4 adalah masalah teknis di bidang IT (model AI dan website) yang bisa langsung saya kerjakan dan ukur hasilnya.',
      talkingPoints: [
        'Masalah 1 (rendahnya kemampuan baca Al-Quran nasional 61,51%) dan Masalah 2 (terbatasnya waktu serta akses bimbingan langsung dari pengajar) cakupannya terlalu luas di lapangan. Keduanya saya posisikan sebagai alasan kenapa penelitian ini penting, bukan masalah yang bisa tuntas sendirian hanya dengan satu aplikasi.',
        'Masalah 3 (akurasi model AI terdahulu yang masih terbatas dan timpang karena variasi suara hanya dari 53 partisipan) saya pilih menjadi fokus pertama karena bisa langsung diuji lewat eksperimen augmentasi data dan diukur hasilnya (akurasi, F1-score).',
        'Masalah 4 (belum adanya website publik lintas perangkat yang responsif di bawah 1 detik dan diuji kemudahan pakainya) saya pilih menjadi fokus kedua karena bisa langsung dibangun lewat Tarteel Space dan diuji secara nyata (alpha testing, waktu respons, dan skor SUS).'
      ],
      evidenceRef: 'Bab I Subbab B-C & Panduan Skripsi UNY 2023 (hal. 15)'
    },
    {
      id: 'q-bab1-11',
      chapterId: 'bab-1',
      chapterLabel: 'Bab 1',
      category: 'Target Pengguna & Lokasi',
      difficulty: 'Kritis',
      question: 'Sebenarnya penelitian dan produk Anda ditujukan untuk siapa? Di judul tidak ditulis spesifik penggunanya, tetapi lokasi penelitian Anda tulis di Kampus Tahfizh?',
      shortAnswer:
        'Secara produk, Tarteel Space dirancang untuk masyarakat umum dan pembelajar Al-Quran mandiri lintas perangkat (sehingga judul bersifat umum dan sistem dipublikasikan terbuka di tarteelspace.web.id). Adapun Ma\'had Kampus Tahfizh YPIA Academy ditetapkan sebagai lokasi penggalian kebutuhan (wawancara) dan sumber subjek uji usability (30 santri/alumni) yang merepresentasikan pengguna sasaran paling relevan.',
      talkingPoints: [
        'Alasan judul tidak dikunci ke nama instansi: arsitektur model CNN-MFCC 84 kelas maupun website publik Tarteel Space tidak eksklusif untuk satu lembaga saja, melainkan dapat digunakan siapa pun yang sedang melatih makharijul huruf dasar secara mandiri.',
        'Alasan memilih Kampus Tahfizh YPIA Academy sebagai lokasi & subjek uji: program pembelajarannya memang diselenggarakan daring dengan santri tersebar di berbagai lokasi dan perangkat, serta santri/alumninya sudah mempelajari tahsin dan tahfizh sehingga mampu memberi penilaian kebutuhan dan usability (SUS) yang relevan dan kritis.',
        'Dengan kata lain: populasi manfaat produknya adalah pembelajar Al-Quran mandiri secara luas, sedangkan subjek pengujiannya adalah 30 santri aktif dan alumni Kampus Tahfizh yang dipilih secara purposive sampling.'
      ],
      evidenceRef: 'Bab I Subbab F (Manfaat Praktis) & Bab III Subbab C-D (Tempat & Subjek)',
      trapNote: 'Pertanyaan ini sering dipakai penguji untuk mengecek konsistensi antara judul, manfaat, dan Bab III. Bedakan secara tegas antara "sasaran pengguna produk secara luas" dan "subjek pengujian di lokasi penelitian".'
    }
  ]
}
