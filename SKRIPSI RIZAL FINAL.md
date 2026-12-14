## PENGEMBANGAN MODEL CNN-MFCC DENGAN AUGMENTASI DATA

## UNTUK EVALUASI PELAFALAN HURUF HIJAIYAH BERBASIS

## WEBSITE

# HALAMAN JUDUL

## TUGAS AKHIR SKRIPSI

Ditulis untuk memenuhi sebagian persyaratan guna mendapatkan gelar Sarjana Teknik Program Studi Teknologi Informasi

## Oleh:

## RIZAL HARYAPUTRA

## NIM 23051130013

## DEPARTEMEN PENDIDIKAN TEKNIK ELEKTRONIKA DAN

## INFORMATIKA

## FAKULTAS TEKNIK

## UNIVERSITAS NEGERI YOGYAKARTA

## 2026

## PENGEMBANGAN MODEL CNN-MFCC DENGAN AUGMENTASI DATA

## UNTUK EVALUASI PELAFALAN HURUF HIJAIYAH BERBASIS

## WEBSITE

Rizal Haryaputra NIM 23051130013

# ABSTRAK

Penelitian ini bertujuan untuk: (1) mengatasi keterbatasan akurasi dan generalisasi model CNN berbasis MFCC dalam mengklasifikasikan 84 kelas pelafalan huruf hijaiyah melalui augmentasi data; dan (2) mengimplementasikan model terbaik ke dalam sistem berbasis *website* yang dapat diakses publik lintas perangkat dengan waktu respons di bawah satu detik dan *usability* memadai. Penelitian ini merupakan penelitian dan pengembangan dengan dua jalur: eksperimen model dan pengembangan sistem Tarteel Space menggunakan model *waterfall*. Eksperimen membandingkan model tanpa augmentasi dan dengan augmentasi *pitch shifting* dan *Gaussian noise* pada *dataset* sekunder 8.904 audio. Penelitian dilaksanakan pada September–Desember 2026 di Ma’had Kampus Tahfizh YPIA Academy, Sleman, dengan subjek 30 santri aktif dan alumni yang dipilih secara *purposive sampling*. Data dikumpulkan melalui wawancara, studi dokumen, eksperimen model, *alpha testing*, kuesioner *System Usability Scale* (SUS), dan pengukuran waktu respons. Kuesioner SUS mengacu pada versi bahasa Indonesia yang telah teruji validitas mukanya dan reliabel (*alpha* 0,841). Data dianalisis secara deskriptif kuantitatif menggunakan *accuracy* dan *macro F1-score*, persentase kelengkapan fungsi, *curved grading scale* SUS, serta perbandingan waktu respons dengan ambang satu detik. Hasilnya menunjukkan augmentasi meningkatkan akurasi uji dari 83,99% menjadi 85,26% dan menyempitkan *generalization gap* dari 10,49% menjadi 9,80%. Sistem lolos seluruh skenario *alpha testing* (100%), memiliki median waktu respons 240,25 ms (laptop) dan 772,00 ms (ponsel), serta memperoleh nilai SUS 80,92 (nilai A). Dengan demikian, augmentasi meningkatkan performa model, dan sistem dapat diakses lintas perangkat secara responsif dengan *usability* memadai. Penelitian selanjutnya disarankan memperbanyak variasi data latih dan menguji model pada rekaman pengguna nyata. **Kata kunci:** Ekstraksi Fitur, Pembelajaran Al-Qur’an, Pembelajaran Mesin, Pengenalan Ucapan, Tajwid

ii

## DEVELOPMENT OF A CNN-MFCC MODEL WITH DATA

## AUGMENTATION FOR WEBSITE-BASED HIJAIYAH LETTER

## PRONUNCIATION EVALUATION

Rizal Haryaputra NIM 23051130013

# ABSTRACT

This study aims to: (1) overcome the limited accuracy and generalization of an MFCC-based CNN model in classifying 84 *hijaiyah* pronunciation classes through data augmentation; and (2) implement the best model into a website-based system publicly accessible across devices with sub-second response time and adequate usability. This research and development study had two tracks: a model experiment and Tarteel Space system development using the *waterfall* model. The experiment compared models without and with pitch shifting and Gaussian noise augmentation using 8,904 secondary audio files. It was conducted in September–December 2026 at Ma'had Kampus Tahfizh YPIA Academy, Sleman, involving 30 active students and alumni selected by purposive sampling. Data were collected through interviews, document study, model experiments, *alpha testing*, a System Usability Scale (SUS) questionnaire, and response time measurement. The Indonesian SUS version used has face validity and reliability (alpha 0.841). Data were analyzed descriptively and quantitatively using accuracy, macro F1-score, functional completeness percentage, the SUS curved grading scale, and the one-second threshold. Results show that augmentation increased test accuracy from 83.99% to

85.26% and narrowed the generalization gap from 10.49% to 9.80%. The system passed all *alpha testing* scenarios (100%), achieved median response times of
240.25 ms (laptop) and 772.00 ms (phone), and obtained a SUS score of 80.92 (grade A). Thus, augmentation improved model performance, and the system is accessible across devices, responsive, and adequately usable. Future studies should increase training data variation and test the model on real user recordings. **Keywords:** Feature Extraction, Machine Learning, Quran Learning, Speech Recognition, Tajweed
iii

# SURAT PERNYATAAN KEASLIAN KARYA

iv

# LEMBAR PERSETUJUAN

## PENGEMBANGAN MODEL CNN-MFCC DENGAN AUGMENTASI DATA

## UNTUK EVALUASI PELAFALAN HURUF HIJAIYAH BERBASIS

## WEBSITE

## TUGAS AKHIR SKRIPSI

## RIZAL HARYAPUTRA NIM 23051130013

Telah disetujui untuk dipertahankan di depan Tim Penguji Tugas Akhir Skripsi Fakultas Teknik Universitas Negeri Yogyakarta Tanggal:

Koordinator Program Studi Dosen Pembimbing

Nurkhamid, S.Si., M.Kom., Ph.D. Handaru Jati, S.T., M.M., M.T., Ph.D. NIP. 19680707 199702 1 001 NIP. 19740511 199903 1 002

v

# LEMBAR PENGESAHAN

## PENGEMBANGAN MODEL CNN-MFCC DENGAN AUGMENTASI DATA

## UNTUK EVALUASI PELAFALAN HURUF HIJAIYAH BERBASIS

## WEBSITE

## TUGAS AKHIR SKRIPSI

## RIZAL HARYAPUTRA NIM 23051130013

Telah dipertahankan di depan Tim Penguji Tugas Akhir Skripsi Program Studi Teknologi Informasi Fakultas Teknik Universitas Negeri Yogyakarta Tanggal:

## TIM PENGUJI

|Nama/Jabatan|Tanda Tangan|Tanggal|
|---|---|---|
|Handaru Jati, S.T., M.M., M.T., Ph.D.|||
|(Ketua Tim Penguji/Pembimbing)|……………|……………|
|Nama Sekretaris Tim Penguji|||
|(Sekretaris Tim Penguji)|……………|……………|
|Nama Penguji Utama|||
|(Penguji Utama)|……………|……………|

Yogyakarta, ………………….. Fakultas Teknik Universitas Negeri Yogyakarta Dekan,

Prof. Dr. Ir. Mutiara Nugraheni, S.TP., M.Si. NIP. 19770131 200212 2 001

vi

||MOTTO|
|---|---|
||“Sebaik-baik kalian adalah orang yang mempelajari Al-Qur’an dan mengajarkannya.” (HR. Al-Bukhari no. 5027) “Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan ada kemudahan.” (QS. Al-Insyirah: 5–6)|
||vii|

# HALAMAN PERSEMBAHAN

Alhamdulillah, dengan rahmat Allah Subhanahu wa Ta'ala, skripsi ini dapat terselesaikan. Dengan penuh rasa syukur dan kasih, karya ini saya persembahkan kepada:

1. Bapak saya, Haryanto, dan ibu saya, Suyatmi, terima kasih atas kasih sayang tanpa syarat, doa yang tidak pernah putus, dan pengorbanan yang tak terhitung. Terima kasih telah percaya kepada saya, bahkan pada saat saya sendiri ragu pada kemampuan saya.
2. Adik saya, Raihaan Akmal Faris, terima kasih atas keceriaan, dukungan, dan semangat yang selalu menemani saya di setiap langkah.
3. Keluarga besar, terima kasih atas doa dan dukungan yang selalu menyertai perjalanan saya.
4. Seseorang yang namanya tidak dapat saya sebutkan, teman seperjuangan saya, terima kasih telah berjalan bersama saya melewati proses bimbingan dan revisi hingga akhir.
5. Teman-teman kelas dan teman-teman seperjuangan, terima kasih atas kebersamaan, bantuan, dan semangat yang diberikan selama masa perkuliahan.
6. Teman-teman Wisma Muslim, terima kasih telah menjadi keluarga kedua di perantauan atas kebersamaan, nasihat, dan dukungan yang menguatkan saya.
7. Terakhir, untuk diri saya sendiri, terima kasih karena telah memilih untuk bertahan, tidak menyerah, dan terus melangkah hingga sampai di titik ini.
viii

# KATA PENGANTAR

Puji dan syukur senantiasa penulis panjatkan ke hadirat Allah Subhanahu wa Ta’ala atas rahmat dan karunia-Nya sehingga penyusunan Tugas Akhir Skripsi ini dapat terselesaikan dengan baik. Tugas Akhir Skripsi yang berjudul “Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk Evaluasi Pelafalan Huruf Hijaiyah Berbasis *Website*” ini disusun untuk memenuhi sebagian persyaratan guna memperoleh gelar Sarjana Teknik. Terselesaikannya Tugas Akhir Skripsi ini tidak lepas dari bantuan dan peran berbagai pihak. Oleh karena itu, dengan segala kerendahan hati penulis mengucapkan terima kasih kepada yang terhormat:

1. Prof. Dr. Ir. Mutiara Nugraheni, S.TP., M.Si., selaku Dekan Fakultas Teknik Universitas Negeri Yogyakarta yang telah memberikan persetujuan pelaksanaan Tugas Akhir Skripsi.
2. Nurkhamid, S.Si., M.Kom., Ph.D., selaku Koordinator Program Studi Teknologi Informasi yang telah memberikan izin penelitian.
3. Handaru Jati, S.T., M.M., M.T., Ph.D., selaku dosen pembimbing Tugas Akhir Skripsi sekaligus validator instrumen penelitian yang dengan sabar membimbing serta memberikan semangat, dukungan, dan arahan selama penyusunan Tugas Akhir Skripsi.
4. Ustaz Wahyu Sigit Permadi, S.Pd., selaku Mudir YPIA Academy yang telah memberikan izin dan bantuan dalam pelaksanaan penelitian.
5. Ustaz Ghozi Bardi, S.S., selaku staf akademik Kampus Tahfizh yang telah bersedia diwawancarai, serta seluruh staf dan karyawan YPIA Academy yang telah membantu kelancaran penelitian.
6. Seluruh santri dan alumni Kampus Tahfizh yang telah bersedia menjadi responden penelitian.
7. Seluruh dosen Program Studi Teknologi Informasi yang telah memberikan ilmu pengetahuan dan wawasan yang sangat bermanfaat dalam penyusunan Tugas Akhir Skripsi ini.
8. Semua pihak yang tidak dapat penulis sebutkan satu per satu yang telah membantu kelancaran penyusunan Tugas Akhir Skripsi ini.
ix

|Akhir kata, penulis menyadari bahwa Tugas Akhir Skripsi ini masih jauh dari sempurna. Oleh karena itu, penulis dengan lapang dada menerima segala bentuk masukan, saran, maupun kritik yang membangun demi penyempurnaannya. Semoga bantuan yang telah diberikan bermanfaat dan mendapatkan balasan kebaikan dari Allah Subhanahu wa Ta’ala. Penulis berharap Tugas Akhir Skripsi ini dapat bermanfaat bagi pembaca atau pihak lain yang membutuhkan.|semua pihak menjadi amalan yang||
|---|---|---|
||Yogyakarta, 04 Desember 2026 Penulis,||
||Rizal Haryaputra NIM 23051130013||
|x|||

# DAFTAR ISI

Halaman
HALAMAN JUDUL............................................................................................... i
ABSTRAK.............................................................................................................. ii
ABSTRACT........................................................................................................... iii
SURAT PERNYATAAN KEASLIAN KARYA .................................................... iv
LEMBAR PERSETUJUAN....................................................................................v
LEMBAR PENGESAHAN................................................................................... vi
MOTTO................................................................................................................ vii
HALAMAN PERSEMBAHAN.......................................................................... viii
KATA PENGANTAR............................................................................................. ix
DAFTAR ISI.......................................................................................................... xi
DAFTAR TABEL................................................................................................ xiii
DAFTAR GAMBAR.............................................................................................xv
DAFTAR LAMPIRAN........................................................................................ xvi
BAB I PENDAHULUAN........................................................................................1

A. Latar Belakang Masalah.............................................................................. 1
B. Identifikasi Masalah.................................................................................... 5
C. Batasan Masalah.......................................................................................... 6
D. Rumusan Masalah....................................................................................... 7
E. Tujuan Penelitian......................................................................................... 8
F. Manfaat Penelitian...................................................................................... 8
BAB II KAJIAN PUSTAKA.................................................................................10

A. Kajian Teori............................................................................................... 10
1. Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk
Klasifikasi Pelafalan Huruf Hijaiyah............................................................ 10

2. Sistem Evaluasi Pelafalan Huruf Hijaiyah Berbasis *Website*................ 26
B. Hasil Penelitian yang Relevan.................................................................. 38
C. Kerangka Pikir.......................................................................................... 46
D. Pertanyaan Penelitian................................................................................ 47
BAB III METODE PENELITIAN........................................................................49

A. Jenis atau Desain Penelitian...................................................................... 49
xi

B. Prosedur Pengembangan........................................................................... 50
1. Jalur *Machine Learning*........................................................................ 50
2. Jalur Pengembangan Aplikasi *Website*.................................................. 52
C. Tempat dan Waktu Penelitian.................................................................... 55
1. Tempat Penelitian.................................................................................. 55
2. Waktu Penelitian................................................................................... 55
D. Subjek Penelitian....................................................................................... 56
E. Teknik dan Instrumen Pengumpulan Data................................................ 56
1. Teknik Pengumpulan Data.................................................................... 56
2. Instrumen Penelitian.............................................................................. 59
F. Teknik Analisis Data................................................................................. 63
BAB IV HASIL PENELITIAN DAN PEMBAHASAN.......................................68

A. Hasil Penelitian......................................................................................... 68
1. Jalur *Machine Learning*........................................................................ 68
2. Jalur Pengembangan Aplikasi *Website*.................................................. 86
B. Pembahasan............................................................................................. 133
C. Keterbatasan Penelitian........................................................................... 141
BAB V SIMPULAN DAN SARAN....................................................................143

A. Simpulan................................................................................................. 143
B. Implikasi.................................................................................................. 144
C. Saran........................................................................................................ 145
DAFTAR PUSTAKA...........................................................................................146
LAMPIRAN.........................................................................................................151

xii

# DAFTAR TABEL

Tabel 1. Perbandingan Penelitian Terdahulu......................................................... 44
Tabel 2. *Dataset* Penelitian................................................................................... 57
Tabel 3. Butir Pernyataan *System Usability Scale*................................................ 61
Tabel 4. Konversi Skala Guttman......................................................................... 63
Tabel 5. Kriteria Interpretasi Skor......................................................................... 64
Tabel 6. Bobot Penilaian Skala Likert................................................................... 65
Tabel 7. *Curved Grading Scale* Skor SUS............................................................ 66
Tabel 8. Statistik Durasi Audio Latih Setelah *Trim Silence*.................................. 69
Tabel 9. Hasil Pembagian *Dataset* Berbasis Partisipan........................................ 70
Tabel 10. Konfigurasi Augmentasi Data Latih (Skenario B)................................ 72
Tabel 11. Parameter Ekstraksi Fitur MFCC.......................................................... 73
Tabel 12. Statistik Normalisasi *Z-Score* pada Data Latih..................................... 74
Tabel 13. Konfigurasi Pelatihan Model................................................................ 76
Tabel 14. Riwayat Pelatihan Model CNN Skenario A (Tanpa Augmentasi)......... 77
Tabel 15. Riwayat Pelatihan Model CNN Skenario B (Dengan Augmentasi)...... 78
Tabel 16. Perbandingan Kinerja Model Skenario A dan Skenario B.................... 81
Tabel 17. Perubahan Kinerja per Kelas Setelah Augmentasi (84 Kelas).............. 82
Tabel 18. Perbandingan Kinerja 15 Kelas dengan *Recall* Terendah Skenario A.. 83
Tabel 19. Lima Pasangan Kesalahan Klasifikasi Terbanyak................................. 85
Tabel 20. Kategori Pengguna pada Sistem............................................................ 88
Tabel 21. Analisis Kebutuhan Fungsional............................................................. 88
Tabel 22. Analisis Kebutuhan Nonfungsional....................................................... 89
Tabel 23. Analisis Kebutuhan Perangkat Keras.................................................... 90
Tabel 24. Analisis Kebutuhan Perangkat Lunak................................................... 91
Tabel 25. Penjelasan Relasi Antartabel............................................................... 101
Tabel 26. Deskripsi Tabel users........................................................................... 102
Tabel 27. Deskripsi Tabel *password_reset_tokens*.............................................. 103
Tabel 28. Deskripsi Tabel *sessions*...................................................................... 103
Tabel 29. Deskripsi Tabel *hijaiyah_letters*.......................................................... 103
Tabel 30. Deskripsi Tabel *evaluations*................................................................ 104
Tabel 31. Deskripsi Tabel *user_feedbacks*.......................................................... 105
Tabel 32. Deskripsi Tabel *dataset_pool*.............................................................. 105
Tabel 33. *Endpoint* Utama Layanan *Back-End*....................................................114
Tabel 34. Lingkungan Pengujian Sistem............................................................. 127
Tabel 35. Hasil *Alpha Testing* pada Laptop dan Ponsel...................................... 128
Tabel 36. Rekapitulasi Hasil *Alpha Testing*........................................................ 128
Tabel 37. Hasil Perhitungan Skor SUS Responden............................................ 129

xiii

Tabel 38. Ringkasan Waktu Respons *End-to-End* dan Waktu Inferensi Model
(milidetik)............................................................................................................ 131

xiv

# DAFTAR GAMBAR

Gambar 1. Diagram Blok Tahapan Ekstraksi MFCC............................................ 16
Gambar 2. Lapisan Arsitektur CNN...................................................................... 21
Gambar 3. Tahapan Model *Waterfall*.................................................................... 30
Gambar 4. Alur Kerangka Pikir Pengembangan Model Klasifikasi..................... 46
Gambar 5. Alur Kerangka Pikir Pengembangan Sistem Evaluasi Pelafalan
Berbasis *Website*.................................................................................................... 47
Gambar 6. Distribusi Sampel per Kelas pada *Dataset*.......................................... 69
Gambar 7. Bentuk Gelombang Audio Hasil *Preprocessing* pada Sampel
tsa_kasroh.............................................................................................................. 71
Gambar 8. Fitur MFCC Sampel tsa_kasroh Beserta Lima Hasil Augmentasinya 72
Gambar 9. Perbandingan Fitur MFCC pada Kelas *alif_fathah* dan *ba_fathah*..... 74
Gambar 10. Arsitektur CNN yang Digunakan...................................................... 76
Gambar 11. Kurva Pelatihan Model Skenario A (Tanpa Augmentasi) ................. 79
Gambar 12. Kurva Pelatihan Model Skenario B (Dengan Augmentasi).............. 79
Gambar 13. Perbandingan Metrik Evaluasi Skenario A dan Skenario B.............. 81
Gambar 14. Perbandingan Kinerja 15 Kelas dengan *Recall* Terendah Skenario A
............................................................................................................................... 84
Gambar 15. Desain Perancangan Arsitektur Sistem............................................. 92
Gambar 16. *Use Case Diagram* Sisi Pengguna.................................................... 96
Gambar 17. *Use Case Diagram* Administrator..................................................... 97
Gambar 18. *Activity Diagram* Berlatih Pelafalan Huruf....................................... 99
Gambar 19. *Entity Relationship Diagram* (ERD) Tarteel Space........................ 100
Gambar 20. Rancangan Halaman Ruang Latihan............................................... 107
Gambar 21. Rancangan Tampilan Hasil Evaluasi Pelafalan............................... 108
Gambar 22. Daftar Tabel pada Basis Data db_tarteel_space di phpMyAdmin...110
Gambar 23. Relasi Antartabel pada Tampilan Designer phpMyAdmin...............111
Gambar 24. Potongan Kode Konfigurasi Koneksi Basis Data............................112
Gambar 25. Potongan Kode Pengelolaan *Connection Pooling*...........................112
Gambar 26. Struktur Folder Proyek *Back-End*....................................................113
Gambar 27. Potongan Kode Fungsi Inferensi Model CNN.................................116
Gambar 28. Potongan Kode Fitur Evaluasi Pelafalan..........................................117
Gambar 29. Struktur Folder Proyek *Front-End*...................................................119
Gambar 30. Tampilan Halaman Pelatihan Pelafalan........................................... 120
Gambar 31. Tampilan Hasil Evaluasi Pelafalan.................................................. 122
Gambar 32. Konfigurasi Pengemasan Kontainer *Back-End*............................... 124
Gambar 33. Pengelolaan Layanan Aplikasi pada Dasbor Coolify...................... 125
Gambar 34. Konfigurasi Manajemen DNS pada Cloudflare.............................. 126

xv

|||DAFTAR LAMPIRAN|||
|---|---|---|---|---|
|||||Halaman|
|Lampiran 1. Instrumen|Black-Box Testing|(|Alpha Testing|)................................ 151|
|Lampiran 2. Instrumen|System Usability Scale|Lampiran 3. Lembar Validasi Instrumen............................................................. 157 Lampiran 4. Kinerja per Kelas Skenario A dan Skenario B (%)......................... 159 Lampiran 5. Dua Puluh Pasangan Kesalahan Klasifikasi Terbanyak................. 161||................................................... 156|
|Lampiran 6.|Activity Diagram Login|||ke Sistem.................................................. 162|
|Lampiran 7.|Activity Diagram|||Registrasi Akun.................................................. 163|
|Lampiran 8.|Activity Diagram Reset Password|||.................................................. 164|
|Lampiran 9.|Activity Diagram Logout|||dari Sistem............................................. 165|
|Lampiran 10.|Activity Diagram|Melihat|Dashboard|Statistik............................ 166|
|Lampiran 11.|Activity Diagram|||Melihat Riwayat Latihan.................................. 167|
|Lampiran 12.|Activity Diagram|||Mengelola Profil.............................................. 168|
|Lampiran 13.|Activity Diagram|Melihat|Dashboard|Admin.............................. 169|
|Lampiran 14.|Activity Diagram|||Mengelola Data Pengguna............................... 170|
|Lampiran 15.|Activity Diagram|Mengelola Data Huruf||Hijaiyah ...................... 171|
|Lampiran 16.|Activity Diagram|Memverifikasi Laporan||Feedback ................... 172|
|Lampiran 17.|Activity Diagram|Mengelola|Dataset Pool|.................................. 173|
||Lampiran 18. Rancangan Antarmuka|Landing Page||.......................................... 174|
||Lampiran 19. Rancangan Antarmuka|Login||....................................................... 175|
||Lampiran 20. Rancangan Antarmuka|Registrasi||................................................ 175|
||Lampiran 21. Rancangan Antarmuka Lupa||Password|........................................ 176|
||Lampiran 22. Rancangan Antarmuka|Reset Password||....................................... 176|
||Lampiran 23. Rancangan Antarmuka|Dashboard Lampiran 24. Rancangan Antarmuka Riwayat Latihan...................................... 177 Lampiran 25. Rancangan Antarmuka Kelola Profil............................................ 178||Pengguna.............................. 177|
||Lampiran 26. Rancangan Antarmuka|Dashboard Lampiran 27. Rancangan Antarmuka Data Pengguna........................................ 179 Lampiran 28. Rancangan Antarmuka Data Huruf Hijaiyah................................ 179||Admin................................... 178|
||Lampiran 29. Rancangan Antarmuka Laporan||Feedback|................................... 180|
||Lampiran 30. Rancangan Antarmuka|Dataset Pool||............................................ 180|
||Lampiran 31. Tampilan Antarmuka|Landing Page||............................................. 181|
||Lampiran 32. Tampilan Antarmuka|Login Lampiran 33. Tampilan Antarmuka Registrasi................................................... 182||.......................................................... 181|
||Lampiran 34. Tampilan Antarmuka Lupa||Password|........................................... 182|
||Lampiran 35. Tampilan Antarmuka|Reset Password||.......................................... 183|
||Lampiran 36. Tampilan Antarmuka|Dashboard Lampiran 37. Tampilan Antarmuka Riwayat Latihan......................................... 184||Pengguna................................. 183|
|||xvi|||

Lampiran 38. Tampilan Antarmuka Kelola Profil............................................... 184
Lampiran 39. Tampilan Antarmuka *Dashboard* Admin...................................... 185
Lampiran 40. Tampilan Antarmuka Data Pengguna........................................... 185
Lampiran 41. Tampilan Antarmuka Data Huruf Hijaiyah................................... 186
Lampiran 42. Tampilan Antarmuka Laporan *Feedback*...................................... 186
Lampiran 43. Tampilan Antarmuka *Dataset Pool*.............................................. 187
Lampiran 44. Hasil *Black-Box Testing* (*Alpha Testing*) pada Perangkat Laptop 188 Lampiran 45. Hasil *Black-Box Testing* (*Alpha Testing*) pada Perangkat Mobile 192
Lampiran 46. Hasil Pengujian Waktu Respons pada Perangkat Laptop............. 196
Lampiran 47. Hasil Pengujian Waktu Respons pada Perangkat *Mobile*............. 199
Lampiran 48. Visualisasi *Confusion Matrix* Skenario A..................................... 202
Lampiran 49. Visualisasi Confusion Matrix Skenario B.................................... 203
Lampiran 50. Surat Izin Penelitian...................................................................... 204
Lampiran 51. SK Pembimbing TAS................................................................... 205
Lampiran 52. Dokumentasi Penelitian................................................................ 207

xvii

# BAB I PENDAHULUAN

## A. Latar Belakang Masalah

Mempelajari huruf hijaiyah merupakan tahap paling fundamental bagi umat Islam sebelum dapat membaca dan memahami Al-Qur’an secara utuh. Penguasaan kaidah tajwid, khususnya *makharijul huruf* (tempat keluarnya suara), menjadi sangat penting karena kesalahan pelafalan yang menyimpang dari makhraj yang benar dapat mengubah makna kata dan ayat secara fatal, atau dikenal sebagai *lahn* *jaliy* (Suwaid, 2018). Oleh karena itu, proses pembelajaran dan evaluasi ketepatan pelafalan sejak tahap dasar ini menjadi langkah krusial dalam pendidikan agama Islam. Namun, kenyataannya masih banyak umat Muslim di Indonesia yang belum mampu membaca Al-Qur’an dengan benar sejak dari tahap paling dasar. Menurut hasil survei nasional yang dilakukan oleh Kementerian Agama bekerja sama dengan BRIN dan Universitas Indonesia, kemampuan responden mengenali huruf dan harakat Al-Qur’an baru mencapai 61,51%, sementara kemampuan membaca Al- Qur’an dengan lancar sesuai kaidah tajwid hanya mencapai 44,57% (Kementerian Agama Republik Indonesia [Kemenag], 2023). Data ini menunjukkan bahwa persoalan pada level pengenalan huruf dan harakat telah muncul sejak tahap dasar, dan berlanjut memengaruhi kefasihan membaca sesuai tajwid secara keseluruhan. Meskipun banyak umat Muslim ingin belajar membaca Al-Qur’an dengan baik, masih terdapat berbagai tantangan dalam proses pembelajaran, terutama bagi mereka yang belajar secara mandiri.

*Speech recognition* dinilai sangat berguna dalam bidang pendidikan karena mampu memberikan koreksi otomatis untuk keperluan pembelajaran bahasa (Al- Fadhli et al., 2023). Metode konvensional yang selama ini digunakan, yaitu koreksi langsung oleh pengajar yang mendengarkan bacaan siswa dan mengidentifikasi kesalahannya, terbukti efektif namun memakan waktu yang tidak sedikit (Al-Fadhli et al., 2023). Hal ini mengindikasikan bahwa pembelajar mandiri membutuhkan media digital cerdas yang mampu memberikan umpan balik evaluasi pelafalan secara cepat dan objektif, tanpa harus selalu bergantung pada ketersediaan pengajar ahli, sebagai pelengkap bagi proses latihan mandiri sehari-hari. Dalam dunia yang semakin terdigitalisasi, pendekatan konvensional ini menjadi hambatan bagi pembelajar yang menginginkan fleksibilitas waktu dan tempat. Penerapan *Deep Learning* menunjukkan potensi besar dalam pengenalan suara. Penelitian oleh Gerhana *et al*. (2022) yang mengombinasikan ekstraksi fitur *Mel-Frequency Cepstral Coefficients* (MFCC) dengan arsitektur *Convolutional* *Neural Network* (CNN) untuk mendeteksi pelafalan huruf hijaiyah menunjukkan hasil yang menjanjikan, meskipun akurasinya (62,45% pada pengujian 28 huruf berharakat kasrah) masih menyisakan ruang perbaikan signifikan. Permasalahan serupa juga ditemukan pada penelitian Muqsith *et al*. (2025), yang membangun 84 model biner dengan rata-rata akurasi per model yang dilaporkan sebesar 83,80%. Performanya tidak merata antarmodel: beberapa kombinasi, seperti alif *dhammah* (34,88%) dan ghain *dhammah* (39,53%), berakurasi di bawah 40%. Karena model tersebut bersifat biner (keluaran “benar” atau “kurang”) sedangkan penelitian ini mengklasifikasikan 84 kelas, akurasi keduanya tidak dapat dibandingkan secara

langsung. Angka tersebut digunakan sebagai gambaran keterbatasan performa pada penelitian terdahulu, bukan sebagai pembanding. Keterbatasan performa tersebut dapat dikaitkan dengan skala pengumpulan data pada penelitian tersebut, yang hanya melibatkan 53 partisipan dalam pengumpulan sampel suara (Muqsith et al., 2025), sehingga variasi alami suara pengguna, seperti perbedaan aksen dan karakter vokal antarindividu, masih terbatas. Mengingat penelitian ini turut memanfaatkan *dataset* yang sama (Muqsith et al., 2025), keterbatasan variasi tersebut menjadi salah satu dasar diterapkannya augmentasi data, yaitu *pitch-shift* untuk menyimulasikan variasi *pitch* vokal antarpengguna dan penambahan *Gaussian noise* untuk menyimulasikan variasi kondisi perekaman, sehingga model diharapkan lebih mampu menggeneralisasi variasi suara pada penggunaan nyata. Selain itu, Al-Fadhli *et al*. (2023) turut mencatat bahwa mayoritas sistem pendeteksi suara Al-Qur’an yang ada masih mengandalkan pendekatan yang kaku (*rule-based*) dan sulit beradaptasi dengan variasi alami suara manusia (seperti aksen dan *noise*), berbeda dengan pendekatan *Deep Learning* yang jauh lebih adaptif. Aplikasi pembelajaran tajwid yang ada umumnya hanya menyediakan pengenalan visual huruf atau pemutaran audio referensi (*audio playback*), tanpa fitur evaluasi pelafalan secara *real-time* (Muqsith et al., 2025). Penelitian terdahulu yang mengembangkan evaluasi pelafalan pun masih terbatas dari sisi implementasi. Sebagian berupa aplikasi Android (Brata et al., 2022; Muqsith et al., 2025), sebagian berbasis *website* tetapi hanya berjalan di lingkungan lokal atau *localhost* (Gerhana et al., 2022), dan sebagian lain berhenti pada tahap pemodelan (Azis &

Lestari, 2023). Kondisi ini menunjukkan adanya celah penerapan CNN-MFCC ke dalam sistem berbasis *website* yang dapat diakses secara publik lintas perangkat. Selain dapat diakses, sistem tersebut perlu mudah digunakan karena ditujukan untuk latihan mandiri tanpa pendampingan pengajar. Namun, penelitian terdahulu masih berfokus pada performa model, seperti akurasi, presisi, *recall*, dan *F1-score* (Gerhana et al., 2022; Muqsith et al., 2025), dan belum melaporkan evaluasi kemudahan penggunaan sistem dari sudut pandang pengguna. Oleh karena itu, sistem yang dikembangkan juga perlu diuji dari sisi kebergunaan (*usability*). Sebagai langkah awal untuk mengatasi persoalan pelafalan sejak tingkat dasar, penelitian ini memfokuskan evaluasi pada pelafalan huruf hijaiyah tunggal dengan harakat dasar. Ketepatan makhraj pada huruf tunggal menjadi fondasi sebelum kaidah tajwid yang lebih kompleks, seperti mad, idgham, atau ikhfa, dapat dievaluasi pada penelitian lanjutan. Berdasarkan uraian tersebut, diperlukan sebuah penelitian yang mengembangkan model *deep learning* untuk mengevaluasi pelafalan huruf hijaiyah dengan akurasi dan kemampuan generalisasi yang lebih baik melalui augmentasi data, sekaligus mengimplementasikannya ke dalam sebuah sistem berbasis *website*. Sistem ini diharapkan dapat memberikan umpan balik otomatis dan objektif sebagai sarana pendukung latihan mandiri, sehingga dapat melengkapi proses bimbingan oleh pengajar atau ustadz, bukan menggantikan perannya secara keseluruhan, mengingat bimbingan langsung dari pengajar (*talaqqi* dan *musyafahah*) tetap dianggap sebagai pendekatan utama yang tidak sepenuhnya dapat digantikan oleh

pembelajaran mandiri dalam penguasaan tajwid secara komprehensif (Aziz et al.,

2025). Melalui penelitian ini, diharapkan dapat ditemukan solusi inovatif dalam pembelajaran tajwid berbasis teknologi, yang dapat membantu masyarakat dalam membaca Al-Qur’an dengan lebih baik dan sesuai dengan kaidah tajwid yang benar.
## B. Identifikasi Masalah

Berdasarkan latar belakang yang telah dijelaskan, identifikasi masalah dalam penelitian ini adalah:

1. Rendahnya capaian literasi dasar Al-Qur’an secara nasional: Berdasarkan survei nasional Kemenag bekerja sama dengan BRIN dan Universitas Indonesia, kemampuan masyarakat mengenali huruf dan harakat Al-Qur’an baru mencapai 61,51%, sementara kemampuan membaca sesuai kaidah tajwid hanya mencapai 44,57% (Kemenag, 2023). Data ini menunjukkan bahwa persoalan telah muncul sejak level fondasi, yaitu ketepatan pelafalan huruf.
2. Kelemahan metode konvensional dan minimnya bimbingan langsung yang fleksibel bagi pembelajar mandiri: Metode koreksi langsung oleh pengajar terbukti efektif namun memakan waktu (Al-Fadhli et al., 2023), sehingga pembelajar mandiri yang tidak selalu memiliki akses terhadap pengajar ahli kesulitan memperoleh umpan balik evaluasi pelafalan secara cepat dan fleksibel dari segi waktu maupun tempat.
3. Keterbatasan akurasi dan generalisasi model *deep learning* yang ada akibat variasi data pelatihan yang minim: Penelitian terdahulu yang menerapkan CNN berbasis fitur audio untuk klasifikasi pelafalan huruf hijaiyah masih

menunjukkan akurasi yang terbatas dan performa yang tidak merata antarkelas, beberapa di antaranya bahkan berakurasi di bawah 40% (Muqsith et al., 2025). Keterbatasan ini dapat dikaitkan dengan skala pengumpulan data yang relatif kecil pada penelitian tersebut, yang hanya melibatkan 53 partisipan (Muqsith et al., 2025), sehingga variasi alami suara pengguna belum banyak tercakup dalam data pelatihan, sementara pengaruh augmentasi data terhadap peningkatan akurasi dan generalisasi model pada kasus ini belum diuji secara sistematis.

4. Keterbatasan aksesibilitas platform evaluasi pelafalan yang responsif, mudah digunakan, dan dapat diakses publik lintas perangkat: Sistem yang telah dikembangkan bervariasi status implementasinya, sebagian berbasis aplikasi Android (Brata et al., 2022; Muqsith et al., 2025), sebagian berbasis *website* namun masih terbatas pada lingkungan lokal (Gerhana et al., 2022), dan sebagian lain belum diimplementasikan ke platform apa pun (Azis & Lestari,
2023), sehingga pada penelitian yang ditinjau belum dilaporkan sistem yang memberikan umpan balik yang responsif dengan waktu respons di bawah satu detik (Nielsen, 1993) sekaligus dapat diakses secara publik lintas perangkat tanpa instalasi tambahan. Penelitian tersebut juga belum melaporkan evaluasi kemudahan penggunaan sistem dari sudut pandang pengguna.
## C. Batasan Masalah

Berdasarkan identifikasi masalah yang telah diuraikan dan mempertimbangkan keterbatasan waktu, data, serta kelayakan penelitian, maka penelitian ini dibatasi pada permasalahan berikut:

1. Keterbatasan akurasi dan generalisasi model *deep learning* yang ada akibat variasi data pelatihan yang minim, sebagaimana ditunjukkan oleh performa yang tidak merata antarkelas pada penelitian terdahulu (Gerhana et al., 2022; Muqsith et al., 2025), di mana pengaruh strategi augmentasi data terhadap peningkatan akurasi dan generalisasi model pada kasus ini belum diuji secara sistematis.
2. Keterbatasan aksesibilitas platform evaluasi pelafalan yang responsif (waktu respons di bawah satu detik), mudah digunakan (*usability* memadai), dan dapat diakses secara publik lintas perangkat, mengingat sistem-sistem yang telah dikembangkan pada penelitian sebelumnya masih terbatas pada aplikasi *mobile*, lingkungan lokal (*localhost*), atau bahkan belum diimplementasikan ke dalam platform apa pun.
## D. Rumusan Masalah

Berdasarkan batasan masalah yang telah ditentukan, rumusan masalah dalam penelitian ini adalah:

1. Bagaimana mengatasi keterbatasan akurasi dan kemampuan generalisasi model *deep learning* dalam mengklasifikasikan pelafalan huruf hijaiyah ke dalam 84 kelas akibat minimnya variasi data pelatihan, melalui penerapan augmentasi data (*pitch-shift* dan *Gaussian noise*) dibandingkan model tanpa augmentasi?
2. Bagaimana mengatasi keterbatasan aksesibilitas platform evaluasi pelafalan huruf hijaiyah, sehingga dapat memberikan umpan balik dengan waktu respons di bawah satu detik, memiliki *usability* yang memadai, dan dapat diakses secara publik melalui berbagai perangkat?

## E. Tujuan Penelitian

Tujuan dari penelitian ini adalah:

1. Mengatasi keterbatasan akurasi dan kemampuan generalisasi model CNN berbasis MFCC dalam mengklasifikasikan pelafalan huruf hijaiyah ke dalam 84 kelas (28 huruf × 3 harakat dasar) akibat minimnya variasi data pelatihan, dengan menerapkan augmentasi data (*pitch-shift* dan *Gaussian noise*) dan menguji pengaruhnya terhadap model tanpa augmentasi (*baseline*), guna memperoleh konfigurasi data pelatihan yang terbaik.
2. Mengatasi keterbatasan aksesibilitas *platform* evaluasi pelafalan huruf hijaiyah dengan mengimplementasikan model CNN hasil konfigurasi terbaik ke dalam sebuah sistem berbasis *website* yang dapat diakses secara publik dan berfungsi dengan baik lintas perangkat, sehingga mampu memberikan umpan balik evaluasi pelafalan secara otomatis, dengan waktu respons *end-to-end* (sejak audio mulai dikirim ke *server* hingga hasil tampil di *browser*) di bawah satu detik, yaitu batas yang menjaga alur berpikir pengguna menurut Nielsen (1993), serta memiliki tingkat *usability* yang memadai berdasarkan *System Usability* *Scale* (SUS).
## F. Manfaat Penelitian

Penelitian ini diharapkan dapat memberikan manfaat sebagai berikut:

**1. Manfaat Teoritis**
a. Menambah khazanah keilmuan di bidang *Artificial Intelligence* (AI), khususnya mengenai pengaruh augmentasi data terhadap efektivitas kombinasi ekstraksi

fitur MFCC dan *Convolutional Neural Network* (CNN) untuk pemrosesan sinyal wicara (*speech processing*) pada fonem bahasa Arab.

b. Menjadi rujukan empiris bagi penelitian selanjutnya yang berfokus pada strategi augmentasi data untuk mengatasi keterbatasan generalisasi model pada pengembangan sistem pengenalan suara otomatis (*Automatic Speech* *Recognition*) dengan *dataset* audio berskala lokal.
**2. Manfaat Praktis**
a. Bagi Pengguna: Menyediakan *platform* alternatif yang interaktif untuk melatih pelafalan makharijul huruf secara mandiri, lengkap dengan umpan balik (*feedback*) yang objektif dan responsif sehingga pengguna dapat segera mengetahui dan memperbaiki kesalahan pelafalan tanpa jeda yang mengganggu alur pembelajaran.
b. Bagi Pengajar: Dapat dimanfaatkan sebagai instrumen pendukung bagi pengajar Al-Qur’an untuk memberikan penugasan latihan mandiri yang terukur di luar jam tatap muka.
c. Bagi Akademisi/Institusi: Mendorong inovasi purwarupa (*prototype*) teknologi pendidikan Islam berbasis AI yang responsif dan dapat diakses dengan mudah oleh masyarakat luas melalui berbagai perangkat, sebagai kontribusi nyata institusi pendidikan terhadap pengembangan teknologi pembelajaran keagamaan berbasis *website*.

# BAB II KAJIAN PUSTAKA

## A. Kajian Teori

### 1. Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk

### Klasifikasi Pelafalan Huruf Hijaiyah

**a. Lafal huruf hijaiyah** Huruf hijaiyah adalah 28 abjad dasar dalam sistem penulisan dan pelafalan bahasa Arab yang digunakan untuk menyusun ayat-ayat Al-Qur’an (Suwaid, 2018). Lafal didefinisikan sebagai cara seseorang atau sekelompok orang dalam suatu masyarakat bahasa mengucapkan bunyi bahasa (Badan Pengembangan dan Pembinaan Bahasa, 2016). Dengan demikian, lafal huruf hijaiyah merupakan realisasi lisan dari huruf hijaiyah yang menghasilkan bunyi nyata, dapat didengar maupun direkam sebagai sinyal suara, berbeda dengan huruf hijaiyah sebagai unit tertulis yang bersifat abstrak. Setiap huruf hijaiyah memiliki identitas bunyi yang khas ketika dilafalkan, ditentukan oleh tempat keluarnya suara atau *makhraj*, yaitu titik artikulasi di mana suara berhenti sehingga satu huruf dapat dibedakan dari huruf lainnya (Kurnaedi & Jabal, 2019). Secara umum, *makhraj* huruf terbagi menjadi lima bagian utama: *al-* *jauf* (rongga mulut dan rongga tenggorokan), *al-halq* (tenggorokan), *al-lisan* (lidah), *asy-syafatain* (kedua bibir), dan *al-khaisyum* (pangkal hidung) (Kurnaedi & Jabal, 2019). Selain *makhraj*, setiap huruf hijaiyah dapat dilafalkan dengan tiga harakat dasar, yaitu *fathah*, *kasrah*, dan *dhammah*. Harakat merupakan tanda bunyi yang menandai vokal a, i, dan u pada huruf Arab (Badan Pengembangan dan

Pembinaan Bahasa, 2016), sehingga setiap harakat menghasilkan bunyi vokal yang berbeda. Ketepatan lafal secara umum diatur dalam ilmu tajwid, yang secara terminologi didefinisikan sebagai ilmu untuk mengetahui pengucapan huruf-huruf Arab secara benar dengan mengetahui *makhraj*, sifat-sifat huruf, serta hukum- hukum yang muncul darinya (Suwaid, 2018). Kesalahan yang menyimpang dari *makhraj* sehingga merusak makna atau *i’rab* dikategorikan sebagai kesalahan jelas (*lahn jaliy*), sedangkan kesalahan yang merusak kesempurnaan sifat huruf tanpa menyimpang dari *makhraj*-nya dikategorikan sebagai kesalahan tersembunyi (*al-* *lahnul khafiy*) (Suwaid, 2018). Dari dimensi ketepatan lafal tersebut, penelitian ini memfokuskan kajian pada dimensi *makhraj* sebagai landasan utama pembeda antarhuruf, mengingat model klasifikasi yang dikembangkan bekerja pada level identitas huruf dan harakat, bukan pada level sifat huruf. Kombinasi antara 28 huruf hijaiyah dasar dengan tiga harakat dasar menghasilkan 84 variasi lafal, yang ditetapkan sebagai 84 kelas keluaran pada model klasifikasi dalam penelitian ini. Huruf-huruf dengan *makhraj* yang berdekatan, misalnya huruf yang sama-sama keluar dari *al-halq*, berpotensi memiliki kemiripan bunyi yang tinggi sehingga sulit dibedakan oleh model klasifikasi. Gerhana *et al*. (2022) melaporkan bahwa pada huruf hijaiyah berharakat kasrah, sistem klasifikasi kerap menukar huruf ح (*ha*), ه (*ha*), dan خ (*kha*), dan menyimpulkan bahwa kedekatan bunyi konsonan antarhuruf menjadi salah satu faktor yang menyulitkan klasifikasi. Berdasarkan uraian tersebut, objek yang dievaluasi dalam penelitian ini adalah lafal huruf hijaiyah beserta harakatnya. Sebuah lafal dinyatakan sesuai

apabila hasil klasifikasi model cocok dengan kelas huruf-harakat yang menjadi target, sehingga 84 kelas huruf-harakat berfungsi sebagai acuan penentu kesesuaian lafal. Karakteristik akustik lafal yang variatif dan berpotensi tumpang tindih antarkelas dengan *makhraj* berdekatan menjadi tantangan tersendiri bagi model klasifikasi berbasis *deep learning* yang dikembangkan pada penelitian ini.

**b. Augmentasi Data** Augmentasi data (*data augmentation*) adalah proses menghasilkan sampel sintetis dengan mentransformasi data pelatihan yang sudah ada, dengan tujuan meningkatkan performa dan ketahanan (*robustness*) model klasifikasi (Abayomi- Alli et al., 2022). Pada audio, augmentasi dilakukan dengan menerapkan berbagai transformasi pada sinyal audio, seperti *pitch shifting*, penghilangan derau, kompresi, dan *time stretching* (Abayomi-Alli et al., 2022). Tujuannya adalah meningkatkan kemampuan generalisasi dan keragaman representasi data pelatihan (Abayomi-Alli et al., 2022). Tujuan ini berkaitan dengan *overfitting*, yaitu kondisi ketika model mulai mempelajari gangguan (*noise*) dan detail yang tidak akurat pada data latih. Akibatnya kesalahan generalisasi meningkat dan performa model pada data baru menurun (Sarno et al., 2023). Augmentasi data dinilai sebagai salah satu cara paling efektif untuk mengatasi *overfitting* yang umum terjadi pada model *deep* *learning* (Abayomi-Alli et al., 2022). Pendekatan augmentasi audio dapat dibedakan menurut tahap penerapannya. Pada tingkat sinyal suara, teknik yang lazim digunakan antara lain *time shift*, *pitch shift*, penambahan derau acak, penyesuaian volume, dan *vocal tract*

*length perturbation* (VTLP) (Abayomi-Alli et al., 2022), serta *speed augmentation*, *resampling*, dan *reverberation* (Tao et al., 2023). Pada tingkat representasi spektrogram, teknik yang digunakan antara lain *masking* frekuensi dan waktu, *random erasing*, dan *scaling* (Abayomi-Alli et al., 2022). Tinjauan sistematis Abayomi-Alli *et al*. (2022) menunjukkan bahwa penambahan derau paling banyak digunakan (22 publikasi; 39,2%), diikuti *time shift* (15 publikasi; 26,7%), serta GAN dan *pitch shift* (masing-masing 12 publikasi; 21,4%). Penelitian ini memilih dua teknik pada tingkat sinyal suara mentah, yaitu *pitch shift* dan penambahan *Gaussian noise*. *Pitch shift* mengubah tinggi nada suara tanpa memengaruhi kecepatan ucapan (Tao et al., 2023). Teknik ini dipilih untuk menyimulasikan variasi nada antarpengguna, seperti perbedaan rentang suara akibat usia dan jenis kelamin, karena *dataset* yang digunakan hanya dikumpulkan dari 53 partisipan (Muqsith et al., 2025). *Gaussian noise* adalah derau acak berdistribusi normal dengan rata-rata nol yang ditambahkan pada sinyal suara, dengan intensitas yang dikendalikan melalui *signal-to-noise ratio* (SNR) (Tao et al.,

2023). Teknik ini dipilih untuk mensimulasikan variasi kondisi perekaman pada sistem berbasis *website* yang diakses dari beragam perangkat dan lingkungan. Penambahan derau pada data latih sendiri dilaporkan dapat meningkatkan ketahanan sistem pengenalan suara (Abayomi-Alli et al., 2022). Kedua teknik ini juga termasuk yang paling banyak digunakan pada penelitian klasifikasi suara (Abayomi-Alli et al., 2022). Teknik yang mengubah durasi ucapan (*speed* *augmentation*, *time stretching*) tidak dipilih karena durasi lafal merupakan salah satu aspek yang diatur dalam ilmu tajwid, yaitu hukum huruf panjang (*mad*) dan

pendek (*qashr*) (Suwaid, 2018). Pendekatan generatif seperti GAN tidak dipilih karena pembangkitan sampel audio sintetis yang realistis relatif sulit, mengingat struktur sekuensial sinyal audio yang kompleks (Abayomi-Alli et al., 2022). Augmentasi diterapkan pada sinyal suara mentah sebelum ekstraksi fitur MFCC dan hanya pada data latih, sehingga data uji tetap merepresentasikan data asli. Pada kedua teknik yang dipilih terdapat parameter yang menentukan intensitas transformasi. *Pitch shift* diatur melalui n_steps (jumlah langkah semiton yang digeser) dan bins_per_octave (jumlah langkah per oktaf), sedangkan *Gaussian* *noise* diatur melalui nilai SNR (Tao et al., 2023). Jumlah salinan hasil augmentasi per sampel latih juga menjadi parameter yang menentukan besarnya penambahan data. Pemilihan parameter penting karena efek augmentasi bergantung pada nilainya. Pada pengenalan emosi ucapan, penambahan derau dengan SNR 30 dB menurunkan *weighted accuracy* sebesar 0,17%, sedangkan SNR 60 dB meningkatkannya sebesar 0,99%. *Pitch shift* dengan n_steps 4 dan 8 (bins_per_octave 12) meningkatkannya masing-masing 2,42% dan 0,56% (Tao et al., 2023). Selain itu, pemilihan skema augmentasi yang tidak tepat berpotensi menghasilkan sampel sintetis dengan kemampuan generalisasi yang buruk (Abayomi-Alli et al., 2022). Oleh karena itu, nilai parameter pada penelitian ini ditetapkan dengan mengacu pada rentang yang telah diuji pada penelitian terdahulu. *Pitch shift* diterapkan dengan bins_per_octave 12 sehingga n_steps setara dengan jumlah semiton, menggunakan empat nilai n_steps, yaitu -2, -1, +1, dan +2. Seluruh nilai tersebut berada dalam rentang n_steps -6 sampai +8 yang diuji oleh Tao *et al*.

(2023), dengan peningkatan *weighted accuracy* tertinggi dilaporkan pada n_steps - 6 (3,17%). Pergeseran dilakukan ke dua arah karena variasi nada antarpengguna dapat terjadi ke arah lebih tinggi maupun lebih rendah, dan besarnya dibatasi tidak melebihi 2 semiton agar hasil transformasi tetap dapat dikenali sebagai lafal huruf yang sama dengan sampel aslinya. *Gaussian noise* ditambahkan dengan SNR 20 dB. Dengan demikian, setiap sampel latih menghasilkan lima salinan augmentasi (empat hasil *pitch shift* dan satu hasil penambahan *noise*), sehingga jumlah data latih pada Skenario B enam kali lipat Skenario A. Penambahan jumlah data latih dilaporkan dapat mengurangi peluang *overfitting* (Abayomi-Alli et al., 2022). Nilai- nilai tersebut belum diuji secara khusus pada klasifikasi huruf hijaiyah, sehingga efektivitasnya dievaluasi pada bab hasil penelitian.

**c. Ekstraksi Fitur MFCC** Ekstraksi fitur adalah tahap memproses sinyal suara menjadi fitur yang mampu merepresentasikan sinyal tersebut dengan baik (Ubaidi & Dewi, 2020). Salah satu metode yang paling umum digunakan adalah *Mel-Frequency Cepstral* *Coefficients* (MFCC), yaitu koefisien yang secara kolektif merepresentasikan *power spectrum* jangka pendek dari suatu sinyal suara (Ouali & El Garouani, 2024) dan dinilai cukup baik dalam merepresentasikan sinyal suara (Ubaidi & Dewi,
2020). Representasi fitur audio dapat berupa berbagai bentuk. Tinjauan sistematis Abayomi-Alli *et al*. (2022) menunjukkan bahwa dari publikasi yang ditelaah, 25,6% menggunakan representasi berbasis MFCC, 18,6% *log-mel spectrogram*, 16,3% *mel spectrogram*, dan 9,3% STFT, sedangkan sekitar 30% sisanya

menggunakan representasi lain seperti CQT dan ZCR-energi. Fitur lain yang digunakan dalam klasifikasi suara antara lain ZCR, energi, entropi energi, serta fitur spektral seperti *spectral centroid*, *spectral spread*, *spectral flux*, dan *spectral roll-* *off* (Abayomi-Alli et al., 2022). Pada klasifikasi lafal huruf hijaiyah, Azis & Lestari (2023) membandingkan tiga metode ekstraksi fitur, yaitu MFCC, RASTA-PLP, dan LPC. MFCC memanfaatkan filter Mel yang dikonstruksi berdasarkan persepsi nada (*pitch perception*), sehingga menghasilkan representasi non-linear sinyal suara yang menyerupai cara pendengaran manusia (Abdul & Al-Talabani, 2022). Gambar 1 menunjukkan diagram blok tahapan ekstraksi MFCC (Ubaidi & Dewi, 2020).

Gambar 1. Diagram Blok Tahapan Ekstraksi MFCC

Sumber: diadaptasi dari Ubaidi & Dewi (2020) dan Abdul & Al-Talabani (2022) Secara garis besar, tahapan ekstraksi fitur MFCC terdiri atas:

1) *Pre-emphasis*: meninggikan frekuensi tinggi pada sinyal suara, dengan fungsi yang hampir sama dengan *high-pass filter* (Abdul & Al-Talabani, 2022; Ubaidi & Dewi, 2020).
2) *Frame Blocking*: memecah sinyal suara menjadi beberapa *frame*, yang selanjutnya dikenai proses *windowing* (Ubaidi & Dewi, 2020).

3) *Windowing*: diterapkan pada tiap *frame* untuk mengurangi efek diskontinuitas pada ujung-ujung *frame* (Ubaidi & Dewi, 2020), umumnya dengan *Hamming* *window* (Abdul & Al-Talabani, 2022).
4) *Fast Fourier Transform* (FFT): mengubah sinyal dari domain waktu ke domain frekuensi; FFT adalah teknik perhitungan cepat dari *Discrete Fourier* *Transform* (DFT) (Ubaidi & Dewi, 2020).
5) *Mel-Frequency Filtering*: menghitung energi pada tiap *frequency band* menggunakan skala Mel (Ubaidi & Dewi, 2020).
6) Logaritma: menghitung nilai logaritma dari energi keluaran seluruh filter Mel (Abdul & Al-Talabani, 2022), sehingga diperoleh spektrum Mel dalam skala logaritmik yang menjadi masukan tahap berikutnya.
7) *Discrete Cosine Transform* (DCT): tahap akhir yang diterapkan pada nilai logaritma keluaran filter Mel (Abdul & Al-Talabani, 2022) sehingga menghasilkan *mel-cepstrum*, yaitu fitur yang digunakan untuk analisis pengenalan suara (Ubaidi & Dewi, 2020). Selain koefisien MFCC statis, dikenal fitur dinamis berupa Delta dan Delta- Delta. Turunan pertama dari MFCC disebut koefisien Delta, atau fitur kecepatan (*velocity features*), yang memberikan informasi tentang variasi temporal pada sinyal suara. Turunan kedua disebut koefisien Delta-Delta, atau fitur percepatan (*acceleration features*), yang menangkap laju perubahan koefisien Delta terhadap waktu (Ouali & El Garouani, 2024; Singh & Zhuang, 2022). Pendekatan serupa juga digunakan pada pengenalan suara berbahasa daerah di Indonesia (Ubaidi & Dewi, 2020).

Penelitian ini memilih MFCC sebagai representasi fitur, dilengkapi fitur Delta dan Delta-Delta. Pertama, MFCC merupakan representasi yang paling banyak digunakan pada tinjauan sistematis Abayomi-Alli *et al*. (2022). Kedua, pada klasifikasi lafal huruf hijaiyah, MFCC unggul pada mayoritas label sifat dibandingkan RASTA-PLP dan LPC (Azis & Lestari, 2023). Ketiga, MFCC dan *mel spectrogram* mengubah rangkaian audio satu dimensi menjadi bentuk menyerupai citra yang dapat digunakan untuk melatih model *deep learning* (Abayomi-Alli et al., 2022), sejalan dengan arsitektur CNN yang dibahas pada bagian berikutnya. Keempat, penelitian klasifikasi huruf hijaiyah sebelumnya menggunakan fitur berbasis skala Mel: MFCC pada Gerhana *et al*. (2022) dan *mel-* *spectrogram* pada Muqsith *et al*. (2025). Azis & Lestari (2023) melaporkan bahwa MFCC memiliki ketahanan (*robustness*) yang lebih rendah dibanding RASTA-PLP, keterbatasan yang sejalan dengan penerapan augmentasi *Gaussian noise* pada penelitian ini (sebagaimana diuraikan pada bagian Augmentasi Data). Fitur Delta dan Delta-Delta ditambahkan karena fitur dinamis dilaporkan dapat meningkatkan performa sistem pengenalan suara dibandingkan fitur statis saja (Ouali & El Garouani, 2024). Penambahan fitur Delta juga memperhitungkan pola temporal jangka pendek yang bersifat lokal, sedangkan MFCC saja membuat analisis sensitif terhadap ketepatan penjajaran waktu, terutama ketika data terbatas (Singh & Zhuang, 2022). Pada penelitian klasifikasi huruf hijaiyah sebelumnya, Gerhana *et al*. (2022) hanya memanfaatkan MFCC statis, sedangkan Muqsith *et al*. (2025) memakai *mel-spectrogram* tanpa fitur turunan. Penambahan fitur dinamis (Delta dan Delta-Delta) menjadi pembeda penelitian ini.

Parameter ekstraksi yang perlu ditetapkan meliputi frekuensi *sampling*, koefisien *pre-emphasis*, panjang dan tumpang tindih (*overlap*) *frame*, jumlah filter Mel, serta jumlah koefisien MFCC. Sebagai acuan praktik umum, *pre-emphasis* menggunakan *high-pass filter* dengan koefisien 0,97, pengukuran spektral jangka pendek dilakukan pada jendela 20 ms dengan *overlap* 10 ms, dan bank filter Mel konvensional terdiri atas 40 filter segitiga (Abdul & Al-Talabani, 2022). Pada penelitian yang ditinjau, jumlah koefisien MFCC yang dipakai umumnya 13 atau kurang (Abdul & Al-Talabani, 2022). Nilai parameter pada penelitian ini akan ditetapkan pada tahap pelaksanaan penelitian dengan mengacu pada praktik tersebut. Konfigurasi ekstraksi yang sama diterapkan pada seluruh subset data (latih, validasi, dan uji) serta pada Skenario A dan B, sehingga ekstraksi fitur menjadi variabel kontrol dan perbedaan performa antarskenario hanya bersumber dari augmentasi data.

**d. *Convolutional Neural Network* (CNN)** *Deep learning* merupakan bagian dari *machine learning* yang meniru cara kerja otak manusia melalui Jaringan Saraf Tiruan (JST). Berbeda dengan JST konvensional, *deep learning* memiliki lebih dari satu *hidden layer* dan mampu melakukan *feature engineering* secara otomatis (Sarno et al., 2023). *Convolutional* *Neural Network* (CNN) adalah salah satu arsitektur *deep learning* yang dirancang untuk menangani berbagai bentuk data dua dimensi dan mampu mempelajari fitur langsung dari data *input* tanpa ekstraksi fitur manual oleh manusia (Taye, 2023). CNN mempelajari hierarki fitur secara bertingkat, dengan lapisan yang lebih dalam

mempelajari fitur yang lebih kompleks dan bersifat invarian terhadap distorsi maupun translasi kecil pada data (Taye, 2023). Untuk klasifikasi audio, terdapat beberapa keluarga arsitektur *deep* *learning*, yaitu CNN, *Recurrent Neural Network* (RNN), *autoencoder*, *transformer*, dan model hibrida (Zaman et al., 2023). RNN memproses data sekuensial satu elemen pada satu waktu sehingga mampu menangkap konteks temporal sinyal audio, tetapi memiliki memori jangka pendek; varian *Long Short-Term Memory* (LSTM) digunakan untuk mengingat ketergantungan jangka panjang (Zaman et al.,

2023). *Transformer* adalah jaringan saraf dalam dengan mekanisme *attention* yang semula dirancang untuk pemrosesan bahasa alami, lalu diterapkan pada audio melalui *spectrogram transformer* (Zaman et al., 2023). Tinjauan Zaman *et al*. (2023) menunjukkan bahwa CNN adalah arsitektur yang paling banyak dipilih untuk klasifikasi audio, sedangkan RNN jarang digunakan sendiri dan umumnya digabungkan dengan CNN, misalnya pada model CNN-LSTM. CNN umumnya menerima *input* dua dimensi, sehingga sinyal audio satu dimensi perlu direpresentasikan dalam bentuk 2D, misalnya *spectrogram* atau MFCC, sebelum diproses (Zaman et al., 2023). Fitur yang paling umum digunakan pada CNN untuk audio adalah *Mel spectrogram*, MFCC, dan STFT (Zaman et al.,
2023). Arsitektur CNN tersusun atas beberapa jenis lapisan, sebagaimana ditunjukkan pada Gambar 2 (Zaman et al., 2023):

Gambar 2. Lapisan Arsitektur CNN

Sumber: Zaman *et al*. (2023)

1) *Convolutional Layer*: menerapkan sejumlah filter (*kernel*) pada data *input* untuk menghasilkan *feature map*, yang diteruskan ke lapisan berikutnya.
2) Fungsi Aktivasi (*Rectified Linear Unit*/ReLU): mengekstraksi fitur signifikan dari *feature map*; nilai *input* negatif diubah menjadi nol dan nilai non-negatif dipertahankan, sehingga meningkatkan non-linearitas model sekaligus membantu mencegah *overfitting*.
3) *Pooling Layer*: mereduksi ukuran data *input* sembari mempertahankan informasi penting; teknik yang paling umum adalah *max pooling* dan *average* *pooling*.
4) *Fully Connected Layer*: menghubungkan seluruh neuron dari lapisan sebelumnya ke lapisan berikutnya, umumnya memproses keluaran lapisan konvolusi setelah operasi *flattening*.
5) *Softmax Layer*: lapisan keluaran yang mengubah skor menjadi distribusi probabilitas antarkelas, sehingga sesuai untuk klasifikasi multi-kelas karena probabilitasnya berjumlah satu.

Penelitian ini memilih CNN sebagai arsitektur klasifikasi. Pertama, CNN merupakan arsitektur yang paling banyak dipilih pada klasifikasi audio (Zaman et al., 2023). Kedua, tiga penelitian klasifikasi lafal huruf hijaiyah sebelumnya menggunakan CNN (Azis & Lestari, 2023; Gerhana et al., 2022; Muqsith et al.,

2025). Azis & Lestari (2023) juga melaporkan bahwa CNN unggul pada 10 dari 12 label sifat huruf dibandingkan XGBoost. Ketiga, matriks MFCC dengan sumbu waktu dan koefisien sudah berbentuk 2D sehingga dapat diperlakukan layaknya citra sebagai *input* CNN (Zaman et al., 2023), dan ketiga jenis koefisien (MFCC, Delta, Delta-Delta) dapat diperlakukan sebagai *channel* terpisah yang ditumpuk, analog dengan *channel* warna pada citra RGB. Keempat, karena variabel yang diuji adalah augmentasi data, arsitektur dipilih dari jenis yang sudah digunakan pada *dataset* yang sama (Muqsith et al., 2025), sehingga perubahan performa dapat dikaitkan pada augmentasi, bukan pada perubahan arsitektur. RNN tidak dipilih sebagai arsitektur tunggal karena jarang digunakan sendiri pada klasifikasi audio dan umumnya digabungkan dengan CNN (Zaman et al., 2023). Lapisan *softmax* pada tahap akhir menghasilkan probabilitas untuk 84 kelas lafal huruf-harakat yang dijelaskan pada bagian Lafal Huruf Hijaiyah.
**e. Akurasi dan Generalisasi Model** Evaluasi model bertujuan mengukur sejauh mana model menghasilkan prediksi yang benar dan dapat digeneralisasikan pada data baru. Model dengan performa tinggi pada data pelatihan belum tentu berkinerja baik pada data dunia nyata (Amiruddin et al., 2026). Generalisasi adalah kemampuan model beradaptasi dengan baik pada data baru yang sebelumnya tidak terlihat, yang diambil dari

distribusi yang sama dengan data untuk membangun model. Ketika model mengalami *overfitting* pada data pelatihan, kesalahan generalisasi meningkat dan performa pada data baru menurun (Sarno et al., 2023). Akurasi (*overall accuracy*) didefinisikan sebagai proporsi sampel uji yang terklasifikasi benar terhadap seluruh sampel uji yang ditahan dari proses pelatihan (Farhadpour et al., 2024). Pengukuran kinerja model dapat dilakukan dengan dua jenis ukuran. Pertama, fungsi *loss*, yang pada model CNN dengan *backpropagation* menjadi satu- satunya ukuran kesalahan yang memandu proses pembelajaran (Farhadpour et al.,

2024). Kedua, metrik penilaian klasifikasi yang dihitung pada data uji, antara lain *accuracy*, *sensitivity*, *specificity*, *precision*, *F1-score*, dan AUC-ROC (Sarno et al.,
2023). Metrik-metrik tersebut diturunkan dari *confusion matrix*, yaitu visualisasi tabular label kebenaran terhadap prediksi model. *Confusion matrix* sendiri bukan metrik kinerja, melainkan dasar yang digunakan metrik lain (Sarno et al., 2023). Sel-selnya berisi *True Positive* (TP), *True Negative* (TN), *False Positive* (FP), dan *False Negative* (FN), yaitu sampel positif yang diprediksi benar, sampel negatif yang diprediksi benar, sampel negatif yang diprediksi salah, dan sampel positif yang diprediksi salah (Sarno et al., 2023). Pada klasifikasi multi-kelas, metrik yang sama dihitung untuk setiap kelas, kemudian digabungkan melalui *macro-averaging* atau *micro-averaging* (Rainio et al., 2024). *Macro-averaging* memberi bobot yang sama kepada setiap kelas tanpa memandang jumlah sampelnya, sedangkan *micro-* *averaging* memberi bobot yang sama kepada setiap sampel (Rainio et al., 2024). Penelitian ini menilai akurasi dan generalisasi melalui *accuracy* serta *macro-averaged precision*, *recall*, dan *F1-score*, yang dihitung pada data uji yang

tidak digunakan selama pelatihan maupun validasi dan identik untuk Skenario A dan B. Dengan rancangan ini, generalisasi dioperasionalkan sebagai performa model pada data yang belum pernah dilihat. Fungsi *loss* tidak dijadikan indikator karena perannya memandu pelatihan, sedangkan yang dinilai adalah hasil akhir model pada data uji (Farhadpour et al., 2024). Pemilihan *macro-averaging* didasarkan pada tiga hal. Pertama, akurasi keseluruhan dapat menyembunyikan kegagalan pada suatu kelas: klasifikasi dapat melewatkan satu kelas sepenuhnya namun tetap memiliki akurasi keseluruhan mendekati 100% (Farhadpour et al.,

2024). Kedua, *micro-averaged precision*, *recall*, dan *F1-score* pada klasifikasi multi-kelas secara matematis ekuivalen dengan akurasi keseluruhan sehingga redundan, sedangkan *macro-averaged* bersifat unik dan tidak ekuivalen dengannya (Farhadpour et al., 2024). Ketiga, penelitian sebelumnya melaporkan performa yang tidak merata antarkelas, misalnya *alif_dommah* (34,88%) dan *ghaiin_dommah* (39,53%) pada *dataset* yang sama (Muqsith et al., 2025), sehingga setiap kelas perlu ditimbang setara. *Dataset* penelitian ini seimbang, yaitu 106 sampel per kelas, dan pada data seimbang nilai *macro-*dan *micro-averaging* untuk *accuracy* sama (Rainio et al., 2024). Karena itu, alasan memilih *macro-averaging* bukan untuk mengoreksi ketidakseimbangan sampel, melainkan agar setiap kelas tetap tercermin setara pada angka ringkasan. Nilai per-kelas dipertahankan sebagai alat diagnosis kelas yang lemah. Indikator yang digunakan adalah sebagai berikut.
1) *Accuracy* dihitung sebagai jumlah prediksi benar seluruh kelas dibagi jumlah seluruh data uji (Farhadpour et al., 2024):

𝐶 <u>∑</u> <u>𝑗=1𝑇 𝑃𝑗</u> 𝐴𝑐𝑐𝑢𝑟𝑎𝑐𝑦 = (1) 𝑁 Keterangan: 𝐶 : jumlah kelas 𝑗 : indeks kelas ke-*j* N : jumlah prediksi benar pada kelas ke-j

2) *Precision* mengukur ketepatan prediksi positif suatu kelas, yaitu proporsi data yang diprediksi sebagai kelas tersebut yang benar-benar anggotanya (Amiruddin et al., 2026):
𝑇𝑃 𝑃𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛 = (2) 𝑇𝑃 + 𝐹𝑃

3) *Recall* mengukur kemampuan model mendeteksi seluruh data yang sebenarnya anggota suatu kelas (Amiruddin et al., 2026):
<u>𝑇𝑃</u> 𝑅𝑒𝑐𝑎𝑙𝑙 = (3) 𝑇𝑃 + 𝐹𝑁

4) *F1-score* adalah rata-rata harmonik *precision* dan *recall* yang menunjukkan keseimbangan keduanya (Amiruddin et al., 2026):
<u>2 × 𝑃𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛 × 𝑅𝑒𝑐𝑎𝑙𝑙</u> 𝐹1-𝑆𝑐𝑜𝑟𝑒 = (4) 𝑃𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛 + 𝑅𝑒𝑐𝑎𝑙𝑙

5) Untuk memperoleh satu nilai ringkasan, nilai per kelas dirata-ratakan dengan bobot sama (Rainio et al., 2024):
𝐶 <u>1 𝑇𝑃𝑗</u> 𝑀𝑎𝑐𝑟𝑜 − 𝑎𝑣𝑒𝑟𝑎𝑔𝑒𝑑 𝑃𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛 = ∑ (5) 𝐶 𝑇𝑃𝑗+ 𝐹𝑃𝑗 𝑗=1

|||𝐶 𝑇𝑃 1 𝑗 𝑀𝑎𝑐𝑟𝑜 − 𝑎𝑣𝑒𝑟𝑎𝑔𝑒𝑑 𝑅𝑒𝑐𝑎𝑙𝑙 = ∑ 𝐶 𝑇𝑃 + 𝐹𝑁 𝑗 𝑗 𝑗=1||(6)|
|---|---|---|---|---|
||Keterangan:|𝐶 1 𝑀𝑎𝑐𝑟𝑜 − 𝑎𝑣𝑒𝑟𝑎𝑔𝑒𝑑 𝐹1 − 𝑆𝑐𝑜𝑟𝑒 = ∑𝐹1 𝑗 𝐶 𝑗=1||(7)|
|𝐶||: jumlah kelas|||
|j||: indeks kelas ke- j|||
|2. a. (|browser permintaan (|Selain metrik tersebut, confusion matrix memetakan distribusi prediksi model terhadap seluruh kelas aktual, khususnya mengidentifikasi kelompok huruf dengan kesalahan klasifikasi tertinggi. Hal ini relevan untuk menelusuri keterkaitannya dengan kemiripan untuk menilai apakah augmentasi data memperbaiki kelas yang lemah pada penelitian sebelumnya (Muqsith et al., 2025). Sistem Evaluasi Pelafalan Huruf Hijaiyah Berbasis Website Sistem Evaluasi Pelafalan Berbasis Website Aplikasi berbasis web adalah aplikasi yang diakses melalui peramban) dengan pola interaksi klien- server request) melalui protokol HTTP, dan server atau halaman yang ditampilkan pada peramban pengguna (Franchitti, 2024). Salah satu bentuk penerapan sistem berbasis komputer dalam pembelajaran bahasa adalah Computer-Assisted Pronunciation Training pembelajar meningkatkan keterampilan pelafalan melalui masukan pelafalan yang kaya, latihan mandiri, dan umpan balik yang instan (Amrate & Tsai, 2025). Sistem 26|berukuran 84×84 digunakan untuk makhraj : peramban sebagai klien mengirimkan merespons dengan data (CAPT), yaitu sistem yang membantu|antarhuruf dan|

CAPT modern umumnya diperkuat teknologi *automatic speech recognition* (ASR), yang menyediakan konversi ucapan-ke-teks, deteksi kesalahan, dan umpan balik yang dipersonalisasi (Amrate & Tsai, 2025). Suatu aplikasi dapat dibangun sebagai aplikasi *native* atau aplikasi web. Aplikasi *native* dikembangkan khusus untuk satu sistem operasi tertentu, memberikan waktu muat yang lebih cepat, animasi yang lebih halus, dan performa yang optimal, tetapi bergantung pada perangkat (*device-dependent*) dan umumnya hanya dapat diperoleh melalui platform distribusi resmi, seperti Google Play Store untuk Android atau App Store untuk iOS (Franchitti, 2024). Aplikasi web, sebaliknya, dapat berjalan di peramban pada berbagai perangkat, termasuk perangkat *mobile*, dengan satu basis kode (*codebase*) yang sama di berbagai ukuran layar (Franchitti, 2024). Sistem evaluasi pelafalan huruf hijaiyah pada penelitian ini diposisikan sebagai bentuk penerapan CAPT, dengan model klasifikasi CNN-MFCC yang dikembangkan pada penelitian ini berperan sebagai komponen ASR yang mendeteksi dan mengevaluasi ketepatan lafal pengguna. Penelitian ini memilih aplikasi web sebagai platform pengembangan. Pertama, aplikasi web tidak memerlukan instalasi dan dapat diakses dari berbagai perangkat dan sistem operasi menggunakan satu basis kode yang sama (Franchitti, 2024), sejalan dengan tujuan penelitian ini untuk menyediakan akses yang tidak terbatas pada satu sistem operasi tertentu. Kedua, sistem sejenis pada penelitian sebelumnya (Brata et al., 2022; Muqsith et al., 2025) dikembangkan sebagai aplikasi Android yang memerlukan instalasi, sehingga pemilihan platform web menjadi pembeda sekaligus jawaban

atas keterbatasan aksesibilitas yang telah diuraikan pada bagian Penelitian yang Relevan. Konsekuensi dari pemilihan aplikasi *native* adalah keterikatan pada satu sistem operasi tertentu (Franchitti, 2024), yang tidak sejalan dengan tujuan penelitian ini untuk menjangkau pengguna lintas perangkat. Ruang lingkup aksesibilitas lintas perangkat pada penelitian ini dibuktikan melalui sebagian skenario pengujian fungsional yang dijalankan pada beberapa kombinasi perangkat dan peramban, sebagaimana diuraikan pada bagian Kualitas Sistem.

**b. Model Pengembangan Perangkat Lunak: *Waterfall*** *Software Development Life Cycle* (SDLC) adalah proses pengembangan perangkat lunak melalui tahapan yang berurutan, mulai dari perancangan, pengodean, pengujian, hingga penyelesaian produk (Alam et al., 2022). Terdapat beberapa model SDLC, antara lain *waterfall*, iteratif, *Rapid Application* *Development*, spiral, dan *agile* (Alam et al., 2022). Model-model tersebut umumnya dikelompokkan menjadi dua kategori, yaitu model *lightweight* dan *heavyweight* (Alam et al., 2022). Model *lightweight*, seperti *agile*, ditandai dengan dokumentasi yang minim, tim berukuran kecil, pendekatan yang berorientasi pada orang, dan tidak bersifat prediktif; sebaliknya, model *heavyweight*, seperti *waterfall* dan model Iteratif, ditandai dengan dokumentasi yang berat dan pendekatan yang bersifat prediktif (Alam et al., 2022). Pada model *agile*, tidak diperlukan perencanaan yang mendetail, tetapi terdapat kejelasan pekerjaan ke depan, dengan interaksi yang erat antara klien dan pengembang; model ini cocok digunakan ketika kebutuhan proyek berpotensi

||||berubah (Alam et al., 2022). Model Iteratif menerapkan kebutuhan pengembangan|
|---|---|---|---|
||2023). Model waterfall sisi lain, waterfall|spiral pengembangan (Akbar et al., 2024). Penelitian ini memilih model|melalui unit-unit kecil yang berulang hingga sistem selesai dibangun (Yas et al., menggabungkan model sekuensial (waterfall) dengan analisis risiko, dan meningkatkan produk secara bertahap melalui proses iteratif menyerupai spiral (Yas et al., 2023); model ini mampu menangani perubahan kebutuhan proyek dan mengelola risiko dengan baik, tetapi pengelolaan modelnya rumit dan iterasinya berpotensi berlangsung tanpa batas yang jelas (Yas et al., 2023). Salah satu model SDLC yang paling awal dan dikenal luas adalah model, yang pertama kali dikembangkan oleh Royce pada tahun 1970 (Alam et al., 2022; Yas et al., 2023). Model ini dikenal sebagai model siklus hidup linier sekuensial, dengan tahapan yang diterapkan secara terpisah, dan suatu tahapan baru dapat dimulai setelah tahapan sebelumnya selesai (Yas et al., 2023). Model ini memiliki karakteristik yang sederhana dan mudah dipahami, dengan tahapan yang terdefinisi jelas dan spesifik (Yas et al., 2023), serta memungkinkan pengelolaan jadwal yang terkontrol pada setiap tahapannya (Widyantara et al., 2022). Model ini paling sesuai diterapkan pada proyek dengan kebutuhan yang jelas dan teknologi yang sudah ditentukan (Alam et al., 2022), serta memungkinkan kontrol dan dokumentasi yang baik pada setiap tahap pengembangan (Akbar et al., 2024). Di kurang fleksibel apabila kebutuhan berubah di tengah proses waterfall untuk mengembangkan sistem. Kebutuhan dan fungsionalitas utama sistem telah dapat ditetapkan secara jelas sejak awal, yaitu mengintegrasikan model klasifikasi CNN-MFCC yang telah|
||||29|

dikembangkan pada tahap pemodelan ke antarmuka *website* untuk evaluasi lafal pengguna, sehingga tidak memerlukan pendekatan yang lebih fleksibel terhadap perubahan kebutuhan di tengah proses pengembangan, seperti *agile*. Model *spiral* maupun Iteratif juga tidak dipilih, mengingat keduanya lebih relevan pada proyek dengan kebutuhan yang belum sepenuhnya jelas di awal atau proyek berskala besar dengan risiko tinggi yang memerlukan iterasi berulang, sedangkan cakupan sistem pada penelitian ini relatif terbatas dan kebutuhannya sudah dapat dipetakan sejak tahap perancangan. Pemilihan ini sejalan dengan penerapan *waterfall* pada pengembangan aplikasi dengan kebutuhan yang telah terdefinisi di awal (Akbar et al., 2024; Widyantara et al., 2022). Model *waterfall* pada penelitian ini terdiri dari lima tahapan sebagaimana disajikan pada Gambar 3.

Gambar 3. Tahapan Model *Waterfall*

Sumber: (Widyantara et al., 2022)

**1) Analisis Kebutuhan (*Requirement Analysis*)** Tahap ini merupakan tahap penetapan kebutuhan, batasan, dan tujuan sistem melalui konsultasi dengan pengguna sistem, kemudian didefinisikan secara rinci untuk menjadi spesifikasi sistem (Saravanos & Curinga, 2023). Tahap ini mencakup

pemahaman terhadap domain permasalahan, perilaku program, unjuk kerja, dan antarmuka pengguna (Akbar et al., 2024). Tahap ini dianggap selesai apabila seluruh kebutuhan fungsional dan kebutuhan pengguna telah teridentifikasi dan terdokumentasi secara jelas.

**2) Desain Sistem (*System Design*)** Tahap ini merupakan tahap pengalokasian kebutuhan ke dalam komponen perangkat keras atau perangkat lunak melalui penetapan arsitektur sistem secara keseluruhan, termasuk identifikasi abstraksi fundamental sistem perangkat lunak beserta keterhubungannya (Saravanos & Curinga, 2023). Tahap ini juga memberikan gambaran perancangan antarmuka untuk menciptakan interaksi pengguna yang intuitif (Akbar et al., 2024). Tahap ini dianggap selesai apabila arsitektur sistem, diagram pemodelan, rancangan basis data, dan rancangan antarmuka telah disusun serta merepresentasikan kebutuhan pada tahap sebelumnya. Perancangan pada penelitian ini terdiri atas empat bagian berikut.
**a) Arsitektur Sistem** Arsitektur sistem merupakan struktur sistem secara keseluruhan yang menggambarkan komponen-komponen perangkat keras dan perangkat lunak beserta keterhubungannya (Saravanos & Curinga, 2023). Pada penelitian ini, arsitektur sistem digambarkan dalam bentuk diagram yang menunjukkan komponen utama sistem dan hubungan antarkomponen tersebut.
**b) *Unified Modeling Language* (UML)** *Unified Modeling Language* (UML) merupakan bahasa pemodelan visual untuk merancang, menjelaskan, dan mendokumentasikan sistem perangkat lunak

melalui representasi grafis yang membantu pengembang memahami struktur dan perilaku sistem (Baul et al., 2024). Karena tiap jenis diagram memiliki kekuatan dan kelemahan, pemilihan diagram perlu disesuaikan dengan kebutuhan pemodelan (Baul et al., 2024). Penelitian ini memakai *use case diagram* dan *activity diagram*. *Use case diagram* menggambarkan interaksi antara pengguna dan sistem dari sudut pandang pengguna, sehingga membantu mengidentifikasi aktor dan fungsi yang disediakan sistem (Baul et al., 2024). *Activity diagram* menggambarkan aliran kendali dan urutan proses yang diperlukan untuk menjalankan sebuah *use case* (Baul et al., 2024).

**c) *Entity Relationship Diagram* (ERD)** *Entity Relationship Diagram* (ERD) merupakan metode pemodelan basis data yang menggambarkan hubungan antardata dalam suatu sistem melalui entitas, atribut, relasi, dan garis penghubung (Mardiah et al., 2021). ERD berfungsi sebagai acuan utama data yang menghubungkan objek-objek data, sehingga menghasilkan rancangan basis data yang dapat menyimpan dan melaporkan data secara efisien (Mardiah et al., 2021). Pada penelitian ini, ERD dibuat untuk merancang struktur basis data MySQL yang menyimpan data aplikasi.
**d) Perancangan Antarmuka** Perancangan antarmuka pada penelitian ini dibuat dalam bentuk *wireframe*, yaitu kerangka tata letak antarmuka yang merepresentasikan struktur halaman, hierarki informasi, dan alur penggunaan produk (Kurniawan et al., 2023). *Wireframe* dibuat menggunakan Figma sebelum tahap implementasi.

**3) Implementasi (*Implementation*)** Tahap ini merupakan tahap penerjemahan hasil rancangan menjadi kumpulan program atau unit program, disertai pengujian unit untuk memverifikasi bahwa setiap unit telah sesuai spesifikasinya (Saravanos & Curinga, 2023). Pada tahap ini, aplikasi dibangun sesuai rancangan, meliputi penulisan kode program, pengujian unit, dan integrasi seluruh komponen aplikasi (Akbar et al., 2024). Tahap ini dianggap selesai apabila seluruh modul sistem (antarmuka *website*, REST API, dan integrasi model CNN-MFCC) telah dibangun dan terintegrasi sesuai dokumen rancangan.
**4) Pengujian (*Testing*)** Tahap ini merupakan tahap pengintegrasian unit-unit program secara menyeluruh sebagai satu sistem lengkap untuk memastikan seluruh kebutuhan perangkat lunak telah terpenuhi (Saravanos & Curinga, 2023). Tahap ini bertujuan memastikan seluruh bagian aplikasi berfungsi sesuai spesifikasi dan bebas dari kesalahan (*error*) sebelum digunakan oleh pengguna (Widyantara et al., 2022). Tahap ini dianggap selesai apabila sistem telah diuji berdasarkan aspek fungsionalitas melalui *alpha testing* oleh pengembang, pengujian kebergunaan (*usability*) oleh pengguna, dan pengujian waktu respons.
**5) Pemeliharaan (*Maintenance*)** Tahap ini merupakan tahap pascapenggunaan sistem yang mencakup perbaikan terhadap kesalahan yang tidak ditemukan pada tahap-tahap sebelumnya, peningkatan implementasi sistem, serta penyesuaian terhadap kebutuhan baru yang ditemukan setelah sistem digunakan (Saravanos & Curinga, 2023). Tahap ini dapat

berupa perbaikan *bug*, penambahan fitur atau konten, maupun penyesuaian terhadap perubahan kebutuhan pengguna (Akbar et al., 2024). Tahap ini bersifat berkelanjutan sehingga berada di luar ruang lingkup pengujian dalam penelitian ini.

**c. Kualitas Sistem** Pengembang sulit memperkirakan bagaimana pengguna sebenarnya akan memakai suatu program: petunjuk penggunaan dapat disalahartikan, kombinasi data yang tidak lazim dapat dimasukkan, dan keluaran yang jelas bagi penguji dapat tidak dipahami oleh pengguna di lapangan (Pressman & Maxim, 2015). Karena itu, sistem perlu diuji dari beberapa sisi sebelum digunakan. Pada penelitian ini, kualitas sistem evaluasi pelafalan huruf hijaiyah berbasis *website* dinilai dari tiga aspek, yaitu fungsionalitas, *usability*, dan waktu respons. Fungsionalitas diuji melalui *alpha testing*, yaitu pengujian perangkat lunak secara internal yang dilakukan lebih dahulu dan umumnya dilaksanakan oleh tim pengembang (Obigbesan et al., 2024). *Usability* dinilai oleh pengguna akhir melalui pengujian *usability*, sedangkan waktu respons diukur langsung pada sistem. Ketiga aspek ini dipilih karena mewakili kebutuhan utama sistem evaluasi pelafalan berbasis *website* yang diakses publik, yaitu fungsi yang berjalan sesuai rancangan, kemudahan penggunaan oleh pengguna, dan umpan balik yang cepat setelah pengguna merekam suara.
**1) *Alpha Testing* (Fungsionalitas)** Fungsionalitas sistem pada penelitian ini diartikan sebagai kemampuan sistem menjalankan fungsi-fungsinya sesuai kebutuhan fungsional yang telah ditetapkan. Pengujian yang berfokus pada kebutuhan ini disebut *black-box testing*, juga dikenal sebagai *behavioral testing* atau *functional testing*, dengan teknik yang

menurunkan sekumpulan kondisi masukan untuk menguji seluruh kebutuhan fungsional program (Pressman & Maxim, 2015). Berbeda dengan *white-box testing* yang diterapkan pada tahap awal pengujian, *black-box testing* mengabaikan struktur kendali, memusatkan perhatian pada domain informasi, dan umumnya diterapkan pada tahap yang lebih akhir. Keduanya saling melengkapi karena cenderung menemukan kelas kesalahan yang berbeda (Pressman & Maxim, 2015). *Black-box* *testing* mencari kesalahan pada lima kategori, yaitu fungsi yang salah atau hilang, kesalahan antarmuka, kesalahan struktur data atau akses basis data eksternal, kesalahan perilaku atau kinerja, serta kesalahan inisialisasi dan terminasi. Metode yang tersedia antara lain *graph-based testing*, *equivalence partitioning* (EP), *boundary value analysis* (BVA), dan *orthogonal array testing* (Pressman & Maxim,

2015). Penelitian ini memilih *black-box testing* dengan EP, yaitu pembagian domain masukan menjadi kelas-kelas data sehingga satu kasus uji dapat mewakili suatu kelas kesalahan (Pressman & Maxim, 2015). Pilihan ini diambil karena yang divalidasi adalah kesesuaian sistem dengan kebutuhan fungsionalnya, bukan struktur kodenya, dan karena jumlah skenario dapat dibatasi tanpa menguji seluruh masukan (Pressman & Maxim, 2015). BVA, yang melengkapi EP dengan memilih kasus uji di tepi kelas ekuivalen, tidak digunakan karena batas masukan berentang seperti durasi rekaman sudah terwakili oleh satu kelas valid dan dua kelas tidak valid (Pressman & Maxim, 2015). *Graph-based testing* tidak dipilih karena memerlukan penyusunan graf objek dan relasi terlebih dahulu (Pressman & Maxim,
2015). Pengujian dilakukan oleh pengembang sendiri sehingga independensi

penguji menjadi keterbatasan penelitian ini, yang dikurangi dengan menyusun skenario beserta hasil yang diharapkan secara tertulis dari kelas ekuivalen sebelum dijalankan pada perangkat dan peramban yang mewakili pengguna. Hasil dicatat pada lembar uji (*checklist*) dengan skala Guttman, yaitu skala dengan dua alternatif jawaban tegas, “Sesuai” atau “Tidak Sesuai”. Kelengkapan fungsi kemudian dihitung dari proporsi skenario yang sesuai dan diinterpretasikan ke dalam kategori kelayakan sebagaimana diuraikan pada Bab III.

**2) Kebergunaan (*Usability*)** Terdapat beragam instrumen untuk mengukur *usability*. Tinjauan Moulaei *et al*. (2024) pada evaluasi robot dan perangkat *wearable* di bidang kesehatan mengidentifikasi 17 kuesioner, dengan *System Usability Scale* (SUS) sebagai yang paling banyak digunakan, yaitu pada 50% studi *wearable* dan 56,66% studi robot. SUS adalah skala sepuluh butir yang memberikan penilaian subjektif global terhadap *usability* suatu sistem (Brooke, 1996). Setiap butir dijawab pada skala Likert lima poin, dengan butir ganjil bernada positif dan butir genap bernada negatif sehingga responden perlu membaca setiap pernyataan dengan saksama (Bangor et al., 2009; Brooke, 1996). SUS menghasilkan satu skor gabungan, sehingga skor butir tunggal tidak bermakna jika berdiri sendiri (Brooke, 1996), dan dapat digunakan pada berbagai jenis antarmuka, termasuk situs web (Bangor et al., 2009). Responden mengisinya setelah mencoba sistem dan sebelum diskusi apa pun (Brooke, 1996). SUS mengukur persepsi pengguna, bukan kinerja objektif, karena korelasinya dengan tingkat keberhasilan tugas hanya berkisar 0,22 sampai 0,50 (Lewis, 2018).

SUS dipilih karena jumlah butirnya hanya sepuluh, lebih sedikit daripada PSSUQ (16 butir) dan USE Questionnaire (30 butir) (Moulaei et al., 2024), hasilnya berupa satu skor 0 sampai 100 yang mudah dipahami (Bangor et al., 2009), dan reliabilitasnya tinggi dengan koefisien *alpha* rata-rata sekitar 0,91 (Lewis, 2018). Instrumen yang digunakan adalah SUS versi Indonesia hasil adaptasi lintas budaya Sharfina dan Santoso (2016), yang melalui penerjemahan, penerjemahan balik, penelaahan pakar, dan uji keterbacaan pada 10 responden, serta memiliki *alpha* 0,841 pada 108 mahasiswa. Indikatornya adalah rata-rata skor SUS seluruh responden, dengan skor yang lebih tinggi menunjukkan *usability* yang lebih baik (Brooke, 1996; Lewis, 2018) dan prosedur penghitungan yang diuraikan pada Bab III. Sebagai acuan penafsiran, *Sauro–Lewis curved grading scale* disusun dari data 446 studi dengan rata-rata skor SUS 68 yang ditempatkan sebagai titik tengah skala (grade C) (Lewis, 2018), sejalan dengan rata-rata sekitar 70 pada data Bangor *et al*. (2009). Batas yang digunakan dalam penelitian ini dijelaskan pada Bab III.

**3) Waktu Respons** Nielsen (1993) menjelaskan bahwa persepsi pengguna terhadap waktu respons sistem dibatasi oleh tiga ambang. Pertama, 0,1 detik, yaitu batas agar respons terasa seketika (*instantaneous*), sehingga tidak diperlukan umpan balik khusus selain menampilkan hasil. Kedua, 1 detik, yaitu batas agar alur berpikir pengguna tidak terputus; pengguna menyadari adanya jeda, tetapi tidak lagi merasa mengoperasikan data secara langsung. Ketiga, 10 detik, yaitu batas untuk mempertahankan perhatian pengguna pada dialog; untuk jeda yang lebih lama, pengguna ingin mengerjakan hal lain sehingga perlu diberi umpan balik mengenai

perkiraan selesainya proses. Penelitian ini menetapkan ambang 1 detik sebagai target, karena alur sistem melibatkan pengiriman audio melalui jaringan, ekstraksi fitur, dan inferensi model CNN di sisi *server*, sehingga respons seketika (0,1 detik) tidak realistis, sedangkan jeda lebih dari 1 detik berpotensi mengganggu kelancaran latihan pengguna. Waktu respons dinilai dari durasi *end-to-end*, yaitu sejak pengguna menyelesaikan perekaman dan audio mulai dikirim ke *server* hingga hasil evaluasi lafal ditampilkan pada antarmuka, dinyatakan dalam milidetik. Durasi ini mencakup waktu pengiriman audio, pemrosesan di *server*, dan penampilan hasil, serta dibandingkan terhadap ambang 1 detik (Nielsen, 1993). Waktu pemrosesan di sisi *server* dicatat terpisah sebagai data pendukung untuk melihat komponen yang paling berkontribusi terhadap waktu respons, tanpa dibandingkan terhadap ambang. Kondisi pengujian, termasuk perangkat, jaringan, jumlah percobaan, dan ukuran ringkas yang dipakai, dijelaskan pada Bab III.

## B. Hasil Penelitian yang Relevan

**1. Gerhana *et al*. (2022)** Gerhana *et al*. (2022) mempublikasikan penelitian berjudul “Automatic Detection of Hijaiyah Letters Pronunciation using Convolutional Neural Network Algorithm” dalam *JOIN (Jurnal Online Informatika)* Vol. 7 No. 1. Penelitian ini menerapkan CNN untuk mengenali pelafalan 28 huruf hijaiyah berharakat kasrah dengan ekstraksi fitur MFCC. Data direkam dari 15 santriwati menggunakan *condenser microphone*, setiap huruf dilafalkan sepuluh kali dan dipotong menjadi durasi satu detik. Fitur MFCC sebanyak 800 parameter dinormalisasi dengan *min-*

*max*, lalu data dibagi 80:20. Model CNN 1D diuji pada lima variasi arsitektur. Konfigurasi terbaik adalah lima lapis konvolusi dengan *batch size* 128 dan 100 *epoch*, dievaluasi dengan *10-fold cross-validation*. Pada 616 data suara, akurasi terbaik adalah 62,45%, presisi 75%, *recall* 50%, dan *F1-score* 58%. Sistem dikembangkan dengan CRISP-DM dan di-*deploy* pada *local web host* (*localhost*:5000). Penulis menyebut intonasi, kesalahan *makhraj* saat perekaman atau pengujian, dan kedekatan bunyi konsonan sebagai penyebab kesalahan klasifikasi. Pasangan yang sering tertukar antara lain *alif* dengan *‘ain*, *ha* dengan *ha* (ه) dan *kha*, *sin* dengan *syin* dan *shad*, serta *dal* dengan *dzal*. Persamaan yang paling relevan dengan penelitian ini adalah penggunaan CNN dan MFCC untuk mengklasifikasikan pelafalan huruf hijaiyah, implementasi model ke dalam sistem berbasis *website*, dan temuan bahwa kemiripan bunyi antarhuruf menjadi sumber utama kesalahan klasifikasi. Perbedaannya, Gerhana *et* *al*. (2022) hanya mencakup harakat kasrah (28 kelas), sedangkan penelitian ini mencakup 84 kelas (28 huruf × 3 harakat). Data latihnya berasal dari 15 partisipan tanpa augmentasi, dan jurnal tidak menyebutkan penggunaan fitur turunan, sedangkan penelitian ini menerapkan augmentasi *pitch-shift* dan *Gaussian noise* serta menambahkan fitur Delta dan Delta-Delta. Sistemnya hanya berjalan di *localhost* dan tidak diuji dari sisi waktu respons maupun *usability*, sedangkan penelitian ini dirancang untuk akses publik lintas perangkat dengan pengujian keduanya. Model pengembangannya juga berbeda, yaitu CRISP-DM dibandingkan *waterfall*.

**2. Muqsith *et al*. (2025)** Muqsith *et al*. (2025) melakukan penelitian berjudul “Klasifikasi Pengucapan Huruf Hijaiyah Berbasis Android Menggunakan CNN dengan Fitur Mel-Spectrogram” dalam *Jurnal Informatika: Jurnal Pengembangan IT* Vol. 10 No. 1. Penelitian ini mengembangkan sistem klasifikasi pelafalan huruf hijaiyah berbasis Android. *Dataset*-nya berisi 8.904 sampel suara (84 kelas, 106 sampel per kelas) dari 53 partisipan di Pondok Tahfidz Yanbu’ul Qur’an Menawan yang dipilih berdasarkan ketepatan *makhraj*. Rekaman berformat WAV, *mono*, 16 kHz, dibagi 80:20 (7.123 data latih dan 1.781 data uji). Fitur diekstraksi dengan *librosa* (128 filter mel, dikonversi ke skala dB) dan dimodelkan dengan CNN tiga lapis konvolusi berkeluaran satu neuron sigmoid, dengan satu model untuk setiap kombinasi huruf-harakat, serta *early stopping*. Model disajikan melalui Flask REST API yang menerima berkas WAV dan mengembalikan status “benar” atau “kurang” ke aplikasi Android (Kotlin, Jetpack Compose, MVVM). Rata-rata akurasi mencapai 83,80%, dengan harakat fathah terbaik (90,12%) dibandingkan kasrah (79,96%) dan dommah (77,82%). Beberapa kelas mencapai 100%, tetapi *alif_dommah* hanya 34,88% dan *ghaiin_dommah* 39,53%. Penulis mendiagnosis *alif_dommah* mengalami *underfitting* sekaligus *overfitting*, lalu merekomendasikan penambahan data, teknik augmentasi, dan arsitektur yang lebih kompleks. Persamaan yang paling relevan adalah penggunaan *dataset* yang sama (8.904 sampel, 53 partisipan, 84 kelas) dan pendekatan CNN berbasis fitur skala mel. Keduanya juga memakai Flask sebagai *backend* yang melayani model, dan penelitian ini langsung menindaklanjuti rekomendasi augmentasi data dari Muqsith

*et al*. (2025). Perbedaannya, Muqsith *et al*. (2025) membangun model biner per kombinasi huruf-harakat, sedangkan penelitian ini membangun satu model *softmax* 84 kelas. Muqsith tidak menerapkan augmentasi (hanya merekomendasikannya) dan memakai *mel-spectrogram* tanpa fitur turunan, sedangkan penelitian ini memakai MFCC dengan Delta dan Delta-Delta. Sistemnya berupa aplikasi Android *native* yang memerlukan instalasi, sedangkan penelitian ini berupa *website* publik lintas perangkat. Umpan baliknya berupa status biner “benar” atau “kurang”, dan jurnal tidak mengukur waktu respons. Penelitian ini menetapkan ambang waktu respons di bawah satu detik (Nielsen, 1993) dan menguji *usability*.

**3. Kadarisman *et al*. (2023)** Kadarisman *et al*. (2023) mempublikasikan penelitian berjudul “Web-Based Application for Automated Essay Scoring Using Deep Learning to Support Assessment Process in E-Learning” dalam *ICIC Express Letters, Part B:* *Applications* Vol. 14 No. 10. Penelitian ini mengembangkan aplikasi *website* untuk menilai jawaban esai berbahasa Indonesia secara otomatis pada platform *e-* *learning*. Dosen hanya menilai 20% jawaban yang dipilih sistem berdasarkan kemiripan IndoBERT, lalu CNN-LSTM dengan *Mean Over Time* menilai sisanya. Pengembangan memakai model *iterative waterfall* dengan *use case* dan *activity* *diagram*. Antarmuka dibangun dengan HTML, CSS, JavaScript, dan PHP, model *deep learning* dibuat dengan Python, Flask menghubungkan keduanya, dan data disimpan di SQLite. Pengujian mencakup *unit testing* dengan *black-box testing*, *system integration testing*, dan evaluasi model dengan QWK serta *loss*, termasuk

pengujian pada empat peramban (Chrome, Edge, Firefox, Opera). Seluruh kasus uji berhasil, dengan QWK rata-rata 0,451 dan *loss* 0,04 pada dua *dataset*. Persamaan yang paling relevan adalah integrasi model *deep learning* (termasuk CNN) ke dalam *website* melalui *back-end* Python dengan Flask, serta penggunaan *black-box testing* dan alur pengembangan berbasis *waterfall*. Perbedaannya, Kadarisman *et al*. (2023) menilai data teks (esai), sedangkan penelitian ini memproses sinyal suara untuk evaluasi pelafalan. Model pengembangannya adalah *iterative waterfall* dengan jalur umpan balik, sedangkan penelitian ini memakai *waterfall*. Pengujiannya tidak mencakup kebergunaan (*usability*) maupun ambang waktu respons, dan tidak ada pembahasan augmentasi data.

**4. Mahisarani *et al*. (2023)** Mahisarani *et al*. (2023) mempublikasikan penelitian berjudul “Pengembangan Media Pembelajaran Tajwid Berbasis Web untuk Meningkatkan Keterampilan Membaca Alquran Siswa” dalam *Ta’dibuna: Jurnal Pendidikan* *Islam* Vol. 12 No. 3. Penelitian ini mengembangkan media pembelajaran tajwid berbasis *website* untuk materi hukum nun mati dan tanwin di kelas VIII SMP IT Nurul Fadhillah Bandar Setia. Metodenya *Research and Development* (R&D) model Borg dan Gall yang dimodifikasi menjadi 10 tahap. Media dibangun dengan WordPress, Elementor, HTML5, dan MySQL, berisi materi, video, audio *murotal*, dan evaluasi. Validasi ahli menghasilkan skor 96,52% dari ahli media (sangat layak), 83,33% dari ahli materi (layak), dan 83,75% dari ahli *murotal* (layak). Uji coba melibatkan kelompok kecil (10 siswa) dan lapangan (20 siswa). Angket

kepraktisan menunjukkan respons guru 91,67% dan siswa 80,70% (sangat praktis). Rata-rata nilai membaca Al-Qur’an naik dari 67 pada *pre-test* menjadi 91,83 pada *post-test* (N-Gain 0,76, kategori tinggi), dengan aspek kelancaran membaca (*makharijul huruf*) sebesar 0,75. Persamaan yang paling relevan adalah pemilihan *website* sebagai platform pembelajaran Al-Qur’an, aspek ketepatan pelafalan huruf (*makharijul huruf*) yang turut dinilai, serta pelibatan pengguna melalui angket untuk menilai kemudahan penggunaan media, yang sejalan dengan penilaian kebergunaan oleh pengguna melalui SUS pada penelitian ini. Perbedaannya, media Mahisarani *et al*. (2023) bersifat statis (materi, video, dan audio murotal) tanpa model yang menilai pelafalan pengguna secara otomatis. Fokus materinya hukum nun mati dan tanwin, sedangkan penelitian ini berfokus pada huruf tunggal berharakat. Keduanya merupakan penelitian R&D, tetapi prosedur pengembangannya berbeda: Mahisarani *et al*. memakai model Borg dan Gall 10 tahap dengan uji validitas oleh ahli, kepraktisan, dan keefektifan, sedangkan penelitian ini memakai *waterfall* dengan *alpha testing* berbasis *black-box testing* oleh pengembang, *usability testing* menggunakan SUS oleh pengguna akhir, dan pengukuran waktu respons.

**5. Posisi Penelitian dan Celah (*Research Gap*)** Keempat penelitian terdahulu terbagi menjadi dua tema sesuai tujuan penelitian ini: klasifikasi pelafalan huruf hijaiyah (Gerhana et al., 2022; Muqsith et al., 2025) dan pengembangan sistem atau media pembelajaran berbasis *website* (Kadarisman et al., 2023; Mahisarani et al., 2023). Tabel 1 merangkum perbandingannya.

## Tabel 1. Perbandingan Penelitian Terdahulu

|Aspek|Gerhana et al. (2022)|Muqsith et al. (2025)|Kadarism an et al. (2023)|Mahisaran i et al. (2023)|Penelitia n Ini|
|---|---|---|---|---|---|
|Topik|Klasifikasi lafal huruf hijaiyah|Klasifikasi lafal huruf hijaiyah|Penilaian esai otomatis|Media pembelajar an tajwid|Evaluasi lafal huruf hijaiyah|
|Model dan fitur|CNN 1D + MFCC|CNN + mel- spectrogram|IndoBERT + CNN- LSTM (teks)|Tanpa model|CNN + MFCC, Delta, Delta- Delta|
|Cakupan Kelas|28 huruf, harakat kasrah saja|84 kombinasi huruf- harakat, masing- masing satu model biner (benar/kuran g)|-|-|84 kelas (28 huruf × 3 harakat)|
|Augment asi Data|Tidak|Tidak|Tidak dibahas|Tidak berlaku|Pitch-shift + Gaussian noise|
|Platform|Website ( localhost )|Android native|Website|Website|Website (publik, lintas perangkat )|
|Model Pengemb angan|CRISP-DM|MVVM (arsitektur aplikasi)|Iterative Waterfall|R&D Borg dan Gall|Waterfall|
|Metode Pengujia n|Akurasi, presisi, recall, F1- score|Akurasi per kelas|Black-box, system integration testing, QWK|Validasi ahli, N- Gain, angket|Black- box, SUS, waktu respons|
|Hasil Utama|Akurasi 62,45%|Akurasi rata- rata 83,80% (tidak merata antarkelas)|QWK 0,451|Kevalidan 96,52%, efektivitas kategori tinggi|Akurasi uji 85,26%; alpha testing 100%;|

|Aspek|Gerhana et al. (2022)|Muqsith et al. (2025)|Kadarism an et al. (2023)|Mahisaran i et al. (2023)|Penelitia n Ini|
|---|---|---|---|---|---|
||||||SUS 80,92; median waktu respons 240,25– 772,00 ms|

Dari tabel tersebut terlihat empat celah yang belum terjawab secara bersamaan. Pertama, fitur akustik pada penelitian klasifikasi terdahulu belum memanfaatkan fitur dinamis (Delta dan Delta-Delta). Kedua, *dataset* belum diperkaya augmentasi, padahal performa antarkelas pada Muqsith *et al*. (2025) tidak merata dan penulisnya sendiri merekomendasikan penambahan data serta augmentasi. Ketiga, belum ada sistem evaluasi pelafalan huruf hijaiyah berbasis *deep learning* yang dapat diakses publik lintas perangkat tanpa instalasi: Gerhana *et al*. (2022) terbatas pada *localhost*, Muqsith *et al*. (2025) pada aplikasi Android, Kadarisman *et al*. (2023) membahas topik berbeda, dan Mahisarani *et al*. (2023) bersifat statis. Keempat, keempat penelitian tersebut tidak menetapkan ambang waktu respons berdasarkan landasan teori. Penelitian ini mengisi keempat celah itu melalui (1) augmentasi data *pitch-shift* dan *Gaussian noise*, (2) fitur Delta dan Delta-Delta di samping MFCC, (3) sistem berbasis *website* publik lintas perangkat yang mengintegrasikan model *deep learning*, dan (4) ambang waktu respons di bawah satu detik berdasarkan Nielsen (1993).

## C. Kerangka Pikir

Kerangka pikir penelitian ini menggambarkan hubungan antarvariabel pada dua tahap yang berurutan, yaitu pengembangan model klasifikasi pelafalan huruf hijaiyah dan pengembangan sistem evaluasi pelafalan berbasis *website* yang mewadahi model tersebut. Kedua alur disajikan pada Gambar 4 dan Gambar 5, di mana *output* Gambar 4 menjadi *input* Gambar 5.

Gambar 4. Alur Kerangka Pikir Pengembangan Model Klasifikasi

## Variabel Input/Objek Klasifikasi

Data audio pelafalan huruf hijaiyah sebanyak 84 kelas (28 huruf × 3 harakat)

## Variabel Bebas

Augmentasi data berupa *pitch-shift* dan *Gaussian noise* pada Skenario B, dibandingkan dengan data asli pada Skenario A.

## Variabel Kontrol

Ekstraksi fitur MFCC beserta Delta dan Delta-Delta, arsitektur CNN, dan *hyperparameter* pelatihan dijaga tetap pada seluruh skenario.

## Variabel Terikat

Hasil klasifikasi yang diukur dengan *accuracy*, *macro-averaged precision*, *recall*, *F1-score*, dan *confusion matrix*.

## Variabel Output

Model CNN dengan konfigurasi data pelatihan terbaik.

||Gambar 5. Alur Kerangka Pikir Pengembangan Sistem Evaluasi Pelafalan Berbasis Website||
|---|---|---|
||Variabel Input Model CNN dengan konfigurasi data pelatihan terbaik||
||Variabel Proses Pengembangan sistem dengan model waterfall (lima tahap)||
||Variabel Output Sistem evaluasi pelafalan huruf hijaiyah berbasis website yang memenuhi kriteria kualitas, dinilai dari fungsionalitas, usability, dan waktu respons. D. Pertanyaan Penelitian 1. Bagaimana mengembangkan model klasifikasi CNN berbasis MFCC, beserta fitur Delta dan Delta-Delta, untuk mengklasifikasikan pelafalan huruf hijaiyah ke dalam 84 kelas? 2. Bagaimana pengaruh augmentasi data (pitch-shift dan Gaussian noise) terhadap akurasi dan kemampuan generalisasi model CNN berbasis MFCC dalam mengklasifikasikan 84 kelas pelafalan huruf hijaiyah berharakat, dibandingkan dengan model yang dilatih pada dataset asli tanpa augmentasi? 3. Bagaimana performa model CNN dengan konfigurasi data pelatihan terbaik tersebut, diukur berdasarkan accuracy serta macro-averaged precision, recall, dan F1-score, dilengkapi analisis performa per kelas untuk mengidentifikasi kelas dengan tingkat kesalahan klasifikasi tertinggi? 4. Bagaimana mengembangkan sistem evaluasi pelafalan huruf hijaiyah berbasis website dengan model waterfall yang mengintegrasikan model CNN agar dapat memberikan umpan balik evaluasi pelafalan secara otomatis kepada pengguna? 47||

|5.|||Bagaimana kualitas fungsionalitas sistem yang dikembangkan, ditinjau melalui|
|---|---|---|---|
|alpha testing|menggunakan||black-box testing ?|
|6.|Bagaimana tingkat kebergunaan ( melalui pengujian|usability|usability) sistem yang dikembangkan, ditinjau menggunakan System Usability Scale (SUS)?|
|7.||Berapa waktu respons sistem dalam memproses yang ditetapkan berdasarkan Nielsen (1993)?|input audio dan menampilkan hasil evaluasi pelafalan kepada pengguna, dan apakah memenuhi ambang batas|
||||48|

# BAB III

# METODE PENELITIAN

## A. Jenis atau Desain Penelitian

Penelitian ini merupakan penelitian dan pengembangan (*Research and* *Development*/R&D). R&D merupakan metode penelitian yang dilakukan secara sistematis dan terarah untuk menghasilkan produk baru atau mengembangkan dan memperbaiki produk yang sudah ada (Putra, 2015). Produk yang dikembangkan dalam penelitian ini terdiri atas dua komponen yang saling terintegrasi. Komponen pertama berupa model *deep learning* berbasis CNN dan MFCC yang digunakan untuk mengklasifikasikan pelafalan ke dalam 84 kelas huruf hijaiyah berharakat. Komponen kedua berupa sistem berbasis *website* yang mengintegrasikan model tersebut untuk memberikan umpan balik terhadap hasil evaluasi pelafalan secara otomatis dengan waktu respons di bawah satu detik. Dalam proses pengembangannya, penelitian ini mencakup dua jalur yang berjalan secara paralel dan saling melengkapi. Jalur pertama berfokus pada pengembangan dan eksperimen model, mulai dari pengolahan *dataset* audio, augmentasi data, ekstraksi fitur MFCC beserta Delta dan Delta-Delta, hingga pelatihan model CNN pada dua skenario, yaitu Skenario A (data latih asli) dan Skenario B (data latih hasil augmentasi), yang dievaluasi pada data uji yang identik hingga diperoleh model terbaik. Jalur kedua berfokus pada pengembangan sistem berbasis *website* menggunakan model *waterfall* sebagai kerangka *Software* *Development Life Cycle* (SDLC). Kedua jalur tersebut kemudian diintegrasikan untuk membentuk sistem evaluasi pelafalan yang dapat digunakan secara

fungsional. Desain penelitian ini dipilih untuk mengakomodasi dua kebutuhan utama dalam pengembangan produk, yaitu eksperimen model *deep learning* serta pengembangan perangkat lunak yang terstruktur dan terukur pada setiap tahapannya. Hasil penelitian dievaluasi dari empat aspek, yaitu satu aspek pada model dan tiga aspek pada sistem. Pertama, performa model diukur menggunakan *accuracy* serta *precision*, *recall*, dan *F1-score* yang dihitung untuk setiap kelas, kemudian dirata-ratakan secara *macro* (*macro-averaged*), pada data uji yang identik dan dibandingkan antara Skenario A dan Skenario B. Nilai per kelas digunakan untuk mengidentifikasi kelas yang performanya rendah, dan dilengkapi *confusion* *matrix* untuk menelusuri kelas dengan kesalahan klasifikasi tertinggi. Kedua, fungsionalitas sistem diuji melalui *alpha testing* menggunakan *black-box testing* dengan teknik *equivalence partitioning* oleh peneliti sebagai pengembang sebelum sistem diujikan kepada pengguna akhir. Ketiga, kebergunaan (*usability*) sistem diukur melalui pengujian *usability* menggunakan *System Usability Scale* (SUS) dengan skala Likert, yang menilai tingkat *usability* dari sudut pandang pengguna akhir. Keempat, waktu respons *end-to-end* sistem diukur dan dibandingkan terhadap ambang satu detik, yaitu batas agar alur berpikir pengguna tetap tidak terputus.

## B. Prosedur Pengembangan

### 1. Jalur Machine Learning

Jalur *machine learning* akan dilakukan menggunakan dua *notebook* Google Colaboratory yang memiliki fungsi berbeda. Pemisahan *notebook* dilakukan untuk

memisahkan proses persiapan data dari proses pelatihan dan evaluasi model sehingga setiap tahapan dapat dikelola dan direproduksi dengan lebih terstruktur.

**a. *Notebook* 1: *Preprocessing Dataset*** *Notebook* pertama digunakan untuk mempersiapkan *dataset* sebelum tahap pelatihan, diawali dengan eksplorasi struktur kelas, distribusi sampel, durasi, dan *sample rate*. *Dataset* kemudian dibagi menjadi subset latih, validasi, dan uji berdasarkan identitas partisipan (*participant-based split*) untuk mencegah *data* *leakage* antarsubset, sehingga model mempelajari pola pelafalan huruf secara umum dan bukan karakteristik suara penutur tertentu. Setelah itu, seluruh rekaman diseragamkan melalui tahap *preprocessing* audio yang meliputi *resampling*, pemangkasan jeda hening, penyesuaian durasi, dan *pre-emphasis*. Selanjutnya, augmentasi data (*pitch shifting* dan penambahan derau) diterapkan khusus pada subset latih Skenario B untuk memperkaya variasi pelatihan, sedangkan subset validasi dan uji dipertahankan tanpa augmentasi. Seluruh subset pada kedua skenario kemudian diekstraksi menggunakan fitur MFCC beserta fitur dinamis Delta dan Delta-Delta dengan konfigurasi yang identik, lalu dinormalisasi menggunakan metode *Z-score* berdasarkan nilai *mean* dan standar deviasi dari subset latih masing-masing skenario guna menghindari *data leakage*. Seluruh fitur dan label disimpan terpisah dalam format .npy untuk tiap subset, disertai berkas pemetaan label, parameter *preprocessing*, dan statistik normalisasi agar siap digunakan pada tahap pelatihan maupun inferensi.
**b. *Notebook* 2: Pelatihan Model CNN**

*Notebook* kedua akan difokuskan pada pemuatan data yang telah diproses, pembangunan arsitektur CNN, pelatihan, dan evaluasi model. Data latih, validasi, dan uji yang telah berformat .npy, termasuk hasil normalisasi yang telah dihitung pada tahap sebelumnya, akan dimuat kembali untuk digunakan langsung dalam proses pelatihan, tanpa perlu dilakukan normalisasi ulang. Model CNN akan dilatih menggunakan konfigurasi arsitektur dan *hyperparameter* yang telah ditentukan. Untuk mengetahui efektivitas augmentasi, pelatihan akan dilakukan dalam dua skenario, yaitu menggunakan subset latih asli dan menggunakan subset latih yang telah diperkaya dengan augmentasi. Hasil dari kedua skenario akan dievaluasi dan dibandingkan menggunakan data uji murni berdasarkan metrik yang telah ditetapkan. Model terbaik dari eksperimen ini selanjutnya akan diekspor ke format .tflite untuk digunakan pada tahap integrasi dengan sistem berbasis *website*.

### 2. Jalur Pengembangan Aplikasi Website

Sistem yang dikembangkan dalam penelitian ini diberi nama Tarteel Space, sebuah platform evaluasi pelafalan huruf hijaiyah berbasis *website* yang terdiri dari dua komponen utama, yaitu layanan *back-end* dan antarmuka *front-end*. Proses pengembangan sistem akan dilaksanakan menggunakan model pengembangan *waterfall*. Gambaran umum setiap tahapan dijelaskan sebagai berikut, sedangkan rincian hasil dari masing-masing tahap dipaparkan lebih lanjut pada Bab IV.

**a. Analisis Kebutuhan (*Requirement Analysis*)** Pada tahap ini, akan dilakukan pengumpulan dan analisis kebutuhan sistem melalui wawancara semiterstruktur dengan staf pengelola Kampus Tahfizh

mengenai kendala latihan pelafalan huruf hijaiyah secara mandiri. Hasil penggalian informasi tersebut akan dirumuskan menjadi tiga bagian, yaitu analisis kebutuhan fungsional, analisis kebutuhan nonfungsional, serta analisis kebutuhan perangkat keras dan perangkat lunak. Seluruh hasil analisis kebutuhan ini akan dijadikan acuan bagi tahap perancangan sistem (*system design*).

**b. Desain Sistem (*System Design*)** Pada tahap ini, daftar kebutuhan fungsional dan nonfungsional yang telah dirumuskan pada tahap analisis kebutuhan akan diterjemahkan menjadi rancangan teknis sistem. Perancangan akan mencakup empat bagian utama, yaitu perancangan arsitektur sistem pola *client-server*, pemodelan fungsional menggunakan diagram UML (*Use Case Diagram* dan *Activity Diagram*), perancangan basis data relasional MySQL berupa *Entity Relationship Diagram* (ERD) beserta kamus data, serta perancangan antarmuka pengguna menggunakan *wireframe*.
**c. Implementasi (*Implementation*)** Pada tahap ini, seluruh rancangan teknis yang telah disusun pada tahap *system design* akan direalisasikan menjadi aplikasi web fungsional yang mencakup empat bagian utama, yaitu implementasi basis data relasional MySQL, implementasi layanan *back-end* berbasis FastAPI beserta integrasi model CNN- MFCC, implementasi antarmuka pengguna (*front-end*) berbasis Nuxt dan Tailwind CSS, serta penyebaran sistem (*deployment*) ke lingkungan produksi menggunakan Docker, Coolify pada VPS, dan Cloudflare.
**d. Pengujian (*Testing*)**

Pada tahap ini, akan dilakukan pengujian terhadap sistem yang telah selesai diimplementasikan dan disebarkan ke peladen berdasarkan tiga aspek kualitas sebagaimana diuraikan pada Bab II, yang terbagi ke dalam dua rangkaian. Pertama, sebelum sistem dibuka dan dibagikan kepada pengguna, akan dilaksanakan pengujian internal oleh peneliti selaku pengembang yang meliputi pengujian fungsionalitas melalui *alpha testing* menggunakan metode *black-box testing* dengan teknik *equivalence partitioning*, serta pengujian waktu respons *end-to-end* yang dibandingkan terhadap ambang batas satu detik. Kedua, setelah sistem dinyatakan lolos pengujian internal dan dibuka untuk responden, akan dilakukan pengujian *usability* yang melibatkan pengguna di luar tim pengembang dalam kondisi penggunaan nyata menggunakan *System Usability Scale* (SUS).

**e. Pemeliharaan (*Maintenance*)** Pada tahap ini, pemeliharaan sistem secara teknis dan operasional akan dilakukan pascapublikasi agar layanan tetap berjalan stabil dan responsif. Pemeliharaan teknis direncanakan melalui pemantauan *Runtime Logs* serta penggunaan sumber daya pada dasbor Coolify, disertai perbaikan kode yang akan diperbarui melalui integrasi GitHub. Selain itu, pemeliharaan operasional akan dilakukan melalui panel administrator untuk memperbarui data huruf hijaiyah, audio referensi ustadz, akun pengguna, serta meninjau laporan masukan pengguna, sekaligus menjaga keutuhan basis data MySQL dan ketersediaan penyimpanan awan Cloudinary.

## C. Tempat dan Waktu Penelitian

### 1. Tempat Penelitian

Penelitian ini akan dilaksanakan pada dua lokasi. Pertama, pengembangan *front-end* dan *back-end* akan dikerjakan pada perangkat komputer lokal peneliti, sedangkan pelatihan model *deep learning* akan dijalankan dengan dukungan GPU melalui Google Colaboratory (Google Colab). Selanjutnya, sistem akan disebarkan (*deployment*) ke *Virtual Private Server* (VPS) untuk menjalani pengujian internal berupa *alpha testing (black-box testing)* dan pengukuran waktu respons *end-to-end* sebelum dibuka kepada pengguna. Kedua, wawancara analisis kebutuhan akan dilaksanakan di kantor YPIA Academy selaku induk Kampus Tahfizh yang berlokasi di Pogung Kidul, Sinduadi, Mlati, Sleman, Daerah Istimewa Yogyakarta. Adapun pengujian *usability* menggunakan *System Usability Scale* (SUS) akan dilaksanakan secara daring melalui peramban perangkat masing-masing santri, karena program pembelajaran Kampus Tahfizh diselenggarakan sepenuhnya secara daring sehingga santri tersebar di berbagai lokasi.

### 2. Waktu Penelitian

Penelitian ini dilaksanakan selama empat bulan, terhitung sejak September hingga Desember 2026, melalui dua jalur pengembangan yang berjalan paralel, yaitu jalur *machine learning* dan jalur pengembangan *website* mengikuti tahapan *waterfall*.

## D. Subjek Penelitian

Subjek penelitian ini adalah santri Kampus Tahfizh, baik santri aktif maupun alumni, yang akan dilibatkan dalam pengujian *usability* sistem evaluasi pelafalan huruf hijaiyah berbasis *website*. Santri dan alumni Kampus Tahfizh dipilih karena telah mempelajari tahsin dan tahfizh Al-Qur’an dari berbagai jenjang, sehingga merupakan pengguna yang relevan dan beragam bagi sistem evaluasi pelafalan huruf hijaiyah dalam konteks penggunaan nyata. Subjek akan dipilih menggunakan teknik *purposive sampling*, yaitu teknik penentuan sampel dengan pertimbangan tertentu, berdasarkan kriteria: (1) santri aktif atau alumni Kampus Tahfizh, (2) memiliki perangkat yang dilengkapi mikrofon dan peramban (*browser*) modern, dan (3) bersedia mengikuti pengujian sistem dan mengisi kuesioner. Jumlah subjek ditetapkan adalah 30 orang.

## E. Teknik dan Instrumen Pengumpulan Data

### 1. Teknik Pengumpulan Data

**a. Wawancara** Wawancara akan dilakukan pada tahap analisis kebutuhan untuk menggali kebutuhan fungsional sistem secara langsung dari calon pengguna. Wawancara akan dilaksanakan secara semiterstruktur kepada pengurus Kampus Tahfizh. Pertanyaan akan mencakup kendala yang dialami dalam pembelajaran pelafalan huruf hijaiyah, kebutuhan fitur evaluasi yang diharapkan, serta preferensi bentuk umpan balik (*feedback*) yang mudah dipahami pengguna. Hasil wawancara akan menjadi dasar perumusan spesifikasi kebutuhan sistem pada tahap desain sistem.

||b. dataset Tabel 2.|Studi Dokumen Hugging Face (Muqsith et al., 2025). Dataset Penelitian|Dataset huruf × 3 harakat) dengan 106 sampel audio per kelas, yang direkam dari pelafal laki-laki dewasa berstatus santri Pondok Tahfidz Yanbu’ul Qur’an Kudus, yang telah melalui proses seleksi kefasihan pelafalan.|Studi dokumen akan dilakukan dengan memanfaatkan data sekunder berupa audio pelafalan huruf hijaiyah yang tersedia secara publik di repositori terdiri atas 84 kelas pelafalan (28 Menawan,||
|---|---|---|---|---|---|
||No 1. c.|Dataset Hijaiyah Pronunciation Dataset (Muqsith et al., 2025) SoundFile melalui apabila ditemukan anomali), hingga karakteristik Eksperimen Model Skenario B (dengan augmentasi).|Jumlah Sampel 8.904 audio Sebelum digunakan pada tahap pelatihan, 1 (Google Colaboratory) menggunakan pustaka Pandas, NumPy, Librosa, dan Exploratory Data Analysis kelengkapan dan keseimbangan jumlah sampel per kelas, konsistensi penamaan label serta identitas partisipan pada tiap berkas (disertai pemeriksaan lanjutan mengukur dan membandingkan performa model CNN dalam mengklasifikasikan 84 kelas pelafalan huruf hijaiyah antara Skenario A (tanpa augmentasi) dan Dataset dan uji dengan rasio 70:15:15 berdasarkan identitas partisipan (57|Link [https://huggingface.co/datasets/Rei](https://huggingface.co/datasets/Rei) njin/Pelafalan_Huruf_Hijaiyah dataset diverifikasi di Notebook (EDA). Pemeriksaan meliputi sample rate dan durasi rekaman. Eksperimen model merupakan teknik utama yang akan digunakan untuk akan dibagi menjadi subset latih, validasi, participant-based||

*splitting*) dan *random seed* tetap, sebelum augmentasi diterapkan. Augmentasi data (*pitch-shift* dan *Gaussian noise*) hanya akan diterapkan pada subset latih. Data uji akan tetap identik untuk kedua skenario dan tidak akan pernah digunakan selama pelatihan maupun validasi, sehingga perbandingan antarskenario dapat dilakukan secara adil (*fair comparison*) pada data uji yang sama. Variabel bebas pada eksperimen ini adalah augmentasi data pada data latih, sedangkan variabel terikat adalah performa klasifikasi model, yang akan diukur menggunakan metrik *accuracy* serta *macro-averaged precision*, *recall*, dan *F1-* *score*. Ekstraksi fitur akan menggunakan representasi MFCC yang dilengkapi fitur dinamis Delta dan Delta-Delta. Representasi fitur ini, bersama arsitektur CNN dan *hyperparameter* pelatihan, akan dijaga identik pada kedua skenario, sehingga perbedaan performa hanya bersumber dari augmentasi data. Hasil eksperimen akan dicatat melalui *confusion matrix* beserta metrik evaluasi yang diturunkan darinya, yang rinciannya dijelaskan pada subbab Instrumen Penelitian.

**d. Observasi** Observasi akan dilakukan melalui *alpha testing* (*black-box testing*) untuk memvalidasi fungsionalitas sistem secara langsung, sebelum digunakan oleh pengguna akhir. *Alpha testing* akan dilakukan oleh peneliti sendiri sebagai pengembang, dengan teknik *equivalence partitioning*. Skenario uji akan dijalankan pada beberapa kombinasi perangkat dan peramban yang umum digunakan untuk menunjukkan aksesibilitas lintas perangkat, dan hasilnya akan dicatat pada lembar uji (*checklist*). Temuan *alpha testing* akan digunakan untuk memperbaiki

kesalahan, dan pengujian diulang hingga seluruh skenario sesuai sebelum sistem digunakan pada pengujian *usability.*

**e. Kuesioner (Angket)** Pada penelitian ini, kuesioner akan digunakan pada Pengujian *Usability* (*System Usability Scale*/SUS), yang akan dilaksanakan setelah sistem dinyatakan lolos *alpha testing* dan diterapkan (*deploy*) ke lingkungan produksi. Sebanyak 30 subjek penelitian dari santri aktif maupun alumni Kampus Tahfizh akan menggunakan sistem secara daring melalui peramban masing-masing dalam kondisi penggunaan nyata. Setelah mencoba sistem, responden akan mengisi kuesioner SUS secara daring.
**f. Pengukuran Waktu Respons** Pengukuran waktu respons dilakukan pada sistem yang telah diterapkan (*deployment*) ke lingkungan produksi. Pada setiap kombinasi perangkat dan jaringan, yaitu laptop dengan Wi-Fi dan ponsel dengan data seluler, dilakukan 30 percobaan. Pada setiap percobaan dicatat waktu respons *end-to-end* sejak audio mulai dikirim hingga hasil evaluasi tampil di antarmuka, bersama waktu inferensi model sebagai data pendukung.
### 2. Instrumen Penelitian

**a. Instrumen Eksperimen Model** Instrumen yang digunakan dalam eksperimen model adalah *confusion* *matrix* berukuran 84×84 yang memuat nilai *True Positive* (TP), *True Negative* (TN), *False Positive* (FP), dan *False Negative* (FN) dari hasil prediksi model terhadap data uji pada setiap kelas. Nilai-nilai tersebut menjadi dasar perhitungan *accuracy*,

*precision*, *recall*, dan *F1-score* per kelas, serta rata-rata makro (*macro-average*) dari *precision*, *recall*, dan *F1-score* sebagaimana dijelaskan pada Bab II. Seluruh metrik tersebut dihasilkan menggunakan pustaka *scikit-learn* melalui fungsi confusion_matrix() dan classification_report(), dilengkapi metrik *Top-3* dan *Top-5* *accuracy* melalui fungsi top_k_accuracy_score(). *Accuracy*, *macro-averaged precision*, *macro-averaged recall*, dan *macro-* *averaged F1-score* digunakan sebagai indikator utama untuk membandingkan kinerja keseluruhan antara Skenario A dan Skenario B, sedangkan *test loss* serta *Top-3* dan *Top-5 accuracy* dilaporkan sebagai data pendukung. Sementara itu, nilai *precision*, *recall*, dan *F1-score* pada masing-masing kelas digunakan untuk menilai pemerataan kinerja di seluruh 84 kelas, dengan analisis lanjutan difokuskan pada 15 kelas terlemah (berdasarkan *recall* terendah pada Skenario A) guna mengevaluasi efektivitas augmentasi pada kelas yang paling sulit dikenali. Selain untuk perhitungan metrik, *confusion matrix* 84×84 juga divisualisasikan sebagai *heatmap* menggunakan pustaka Seaborn dalam format jumlah mentah (*raw count*) dan proporsi ternormalisasi. Mengingat dimensinya yang besar, analisis pola kesalahan klasifikasi difokuskan pada pasangan kelas yang paling sering tertukar berdasarkan jumlah kesalahan terbanyak. Instrumen evaluasi ini tidak memerlukan proses validasi tersendiri karena dihasilkan melalui fungsi bawaan pustaka *scikit-learn* yang telah terstandar dan teruji secara luas dalam penelitian pembelajaran mesin.

**b. Instrumen *Alpha Testing* (*Black-Box Testing*)** Instrumen *alpha testing* berupa lembar uji (*checklist*) dengan pilihan jawaban tertutup berskala Guttman yang memuat 25 skenario uji. Skenario disusun dari kebutuhan fungsional sistem dan kelas-kelas ekuivalen sebelum dijalankan, serta mencakup skenario positif (*happy path*) dan skenario negatif (*negative testing*) pada fungsi-fungsi utama sistem. Setiap skenario memuat kode skenario, kondisi awal, *input*, *output* yang diharapkan, indikator keberhasilan, dan kolom penilaian “Sesuai” (skor 1) atau “Tidak Sesuai” (skor 0). Penilaian diisi oleh peneliti sendiri sebagai pengembang. Daftar lengkap skenario uji dapat dilihat pada Lampiran 1.
**c. Instrumen Pengujian *Usability* (*System Usability Scale*)** Instrumen pengujian *usability* berupa kuesioner tertutup *System Usability* *Scale* (SUS) yang terdiri atas 10 pernyataan dengan skala Likert 1–5 (Sangat Tidak Setuju sampai Sangat Setuju). Instrumen mengacu pada SUS versi bahasa Indonesia hasil adaptasi lintas budaya Sharfina dan Santoso (2016), dengan satu penyesuaian, yaitu kata “sistem ini” diganti dengan “sistem Tarteel Space”. Penyesuaian redaksi sekecil ini sejalan dengan praktik Bangor *et al*. (2009), dan SUS dilaporkan tidak terpengaruh oleh perubahan redaksi kecil (Lewis, 2018). Kuesioner disebarkan secara daring kepada 30 pengguna uji. Butir pernyataan disajikan pada Tabel 3, sedangkan instrumen lengkap dapat dilihat pada Lampiran 2.
Tabel 3. Butir Pernyataan *System Usability Scale*

|Pernyataan|
|---|
|Saya berpikir akan menggunakan sistem Tarteel Space lagi|
|Saya merasa sistem Tarteel Space rumit untuk digunakan|
|Saya merasa sistem Tarteel Space mudah untuk digunakan|
 No
1.
2.
3.
4. Saya membutuhkan bantuan dari orang lain atau teknisi dalam menggunakan sistem Tarteel Space

5. <u>Saya merasa fitur-fitur di sistem Tarteel Space berjalan dengan semestinya</u>
6.

|Saya merasa ada banyak hal yang tidak konsisten (tidak serasi) pada sistem Tarteel Space|
|---|
|Saya merasa orang lain akan memahami cara menggunakan sistem Tarteel Space dengan cepat|
|Saya merasa tidak ada hambatan dalam menggunakan sistem Tarteel Space|
|Saya perlu membiasakan diri terlebih dahulu sebelum menggunakan sistem Tarteel Space|

7.
8. Saya merasa sistem Tarteel Space membingungkan
9.
10. Meskipun SUS merupakan instrumen baku, kesesuaian butir pernyataan
yang telah disesuaikan redaksinya tetap melalui tahap validasi ahli (*expert* *judgment*) oleh dosen pembimbing. Berdasarkan hasil validasi tersebut, instrumen dinyatakan telah sesuai dan layak digunakan untuk penelitian tanpa revisi, sebagaimana tercantum pada Lampiran 3. Sementara itu, uji reliabilitas tidak dilakukan ulang karena SUS versi bahasa Indonesia telah melalui penelaahan komite pakar, uji *face validity* pada 10 responden, serta memiliki koefisien *Cronbach’s alpha* sebesar 0,841 pada 108 responden (Sharfina & Santoso, 2016), yang sejalan dengan rata-rata koefisien *alpha* versi terjemahan SUS sekitar 0,81 (Lewis, 2018). Dengan demikian, instrumen dinyatakan valid dan reliabel untuk digunakan dalam penelitian ini.

**d. Instrumen Pengukuran Waktu Respons** Instrumen pengukuran waktu respons berupa fungsi pencatat waktu peramban (performance.now()) pada sisi klien dan log *server* FastAPI. Fungsi performance.now() mencatat waktu respons *end-to-end* dalam milidetik, dan nilainya dikirim ke *server* melalui *endpoint* khusus. Log *server* FastAPI mencatat waktu pemrosesan di sisi *server* (inferensi model .tflite) sebagai data pendukung, dan menyimpannya bersama waktu respons *end-to-end* dalam berkas log.

|F. 1. 2.|Teknik Analisis Data Analisis Eksperimen Model confusion matrix chart), dan heatmap confusion matrix Analisis Alpha Testing (Black-Box Testing) Hasil alpha testing 0 untuk ‘Tidak Sesuai’, sebagaimana disajikan pada Tabel 4. Tabel 4. Konversi Skala Guttman|Teknik analisis pada eksperimen model bersifat deskriptif komparatif untuk membandingkan kinerja model CNN antara Skenario A (tanpa augmentasi) dan Skenario B (dengan augmentasi) pada data uji yang identik, berdasarkan metrik dan pada subbab Instrumen Eksperimen Model. Analisis mencakup dinamika proses pelatihan, perbandingan kinerja keseluruhan model, kinerja per kelas (khususnya kontribusi augmentasi pada kelas-kelas terlemah Skenario A), serta pola pasangan kesalahan klasifikasi terbanyak guna menjawab pengaruh augmentasi data dan menetapkan model terbaik untuk integrasi aplikasi. Hasil analisis disajikan dalam bentuk tabel, grafik kurva pelatihan, diagram batang (bar untuk mempermudah interpretasi. dicatat pada lembar uji (checklist) dengan skala Guttman, yaitu skala dengan dua alternatif penilaian tegas. Skor 1 diberikan untuk penilaian ‘Sesuai’ apabila fungsi berjalan sesuai keluaran yang diharapkan, dan skor||
|---|---|---|---|
||Jawaban Sesuai Tidak Sesuai feature completeness|Skor 1 0 Seluruh skor jawaban “Sesuai” dijumlahkan dan dibandingkan dengan jumlah seluruh skenario yang diuji. Cara perhitungan ini mengadaptasi konsep, yaitu perbandingan antara fungsi yang berhasil 63||

diimplementasikan dengan fungsi yang dirancang (Acharya & Sinha, 2013, dalam Muflih et al., 2023). Rumus yang digunakan adalah sebagai berikut. <u>𝐼</u> 𝑋 = (8) 𝑃 Keterangan:

|X|:|nilai kelengkapan fungsi (0 ≤ X ≤ 1)|
|---|---|---|
|I|:|jumlah butir yang dinilai “Sesuai”|
|P|:|jumlah seluruh butir instrumen|

Semakin mendekati 1 nilai X, semakin banyak fungsi rancangan yang berjalan sesuai harapan. Agar mudah diinterpretasikan, nilai X dikonversi menjadi persentase menggunakan rumus berikut, kemudian dibandingkan dengan kriteria pada Tabel 5. Persentase = X × 100% (9)

Tabel 5. Kriteria Interpretasi Skor

|Rentang Persentase|Kategori|
|---|---|
|81–100%|Sangat Baik|
|61–80%|Baik|
|41–60%|Cukup Baik|
|21–40%|Tidak Baik|
|0–20%|Sangat Tidak Baik|

Sumber: Lamada *et al*. (2020, dalam Muflih et al., 2023) Tabel 5 digunakan untuk menafsirkan hasil setiap putaran pengujian. Namun, kategori tersebut tidak menjadi dasar kelulusan, karena kategori “Sangat Baik” masih memungkinkan sebagian fungsi tidak berjalan sesuai rancangan. Sistem dinyatakan lolos *alpha testing* apabila seluruh skenario uji berstatus “Sesuai”. Apabila terdapat skenario berstatus “Tidak Sesuai”, kesalahan diperbaiki

|||3.||oleh peneliti, kemudian seluruh skenario diuji ulang, dan proses ini diulang hingga seluruh skenario sesuai. Analisis Pengujian Usability (Hasil pengujian usability 5, yaitu skala yang meminta responden menyatakan tingkat persetujuan atau ketidaksetujuan terhadap pernyataan. Jawaban diberi skor 1 untuk “Sangat Tidak Setuju” sampai 5 untuk “Sangat Setuju”, sebagaimana disajikan pada Tabel 6. Tabel 6. Bobot Penilaian Skala Likert|System Usability Scale) dicatat pada kuesioner SUS dengan skala|Likert 1-||
|---|---|---|---|---|---|---|---|
|||𝑄 𝑖|Keterangan: :|Kriteria SS (Sangat Setuju) S (Setuju) N (Netral) TS (Tidak Setuju) STS (Sangat Tidak Setuju) Untuk pernyataan bernomor ganjil, skor dikurangi 1, dan untuk pernyataan bernomor genap, skor dikurangkan dari 5. Seluruh hasil dijumlahkan lalu dikalikan 2,5, sehingga skor tiap responden berada pada rentang 0 sampai 100. Butir yang dikosongkan responden diberi nilai 3, yaitu titik tengah skala lima poin (Brooke, 1996; Lewis, 2018). Rumus yang digunakan adalah sebagai berikut. 𝑺𝒌𝒐𝒓 𝑺𝑼𝑺 = [(𝑄₁ − 1) + (5 − 𝑄₂ + (𝑄₅ − 1) + (5 − 𝑄₆ + (𝑄₉ − 1) + (5 − 𝑄₁₀ skor jawaban responden pada pernyataan ke-i (skala 1–5)|Skor 5 4 3 2 1 Skor SUS tiap responden dihitung dengan langkah berikut (Brooke, 1996). ) + (𝑄₃) − 1) + (5 − 𝑄₄) + (𝑄₇) − 1) + (5 − 𝑄₈)] × 2,5|(10)||
|||||65||||

Nilai SUS akhir diperoleh dengan merata-ratakan skor seluruh responden. <u>jumlah skor SUS seluruh responden</u> 𝑵𝒊𝒍𝒂𝒊 𝑺𝑼𝑺 𝑨𝒌𝒉𝒊𝒓 = (11) 𝑛 Keterangan: n : jumlah responden Skor per butir tidak dianalisis sendiri-sendiri karena skor SUS hanya bermakna sebagai ukuran gabungan (Brooke, 1996). Nilai SUS akhir diinterpretasikan menggunakan *curved grading scale* pada Tabel 7 (Sauro & Lewis, 2012, 2016, dalam Lewis, 2018). Kriteria kelulusan mengacu pada *Sauro–Lewis* *curved grading scale* (Lewis, 2018), dengan skor 68 sebagai rata-rata yang menjadi titik tengah skala (grade C). *Usability* sistem dinyatakan memadai apabila nilai SUS akhir mencapai minimal 68, yaitu minimal setara rata-rata. Nilai SUS akhir di bawah 68 menunjukkan *usability* sistem berada di bawah rata-rata dan dinyatakan belum memadai.

Tabel 7. *Curved Grading Scale* Skor SUS

|Skor SUS|Nilai|
|---|---|
|84,1–100|A+|
|80,8–84,0|A|
|78,9–80,7|A-|
|77,2–78,8|B+|
|74,1–77,1|B|
|72,6–74,0|B-|
|71,1–72,5|C+|
|65,0–71,0|C|
|62,7–64,9|C-|
|51,7–62,6|D|
|0–51,6|F|

Sumber: Sauro dan Lewis (2012, 2016), dalam Lewis (2018)

|4.|Analisis Waktu Respons||
|---|---|---|
||Data waktu respons|end-to-end (dalam milidetik) dari 30 percobaan pada setiap kombinasi perangkat dan jaringan dirangkum menggunakan Microsoft Excel. Pada setiap kombinasi dihitung median, rata-rata, simpangan baku, persentil ke-95, nilai minimum dan maksimum, serta persentase percobaan yang berada di bawah 1 detik. Median digunakan sebagai ukuran utama karena rata-rata mudah terpengaruh oleh percobaan yang sesekali jauh lebih lambat. Sistem dinyatakan memenuhi kriteria waktu respons apabila median waktu|
|respons|end-to-end (Nielsen, 1993). Waktu pemrosesan di sisi terhadap waktu respons.|berada di bawah 1 detik pada setiap kombinasi perangkat dan jaringan, mengacu pada ambang 1 detik untuk menjaga alur berpikir pengguna server dilaporkan secara deskriptif tanpa dibandingkan dengan ambang, dan selisihnya terhadap waktu respons end-to-end digunakan untuk menggambarkan kontribusi jaringan dan penampilan hasil|
|||67|

# BAB IV

# HASIL PENELITIAN DAN PEMBAHASAN

## A. Hasil Penelitian

### 1. Jalur Machine Learning

Jalur *machine learning* menguraikan hasil pengembangan model klasifikasi pelafalan huruf hijaiyah berbasis CNN dengan fitur MFCC. Proses dikerjakan pada dua kelompok *notebook* Google Colaboratory dengan GPU Tesla T4. *Notebook* pertama digunakan untuk *preprocessing dataset*, sedangkan *notebook* kedua digunakan untuk pelatihan serta evaluasi model pada dua skenario, yaitu Skenario A (tanpa augmentasi) dan Skenario B (dengan augmentasi). Hasil jalur ini menjawab Pertanyaan Penelitian 1, 2, dan 3, sedangkan model terbaiknya menjadi dasar bagi jalur pengembangan aplikasi *website*.

#### a. Preprocessing Dataset

**1) Eksplorasi Karakteristik *Dataset*** *Dataset* audio yang digunakan bersumber dari penelitian Muqsith *et al*. (2025) yang terdiri atas 8.904 berkas audio berformat WAV dari 53 partisipan. Berkas tersebut terdistribusi ke dalam 84 kelas yang merepresentasikan 28 huruf hijaiyah dengan tiga harakat dasar (*fathah*, *kasrah*, dan *dhammah*). Setiap kelas memiliki tepat 106 sampel sehingga data bersifat seimbang (*balanced*) dan tidak memerlukan penanganan ketidakseimbangan kelas (*class imbalance*), sebagaimana ditunjukkan pada Gambar 6. Label kelas diekstraksi dari penamaan folder, sedangkan identitas unik penutur (*participant_id*) diekstraksi dari nama berkas untuk keperluan pembagian data independen antarpenutur.

||Gambar 6. Distribusi Sampel per Kelas pada|Dataset||
|---|---|---|---|
||akustik dilakukan secara khusus terhadap data latih sebanyak 6.216 berkas (hasil pembagian data yang dirinci pada subbab berikutnya). Pembatasan analisis pada data latih ini bertujuan agar penetapan parameter pada data latih tanpa melibatkan data validasi maupun uji (prevention memiliki sample rate diproses pada frekuensi aslinya tanpa perlu proses dilakukan analisis durasi audio setelah komponen keheningan di awal dan akhir sinyal dipotong (trim silence audio latih disajikan pada Tabel 8. Tabel 8. Statistik Durasi Audio Latih Setelah|Sebelum dilakukan pengolahan sinyal lebih lanjut, eksplorasi karakteristik preprocessing murni didasarkan data snooping). Hasil pemeriksaan menunjukkan bahwa seluruh 6.216 berkas latih yang seragam pada 16.000 Hz, sehingga audio dapat langsung resampling. Selanjutnya,, ambang batas top_db = 20). Ringkasan statistik durasi Trim Silence||
||Statistik Minimum Maksimum Rata-rata Persentil ke-95 Persentil ke-99 untuk seluruh data ditetapkan sebesar 1,2 detik (setara dengan 19.200 sampel pada 69|Nilai (detik) 0,22 2,02 0,48 0,86 1,12 Berdasarkan nilai persentil ke-99 sebesar 1,12 detik, panjang audio standar||

|(|berkas (0,27%) yang terpotong (2) Pembagian Dataset validation), dan uji (GroupShuffleSplit dengan speakers Tabel 9. Hasil Pembagian|fonetik pelafalan huruf hijaiyah berhasil dipertahankan secara utuh. Dataset Berbasis Partisipan test random seed berdasarkan kelompok identitas penutur (). Distribusi hasil pembagian Dataset|frekuensi 16.000 Hz). Melalui penetapan durasi 1,2 detik ini, hanya 17 dari 6.216 truncated dibagi ke dalam tiga subset, yaitu data latih () dengan proporsi 70% : 15% : 15% menggunakan metode participant_id secara independen. Pendekatan ini memastikan bahwa rekaman suara dari satu partisipan hanya berada pada salah satu subset, sehingga model selalu dievaluasi terhadap suara penutur baru yang belum pernah ditemui selama pelatihan (dataset disajikan pada Tabel 9. Berbasis Partisipan|), sehingga hampir seluruh informasi train), validasi 42. Pembagian dilakukan secara ketat), bukan pengacakan berkas unseen||
|---|---|---|---|---|---|
||Subset|Jumlah Berkas|Jumlah Partisipan|Sampel per Kelas||
||Latih Validasi Uji|6.216 1.345 1.343|37 8 8|74 ±16 ±16||
||Total|8.904|53|106||
|(|Pengujian irisan (data leakage 3)|intersection terdistribusi secara lengkap pada setiap subset. Pemrosesan dan Standardisasi Sinyal Audio Standardisasi sinyal audio dilakukan setelah subset. Pada tahap ini, setiap berkas audio dimuat (|) terhadap identitas partisipan antarsubset menghasilkan nilai nol untuk seluruh pasangan, baik latih–validasi, latih–uji, maupun validasi–uji. Hal ini membuktikan bahwa tidak terjadi kebocoran informasi) penutur antarsubset data. Selain itu, seluruh 84 kelas huruf hijaiyah dataset load 70|dibagi menjadi tiga) menggunakan pustaka||

Librosa dengan frekuensi *sampling* sebesar 16.000 Hz dan format mono. Selanjutnya, komponen keheningan pada bagian awal dan akhir rekaman dihilangkan (*trim silence*) menggunakan ambang batas energi top_db = 20. Panjang sinyal audio kemudian diseragamkan menjadi 19.200 sampel atau setara dengan 1,2 detik untuk memenuhi kebutuhan masukan model yang berdimensi tetap. Berkas audio dengan durasi kurang dari 1,2 detik ditambahkan nilai nol pada bagian akhir (*zero-padding*), sedangkan berkas dengan durasi lebih panjang dipotong (*truncated*) hingga mencapai panjang yang ditentukan. Tahap berikutnya adalah normalisasi amplitudo untuk menyeragamkan skala nilai sinyal audio ke dalam rentang [-1, 1]. Proses ini dilakukan dengan membagi setiap sampel audio terhadap nilai amplitudo puncaknya. Secara keseluruhan, proses standardisasi berhasil diterapkan pada seluruh 8.904 berkas audio yang tersebar di ketiga subset tanpa mengalami kegagalan teknis. Perbandingan representasi bentuk gelombang sinyal audio sebelum dan sesudah proses standardisasi ditampilkan pada Gambar 7.

Gambar 7. Bentuk Gelombang Audio Hasil *Preprocessing* pada Sampel tsa_kasroh

**4) Augmentasi Data Latih** Augmentasi data hanya diterapkan pada data latih (*train*), sedangkan data validasi dan uji dibiarkan murni (*original*) agar evaluasi model mencerminkan

|||kondisi rekaman penutur nyata tanpa manipulasi sintesis. Konfigurasi augmentasi yang digunakan pada Skenario B ditunjukkan pada Tabel 10. Tabel 10. Konfigurasi Augmentasi Data Latih (Skenario B)|||
|---|---|---|---|---|
||Teknik Pitch shifting|Parameter −2, −1, +1, +2 semiton (12 bin per oktaf)|Jumlah Salinan 4||
||Gaussian noise Total per sampel ditunjukkan pada Gambar 8. padding|SNR 20 dB (seed 42) 1 asli + 5 augmentasi Hasil eksekusi menunjukkan seluruh 6.216 sampel latih berhasil digandakan menjadi 37.296 sampel dengan ukuran tiap sinyal tetap konsisten sebesar 19.200 sampel (1,2 detik). Sementara itu, jumlah data validasi tetap 1.345 sampel dan data uji tetap 1.343 sampel. Hasil perbandingan visual koefisien MFCC antara audio asli dan kelima versi augmentasinya pada sampel kelas tsa_kasroh Gambar 8. Fitur MFCC Sampel tsa_kasroh Beserta Lima Hasil Augmentasinya Berdasarkan Gambar 8, pada sinyal asli terlihat pola pelafalan aktif berlangsung hingga sekitar 0,450 detik yang diikuti area keheningan (). Pergeseran nada sebesar −2, −1, +1, dan +2 semiton menghasilkan perubahan gradasi nilai koefisien secara bertahap pada bagian suara aktif dengan 72|1 6× zero-||

tetap mempertahankan struktur utama pelafalannya. Adapun pada variasi *Gaussian* *noise* SNR 20 dB, terlihat adanya sebaran nilai koefisien tambahan hingga ke bagian akhir sinyal (0,450 s.d. 0,600 detik) akibat penambahan derau latar.

**5) Ekstraksi Fitur MFCC** Ekstraksi fitur dilakukan dengan konfigurasi parameter yang seragam terhadap seluruh subset data pada Skenario A maupun Skenario B. Rincian parameter ekstraksi fitur disajikan pada Tabel 11.
Tabel 11. Parameter Ekstraksi Fitur MFCC

|Parameter|Nilai|
|---|---|
|Pre-emphasis (α)|0,97|
|Panjang jendela (window length)|320 sampel (20 ms), Hamming|
|Pergeseran jendela (hop length)|160 sampel (10 ms)|
|Jumlah titik FFT (n_fft)|512|
|Jumlah filter Mel (n_mels)|40|
|Jumlah koefisien MFCC (n_mfcc)|13|
|Lebar jendela Delta (delta_width)|9|
|Bentuk fitur per sampel|(3, 13, 121)|

Setiap berkas audio berdurasi 1,2 detik (19.200 sampel) menghasilkan tiga kanal fitur, yaitu MFCC, *Delta*, dan *Delta-Delta*, yang masing-masing berukuran 13 koefisien × 121 *frame* waktu. Proses ekstraksi pada seluruh subset menghasilkan matriks fitur bertipe float32 dengan ukuran (6.216, 3, 13, 121) untuk data latih Skenario A, (37.296, 3, 13, 121) untuk data latih Skenario B, (1.345, 3, 13, 121) untuk data validasi, dan (1.343, 3, 13, 121) untuk data uji. Pada tahap pelatihan, urutan dimensi fitur tiap sampel ditranspos menjadi (13, 121, 3) menyesuaikan format masukan *channels-last* pada CNN. Hasil perbandingan visual ketiga kanal fitur antara sampel kelas *alif_fathah* dan *ba_fathah* ditunjukkan pada Gambar 9. Berdasarkan Gambar 9, kedua kelas

|||sepanjang rentang waktu pelafalan aktif. Gambar 9. Perbandingan Fitur MFCC pada Kelas|memperlihatkan pola distribusi nilai koefisien yang berbeda, baik pada kanal MFCC maupun pada pola perubahan transisi di kanal|Delta dan alif_fathah dan ba_fathah|Delta-Delta||
|---|---|---|---|---|---|---|
||6) Tabel 12.|Normalisasi Z-Score dengan menghitung satu nilai rata-rata (Tabel 12. Statistik Normalisasi Skenario A (tanpa augmentasi) B (dengan augmentasi) Skenario A maupun Skenario B telah memiliki nilai|Seluruh matriks fitur dinormalisasi menggunakan metode mean data latih masing-masing skenario, kemudian diterapkan pada data latih, validasi, dan uji di setiap skenario. Nilai statistik normalisasi yang diperoleh disajikan pada Z-Score pada Data Latih Mean (μ) −9,6694 −9,2670 Hasil pemeriksaan setelah normalisasi menunjukkan bahwa data latih pada simpangan baku sebesar 1,0000. Seluruh matriks fitur dan label yang telah siap kemudian disimpan dalam format .npy beserta berkas pemetaan kelas 74|z-score) dan satu nilai simpangan baku dari Simpangan Baku (σ) 63,9190 59,9556 mean sebesar 0,0000 dan|global||

(label_mapping.json) dan parameter konfigurasi (preprocessing_params.json) agar dapat dimuat langsung pada tahap pelatihan. Selain itu, statistik normalisasi Skenario B (norm_mean_full_aug.npy dan norm_std_full_aug.npy) juga digunakan kembali pada tahap inferensi di aplikasi *website.*

#### b. Pelatihan Model CNN

**1) Arsitektur dan Konfigurasi Pelatihan** Skenario A dan Skenario B menggunakan arsitektur CNN dua dimensi yang identik, sehingga perbedaan performa yang dihasilkan murni merepresentasikan pengaruh augmentasi data latih. Masukan model berukuran (13, 121, 3) diproses melalui empat blok konvolusi dengan ukuran *kernel* 3 × 3 (*padding* = ‘same’). Blok konvolusi pertama hingga ketiga masing-masing terdiri atas dua lapisan Conv2D berurutan (dengan 32, 64, dan 128 filter) yang diikuti *Batch Normalization*, aktivasi *ReLU*, *Max Pooling* 2 × 2, serta *Dropout* (0,25; 0,25; dan 0,30). Blok konvolusi keempat terdiri atas satu lapisan Conv2D (256 filter), *Batch Normalization*, *ReLU*, dan *Dropout* 0,30 tanpa *Max Pooling* karena dimensi peta fitur telah menyusut menjadi 1 × 15 × 256. Keluaran blok konvolusi kemudian diringkas menggunakan *Global Average* *Pooling* menjadi vektor berdimensi 256, lalu diteruskan ke dua lapisan *Dense* (512 dan 256 neuron) yang masing-masing dilengkapi regularisasi L2 sebesar 1e-4, *Batch Normalization*, aktivasi *ReLU*, serta *Dropout* (0,50 dan 0,40). Lapisan terakhir menggunakan fungsi aktivasi *Softmax* dengan 84 neuron keluaran sesuai jumlah kelas. Secara keseluruhan, arsitektur ini memiliki total 872.564 parameter yang terdiri atas 869.620 parameter dapat dilatih (*trainable*) dan 2.944 parameter

tidak dapat dilatih (*non-trainable*). Diagram arsitektur CNN yang digunakan ditunjukkan pada Gambar 10.

Gambar 10. Arsitektur CNN yang Digunakan

Seluruh konfigurasi *hyperparameter* beserta fungsi *callback* yang digunakan selama fase pelatihan dibuat seragam bagi Skenario A maupun Skenario

B. Daftar lengkap dari konfigurasi pelatihan model tersebut dirangkum secara sistematis pada Tabel 13.
Tabel 13. Konfigurasi Pelatihan Model

|Parameter|Nilai|
|---|---|
|Dimensi masukan ( input shape )|(13, 121, 3)|
|Optimizer|Adam ( learning rate awal 0,001)|
|Fungsi loss|Categorical cross-entropy (+ regularisasi L2)|
|Metrik pelatihan|Accuracy dan Top-3 Categorical Accuracy|
|Batch size|64|
|Epoch maksimum|100|
|Metrik pemantauan callback|val_accuracy (mode maksimum)|
|EarlyStopping|patience = 15, restore_best_weights = True|
|ReduceLROnPlateau|factor = 0,5, patience = 7, min_lr = 1e-7|
|ModelCheckpoint|save_best_only = True|
|Random seed|42|

**2) Proses Pelatihan** Pelatihan model dijalankan menggunakan akselerator GPU NVIDIA Tesla T4 pada lingkungan Google Colab. Pada Skenario A (tanpa augmentasi), setiap *epoch* terdiri atas 98 langkah pembaruan bobot (*steps per epoch*) dari 6.216 sampel latih dengan ukuran *batch* 64. Pelatihan berlangsung selama 74 *epoch* dengan total

waktu komputasi 207 detik (3 menit 27 detik). Pada *epoch* pertama, durasi eksekusi tercatat selama 60 detik karena mencakup proses inisialisasi awal grafik komputasi pada GPU serta penyimpanan berkas *checkpoint* pertama, sedangkan pada *epoch* ke-2 hingga ke-74 waktu eksekusi berjalan stabil pada kisaran 2 hingga 3 detik per *epoch* (rata-rata 2,01 detik per *epoch*). Pelatihan dihentikan oleh *EarlyStopping* pada *epoch* ke-74 karena akurasi validasi tidak lagi meningkat selama 15 *epoch* berturut-turut. Bobot model kemudian dikembalikan (*restore best weights*) ke titik terbaik pada *epoch* ke-59 (ditandai cetak tebal pada tabel) yang mencatat akurasi latih sebesar 94,13% (*loss* 0,2461), akurasi validasi sebesar 83,64% (*loss* 0,7784), dan akurasi *Top-3* validasi sebesar 96,43%. Selama pelatihan Skenario A, mekanisme *ReduceLROnPlateau* menurunkan *learning rate* secara bertahap menjadi 0,0005 pada *epoch* ke-46, 0,00025 pada *epoch* ke-66, dan 0,000125 pada *epoch* ke-73. Rincian perkembangan metrik pada 5 *epoch* awal, *epoch* terbaik, dan 5 *epoch* terakhir Skenario A disajikan pada Tabel 14.

Tabel 14. Riwayat Pelatihan Model CNN Skenario A (Tanpa Augmentasi)

|Epoch|Durasi|Train Loss|Train Acc (%)|Val Loss|Val Acc (%)|Val Top-3 (%)|Learning Rate|
|---|---|---|---|---|---|---|---|
|1|60 dtk|4,7688|2,17|4,9418|2,01|3,87|0,0010|
|2|2 dtk|3,8329|5,90|8,1677|1,19|3,94|0,0010|
|3|2 dtk|3,3326|11,26|4,8455|2,45|8,70|0,0010|
|4|2 dtk|2,9340|17,60|5,9765|1,64|6,39|0,0010|
|5|2 dtk|2,6167|23,60|3,9827|8,70|23,05|0,0010|
|...|...|...|...|...|...|...|...|
|59|2 dtk|0,2461|94,13|0,7784|83,64|96,43|0,0005|
|...|...|...|...|...|...|...|...|
|70|2 dtk|0,1800|95,69|0,8135|83,27|96,43|0,00025|
|71|2 dtk|0,1767|96,17|0,8099|82,97|95,99|0,00025|
|72|2 dtk|0,1771|95,88|0,8606|83,27|95,84|0,00025|

|73|2 dtk|0,1649|96,24|0,8362|83,42|95,84|0,000125|
|---|---|---|---|---|---|---|---|
|74|2 dtk|0,1630|96,41|0,7951|83,05|95,91|0,000125|
|Total|207 dtk (3 mnt 27 dtk)|—|—|—|—|—|—|

Pada Skenario B (dengan augmentasi data 6×), jumlah sampel latih meningkat menjadi 37.296 sampel sehingga setiap *epoch* memuat 583 langkah pembaruan bobot. Pelatihan berhenti lebih awal pada *epoch* ke-58 dengan total waktu komputasi 594 detik (9 menit 54 detik). Serupa dengan Skenario A, *epoch* pertama memerlukan waktu 75 detik untuk inisialisasi awal grafik komputasi GPU, kemudian waktu eksekusi pada *epoch* ke-2 hingga ke-58 berjalan stabil pada kisaran 9 hingga 10 detik per *epoch* (rata-rata 9,11 detik per *epoch*). Bobot terbaik diperoleh dan dipulihkan dari *epoch* ke-43 (ditandai cetak tebal pada tabel) dengan capaian akurasi latih sebesar 96,64% (*loss* 0,1524), akurasi validasi sebesar 86,84% (*loss* 0,7380), dan akurasi *Top-3* validasi sebesar 97,55%. Penurunan *learning rate* terjadi secara bertahap pada *epoch* ke-33 (menjadi 0,0005), *epoch* ke-40 (menjadi 0,00025), *epoch* ke-50 (menjadi 0,000125), dan *epoch* ke-57 (menjadi 0,0000625). Rincian perkembangan metrik pada 5 *epoch* awal, *epoch* terbaik, dan 5 *epoch* terakhir Skenario B disajikan pada Tabel 15.

Tabel 15. Riwayat Pelatihan Model CNN Skenario B (Dengan Augmentasi)

|Epoch|Durasi|Train Loss|Train Acc (%)|Val Loss|Val Acc (%)|Val Top-3 (%)|Learning Rate|
|---|---|---|---|---|---|---|---|
|1|75 dtk|3,3712|15,82|2,3158|31,45|59,85|0,0010|
|2|9 dtk|1,7366|47,20|1,3543|60,74|89,89|0,0010|
|3|9 dtk|1,2388|62,13|1,1485|63,87|89,22|0,0010|
|4|9 dtk|1,0018|69,34|1,2448|61,56|86,62|0,0010|
|5|9 dtk|0,8587|74,01|0,7411|77,84|95,69|0,0010|
|...|...|...|...|...|...|...|...|
|43|10 dtk|0,1524|96,64|0,7380|86,84|97,55|0,00025|

|...|...|...|...|...|...|...|...|
|---|---|---|---|---|---|---|---|
|54|10 dtk|0,1096|97,75|0,7719|86,25|97,32|0,000125|
|55|9 dtk|0,1045|97,94|0,7837|85,35|96,95|0,000125|
|56|9 dtk|0,1034|97,91|0,7871|86,10|97,40|0,000125|
|57|10 dtk|0,1069|97,84|0,8135|86,02|97,32|0,0000625|
|58|10 dtk|0,0993|98,04|0,7990|86,17|97,55|0,0000625|
|Total|594 dtk (9 mnt 54 dtk)|—|—|—|—|—|—|

Perbandingan visual kurva *loss*, akurasi, dan akurasi *Top-3* selama proses pelatihan antara Skenario A dan Skenario B disajikan pada Gambar 11 dan Gambar

12.
Gambar 11. Kurva Pelatihan Model Skenario A (Tanpa Augmentasi)

Gambar 12. Kurva Pelatihan Model Skenario B (Dengan Augmentasi)

Berdasarkan Gambar 11 dan Gambar 12, kurva pelatihan memperlihatkan perbedaan karakteristik konvergensi yang cukup jelas antara kedua skenario. Pada Gambar 11, kurva validasi Skenario A mengalami fluktuasi tajam selama 10 *epoch* pertama. Hal ini ditunjukkan oleh *validation loss* yang sempat melonjak hingga 8,1677 pada *epoch* ke-2, sedangkan akurasi validasi baru melampaui 80% setelah

memasuki *epoch* ke-30. Sebaliknya, pada Gambar 12, Skenario B menunjukkan konvergensi yang lebih cepat berdasarkan jumlah *epoch*. Setiap *epoch* pada skenario ini memproses enam kali lebih banyak langkah pembaruan bobot dibandingkan Skenario A, yaitu 583 langkah berbanding 98 langkah, meskipun membutuhkan waktu komputasi sekitar 4,5 kali lebih lama per *epoch*. Performa tersebut terlihat dari akurasi validasi Skenario B yang telah mencapai 77,84% pada *epoch* ke-5 dan melampaui 80% sejak *epoch* ke-7. Selain itu, kurva *loss* dan akurasi validasi (garis putus-putus merah) menunjukkan pola yang lebih landai dan stabil sejak *epoch* ke-15 hingga akhir pelatihan. Dari sisi kemampuan generalisasi, penambahan variasi data latih melalui teknik *pitch shifting* dan *Gaussian noise* pada Skenario B menunjukkan hasil yang lebih baik. Hal ini terlihat dari penyempitan *generalization gap* pada titik performa terbaik, yaitu dari 10,49% pada Skenario A (akurasi data latih 94,13% dan validasi 83,64%) menjadi 9,80% pada Skenario B (akurasi data latih 96,64% dan validasi 86,84%). Selain memperkecil kesenjangan antara akurasi data latih dan validasi, Skenario B juga berhasil meningkatkan akurasi validasi tertinggi sebesar 3,20 poin persentase, dari 83,64% menjadi 86,84%.

**3) Hasil Evaluasi pada Data Uji** Model terbaik dari masing-masing skenario dievaluasi menggunakan data uji yang sama, yaitu sebanyak 1.343 sampel audio dari 8 partisipan yang sama sekali tidak terlibat dalam proses pelatihan maupun validasi. Perbandingan menyeluruh metrik kinerja antara Skenario A dan Skenario B disajikan pada Tabel

16, sedangkan visualisasi perbandingan empat metrik utama klasifikasi ditunjukkan pada Gambar 13.

Tabel 16. Perbandingan Kinerja Model Skenario A dan Skenario B

|Metrik|Skenario A|Skenario B|Selisih|
|---|---|---|---|
|Jumlah data latih|6.216|37.296|6×|
|Epoch terbaik / total|59 / 74|43 / 58|−16 epoch|
|Akurasi validasi|83,64%|86,84%|+3,20%|
|Akurasi uji ( test accuracy )|83,99% (1.128/1.343)|85,26% (1.145/1.343)|+1,27% (+17 sampel)|
|Macro precision|85,24%|86,28%|+1,04%|
|Macro recall|84,00%|85,26%|+1,26%|
|Macro F1-score|83,97%|85,08%|+1,11%|
|Top-3 accuracy|97,10%|97,54%|+0,44%|
|Top-5 accuracy|99,40%|99,11%|−0,29%|
|Test loss|0,6391|0,7504|+0,1113|

Gambar 13. Perbandingan Metrik Evaluasi Skenario A dan Skenario B

Berdasarkan Tabel 16 dan Gambar 13, penerapan augmentasi data pada Skenario B meningkatkan kinerja evaluasi secara konsisten terhadap penutur baru, dengan akurasi uji naik sebesar 1,27% dari 83,99% menjadi 85,26% (bertambah 17 sampel benar), diikuti peningkatan *macro precision* (+1,04%), *macro recall*

||(+1,26%), dan 5 accuracy probabilitas penalti ke dalam aplikasi. 4) di seluruh 84 kelas sedangkan rincian nilai|macro F1-score Selain itu, Top-3 accuracy pertamanya meleset. Nilai Softmax cross-entropy Analisis Kinerja per Kelas 84 kelas disajikan secara lengkap pada Lampiran 4.|model tersebar merata di seluruh 84 kelas tanpa ketimpangan prediksi. test loss precision, Tabel 17. Perubahan Kinerja per Kelas Setelah Augmentasi (84 Kelas)|metrik di masing-masing skenario tampak relatif sejajar (sekitar 84,0%–85,2% pada Skenario A dan 85,1%–86,3% pada Skenario B), yang menandakan pengenalan kedua skenario tetap berada di atas 99%, menandakan kelas target hampir selalu masuk dalam kandidat probabilitas tertinggi meskipun tebakan berbanding 0,6391) karena variasi data yang lebih besar menghasilkan distribusi unggul tersebut, model Skenario B dipilih sebagai model akhir untuk diintegrasikan Analisis kinerja per kelas dilakukan terhadap seluruh 84 kelas pada data uji untuk mengidentifikasi apakah peningkatan kinerja model Skenario B terjadi secara merata atau terpusat pada kelompok kelas tertentu. Rangkuman perubahan metrik recall, dan|(+1,11%). Pada Gambar 13, tinggi keempat batang Skenario B meningkat menjadi 97,54% dan Top- Skenario B memang sedikit lebih tinggi (0,7504 yang lebih tajam, sehingga sisa misklasifikasi menerima yang lebih besar. Dengan performa generalisasi yang lebih setelah penerapan augmentasi disajikan pada Tabel 17, F1-score untuk masing-masing dari||
|---|---|---|---|---|---|---|
||Metrik Recall Precision F1-score|Meningkat 37 kelas 33 kelas 44 kelas|Tetap 24 kelas 17 kelas 9 kelas|Menurun 23 kelas 34 kelas 31 kelas|Rata-rata Perubahan +1,26% +1,04% +1,11%||
|||||82|||

Berdasarkan evaluasi pada seluruh kelas, penerapan augmentasi data latih meningkatkan nilai *F1-score* pada 44 dari 84 kelas (52,38% dari total kelas) dan mempertahankan nilai yang sama pada 9 kelas lainnya. Selain itu, jumlah kelas yang berhasil mencapai nilai *recall* sempurna (100%) bertambah dari 17 kelas pada Skenario A menjadi 25 kelas pada Skenario B, sedangkan jumlah kelas dengan nilai *recall* di bawah 70% berkurang dari 16 kelas menjadi 14 kelas. Sesuai rancangan analisis pada Bab III, perhatian khusus diberikan pada 15 kelas dengan nilai *recall* terendah pada Skenario A guna melihat dampak augmentasi terhadap kelas-kelas yang paling sulit dikenali oleh model dasar. Perbandingan metrik *recall*, *precision*, dan *F1-score* pada ke-15 kelas tersebut antara Skenario A dan Skenario B disajikan pada Tabel 18 serta divisualisasikan secara berdampingan pada Gambar 14.

Tabel 18. Perbandingan Kinerja 15 Kelas dengan *Recall* Terendah Skenario A

|Kelas|Recall A|Recall B|Precision A|Precision B|F1- Score A|F1- Score B|
|---|---|---|---|---|---|---|
|zah_kasroh|37,50|37,50|42,86|50,00|40,00|42,86|
|zah_dommah|37,50|43,75|50,00|58,33|42,86|50,00|
|dad_kasroh|50,00|56,25|53,33|52,94|51,61|54,55|
|dal_kasroh|50,00|68,75|88,89|78,57|64,00|73,33|
|tsa_kasroh|62,50|62,50|83,33|83,33|71,43|71,43|
|zah_fathah|62,50|62,50|71,43|100,00|66,67|76,92|
|dzal_dommah|62,50|31,25|52,63|55,56|57,14|40,00|
|alif_dommah|62,50|75,00|100,00|100,00|76,92|85,71|
|hah_dommah|68,75|75,00|100,00|80,00|81,48|77,42|
|nun_kasroh|68,75|87,50|61,11|87,50|64,71|87,50|
|tah_kasroh|68,75|62,50|84,62|71,43|75,86|66,67|
|waw_dommah|68,75|81,25|78,57|86,67|73,33|83,87|
|ghaiin_dommah|68,75|62,50|50,00|71,43|57,89|66,67|
|dal_fathah|68,75|87,50|84,62|93,33|75,86|90,32|
|dad_dommah|68,75|87,50|64,71|50,00|66,67|63,64|
|Rata-rata|60,42|65,42|74,01|76,20|64,43|68,73|

|||||Gambar 14. Perbandingan Kinerja 15 Kelas dengan|||||Recall||Terendah Skenario A||
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|nilai recall dan|pada 9 kelas, recall dengan kenaikan|menjadi 68,73%). Lonjakan mengalami peningkatan diiringi penurunan F1-score|precision terjadi pada kelas dzal_dommah, dengan|2,19% (dari 74,01% menjadi 76,20%), dan recall ghaiin_dommah turun sebesar 6,25% pada metrik antarhuruf yang diuraikan pada subbab berikutnya.|precision precision|pada 8 kelas, dan recall dari 57,14% menjadi 40,00%,|A tersebut, penerapan augmentasi pada Skenario B berhasil meningkatkan naik sebesar 5,00% (dari 60,42% menjadi 65,42%), benar) terjadi pada kelas dal_kasroh, nun_kasroh, dal_fathah, dan dad_dommah, disusul oleh alif_dommah dan waw_dommah (+12,50%). Dari keempat kelas signifikan menjadi 87,50% dan 90,32%, sedangkan pada dad_dommah peningkatan prediksi palsu dari kelas lain. Sebaliknya, penurunan kinerja paling mencolok 84|Berdasarkan Tabel 18 dan Gambar 14, dari 15 kelas terlemah pada Skenario F1-score yang selaras sehingga recall|F1-score tertinggi tersebut, nun_kasroh dan dal_fathah juga recall|terbesar (+18,75% atau bertambah 3 sampel F1-score (dari 64,71% menjadi 50,00%) akibat masuknya|pada 10 kelas. Secara rata-rata, precision naik 4,30% (dari 64,43% turun dari 62,50% menjadi 31,25% sementara tah_kasroh dan akibat kemiripan akustik|recall naik keduanya naik|

**5) Pola Kesalahan Klasifikasi** Untuk menelusuri penyebab kesalahan yang masih terjadi pada kelas-kelas berkinerja rendah pada subbab sebelumnya, dilakukan analisis *confusion matrix* guna mengidentifikasi pasangan kelas (Aktual → Prediksi) yang paling sering tertukar. Lima pasangan kesalahan klasifikasi terbanyak pada kedua skenario disajikan pada Tabel 19, sedangkan daftar 20 pasangan terbanyak beserta rinciannya disajikan pada Lampiran 5.
Tabel 19. Lima Pasangan Kesalahan Klasifikasi Terbanyak

|No|Skenario A|Jumlah|Skenario B|Jumlah|
|---|---|---|---|---|
|1|zah_kasroh → dzal_kasroh|7 (43,8%)|zah_kasroh → dzal_kasroh|7 (43,8%)|
|2|dzal_dommah → zah_dommah|6 (37,5%)|dzal_dommah → zah_dommah|5 (31,2%)|
|3|zah_dommah → dzal_dommah|6 (37,5%)|ba_kasroh → dad_kasroh|4 (25,0%)|
|4|nun_kasroh → mim_kasroh|5 (31,2%)|dal_dommah → dad_dommah|4 (25,0%)|
|5|waw_dommah → ghaiin_dommah|5 (31,2%)|zah_dommah → dzal_dommah|4 (25,0%)|

Berdasarkan Tabel 19 dan daftar 20 besar kesalahan pada Lampiran 5, seluruh pasangan kesalahan terbanyak pada kedua skenario memiliki harakat yang identik, yang menunjukkan bahwa model sudah mengenali pola vokal harakat dengan baik sehingga sisa kesalahan bersumber dari kemiripan akustik konsonan dengan kedekatan tempat keluar huruf (*makhraj*) atau sifat bunyi. Kesalahan terbanyak pada kedua skenario terjadi antara huruf zha ( ظ ) dan dzal (ذ), yang sama-sama dilafalkan dari ujung lidah dan ujung gigi seri atas. Perbedaan utama keduanya terletak pada sifat *tafkhim* (tebal) pada zha. Kebingungan antara nun dan mim pada harakat kasrah, yang sama-sama merupakan huruf sengau (*ghunnah*), tidak lagi muncul dalam lima besar setelah augmentasi.

Secara visual, sebaran prediksi lengkap pada seluruh 84 kelas untuk Skenario A dan Skenario B disajikan melalui *confusion matrix* berukuran 84×84 pada Lampiran 48 dan Lampiran 49. Pada kedua matriks tersebut, konsentrasi sel berwarna gelap terpusat kuat di sepanjang garis diagonal utama yang menandakan kesesuaian prediksi pada mayoritas kelas, sedangkan area di luar diagonal umumnya bernilai nol atau sangat kecil dan hanya membentuk klaster kesalahan terbatas pada pasangan huruf berharakat sama sebagaimana dirangkum pada Tabel 19 dan Lampiran 5.

**6) Penyimpanan Model untuk Implementasi** Model terbaik, yaitu Skenario B, disimpan dalam tiga format, yaitu Keras (hijaiyah_model_full_aug_final.keras, ±10,6 MB), TensorFlow SavedModel, dan TensorFlow Lite (hijaiyah_model_full_aug.tflite, ±0,90 MB) dengan kuantisasi bawaan. Berkas TFLite yang ringan, beserta label_mapping.json, preprocessing_params.json, serta statistik normalisasi Skenario B, digunakan sebagai komponen model pada jalur pengembangan aplikasi *website*.
### 2. Jalur Pengembangan Aplikasi Website

Jalur ini menguraikan hasil pengembangan sistem evaluasi pelafalan huruf hijaiyah berbasis *website*, yang diberi nama Tarteel Space. Sistem ini dikembangkan sebagai wadah bagi model klasifikasi terbaik dari jalur pengembangan model, sehingga santri dapat berlatih melafalkan huruf hijaiyah, merekam suaranya, dan menerima hasil evaluasi secara otomatis melalui peramban pada berbagai perangkat tanpa perlu memasang aplikasi. Pengembangan mengikuti model *waterfall* yang terdiri atas lima tahap, yaitu *requirement analysis*, *system*

*design*, *implementation*, *testing*, dan *maintenance*. Hasil kelima tahap tersebut menjawab Pertanyaan Penelitian 4. Tahap *testing* memuat tiga pengujian yang masing-masing menjawab pertanyaan penelitian tersendiri, yaitu *alpha testing* untuk fungsionalitas (Pertanyaan Penelitian 5), pengujian *usability* dengan SUS (Pertanyaan Penelitian 6), dan pengukuran waktu respons (Pertanyaan Penelitian

7). Hasil pada setiap tahap diuraikan secara berurutan pada bagian berikut.
#### a. Tahap Requirement Analysis

Tahap *requirement analysis* bertujuan memastikan sistem yang dibangun menjawab kebutuhan penggunanya. Peneliti menggali kebutuhan melalui wawancara semiterstruktur dengan staf pengelola Kampus Tahfizh. Wawancara menunjukkan bahwa latihan santri di luar pertemuan masih berjalan satu arah melalui pesan suara, umpan balik pengajar dapat tertunda, dan belum ada *platform* yang mendukung latihan mandiri. Temuan tersebut dirumuskan menjadi kebutuhan fungsional, nonfungsional, dan perangkat sebagai acuan pada tahap *system design*.

**1) Analisis Kebutuhan Fungsional** Dalam penelitian ini, kebutuhan fungsional dipahami sebagai fitur dan layanan yang harus dapat dilakukan sistem bagi penggunanya. Karena fitur yang dibutuhkan bergantung pada peran pengguna, kebutuhan disusun menurut dua kategori pengguna, yaitu santri sebagai pengguna latihan dan administrator sebagai pengelola sistem. Peran masing-masing kategori diringkas pada Tabel 20.

Tabel 20. Kategori Pengguna pada Sistem

|No|Kategori Pengguna|Deskripsi|
|---|---|---|
|1.|Pengguna (santri)|Pengguna yang dapat berlatih melafalkan huruf hijaiyah berharakat, mendengar contoh pelafalan, memperoleh hasil evaluasi, memantau perkembangan latihan, serta melaporkan hasil evaluasi yang dianggap keliru.|
|2.|Administrator|Pengguna yang memiliki wewenang mengelola data huruf dan audio contoh, mengelola akun pengguna, memantau statistik sistem, memvalidasi laporan evaluasi pengguna, serta mengelola dataset pool.|

Setelah mengidentifikasi kategori pengguna, tahap selanjutnya adalah menganalisis kebutuhan fungsional berdasarkan kategori tersebut. Hasilnya dijabarkan pada Tabel 21.

Tabel 21. Analisis Kebutuhan Fungsional

|No|Fungsi|Deskripsi|
|---|---|---|
|Pengguna (santri)|||
|1.|Registrasi dan login|Fitur untuk mendaftar dan masuk ke sistem menggunakan akun email/kata sandi maupun Single Sign-On (Google dan GitHub).|
|2.|Reset kata sandi|Fitur untuk memulihkan akun melalui verifikasi email apabila pengguna lupa kata sandi.|
|3.|Perekaman suara|Fitur untuk merekam suara pelafalan huruf hijaiyah langsung melalui peramban.|
|4.|Audio contoh pelafalan|Fitur untuk memutar contoh pelafalan yang benar sebelum pengguna berlatih.|
|5.|Hasil evaluasi pelafalan|Fitur yang menampilkan skor akurasi setelah rekaman pengguna dievaluasi oleh model.|
|6.|Analisis kemiripan huruf|Fitur yang menampilkan tiga huruf yang paling mirip dengan ucapan pengguna.|
|7.|Halaman dasbor|Halaman yang menampilkan ringkasan perkembangan latihan, seperti jumlah latihan, rata- rata akurasi, dan rekomendasi huruf untuk dilatih.|
|8.|Riwayat latihan|Halaman yang menampilkan daftar riwayat evaluasi, pemutaran ulang rekaman suara, serta detail status tindak lanjut laporan pengguna.|
|9.|Profil pengguna|Halaman untuk mengelola profil akun, meliputi nama, email, foto, dan kata sandi.|
|10.|Pelaporan hasil evaluasi|Fitur untuk melaporkan hasil evaluasi yang dianggap keliru setelah pengguna menyetujui rekamannya digunakan untuk pengembangan model.|

|No|Fungsi|Deskripsi|
|---|---|---|
|Administrator|||
|11.|Dasbor statistik|Halaman yang menampilkan statistik penggunaan sistem secara ringkas.|
|12.|Mengelola data huruf dan audio contoh|Halaman untuk menambah, mengubah, dan menghapus data huruf serta audio contoh pelafalan.|
|13.|Mengelola akun pengguna|Halaman untuk melihat, mengubah hak akses, dan menghapus akun pengguna.|
|14.|Mengelola laporan pengguna|Halaman untuk meninjau rekaman audio yang dilaporkan pengguna serta memvalidasi label pelafalan yang sebenarnya.|
|15.|Mengelola dataset pool|Halaman untuk memantau kumpulan sampel audio tervalidasi dan mengekspornya ke format CSV atau JSON guna kebutuhan pelatihan ulang model.|

**2) Analisis Kebutuhan Nonfungsional** Berbeda dengan kebutuhan fungsional yang menjelaskan apa yang dikerjakan sistem, kebutuhan nonfungsional menjelaskan seberapa baik sistem harus bekerja. Kebutuhan ini dirumuskan dari harapan pengguna pada wawancara serta acuan literatur, dan pemenuhannya diperiksa pada tahap *testing*. Rumusan kebutuhan nonfungsional sistem disajikan pada Tabel 22.
Tabel 22. Analisis Kebutuhan Nonfungsional

|No|Aspek|Kebutuhan|
|---|---|---|
|1.|Waktu respons|Hasil evaluasi pelafalan tampil kurang dari satu detik secara end-to-end (Nielsen, 1993).|
|2.|Aksesibilitas|Sistem dapat diakses melalui peramban pada berbagai perangkat tanpa instalasi.|
|3.|Kebergunaan (usability)|Sistem ringan dan mudah digunakan oleh santri.|
|4.|Privasi|Rekaman suara digunakan untuk pengembangan model hanya dengan persetujuan pengguna.|
|5.|Keamanan akses|Halaman pengguna dan fitur administrator dilindungi autentikasi sesuai peran pengguna serta dilengkapi pembatasan laju permintaan (rate limiting).|

||3) lunak. a)|Analisis Kebutuhan Perangkat pelatihan model deep learning Analisis Kebutuhan Perangkat Keras (satu unit perangkat laptop disajikan pada Tabel 23. Tabel 23. Analisis Kebutuhan Perangkat Keras|Analisis kebutuhan perangkat dilakukan untuk menentukan spesifikasi perangkat keras dan perangkat lunak yang dibutuhkan guna menunjang proses, pengembangan sistem, penyebaran (deployment) pada peladen, hingga pengoperasian aplikasi oleh pengguna. Kebutuhan perangkat ini diklasifikasikan menjadi kebutuhan perangkat keras dan kebutuhan perangkat hardware) Proses pengembangan sistem dan pengujian lokal dikerjakan menggunakan yang dilengkapi dengan perangkat mikrofon serta terhubung ke jaringan internet. Rincian spesifikasi perangkat keras yang digunakan||
|---|---|---|---|---|
||No 1. 2. 3. 4. 5.|Spesifikasi Prosesor GPU RAM Penyimpanan Perangkat Audio|Rincian AMD Ryzen 5 5600H NVIDIA GeForce RTX 3050 16 GB DDR4 512 GB SSD NVMe Mikrofon Internal / Eksternal||
|(|b) back-end|Analisis Kebutuhan Perangkat Lunak () dan antarmuka (perangkat lunak disajikan pada Tabel 24.|software) Perangkat lunak yang digunakan mencakup sistem operasi, editor kode sumber, lingkungan pelatihan model, kerangka kerja pembangunan sisi peladen front-end), sistem manajemen basis data, layanan penyimpanan awan, hingga platform penyebaran sistem. Rincian kebutuhan 90||

Tabel 24. Analisis Kebutuhan Perangkat Lunak

|No|Nama|Deskripsi|
|---|---|---|
|1.|Windows 11|Sistem operasi utama yang digunakan pada perangkat pengembangan sistem.|
|2.|Visual Studio Code|Editor kode sumber untuk pengembangan layanan back-end dan antarmuka front-end.|
|3.|Google Colab|Lingkungan untuk pelatihan model dan pemrosesan data.|
|4.|Python (TensorFlow/Keras, LiteRT, Librosa)|Bahasa dan pustaka untuk pelatihan model, inferensi model .tflite, dan ekstraksi fitur MFCC.|
|5.|FastAPI|Framework Python untuk membangun back-end REST API dan layanan inferensi model.|
|6.|Nuxt dan Tailwind CSS|Framework untuk membangun antarmuka pengguna.|
|7.|MySQL|Basis data untuk menyimpan data sistem.|
|8.|Cloudinary|Layanan penyimpanan audio dan gambar.|
|9.|Docker dan Coolify|Alat kontainerisasi dan manajemen peladen untuk mengemas serta deployment sistem ke lingkungan produksi.|
|10.|Peramban (Chrome, Edge)|Peramban yang digunakan untuk mengakses sistem.|

#### b. Tahap System Design

Tahap *system design* bertujuan menerjemahkan daftar kebutuhan fungsional dan nonfungsional yang telah dirumuskan pada tahap *requirement analysis* menjadi rancangan teknis sistem. Perancangan pada tahap ini mencakup empat bagian utama, yaitu perancangan arsitektur sistem, pemodelan fungsional (diagram UML), perancangan basis data, dan perancangan antarmuka pengguna.

**1) Perancangan Arsitektur Sistem** Arsitektur sistem Tarteel Space dirancang dengan pola *client-server* yang terbagi menjadi empat lapisan, yaitu lapisan klien, lapisan jaringan, lapisan *server*, serta lapisan data dan layanan eksternal. Pembagian ini bertujuan memisahkan tanggung jawab tiap komponen sehingga sistem dapat diakses melalui peramban

||tanpa instalasi, sementara pemrosesan audio dan model dijalankan di sisi server Rancangan arsitektur ditunjukkan pada Gambar 15. Gambar 15. Desain Perancangan Arsitektur Sistem|.|
|---|---|---|
||Berdasarkan Gambar 15, alur kerja dan peran masing-masing lapisan pada arsitektur sistem dijelaskan sebagai berikut: 92||

**a) Lapisan Klien (*Client Tier*)** Lapisan klien merupakan antarmuka web berbasis Nuxt dan Tailwind CSS yang diakses langsung oleh dua kategori pengguna, yaitu santri dan administrator, melalui peramban pada komputer maupun ponsel. Di dalam lapisan ini terdapat modul perekaman suara yang memanfaatkan *MediaRecorder API* pada peramban untuk menangkap suara pelafalan huruf hijaiyah pengguna dengan rentang durasi 1 hingga 5 detik. Selain itu, lapisan ini menyediakan antarmuka pengguna yang mencakup halaman ruang latihan, dasbor perkembangan latihan, riwayat evaluasi, serta pengaturan profil, sekaligus antarmuka administrator untuk mengelola data huruf dan audio contoh, akun pengguna, validasi laporan evaluasi, serta manajemen *dataset pool*.
**b) Lapisan Jaringan (*Network Tier*)** Seluruh komunikasi data antara aplikasi *front-end* pada peramban dan *server back-end* dikirimkan melalui protokol HTTPS dalam format *REST API* (JSON). Lapisan ini menggunakan layanan Cloudflare yang berfungsi sebagai pengelola DNS, penyedia enkripsi *SSL/HTTPS*, serta *reverse proxy* yang meneruskan permintaan pengguna ke *server* secara aman.
**c) Lapisan *Server* (*Server Tier*)** Lapisan *server* dijalankan pada *virtual private server* (VPS) dengan Docker. Di dalamnya terdapat *back-end* FastAPI yang terdiri atas dua bagian. Bagian pertama adalah REST API yang menangani autentikasi dan otorisasi menggunakan JWT dan OAuth 2.0, serta layanan evaluasi, riwayat, dasbor, profil, dan fitur administrator. Bagian kedua adalah layanan inferensi AI yang memproses audio

melalui tiga langkah berurutan, yaitu prapemrosesan audio, ekstraksi fitur MFCC beserta Delta dan Delta-Delta, dan klasifikasi oleh model CNN berformat .tflite. REST API meneruskan audio ke layanan inferensi dan menerima hasil evaluasinya untuk dikembalikan kepada pengguna.

**d) Lapisan Data dan Layanan Eksternal (*Data Tier*)** Lapisan paling bawah mendukung penyimpanan data persisten serta integrasi layanan pihak ketiga yang dibutuhkan oleh *Back-End* FastAPI. Penyimpanan data terstruktur ditangani oleh basis data MySQL melalui eksekusi *Query SQL* untuk mencatat data akun pengguna, daftar huruf hijaiyah, riwayat evaluasi, laporan pengguna, serta *dataset pool*. Sementara itu, berkas fisik berupa rekaman audio latihan, audio contoh pelafalan, dan foto profil diunggah serta disimpan di layanan penyimpanan awan Cloudinary. Untuk mendukung fitur akun, *server* juga terhubung dengan layanan SMTP Gmail guna mengirimkan surel tautan pemulihan kata sandi serta layanan OAuth 2.0 (Google dan GitHub) untuk memverifikasi *token* identitas pada fitur *Single Sign-On* (SSO).
**2) Pemodelan Fungsional Sistem (UML *Design*)** Pemodelan fungsional bertujuan untuk menggambarkan perilaku sistem, interaksi antara pengguna dengan perangkat lunak, serta urutan proses bisnis yang terjadi di dalamnya. Pemodelan fungsional pada penelitian ini menggunakan notasi *Unified Modeling Language* (UML) yang berfokus pada dua jenis diagram utama, yaitu *Use Case Diagram* untuk memetakan fungsi-fungsi yang dapat diakses oleh setiap aktor, serta *Activity Diagram* untuk memodelkan aliran aktivitas pada proses kerja inti sistem.

**a) *Use Case Diagram*** *Use Case Diagram* memvisualisasikan batas sistem (*system boundary*), aktor yang terlibat, serta fungsionalitas yang disediakan oleh aplikasi Tarteel Space. Karena sistem memiliki dua kategori pengguna dengan wewenang yang berbeda, perancangan *use case* dipisahkan menjadi dua diagram, yaitu diagram untuk pengguna (santri) dan diagram untuk administrator.
**(1) *Use Case* Pengguna** *Use case diagram* ini menggambarkan interaksi antara aktor pengguna (santri) dengan fitur-fitur latihan pada aplikasi Tarteel Space. Dalam diagram ini, pengguna memiliki hak akses untuk melakukan pendaftaran akun, *login*, pemulihan kata sandi, melihat dasbor perkembangan latihan, melakukan latihan mandiri pelafalan huruf hijaiyah, melihat riwayat latihan, dan mengelola profil akun. Pada proses latihan pelafalan, *use case* Berlatih Pelafalan Huruf memiliki relasi *include* dengan *use case* Merekam Suara dan Mengevaluasi Pelafalan, yang bermakna proses perekaman dan evaluasi AI secara otomatis dijalankan saat pengguna berlatih. Selain itu, terdapat relasi *extend* pada fitur pemutaran audio referensi, pelaporan hasil evaluasi, pemutaran ulang rekaman, serta peninjauan catatan validasi admin yang bersifat opsional bagi pengguna. *Use case diagram* bagi pengguna disajikan pada Gambar 16 berikut ini.

||Gambar 16.||Use Case Diagram||Sisi Pengguna|||
|---|---|---|---|---|---|---|---|

(2) Feedback Use Case Mengelola dan ekspor Admin Use case diagram evaluasi dari santri, serta mengelola memiliki relasi Dataset Pool dataset platform pada dasbor admin, mengelola extend memiliki relasi dengan fitur-fitur pengelolaan sistem pada aplikasi Tarteel Space. Dalam diagram ini, administrator memiliki hak akses penuh untuk memantau ringkasan statistik contoh pelafalan, mengelola akun pengguna, meninjau laporan umpan balik dataset pool extend 96 master data. ke format CSV atau JSON. Selain itu, administrator juga dapat ini menggambarkan interaksi antara aktor administrator huruf hijaiyah beserta audio Use case Mengelola Laporan dengan aksi validasi laporan, sedangkan use case dengan penandaan status training

||Gambar 17.|mengelola profil pribadi serta keluar dari sistem. administrator disajikan pada Gambar 17 berikut ini. Use Case Diagram Administrator||Use case diagram bagi|
|---|---|---|---|---|
|b) (diagram|Activity Diagram Activity diagram swimlane|sistem secara berurutan, menunjukkan tindakan yang dilakukan oleh pengguna serta bagaimana sistem meresponsnya melalui pembagian jalur tanggung jawab). Pada pembahasan ini, activity diagram sistem, yaitu proses latihan dan evaluasi pelafalan huruf hijaiyah, edangkan untuk proses pendukung lainnya (seperti registrasi, 97|digunakan untuk menggambarkan aliran kerja (login|workflow) difokuskan pada proses utama activity, pemulihan kata|

sandi, dan pengelolaan data admin) disajikan secara lengkap pada Lampiran 6 sampai Lampiran 17. Alur latihan pelafalan melibatkan interaksi antara pengguna, sistem *front-* *end*, *server back-end* beserta layanan AI, dan basis data. Alur dimulai saat pengguna membuka menu latihan dan memilih huruf target. Pengguna memiliki opsi untuk memutar audio contoh pelafalan ustadz terlebih dahulu sebelum merekam suaranya. Ketika tombol rekam ditekan, sistem *front-end* menangkap audio pelafalan pengguna dan mengirimkannya ke *server back-end*. *Server* kemudian memvalidasi audio; apabila audio tidak valid atau terlalu singkat, sistem meminta pengguna untuk merekam ulang. Jika audio valid, *server* melakukan prapemrosesan, mengekstraksi fitur MFCC yang dinormalisasi, dan menjalankan inferensi model CNN. Hasil evaluasi selanjutnya disimpan ke basis data dan ditampilkan ke layar pengguna berupa persentase skor akurasi, kategori predikat, serta umpan balik koreksi. Pada akhir sesi, pengguna dapat memilih untuk berlatih huruf lain atau mengakhiri sesi latihan. *Activity diagram* berlatih pelafalan huruf disajikan pada Gambar 18 berikut ini.

Gambar 18. *Activity Diagram* Berlatih Pelafalan Huruf

|||Berdasarkan Gambar 19, basis data terdiri atas 7 entitas utama yang saling berelasi. Penjelasan mengenai keterhubungan antartabel disajikan pada Tabel 25. 100|
|---|---|---|

3) ( Perancangan Basis Data Relational Database Management System antarentitas dimodelkan dalam bentuk yang ditunjukkan pada Gambar 19. Gambar 19. Perancangan basis data bertujuan untuk menyusun struktur penyimpanan data yang terorganisasi, konsisten, dan meminimalkan redundansi data guna mendukung seluruh proses bisnis aplikasi Tarteel Space. Basis data sistem ini diimplementasikan menggunakan sistem manajemen basis data relasional / RDBMS) MySQL. Rancangan relasi Entity Relationship Diagram (ERD) seperti Entity Relationship Diagram (ERD) Tarteel Space

Tabel 25. Penjelasan Relasi Antartabel

|No|Entitas Asal|Entitas Tujuan|Relasi|Deskripsi Relasi|
|---|---|---|---|---|
|1.|users|password_reset _tokens|One-to- Many (1:N)|Satu pengguna dapat memiliki beberapa riwayat permintaan pemulihan kata sandi, namun setiap token hanya merujuk pada satu pengguna ( Cascade on Delete ).|
|2.|users|sessions|One-to- Many (1:N)|Satu pengguna dapat membuat banyak sesi latihan pelafalan ( Cascade on Delete ).|
|3.|users|evaluations|One-to- Many (1:N)|Satu pengguna dapat memiliki banyak rekaman hasil evaluasi pelafalan ( Cascade on Delete ).|
|4.|sessions|evaluations|One-to- Many (1:N)|Satu sesi latihan dapat mencakup beberapa rekaman evaluasi. Kolom ini bersifat opsional ( nullable ) agar pengguna dapat melakukan latihan cepat tanpa sesi.|
|5.|hijaiyah_l etters|evaluations|One-to- Many (1:N)|Satu huruf hijaiyah dapat dievaluasi berkali-kali oleh pengguna.|
|6.|users|user_feedbacks|One-to- Many (1:N)|Satu pengguna dapat mengirimkan beberapa laporan umpan balik/keluhan hasil evaluasi ( Cascade on Delete ).|
|7.|evaluatio ns|user_feedbacks|One-to- Many (1:N)|Suatu rekaman evaluasi dapat dilaporkan oleh pengguna ketika terindikasi kesalahan prediksi ( Cascade on Delete ).|
|8.|evaluatio ns|dataset_pool|One-to- One (1:1)|Setiap rekaman evaluasi yang divalidasi oleh administrator hanya dapat dimasukkan satu kali ke dalam kumpulan dataset latih ( Unique Constraint, Cascade on Delete ).|

Berdasarkan pemetaan relasi antartabel tersebut, sistem membutuhkan struktur kolom yang terdefinisi secara presisi agar integritas data tetap terjaga. Rincian spesifikasi teknis dari setiap tabel, meliputi atribut pembentuk, tipe data, dan peruntukannya, dijabarkan lebih lanjut pada kamus data berikut:

**a) Tabel users** Tabel *users* digunakan untuk menyimpan data akun pengguna sistem, baik santri maupun administrator.
Tabel 26. Deskripsi Tabel users

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|CHAR(36)|PK|Pengenal unik pengguna berformat UUID v4.|
|name|VARCHAR(100)|-|Nama lengkap pengguna.|
|email|VARCHAR(150)|UK|Alamat surel pengguna (bersifat unik).|
|password_hash|VARCHAR(255)|-|Nilai hash kata sandi terenkripsi Bcrypt (bersifat nullable untuk akun SSO).|
|auth_provider|VARCHAR(50)|-|Penyedia autentikasi (local, google, atau github).|
|role|VARCHAR(20)|-|Peran akses pengguna (user atau admin).|
|avatar_url|VARCHAR(500)|-|Tautan URL foto profil yang tersimpan di Cloudinary ( nullable ).|
|bio|VARCHAR(255)|-|Deskripsi singkat profil pengguna ( nullable ).|
|created_at|TIMESTAMP|-|Waktu pendaftaran akun dibuat.|

**b) Tabel password_reset_tokens** Tabel *password_reset_tokens* digunakan untuk menyimpan *token* sementara yang dipakai pada proses pengaturan ulang kata sandi.

Tabel 27. Deskripsi Tabel *password_reset_tokens*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|CHAR(36)|PK|Pengenal unik token berformat UUID v4.|
|user_id|CHAR(36)|FK|Referensi ke ID pengguna pemilik token (users.id).|
|token|VARCHAR(64)|UK|Token acak heksadesimal 64 karakter.|
|expires_at|DATETIME|-|Batas waktu kedaluwarsa token (15 menit).|
|used|TINYINT(1)|-|Status penggunaan token (0 = belum, 1 = sudah digunakan).|
|created_at|DATETIME|-|Waktu token dibuat.|

**c) Tabel sessions** Tabel *sessions* digunakan untuk mencatat sesi latihan yang dijalani pengguna.
Tabel 28. Deskripsi Tabel *sessions*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|CHAR(36)|PK|Pengenal unik sesi berformat UUID v4.|
|user_id|CHAR(36)|FK|Referensi ke ID pengguna (users.id).|
|started_at|TIMESTAMP|-|Waktu sesi latihan dimulai.|
|ended_at|TIMESTAMP|-|Waktu sesi latihan selesai (nullable).|

**d) Tabel hijaiyah_letters** Tabel *hijaiyah_letters* digunakan untuk menyimpan data huruf hijaiyah beserta harakat, pelafalan, dan label kelas model CNN yang menjadi target latihan.
Tabel 29. Deskripsi Tabel *hijaiyah_letters*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|INT(11)|PK|Pengenal numerik unik huruf (Auto Increment).|
|base_letter|VARCHAR(50)|CK|Nama dasar huruf hijaiyah (misal: Alif, Ba).|
|harakat|VARCHAR(20)|CK|Tanda baca harakat (Fathah, Kasrah, Dhammah).|

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|pronunciation|VARCHAR(50)|-|Cara pelafalan huruf secara fonetik (misal: “A”, “Ba”).|
|arabic_script|VARCHAR(20)|-|Penulisan huruf dalam glif/skrip bahasa Arab.|
|model_label|VARCHAR(100)|-|Label indeks kelas model CNN (misal: alif_fathah).|
|audio_url|VARCHAR(500)|-|Tautan URL audio contoh pelafalan ustadz di Cloudinary (nullable).|

**e) Tabel evaluations** Tabel *evaluations* digunakan untuk menyimpan hasil evaluasi pelafalan dari rekaman suara yang dikirim pengguna.
Tabel 30. Deskripsi Tabel *evaluations*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|CHAR(36)|PK|Pengenal unik evaluasi berformat UUID v4.|
|user_id|CHAR(36)|FK|Referensi ke ID pengguna (users.id).|
|session_id|CHAR(36)|FK|Referensi ke sesi latihan (sessions.id), bersifat nullable.|
|letter_id|INT(11)|FK|Referensi ke huruf target yang dilatih (hijaiyah_letters.id).|
|audio_path|VARCHAR(255)|-|Tautan berkas rekaman suara pengguna di Cloudinary.|
|accuracy_score|DECIMAL(5,2)|-|Persentase skor akurasi hasil evaluasi (0.00 – 100.00).|
|top_prediction|VARCHAR(100)|-|Label huruf prediksi probabilitas tertinggi dari model.|
|top3_predictions|TEXT|-|Struktur JSON dari tiga prediksi huruf teratas ( Top- 3 ).|
|is_verified|TINYINT(1)|-|Status verifikasi oleh admin (0 = belum, 1 = sudah).|
|created_at|TIMESTAMP|-|Waktu evaluasi dilakukan.|

**f) Tabel user_feedbacks** Tabel *user_feedbacks* digunakan untuk menyimpan laporan umpan balik dari pengguna terhadap hasil evaluasi yang dianggap kurang sesuai.
Tabel 31. Deskripsi Tabel *user_feedbacks*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|CHAR(36)|PK|Pengenal unik laporan berformat UUID v4.|
|evaluation_id|CHAR(36)|FK|Referensi ke ID evaluasi yang dilaporkan (evaluations.id).|
|user_id|CHAR(36)|FK|Referensi ke pengguna pelapor (users.id).|
|comment|TEXT|-|Catatan/alasan pengaduan yang dituliskan oleh pengguna.|
|created_at|TIMESTAMP|-|Waktu pengiriman laporan umpan balik.|

**g) Tabel dataset_pool** Tabel *dataset_pool* digunakan untuk menyimpan data evaluasi yang telah divalidasi administrator sebagai calon data *training* ulang model.
Tabel 32. Deskripsi Tabel *dataset_pool*

|Nama Atribut|Tipe Data|Kunci|Keterangan|
|---|---|---|---|
|id|INT(11)|PK|Pengenal numerik unik data pool (Auto Increment).|
|evaluation_id|CHAR(36)|FK, UK|Referensi evaluasi yang divalidasi (bersifat unik / 1: 1).|
|verified_label|VARCHAR(100)|-|Label pelafalan makhraj yang sebenarnya sesuai validasi admin.|
|is_verified_correct|TINYINT(1)|-|Status kebenaran lafal (1 = lafal benar, 0 = lafal keliru).|
|admin_notes|TEXT|-|Catatan koreksi tajwid/artikulasi dari administrator (nullable).|

||Nama Atribut|Tipe Data|Kunci|Keterangan||
|---|---|---|---|---|---|
||is_used_for_training created_at|TINYINT(1) TIMESTAMP|- -|Status apakah data ini sudah pernah dipakai untuk training ulang (0 = belum, 1 = sudah). Waktu data divalidasi ke dalam pool.||
||4) Perancangan Antarmuka Pengguna menggunakan pendekatan a)|wireframe memetakan struktur visual, hierarki informasi, dan alur interaksi pengguna secara terstruktur sebelum melangkah ke tahap implementasi kode antarmuka. Fokus perancangan antarmuka pada pembahasan ini dititikberatkan secara khusus pada fungsionalitas inti sistem yang terbagi ke dalam perancangan antarmuka saat proses latihan pelafalan serta tampilan kartu respons hasil evaluasi. Adapun rancangan antarmuka untuk halaman pendukung lainnya, seperti halaman dasbor utama, riwayat latihan, kelola profil, dan panel pengelolaan administrator, disajikan secara lengkap pada Lampiran 18 sampai Lampiran 30. Rancangan Halaman Ruang Latihan struktur tata letak dua kolom utama yang dilengkapi dengan bilah navigasi samping di sebelah kiri dan bilah identitas pengguna pada bagian atas, sebagaimana disajikan pada Gambar 20. Bilah navigasi samping memuat akses menuju menu utama aplikasi untuk memudahkan perpindahan fitur, sedangkan bilah atas menampilkan informasi akun pengguna yang sedang aktif serta tombol pemilihan huruf di sudut kanan atas. Pada area kerja utama, kolom sebelah kiri berfungsi 106|Perancangan antarmuka pengguna pada sistem Tarteel Space dirancang Tata letak antarmuka ruang latihan pelafalan dirancang menggunakan|(kerangka tata letak antarmuka) untuk||

sebagai kartu target lafal yang menampilkan representasi visual huruf hijaiyah target, keterangan nama huruf beserta harakat, tombol pemutar audio referensi pelafalan dari ustadz, dan tombol navigasi penomoran huruf (*pagination*) untuk berpindah ke huruf berikutnya atau sebelumnya. Sementara itu, kolom sebelah kanan difungsikan sebagai area interaksi perekaman audio yang menyediakan tombol rekam melingkar beserta panduan durasi pelafalan, serta komponen visualisasi gelombang suara (*audio waveform*) di bagian bawahnya yang aktif secara dinamis saat perekaman berlangsung untuk memberikan konfirmasi visual bahwa mikrofon perangkat berhasil menangkap sinyal audio pengguna.

Gambar 20. Rancangan Halaman Ruang Latihan

**b) Rancangan Tampilan Hasil Evaluasi Pelafalan** Setelah pengguna menyelesaikan proses perekaman suara dan model *Convolutional Neural Network* (CNN) berhasil memproses inferensi audio, tampilan pada kolom sebelah kanan secara otomatis bertransformasi menjadi kartu hasil evaluasi pelafalan, sebagaimana diilustrasikan pada Gambar 21. Kartu respons

ini dirancang untuk menyajikan umpan balik yang komprehensif, diawali dengan penegasan skor akurasi pelafalan berupa persentase berukuran besar pada bagian atas kartu, diikuti dengan kotak status evaluasi serta kotak catatan analisis kecerdasan buatan yang menjelaskan ketepatan artikulasi makhraj dan letak kesalahan pelafalan secara deskriptif. Di bawah catatan evaluasi disediakan tautan pelaporan koreksi prediksi sebagai sarana bagi pengguna untuk memberikan masukan apabila hasil klasifikasi sistem dirasa kurang tepat. Selain itu, kartu evaluasi dilengkapi dengan visualisasi diagram batang horizontal bertajuk analisis kemiripan CNN yang memperlihatkan distribusi probabilitas keyakinan model terhadap huruf target dibandingkan dengan kelas pelafalan huruf lainnya secara transparan. Sebagai penutup alur latihan, pada bagian bawah kartu tersedia dua tombol tindakan utama, yaitu tombol untuk mengulang perekaman pada huruf yang sama serta tombol untuk langsung melanjutkan latihan ke materi huruf berikutnya.

Gambar 21. Rancangan Tampilan Hasil Evaluasi Pelafalan

#### c. Tahap Implementation

Tahap implementasi merupakan proses penerjemahan seluruh spesifikasi rancangan yang telah disusun pada tahap *System Design* ke dalam bentuk aplikasi web fungsional dengan memanfaatkan spesifikasi perangkat keras dan perangkat lunak yang telah didefinisikan pada tahap analisis kebutuhan. Pada tahap ini, rancangan arsitektur sistem, skema relasional basis data, alur proses fungsional, serta kerangka tata letak antarmuka (*wireframe*) direalisasikan melalui pengkodean perangkat lunak baik pada sisi peladen (*back-end*) maupun sisi klien (*front-end*), pengintegrasian model *Convolutional Neural Network* (CNN) berformat .tflite ke dalam layanan pemrosesan audio, hingga *deployment* sistem ke lingkungan produksi. Pembahasan pada tahap implementasi ini disusun secara berurutan meliputi implementasi basis data, implementasi layanan *back-end* dan integrasi model CNN, implementasi antarmuka pengguna, serta implementasi penyebaran sistem (*deployment*).

**1) Implementasi Basis Data** Implementasi basis data dilakukan dengan merealisasikan rancangan *Entity* *Relationship Diagram* (ERD) ke dalam sistem manajemen basis data relasional MySQL dengan nama basis data db_tarteel_space. Pembahasan implementasi ini dibagi menjadi dua bagian, yaitu hasil implementasi struktur basis data yang dikelola melalui phpMyAdmin dan konfigurasi koneksi basis data pada layanan *back-end*.

**a) Hasil Implementasi Struktur Basis Data** Struktur basis data yang telah dibangun dapat dilihat melalui antarmuka phpMyAdmin sebagaimana disajikan pada Gambar 22. Basis data db_tarteel_space berisi tujuh tabel, yaitu users, password_reset_tokens, sessions, hijaiyah_letters, evaluations, user_feedbacks, dan dataset_pool. Jumlah dan nama tabel tersebut sesuai dengan rancangan pada tahap perancangan basis data, sehingga seluruh entitas pada ERD telah terealisasi menjadi tabel fisik di MySQL.
Gambar 22. Daftar Tabel pada Basis Data db_tarteel_space di phpMyAdmin

Selain daftar tabel, relasi antartabel yang telah terbentuk dapat dilihat pada tampilan *Designer* phpMyAdmin sebagaimana disajikan pada Gambar 23. Garis penghubung antartabel menunjukkan bahwa hubungan kunci asing (*foreign key*) telah diterapkan. Dengan relasi ini, setiap sesi latihan terhubung ke pengguna yang melakukannya, dan setiap hasil evaluasi terhubung ke sesi latihan serta huruf hijaiyah yang dilatih. Hasil ini sesuai dengan relasi pada ERD, sehingga integritas referensial antardata terjaga.

Gambar 23. Relasi Antartabel pada Tampilan Designer phpMyAdmin

**b) Konfigurasi Koneksi Basis Data** Koneksi antara layanan *back-end* dan MySQL dikonfigurasi pada berkas core/config.py, sebagaimana ditunjukkan pada Gambar 24. Parameter koneksi, seperti alamat *host*, *port*, nama pengguna, kata sandi, dan nama basis data, tidak ditulis langsung di dalam kode. Seluruhnya dibaca dari *environment variable*, sehingga data kredensial tidak ikut terunggah ke repositori dan dapat disesuaikan antara lingkungan pengembangan dan produksi. Pada konfigurasi yang sama, pengodean karakter ditetapkan menggunakan utf8mb4 agar aksara Arab pada huruf hijaiyah dapat tersimpan dan ditampilkan tanpa kerusakan karakter. Perintah inisialisasi SET time_zone = ‘+07:00’ dijalankan pada setiap sesi koneksi, sehingga seluruh pencatatan waktu pada riwayat latihan dan sesi pengguna mengikuti Waktu Indonesia Barat (WIB).

Gambar 24. Potongan Kode Konfigurasi Koneksi Basis Data

Pengelolaan koneksi dilakukan pada berkas db/database.py menggunakan mekanisme *connection pooling*, sebagaimana ditunjukkan pada Gambar 25. Kumpulan koneksi bernama tarteel_pool dibuat dengan ukuran lima koneksi menggunakan MySQLConnectionPool. Setiap permintaan yang membutuhkan akses basis data mengambil satu koneksi dari kumpulan ini melalui fungsi get_db_connection(). Dengan mekanisme ini, sistem tidak perlu membuka koneksi baru untuk setiap permintaan evaluasi. Koneksi yang sudah ada digunakan kembali, sehingga waktu respons lebih singkat dan beban pada peladen basis data lebih ringan saat banyak pengguna berlatih bersamaan.

Gambar 25. Potongan Kode Pengelolaan *Connection Pooling*

**2) Implementasi *Back-End* dan Integrasi Model CNN** Implementasi *back-end* dilakukan menggunakan kerangka kerja FastAPI yang berfungsi sebagai penghubung antara antarmuka pengguna, basis data, layanan penyimpanan awan, dan model CNN. Pembahasan dibagi menjadi tiga

|a)|bagian, yaitu layanan fitur evaluasi pelafalan. Layanan|Implementasi Layanan back-end Gambar 26. Struktur Folder Proyek|back-end|beserta Back-End terpisah dengan jelas. Struktur folder proyek disajikan pada Gambar 26.|endpoint dan dengan struktur proyek yang disusun secara modular agar setiap tanggung jawab Back-End|API, integrasi model CNN, dan Endpoint API Tarteel Space dikembangkan menggunakan FastAPI|
|---|---|---|---|---|---|---|
||routers, yaitu modul|mendaftarkan seluruh modul aplikasi yang dibaca dari|endpoint|endpoint|Berkas main.py menjadi titik masuk aplikasi. Berkas ini menginisialisasi aplikasi FastAPI, mengatur CORS dan pembatas laju permintaan, serta huruf hijaiyah, sesi latihan, evaluasi, riwayat, umpan balik, profil, dan admin), serta deps.py yang menyediakan dependensi bersama seperti koneksi basis data dan identitas pengguna yang sedang masuk. Folder core menyimpan konfigurasi environment variable 113|melalui include_router. Folder api berisi yang dikelompokkan berdasarkan fungsi (autentikasi,, mekanisme keamanan berupa|

pembuatan dan verifikasi *token* JWT serta *hashing* kata sandi, dan konfigurasi pembatas laju permintaan. Folder schemas memuat model Pydantic yang mendefinisikan format data permintaan dan respons sekaligus memvalidasi masukan dari klien. Folder db mengelola koneksi ke MySQL serta skrip migrasi skema. Folder services memuat logika yang dipisahkan dari *endpoint*, yaitu ml_service.py untuk inferensi model CNN, cloudinary_service.py untuk unggah berkas audio dan foto profil ke penyimpanan awan, dan email_service.py untuk pengiriman **tautan** pemulihan kata sandi. Folder model menyimpan berkas model hijaiyah_model_full_aug.tflite, pemetaan label label_mapping.json, serta statistik normalisasi norm_mean_full_aug.npy dan norm_std_full_aug.npy. Berkas Dockerfile dan requirements.txt digunakan untuk mengemas dan menjalankan layanan pada tahap penyebaran. Pemisahan ini membuat *endpoint* hanya bertugas menerima permintaan dan mengembalikan respons, sehingga logika bisnis lebih mudah dikelola dan diuji. *Endpoint* utama yang diimplementasikan disajikan pada Tabel 33.

Tabel 33. *Endpoint* Utama Layanan *Back-End*

|No|Kelompok|Endpoint|Metode|Fungsi|
|---|---|---|---|---|
|1|Autentikasi|/auth/register, /auth/login|POST|Pendaftaran dan masuk pengguna|
|2|Autentikasi|/auth/forgot-password, /auth/reset-password|POST|Pemulihan kata sandi melalui tautan reset|
|3|Autentikasi|/auth/login/{provider}, /auth/callback/{provider}|GET|Masuk melalui OAuth (Google dan GitHub)|
|4|Huruf Hijaiyah|/letters/, /letters/{letter_id}|GET|Mengambil daftar dan detail huruf latihan|

|No|Kelompok|Endpoint|Metode|Fungsi|
|---|---|---|---|---|
|5|Sesi Latihan|/sessions/start, /sessions/{session_id}/end|POST|Memulai dan mengakhiri sesi latihan|
|6|Evaluasi|/evaluate/{letter_id}|POST|Evaluasi pelafalan menggunakan model CNN|
|7|Evaluasi|/evaluate/metrics, /evaluate/benchmark- log/download|POST, GET|Pencatatan dan pengunduhan log latensi respons|
|8|Riwayat|/history/, /history/weekly, /history/dashboard|GET|Riwayat, statistik mingguan, dan ringkasan dasbor|
|9|Umpan Balik|/feedback/|POST|Laporan koreksi prediksi dari pengguna|
|10|Profil|/profile/me, /profile/me/password, /profile/me/avatar|GET, PUT, DELETE|Pengelolaan data akun, kata sandi, dan foto profil|
|11|Admin|/admin/stats, /admin/users, /admin/letters, /admin/feedbacks|GET, POST, PUT, PATCH, DELETE|Pengelolaan pengguna, materi huruf, dan umpan balik|
|12|Admin|/admin/dataset-pool/*, /admin/model/upload|GET, POST, PUT|Pengelolaan kumpulan data latih dan pembaruan model|

**b) Integrasi Model CNN** Model CNN yang telah dilatih diintegrasikan ke dalam layanan *back-end* dalam format .tflite (hijaiyah_model_full_aug.tflite) dan dijalankan menggunakan *interpreter* LiteRT (ai_edge_litert) pada modul services/ml_service.py, sebagaimana ditunjukkan pada Gambar 27. Model, pemetaan label (label_mapping.json), dan statistik normalisasi (norm_mean_full_aug.npy dan norm_std_full_aug.npy) dimuat ke memori sekali saat layanan dijalankan melalui fungsi reload_and_warmup_model() dan disimpan pada variabel ml_state. Dengan cara ini, setiap permintaan evaluasi tidak perlu memuat ulang model dari

penyimpanan. Fitur audio yang masuk ke model dihasilkan oleh fungsi prapemrosesan yang sama dengan tahap pelatihan, sebagaimana dijelaskan pada bagian pengembangan model.

Gambar 27. Potongan Kode Fungsi Inferensi Model CNN

Pada fungsi run_inference(), fitur audio berdimensi (13, 121, 3) dimasukkan ke *interpreter* untuk memperoleh vektor probabilitas terhadap 84 kelas huruf hijaiyah. Nilai parameter suhu (*temperature*) dikonfigurasi sebesar 1,0, sehingga distribusi probabilitas keluaran model digunakan secara langsung tanpa pelunakan (*temperature scaling*) guna mempertahankan keaslian tingkat keyakinan model. Dari distribusi tersebut diambil tiga kelas dengan probabilitas tertinggi (*Top-3*), sedangkan skor akurasi pelafalan ditetapkan sebagai probabilitas kelas huruf yang menjadi target latihan melalui pencocokan expected_label pada label2idx. Karena hanya satu huruf yang dilatih pada setiap evaluasi, skor tersebut menunjukkan seberapa yakin model bahwa pelafalan pengguna sesuai dengan huruf target.

**c) Implementasi Fitur Evaluasi Pelafalan** Fitur evaluasi diimplementasikan pada *endpoint* POST /evaluate/{letter_id}, sebagaimana ditunjukkan pada Gambar 28. Saat menerima

berkas audio, sistem akan melakukan validasi terhadap tipe berkas dan ukuran minimum rekaman, serta memastikan keberadaan huruf target pada basis data. Sistem ini mendukung berbagai format audio dari peramban, seperti WebM, MP4, OGG, dan WAV, sehingga kompatibel untuk digunakan pada perangkat Android, iOS, maupun *desktop*. Selanjutnya, audio didekode dan melewati tahap penyaringan awal. Tahap penyaringan ini meliputi penerapan *noise gate* (ambang *peak* dan *root mean square* (RMS)), pemangkasan keheningan (*trimming*) dengan durasi aktif minimal 0,25 detik, *voice activity detection* (VAD) berbasis *frame*, serta analisis *spectral flatness*. Proses penyaringan ini bertujuan untuk mengeliminasi suara hening, ketukan singkat, maupun bising latar (*background noise*) sebelum sinyal diubah menjadi fitur *Mel-Frequency Cepstral Coefficients* (MFCC). Apabila lolos tahap penyaringan, fitur tersebut diteruskan ke fungsi inferensi, dan waktu komputasi inferensi akan dicatat oleh sistem.

Gambar 28. Potongan Kode Fitur Evaluasi Pelafalan

Status dan umpan balik evaluasi ditentukan berdasarkan skor target dan keyakinan prediksi teratas model: jika keduanya di bawah 40%, suara dikategorikan

“Tidak Dikenali” dengan skor dinolkan (0%) dan daftar *Top-3* dikosongkan; jika hanya skor target di bawah 40% sedangkan prediksi teratas mencapai 40% atau lebih, status ditetapkan “Perlu Latihan” disertai informasi huruf lain yang lebih mirip terdeteksi; adapun skor target 40%–59% dikategorikan “Perlu Latihan”, 60%–79% dikategorikan “Cukup Baik”, dan 80% ke atas dikategorikan “Sangat Baik”. Hasil evaluasi beserta *Top-3* prediksi kemudian disimpan ke tabel evaluations dan dikembalikan kepada pengguna, sementara pengunggahan berkas rekaman ke Cloudinary dijalankan di latar belakang menggunakan BackgroundTasks. Selain itu, waktu inferensi dan waktu respons *end-to-end* dicatat ke berkas benchmark_latency.csv melalui *endpoint* /evaluate/metrics (dan dapat diunduh melalui /evaluate/benchmark-log/download) untuk analisis kinerja pada tahap pengujian.

**3) Implementasi Antarmuka Pengguna** Antarmuka pengguna diimplementasikan sebagai aplikasi web menggunakan Nuxt (Vue.js) dengan Tailwind CSS untuk penataan gaya. Pembahasan dibagi menjadi tiga bagian, yaitu struktur proyek *front-end*, implementasi halaman pelatihan pelafalan, dan implementasi halaman hasil pelatihan.
**a) Struktur Proyek *Front-End*** Proyek *front-end* disusun berdasarkan konvensi Nuxt, sebagaimana disajikan pada Gambar 29.

Gambar 29. Struktur Folder Proyek *Front-End*

Folder pages berisi halaman aplikasi dan menentukan rute secara otomatis berdasarkan nama berkas. Halaman dikelompokkan menjadi halaman autentikasi (masuk, daftar, dan pemulihan kata sandi), halaman santri di dalam *dashboard* (dasbor, ruang latihan, riwayat, dan profil), serta halaman admin di dalam admin. Folder layouts menyediakan kerangka tampilan bersama, yaitu *dashboard*.vue untuk halaman santri dan admin.vue untuk halaman admin, yang memuat bilah navigasi dan bilah atas. Folder middleware berisi penjaga rute, yaitu auth.ts yang mengarahkan pengguna yang belum masuk ke halaman *login* dan admin.ts yang membatasi halaman admin hanya untuk akun berperan admin. Folder stores menyimpan status autentikasi menggunakan Pinia, dan folder composables memuat useApi.ts yang menjadi satu-satunya jalur komunikasi dengan *back-end*. Berkas ini menyisipkan *token* JWT pada setiap permintaan dan mengarahkan pengguna kembali ke halaman *login* ketika sesi berakhir. Folder components, utils, plugins, dan assets berisi komponen yang dipakai ulang (misalnya paginasi), fungsi pemformat, pemulih sesi saat aplikasi dimuat, dan berkas gaya.

|b)|Halaman|pelatihan huruf hijaiyah dimuat dari Gambar 30. Tampilan Halaman Pelatihan Pelafalan|Implementasi Halaman Pelatihan Pelafalan back-end|pelafalan pages/dashboard/practice.vue dan hasilnya ditunjukkan pada Gambar 30. Daftar berpindah huruf melalui tombol navigasi atau memilih langsung dari jendela pemilih huruf. Audio contoh ustadz diputar dari tautan Cloudinary, dan sistem menampilkan pemberitahuan jika audio belum tersedia untuk huruf tersebut.|diimplementasikan pada berkas saat halaman dibuka. Pengguna dapat|
|---|---|---|---|---|---|
||noise suppression|, mentah, lalu disambungkan ke keluaran dengan|echo cancellation|, dan mikrofon untuk meredam kebisingan serta gema sejak dari peramban. Aliran sinyal dilewatkan melalui AnalyserNode untuk menggambar gelombang suara secara langsung pada kanvas dan ScriptProcessorNode untuk menangkap data PCM konteks audio yang tertunda) agar tetap berjalan pada iOS Safari dan Android Chrome tanpa mengeluarkan suara ke pengeras suara. Setelah perekaman 120|Perekaman suara memanfaatkan Web Audio API dengan mengaktifkan fitur auto gain control saat meminta izin gain bernilai nol (serta melanjutkan|

dihentikan, sistem memvalidasi durasi rekaman (1–5 detik) dan melakukan pemeriksaan *Voice Activity Detection* (VAD) awal di sisi klien; rekaman yang hanya berisi keheningan atau desis ruangan (peak < 0,06 atau RMS < 0,008) langsung ditolak. Data PCM yang valid selanjutnya dinormalisasi amplitudonya secara selektif (0,08 ≤ *peak* < 0,85) agar derau latar tidak ikut teramplifikasi, dikodekan menjadi berkas WAV 16-bit mono agar seragam di semua peramban, lalu dikirim ke *endpoint* evaluasi sambil menampilkan indikator pemrosesan.

**c) Implementasi Halaman Hasil Pelatihan** Setelah respons evaluasi diterima, area kanan halaman diganti dengan kartu hasil evaluasi, sebagaimana ditunjukkan pada Gambar 31. Skor akurasi dibulatkan dan diberi warna sesuai kategori nilai: warna hijau untuk skor 80% ke atas, kuning untuk 60% sampai kurang dari 80%, dan merah untuk skor di bawahnya, sehingga pengguna dapat menilai hasil sekilas. Kalimat umpan balik yang dibuat oleh *back-* *end* ditampilkan di bawah skor, disertai catatan bahwa model kecerdasan buatan dapat keliru akibat kualitas mikrofon atau kebisingan sekitar. Apabila model menghasilkan daftar prediksi yang valid, tiga prediksi teratas ditampilkan sebagai diagram batang horizontal dengan nama kelas yang diformat agar mudah dibaca dan lebar batang mengikuti persentase skor; sebaliknya, pada hasil berstatus “Tidak Dikenali”, diagram tersebut disembunyikan.

Gambar 31. Tampilan Hasil Evaluasi Pelafalan

Tautan laporan koreksi prediksi membuka jendela isian catatan. Pengguna dapat mengirim laporan hanya setelah menyetujui bahwa rekaman boleh ditinjau admin dan dipakai untuk pengembangan *dataset*. Pilihan persetujuan ini disimpan di peramban agar tidak ditanyakan berulang. Tombol “Coba Lagi” mengembalikan tampilan ke mode perekaman pada huruf yang sama, sedangkan “Lanjut Huruf Berikutnya” berpindah ke huruf berikutnya dan mengatur ulang tampilan. Di balik tampilan hasil, aplikasi mengukur waktu respons *end-to-end*, yaitu dari audio dikirim sampai hasil diterima. Aplikasi juga mendeteksi jenis perangkat (*mobile* atau *desktop*) dari userAgent. Kedua data ini dikirim ke *endpoint* /evaluate/metrics secara asinkron tanpa menghambat tampilan, dan digunakan sebagai data latensi pada tahap pengujian. Tampilan halaman lainnya disajikan pada Lampiran 31 sampai Lampiran 43.

**4) Implementasi Penyebaran Sistem (*Deployment*)**

Implementasi penyebaran sistem dilakukan untuk memublikasikan aplikasi *front-end*, layanan *back-end*, serta basis data ke lingkungan produksi agar dapat diakses secara daring oleh pengguna melalui berbagai perangkat. Proses penyebaran ini mencakup pengemasan layanan menggunakan Docker, orkestrasi kontainer pada *Virtual Private Server* (VPS) menggunakan Coolify, serta pengelolaan domain dan keamanan jaringan melalui Cloudflare.

**a) Kontainerisasi Layanan menggunakan Docker** Layanan *back-end* beserta model CNN .tflite dikemas ke dalam kontainer menggunakan berkas konfigurasi Dockerfile sebagaimana ditunjukkan pada Gambar 32. Citra dasar yang digunakan adalah python:3.11-slim karena ukurannya yang ringan untuk lingkungan produksi. Sebelum memasang pustaka Python dari requirements.txt, kontainer dikonfigurasi untuk memasang tiga paket sistem operasi yang krusial, yaitu libsndfile1 dan ffmpeg untuk mendukung proses dekode beragam format audio peramban oleh pustaka PyAV dan Librosa, serta tzdata yang diatur ke zona waktu Asia/Jakarta agar waktu sistem kontainer selaras dengan Waktu Indonesia Barat (WIB). Pada baris akhir, layanan dijalankan menggunakan peladen ASGI Uvicorn dengan menyertakan parameter --proxy-headers dan -- forwarded-allow-ips=‘*’. Konfigurasi ini diperlukan agar FastAPI dan pembatas laju permintaan (*rate limiter* SlowAPI) dapat membaca alamat IP asli pengguna yang diteruskan oleh *reverse proxy* Cloudflare dan Coolify.

||||Gambar 32. Konfigurasi Pengemasan Kontainer||Back-End|
|---|---|---|---|---|---|
|b)|deploy|alamat URL Environment Variables|Pengelolaan Aplikasi pada VPS menggunakan Coolify Proses pengelolaan dengan repositori GitHub proyek back-end|aplikasi menggunakan platform manajemen peladen Coolify yang berjalan di atas VPS Linux, sebagaimana disajikan pada Gambar 33. Coolify dihubungkan langsung front-end pembaruan kode pada cabang utama dapat dibangun dan disebarkan ulang () secara otomatis. Seluruh konfigurasi sensitif, seperti kredensial basis data MySQL, kunci rahasia JWT, kredensial Google OAuth, kunci API Cloudinary, serta 124|di sisi peladen produksi dilakukan dan back-end sehingga setiap auto- (NUXT_PUBLIC_API_BASE), diatur melalui menu pada Coolify tanpa menyimpannya di dalam kode sumber.|

Gambar 33. Pengelolaan Layanan Aplikasi pada Dasbor Coolify

**c) Pengelolaan Domain dan Keamanan Jaringan melalui Cloudflare** Agar sistem dapat diakses oleh pengguna melalui nama domain publik dengan aman, pengelolaan DNS dan perlindungan trafik jaringan diimplementasikan menggunakan layanan Cloudflare, sebagaimana disajikan pada Gambar 34. Rekaman DNS pada domain tarteelspace.web.id diarahkan ke peladen VPS dengan mengaktifkan fitur *Cloudflare Proxy* (ikon awan oranye). Pengaktifan *proxy* ini berfungsi menyembunyikan alamat IP publik asli VPS (*IP masking*) sehingga peladen tidak dapat diserang secara langsung, sekaligus mengaktifkan perlindungan otomatis terhadap serangan *Distributed Denial of Service* (DDoS), pemindaian *bot* berbahaya, dan lonjakan trafik tidak wajar sebelum mencapai peladen utama. Perlindungan tingkat jaringan dari Cloudflare ini bekerja saling melengkapi dengan pembatas laju permintaan (*rate limiter* SlowAPI) pada sisi *back-end* untuk menjaga ketersediaan layanan inferensi model CNN tetap stabil.

Gambar 34. Konfigurasi Manajemen DNS pada Cloudflare

Selain manajemen DNS dan mitigasi DDoS, Cloudflare bersama *reverse* *proxy* pada Coolify menyediakan enkripsi komunikasi menggunakan protokol **SSL/TLS (HTTPS)** baik pada domain antarmuka *front-end* maupun subdomain API *back-end*. Penerapan HTTPS ini tidak hanya mengamankan pertukaran *token* autentikasi JWT dan pengiriman data rekaman suara pengguna dari risiko penyadapan data, tetapi juga memenuhi syarat wajib *Secure Context* pada peramban modern (Chrome, Safari, Firefox, dan Edge), di mana peramban pada perangkat *desktop* maupun ponsel pintar (Android dan iOS) hanya mengizinkan akses perangkat keras mikrofon (navigator.mediaDevices.getUserMedia) apabila halaman web diakses melalui koneksi HTTPS yang terenkripsi.

#### d. Tahap Testing

Tahap *testing* dilakukan untuk memastikan sistem Tarteel Space memenuhi kebutuhan fungsional dan nonfungsional yang telah dirumuskan pada tahap *requirement analysis*. Sesuai rancangan pada Bab III, pengujian dilaksanakan

||box testing sistem 1)|dengan teknik diterapkan tersebut, yaitu pengujian Lingkungan Pengujian lingkungan pengujian disajikan pada Tabel 34. Tabel 34. Lingkungan Pengujian Sistem|dalam dua rangkaian. Rangkaian pertama adalah equivalence partitioning sistem (Pertanyaan Penelitian 5). Setelah sistem dinyatakan lolos (deploy) ke lingkungan [https://tarteelspace.web.id](https://tarteelspace.web.id). Rangkaian kedua dilakukan pada lingkungan produksi usability menggunakan (Pertanyaan Penelitian 6) dan pengukuran waktu respons Penelitian 7). Hasil ketiga pengujian diuraikan sebagai berikut. Pengujian dijalankan pada dua jenis perangkat untuk menunjukkan aksesibilitas sistem lintas perangkat, yaitu laptop dan ponsel. dilakukan pada lingkungan pengembangan, sedangkan pengujian pengukuran waktu respons dilakukan pada lingkungan produksi. Rincian|alpha testing menggunakan black- untuk menguji fungsionalitas alpha testing, produksi di alamat System Usability Scale (SUS) end-to-end (Pertanyaan Alpha testing usability dan||
|---|---|---|---|---|---|
||No 1. 2. 3. 4. pada|Komponen Perangkat Sistem operasi Peramban Jaringan (pengukuran waktu respons) Pada lingkungan produksi, virtual private server|Laptop Laptop AMD Ryzen 5 5600H, RAM 16 GB Windows 11 Google Chrome Wi-Fi back-end sebagai pengelola DNS, penyedia HTTPS, dan 127|Ponsel iPhone 13 iOS 26.2 Safari Data seluler (XL), jaringan 5G FastAPI dijalankan di dalam kontainer Docker (VPS) yang dikelola dengan Coolify, dengan Cloudflare reverse proxy.||

**2) Hasil *Alpha Testing* (*Black-Box Testing*)** *Alpha testing* dilakukan oleh peneliti sebagai pengembang dengan 25 skenario uji. Seluruh skenario dijalankan pada laptop dan ponsel. Ringkasan hasilnya disajikan pada Tabel 35, sedangkan rincian kondisi awal, *input*, dan *output* yang diharapkan dapat dilihat pada Lampiran 1.
Tabel 35. Hasil *Alpha Testing* pada Laptop dan Ponsel

|Perangkat|Jumlah Skenario|Jumlah Berhasil|Jumlah Gagal|
|---|---|---|---|
|Laptop|25|25|0|
|Ponsel|25|25|0|
 Skor setiap skenario dikonversi dengan skala Guttman (Sesuai = 1, Tidak Sesuai =
0), kemudian dihitung nilai kelengkapan fungsinya menggunakan Persamaan (8).
<u>𝐼 25</u> 𝑋 = = = 1 𝑃 25 Nilai X tersebut dikonversi menjadi persentase menggunakan Persamaan (9).

Persentase = 𝑋 × 100% = 1 × 100% = 100%

Rekapitulasi hasil pada kedua perangkat disajikan pada Tabel 36. Adapun hasil pengujian lengkap untuk seluruh skenario uji dapat dilihat pada Lampiran 44 dan Lampiran 45.

Tabel 36. Rekapitulasi Hasil *Alpha Testing*

|Perangkat|Jumlah Skenario (P)|Sesuai (I)|Tidak Sesuai|Nilai X|Persentase|Kategori|
|---|---|---|---|---|---|---|
|Laptop|25|25|0|1,00|100%|Sangat Baik|
|Ponsel|25|25|0|1,00|100%|Sangat Baik|

Berdasarkan Tabel 36, seluruh 25 skenario uji berstatus Sesuai pada laptop maupun ponsel, dengan persentase kelengkapan fungsi sebesar 100% yang termasuk kategori Sangat Baik. Hasil ini menunjukkan bahwa sistem telah memenuhi seluruh kebutuhan fungsional sehingga dapat dilanjutkan ke tahap pengujian berikutnya.

**3) Hasil Pengujian *Usability* (*System Usability Scale*)** Pengujian *usability* dilakukan setelah sistem lolos *alpha testing* dan diterapkan pada lingkungan produksi. Kuesioner SUS disebarkan secara daring melalui Google Forms kepada santri aktif dan alumni Kampus Tahfizh dengan total sebanyak 30 responden. Skor SUS setiap responden dihitung menggunakan Persamaan (10), yaitu skor butir ganjil dikurangi 1, skor butir genap dikurangkan dari 5, kemudian hasil penjumlahannya dikalikan dengan 2,5.
Tabel 37. Hasil Perhitungan Skor SUS Responden

|Respond en|Q 1|Q 2|Q 3|Q 4|Q 5|Q 6|Q 7|Q 8|Q 9|Q1 0|Jumlah Skor Konver si|Skor SUS|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|R1|5|1|5|1|5|1|5|1|5|1|40|100,0|
|R2|2|1|5|1|1|5|5|1|5|1|29|72,5|
|R3|4|2|4|2|4|3|4|2|4|4|27|67,5|
|R4|4|2|4|1|4|2|4|2|4|2|31|77,5|
|R5|5|2|4|1|4|3|3|1|4|2|31|77,5|
|R6|5|1|5|1|5|1|5|1|5|1|40|100,0|
|R7|5|2|4|2|4|2|4|2|4|3|30|75,0|
|R8|4|2|4|3|4|3|4|2|3|4|25|62,5|
|R9|4|2|4|1|4|1|4|2|2|4|28|70,0|
|R10|5|1|5|1|5|1|5|1|5|2|39|97,5|
|R11|5|2|4|1|4|2|4|2|4|2|32|80,0|
|R12|3|2|4|1|4|2|4|2|4|3|29|72,5|
|R13|4|1|5|1|1|2|4|1|4|4|29|72,5|
|R14|4|1|4|1|4|2|5|1|4|3|33|82,5|
|R15|5|2|4|3|4|2|4|2|4|3|29|72,5|
|R16|2|2|4|1|4|1|4|1|4|4|29|72,5|

|Respond en|Q 1|Q 2|Q 3|Q 4|Q 5|Q 6|Q 7|Q 8|Q 9|Q1 0|Jumlah Skor Konver si|Skor SUS|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|R17|5|2|2|1|5|2|4|1|5|5|30|75,0|
|R18|5|1|5|1|5|2|4|1|5|2|37|92,5|
|R19|3|2|4|1|4|2|4|2|4|2|30|75,0|
|R20|4|1|5|1|5|1|5|1|5|1|39|97,5|
|R21|3|2|4|1|4|1|5|2|4|2|32|80,0|
|R22|5|2|5|1|5|2|4|2|5|1|36|90,0|
|R23|4|2|5|2|4|2|4|2|4|2|31|77,5|
|R24|5|2|5|2|5|2|5|1|5|3|35|87,5|
|R25|4|1|4|1|4|2|4|1|4|2|33|82,5|
|R26|5|1|5|2|5|3|5|1|5|3|35|87,5|
|R27|5|1|5|1|5|1|4|2|5|1|38|95,0|
|R28|4|2|4|1|4|2|4|3|4|3|29|72,5|
|R29|3|2|4|1|4|4|4|2|4|1|29|72,5|
|R30|5|1|5|1|5|4|4|1|5|1|36|90,0|
|Jumlah|971|2.427, 5|||||||||||

Nilai SUS akhir diperoleh dari rata-rata skor seluruh responden menggunakan Persamaan (11).

<u>∑ Skor SUS 2.427,5</u> Nilai SUS Akhir = = = 80,92 𝑛 30 Nilai SUS akhir sebesar 80,92 berada pada rentang 80,8–84,0 sehingga memperoleh nilai A pada *curved grading scale* Tabel 7. Nilai tersebut berada di atas batas minimal 68 (Lewis, 2018). Sebanyak 28 dari 30 responden (93,3%) memberikan skor di atas 68, dengan skor terendah 62,5, skor tertinggi 100,0, median 77,5, dan simpangan baku 10,41. Dengan demikian, *usability* sistem Tarteel Space dinyatakan memadai. Sesuai Bab III, skor per butir tidak dianalisis sendiri- sendiri karena SUS hanya bermakna sebagai ukuran gabungan (Brooke, 1996).

**4) Hasil Pengukuran Waktu Respons** Pengukuran waktu respons dilakukan pada lingkungan produksi pada 6 November 2026 dengan dua kombinasi perangkat dan jaringan, yaitu laptop dengan Wi-Fi dan ponsel dengan data seluler. Setiap kombinasi diuji sebanyak 30 percobaan evaluasi pelafalan. Waktu respons *end-to-end* dicatat oleh fungsi performance.now() pada halaman ruang latihan, sejak audio mulai dikirim ke *server* hingga hasil evaluasi diterima dan dimuat ke antarmuka. Rentang ini mencakup pengiriman audio, prapemrosesan dan ekstraksi fitur MFCC, inferensi model, penyimpanan hasil ke basis data, serta pengiriman respons. Pengunggahan rekaman ke Cloudinary dijalankan sebagai proses latar belakang (*background task*) sehingga tidak ikut terhitung. Sebagai data pendukung, *server* mencatat waktu inferensi model .tflite secara terpisah (inference_ms). Kedua nilai disimpan pada satu baris log berdasarkan pengenal evaluasi yang sama. Data mentah 60 percobaan dapat dilihat pada Lampiran 46 dan <u>47</u>, sedangkan ringkasannya disajikan pada Tabel 38.
Tabel 38. Ringkasan Waktu Respons *End-to-End* dan Waktu Inferensi Model

(milidetik)

|Ukuran|Laptop + Wi-Fi: End- to-End|Laptop + Wi-Fi: Inferensi|Ponsel + Data Seluler: End-to-End|Ponsel + Data Seluler: Inferensi|
|---|---|---|---|---|
|Jumlah percobaan|30|30|30|30|
|Median|240,25|4,61|772,00|4,63|
|Rata-rata|298,55|7,51|715,97|5,21|
|Simpangan baku|158,76|15,64|129,49|1,93|
|Persentil ke- 95|574,67|5,14|860,95|7,04|
|Minimum|167,10|4,55|549,00|4,35|
|Maksimum|887,20|90,30|900,00|14,68|
|Percobaan < 1 detik|30 (100%)|–|30 (100%)|–|

Berdasarkan Tabel 38, median waktu respons *end-to-end* pada laptop dengan Wi-Fi sebesar 240,25 ms dan pada ponsel dengan data seluler sebesar 772,00 ms. Keduanya berada di bawah ambang 1 detik (1.000 ms). Seluruh 60 percobaan juga selesai di bawah 1 detik, dengan waktu terlama 887,20 ms pada laptop dan 900,00 ms pada ponsel. Dengan demikian, sistem memenuhi kriteria waktu respons yang ditetapkan pada Bab III (Nielsen, 1993). Waktu inferensi model hanya sekitar 4,6 ms (median) pada kedua kombinasi, atau kurang dari 2% dari median waktu *end-to-end*. Satu-satunya nilai yang jauh lebih tinggi, yaitu 90,30 ms, terjadi pada percobaan pertama laptop dan diduga merupakan efek *cold start* saat model pertama kali dijalankan setelah *server* menganggur. Selisih antara waktu *end-to-end* dan waktu inferensi (sekitar 236 ms pada laptop dan 767 ms pada ponsel, berdasarkan median) berasal dari pengiriman audio melalui jaringan, ekstraksi fitur MFCC, penyimpanan ke basis data, dan penampilan hasil. Median ponsel yang lebih tinggi sekitar 532 ms dibanding laptop menunjukkan bahwa jaringan data seluler menjadi komponen terbesar yang memengaruhi waktu respons, bukan pemrosesan model.

#### e. Tahap Maintenance

Tahap pemeliharaan dilakukan setelah sistem dipublikasikan ke lingkungan produksi guna memastikan seluruh layanan tetap berjalan stabil, responsif, dan bebas dari kendala teknis selama digunakan oleh pengguna. Pemeliharaan pada sisi teknis dan infrastruktur dilakukan melalui pemantauan *Runtime Logs* serta penggunaan sumber daya peladen (CPU, memori, dan penyimpanan) secara berkala pada dasbor Coolify. Melalui pemantauan log tersebut, pengembang dapat

mengawasi proses dekode sinyal audio, eksekusi inferensi model, hingga status pengunggahan berkas ke penyimpanan awan, serta segera melakukan perbaikan kode (*corrective maintenance*) apabila ditemukan kendala operasional pada perangkat pengguna, seperti penyesuaian kompatibilitas perekaman mikrofon pada peramban perangkat bergerak dan penyelarasan konfigurasi zona waktu peladen. Setiap perbaikan kode yang telah diuji selanjutnya diperbarui secara otomatis ke kontainer produksi melalui integrasi repositori GitHub dan Coolify tanpa menghapus data pada penyimpanan persisten. Selain pemeliharaan teknis pada sisi peladen, pemeliharaan operasional dan konten aplikasi dilakukan secara berkelanjutan melalui panel administrator serta pengelolaan basis data. Administrator dapat memperbarui *data master* huruf hijaiyah, mengganti berkas audio referensi pelafalan ustadz agar kualitas suaranya tetap jernih, mengelola akun pengguna, serta meninjau laporan kendala atau masukan yang dikirimkan oleh pengguna. Pada sisi penyimpanan data, pemeliharaan preventif dilakukan dengan menjaga ketersediaan ruang penyimpanan objek audio pada layanan Cloudinary serta memastikan keutuhan data relasional pada basis data MySQL db_tarteel_space agar kinerja kueri dan waktu respons sistem tetap optimal dalam jangka panjang.

## B. Pembahasan

**1. Pengembangan Model Klasifikasi CNN Berbasis MFCC, Delta, dan Delta*-*** **Delta untuk 84 Kelas Pelafalan Huruf Hijaiyah** Model dikembangkan menggunakan *dataset* dari Muqsith *et al*. (2025) yang terdiri atas 8.904 berkas audio dari 53 partisipan dalam 84 kelas (28 huruf dengan

tiga harakat), dengan 106 sampel per kelas sehingga data seimbang (*balanced*). *Dataset* dibagi 70:15:15 menggunakan *GroupShuffleSplit* berdasarkan identitas partisipan, menghasilkan 6.216 data latih, 1.345 data validasi, dan 1.343 data uji. Irisan partisipan antarsubset bernilai nol, sehingga tidak terjadi kebocoran data (*data leakage*) penutur dan model dievaluasi pada suara penutur baru (*unseen* *speakers*). *Preprocessing* meliputi pemotongan keheningan (*trim silence*, top_db = 20), penyeragaman panjang menjadi 1,2 detik (19.200 sampel), dan normalisasi amplitudo. Panjang 1,2 detik ditetapkan dari persentil ke-99 durasi data latih (1,12 detik), sehingga hanya 17 berkas (0,27%) yang terpotong. Fitur yang diekstraksi berupa MFCC, Delta, dan Delta-Delta berukuran 13 × 121 × 3 per sampel, lalu dinormalisasi dengan *z-score* global dari data latih. Kanal Delta dan Delta-Delta menambahkan informasi perubahan spektrum terhadap waktu, dan perbandingan kelas *alif_fathah* dengan *ba_fathah* menunjukkan pola yang berbeda pada ketiga kanal tersebut. Seluruh parameter ditetapkan hanya dari data latih untuk mencegah *data snooping*. Fitur tersebut diklasifikasikan oleh CNN dua dimensi dengan empat blok konvolusi (32, 64, 128, dan 256 filter, *kernel* 3 × 3), *Global Average Pooling*, dua lapisan *Dense* (512 dan 256 neuron), dan lapisan *Softmax* 84 neuron, dengan total

872.564 parameter. Regularisasi diterapkan melalui *Batch Normalization*, *Dropout*, dan L2 (1e-4), sedangkan pelatihan memakai *optimizer* Adam dengan *callback* *EarlyStopping* dan *ReduceLROnPlateau*. Konfigurasi yang sama dipakai pada kedua skenario agar perbedaan hasil hanya berasal dari data latih. Hasilnya, model

mampu mengenali 84 kelas dengan akurasi uji 83,99% (tanpa augmentasi) dan 85,26% (dengan augmentasi). Model akhir disimpan dalam format TFLite berukuran sekitar 0,90 MB sehingga ringan untuk dijalankan di *server*.

**2. Pengaruh Augmentasi Data terhadap Akurasi dan Kemampuan** **Generalisasi Model** Skenario B memperbesar data latih enam kali lipat (37.296 sampel) melalui *pitch shifting* (±1 dan ±2 semiton) dan *Gaussian noise* SNR 20 dB, sedangkan Skenario A memakai data asli. Augmentasi hanya diterapkan pada data latih, sehingga data validasi dan uji tetap mencerminkan rekaman penutur nyata. Dari sisi akurasi, akurasi validasi tertinggi naik dari 83,64% (*epoch* ke-59) menjadi 86,84% (*epoch* ke-43), dan akurasi uji naik dari 83,99% menjadi 85,26% (+1,27%, atau 17 sampel tambahan benar). Dari sisi generalisasi, kesenjangan antara akurasi latih dan validasi (*generalization gap*) pada titik terbaik menyempit dari 10,49% menjadi 9,80%. Skenario B juga lebih cepat konvergen, yaitu melampaui 80% akurasi validasi sejak *epoch* ke-7, sedangkan Skenario A baru melampaui 80% setelah *epoch* ke-30, dan kurva validasinya lebih stabil sejak *epoch* ke-15. Pada Skenario A, *validation loss* sempat melonjak hingga 8,1677 pada *epoch* ke-2. Konsekuensinya adalah waktu pelatihan yang lebih lama, yaitu 594 detik berbanding 207 detik. Pengaruh augmentasi tidak terlihat pada seluruh metrik. *Test loss* Skenario B justru lebih tinggi (0,7504 berbanding 0,6391) dan *Top-5 accuracy* sedikit lebih rendah (99,11% berbanding 99,40%), yang menunjukkan bahwa kesalahan yang tersisa memperoleh penalti *cross-entropy* lebih besar. Karena tiap kelas hanya

memiliki sekitar 16 sampel uji, selisih akurasi tersebut perlu dibaca sebagai perbaikan yang moderat, bukan lonjakan besar. Dengan demikian, augmentasi memberikan pengaruh positif pada akurasi dan generalisasi model terhadap penutur baru, sehingga Skenario B dipilih sebagai konfigurasi pelatihan terbaik.

**3. Performa Model Terbaik dan Analisis Kelas dengan Kesalahan Klasifikasi** **Tertinggi** Model Skenario B pada data uji memperoleh *accuracy* 85,26% (1.145 dari
1.343 sampel), *macro precision* 86,28%, *macro recall* 85,26%, dan *macro F1-score* 85,08%. Keempat nilai berada pada rentang yang sempit (85,1%–86,3%), yang menunjukkan bahwa pengenalan model tersebar cukup merata pada 84 kelas tanpa ketimpangan prediksi. *Top-3 accuracy* mencapai 97,54% dan *Top-5 accuracy* 99,11%, sehingga kelas target hampir selalu termasuk dalam kandidat dengan probabilitas tertinggi meskipun tebakan pertamanya keliru. Hal ini mendukung penyajian tiga prediksi teratas pada antarmuka sistem. Pada tingkat kelas, jumlah kelas dengan *recall* sempurna (100%) mencapai 25 kelas, sedangkan 14 kelas masih memiliki *recall* di bawah 70%. Kelas dengan kinerja terendah didominasi oleh huruf-huruf yang berdekatan secara artikulatoris. Di antara 15 kelas dengan *recall* terendah pada Skenario A, kelas *dzal_dommah* (*recall* 31,25%), *zah_kasroh* (37,50%), dan *zah_dommah* (43,75%) tetap menjadi yang terendah pada Skenario B. Pasangan kesalahan terbanyak adalah *zah_kasroh* → *dzal_kasroh* (7 sampel, 43,8%), disusul *dzal_dommah* → *zah_dommah* (5 sampel), serta *ba_kasroh* → *dad_kasroh*, *dal_dommah* → *dad_dommah*, dan *zah_dommah* → *dzal_dommah* (masing-masing 4 sampel). Seluruh pasangan

tersebut memiliki harakat yang sama, yang menunjukkan bahwa model sudah mengenali pola vokal dengan baik dan kesalahan yang tersisa berasal dari kemiripan konsonan. Huruf zha dan dzal keluar dari ujung lidah dan ujung gigi seri atas dan hanya dibedakan oleh sifat *tafkhim* pada zha, sehingga sulit dibedakan secara akustik. Augmentasi memberikan dampak yang tidak merata pada tingkat kelas. *F1-* *score* meningkat pada 44 dari 84 kelas, tetap pada 9 kelas, dan menurun pada 31 kelas. Pada 15 kelas terlemah Skenario A, rata-rata *recall* naik dari 60,42% menjadi 65,42% dan rata-rata *F1-score* dari 64,43% menjadi 68,73%, dengan kenaikan terbesar (+18,75%) pada *dal_kasroh*, *nun_kasroh*, *dal_fathah*, dan *dad_dommah*. Namun, *dzal_dommah* turun dari 62,50% menjadi 31,25%. Hal ini menunjukkan bahwa augmentasi membantu sebagian kelas sulit tetapi belum menyelesaikan pasangan huruf yang bermakhraj berdekatan. Meskipun akurasi pada data uji mencapai 85,26%, masukan sebagian responden pada pengujian *usability* menunjukkan bahwa hasil evaluasi pada penggunaan nyata belum selalu sesuai dengan pelafalan pengguna. Salah satu responden melaporkan banyak huruf yang dilafalkannya dikenali sebagai ‘ain, dan responden lain merasakan hasil evaluasi berbeda jauh dari ucapannya. Perbedaan ini diduga terjadi karena kondisi perekaman pada penggunaan nyata, seperti perangkat, mikrofon, kebisingan lingkungan, dan karakter suara penutur, berbeda dari kondisi perekaman *dataset* pelatihan. Selain itu, model selalu memilih salah satu dari 84 kelas, sehingga tetap memberikan hasil meskipun masukannya tidak

sesuai, misalnya rekaman tanpa suara. Dengan demikian, akurasi pada data uji belum sepenuhnya mencerminkan performa model pada penggunaan nyata.

**4. Pengembangan Sistem Evaluasi Pelafalan Berbasis Web dengan Model** ***Waterfall* dan Integrasi Model CNN** Sistem dikembangkan melalui lima tahap *waterfall*. Pada tahap *requirement* *analysis*, wawancara dengan staf pengelola Kampus Tahfizh yang menghasilkan dua kategori pengguna (santri dan administrator), 15 kebutuhan fungsional, lima kebutuhan nonfungsional, serta kebutuhan perangkat keras dan perangkat lunak. Pada tahap *system design*, kebutuhan tersebut diterjemahkan ke dalam arsitektur *client-server* empat lapisan, *use case diagram*, *activity diagram*, ERD, dan *wireframe*. Pada tahap *implementation*, rancangan diwujudkan menggunakan MySQL, FastAPI, Nuxt, dan Tailwind CSS. Model CNN diintegrasikan dalam format .tflite dan dijalankan melalui *interpreter* LiteRT. Model dan statistik normalisasi dimuat ke memori sekali saat layanan dijalankan, dan fungsi *preprocessing* yang dipakai identik dengan tahap pelatihan agar fitur konsisten. Skor pelafalan ditetapkan sebagai probabilitas kelas huruf target pada keluaran *softmax*(*temperature* 1,0), lalu dikategorikan menjadi “Sangat Baik” (≥80%), “Cukup Baik” (60% sampai <80%), dan “Perlu Latihan” (<60%), disertai kalimat umpan balik dan tiga prediksi teratas. Sistem dikemas dengan Docker, dikelola dengan Coolify pada VPS, dan diamankan melalui Cloudflare sehingga dapat diakses melalui <u>[https://tarteelspace.web.id](https://tarteelspace.web.id)</u>. Penggunaan HTTPS juga menjadi syarat agar peramban mengizinkan akses mikrofon.

Pada tahap *testing*, sistem diuji melalui *alpha testing*, SUS, dan pengukuran waktu respons yang dibahas pada poin berikutnya. Pada tahap *maintenance*, pemeliharaan dilakukan melalui pemantauan *Runtime Logs* dan sumber daya *server* di dasbor Coolify, pembaruan otomatis melalui integrasi GitHub dan Coolify, serta pengelolaan konten melalui panel administrator. Fitur pelaporan hasil evaluasi dan *dataset pool* menyediakan jalur pelatihan ulang model dari rekaman pengguna yang telah divalidasi dan disetujui. Dengan demikian, sistem mampu memberikan umpan balik evaluasi pelafalan secara otomatis, dan setiap tahap *waterfall* menghasilkan keluaran yang dapat diperiksa.

**5. Kualitas Fungsionalitas Sistem Berdasarkan *Alpha Testing* (*Black-Box*** ***Testing*)** *Alpha testing* dilakukan dengan *black-box testing* teknik *equivalence* *partitioning* menggunakan 25 skenario uji pada laptop dan ponsel. Seluruh skenario berstatus “Sesuai” pada kedua perangkat, sehingga diperoleh nilai X = 1 atau 100% dengan kategori “Sangat Baik”. Hasil ini menunjukkan bahwa seluruh kebutuhan fungsional telah terpenuhi, baik pada sisi santri (registrasi, perekaman, evaluasi, riwayat) maupun administrator (pengelolaan huruf, akun, laporan, dan *dataset* *pool*), serta sistem berjalan pada perangkat *desktop* maupun ponsel. Pengujian dilakukan oleh peneliti sebagai pengembang, sehingga penilaian dari sudut pandang pengguna dilengkapi melalui pengujian SUS.
**6. Tingkat Kebergunaan (*Usability*) Sistem Berdasarkan *System Usability*** ***Scale* (SUS)**

Kuesioner SUS diisi oleh 30 santri aktif dan alumni Ma’had Kampus Tahfizh setelah sistem berjalan di lingkungan produksi. Nilai SUS akhir sebesar 80,92 berada pada rentang 80,8–84,0 dengan nilai A pada *curved grading scale*, yang setara dengan persentil 90–95 (Lewis, 2018). Nilai tersebut berada di atas batas minimal 68 (Lewis, 2018), sehingga *usability* sistem dinyatakan memadai. Penilaian ini tidak hanya ditopang oleh nilai rata-rata. Sebanyak 28 dari 30 responden (93,3%) memberikan skor di atas 68, dengan median 77,5 dan simpangan baku 10,41. Skor terendah (62,5) juga masih jauh di atas batas nilai F. Jika dibandingkan dengan acuan lain, nilai 80,92 lebih tinggi daripada rata-rata SUS untuk situs web publik (67,0) dan aplikasi seluler populer (77,7) (Lewis, 2018). Hasil ini juga sebanding dengan penelitian Kurniawan *et al*. (2023), yang memperoleh skor SUS 73 pada *prototype* berbasis *website* untuk administrator dan 83 pada *prototype* berbasis *mobile* untuk *customer*. Meskipun demikian, SUS mengukur persepsi pengguna terhadap kemudahan penggunaan, bukan ketepatan fungsi sistem. Oleh karena itu, hasil ini dilengkapi dengan hasil *alpha testing* yang telah membuktikan bahwa seluruh fungsi sistem berjalan sesuai kebutuhan.

**7. Waktu Respons Sistem dan Kesesuaiannya dengan Ambang Batas Nielsen** **(1993)** Pengukuran dilakukan pada lingkungan produksi dengan 30 percobaan untuk tiap kombinasi perangkat dan jaringan. Median waktu respons *end-to-end* adalah 240,25 ms pada laptop dengan Wi-Fi dan 772,00 ms pada ponsel dengan data seluler. Seluruh 60 percobaan selesai di bawah 1 detik (terlama 887,20 ms dan

900,00 ms), sehingga sistem memenuhi ambang batas yang ditetapkan berdasarkan Nielsen (1993). Waktu inferensi model hanya sekitar 4,6 ms (median), atau kurang dari 2% dari waktu *end-to-end* pada laptop dan kurang dari 1% pada ponsel. Hal ini menunjukkan bahwa penggunaan model TFLite berukuran sekitar 0,90 MB efektif menjaga waktu respons, dan model bukan sumber kelambatan. Selisih waktu *end-* *to-end* dan inferensi berasal dari pengiriman audio melalui jaringan, ekstraksi MFCC, penyimpanan ke basis data, dan penampilan hasil. Median ponsel yang sekitar 532 ms lebih tinggi daripada laptop menunjukkan bahwa jaringan data seluler menjadi komponen terbesar yang memengaruhi waktu respons. Nilai inferensi yang menonjol (90,30 ms) hanya terjadi pada percobaan pertama laptop dan diduga merupakan efek *cold start*.

## C. Keterbatasan Penelitian

Penelitian ini memiliki beberapa keterbatasan sebagai berikut:

1. Model hanya dilatih dan diuji menggunakan satu *dataset*, yaitu *dataset* Muqsith *et al*. (2025) yang terdiri atas 53 partisipan, sehingga variasi data yang digunakan masih terbatas.
2. Pengukuran akurasi model baru dilakukan pada data uji dari *dataset* tersebut, belum diuji pada rekaman suara pengguna nyata, serta belum divalidasi oleh pengajar Al-Qur’an.
3. Cakupan evaluasi masih terbatas pada pelafalan huruf tunggal dengan tiga harakat dasar (*fathah, kasrah, dan dhammah*).

|4.||Teknik augmentasi data yang digunakan hanya mencakup dua metode, yaitu|
|---|---|---|
|pitch shifting|dan|Gaussian noise.|
|5. Alpha testing|peramban yang mungkin digunakan pengguna.|dan pengukuran waktu respons hanya dilakukan pada satu laptop dan satu ponsel, sehingga belum mencakup seluruh variasi perangkat dan|
|||142|

# BAB V

# SIMPULAN DAN SARAN

## A. Simpulan

Berdasarkan hasil penelitian dan pembahasan, simpulan penelitian ini adalah sebagai berikut:

1. Keterbatasan akurasi dan kemampuan generalisasi model CNN berbasis MFCC dalam mengklasifikasikan 84 kelas pelafalan huruf hijaiyah dapat diatasi dengan augmentasi data *pitch shifting* dan *Gaussian noise*, sehingga konfigurasi ini ditetapkan sebagai konfigurasi data pelatihan terbaik. Dibandingkan model tanpa augmentasi, akurasi uji naik dari 83,99% menjadi 85,26% dan *generalization gap* menyempit dari 10,49% menjadi 9,80%. Namun, peningkatan ini masih relatif kecil, dan pasangan huruf yang makhrajnya berdekatan, seperti *zha* dan *dzal*, masih sering tertukar.
2. Keterbatasan aksesibilitas platform evaluasi pelafalan dapat diatasi dengan mengimplementasikan model terbaik ke dalam sistem berbasis *website* Tarteel Space yang dapat diakses secara publik lintas perangkat dan memberikan umpan balik otomatis dalam waktu kurang dari satu detik. Sistem berhasil dikembangkan dengan model *waterfall* dan dapat diakses melalui <u>[https://tarteelspace.web.id](https://tarteelspace.web.id)</u> tanpa instalasi tambahan. Seluruh 60 percobaan pengujian waktu respons pada laptop dan ponsel selesai di bawah satu detik. Seluruh skenario *alpha testing* berstatus sesuai (100%), dan nilai SUS sebesar 80,92 (nilai A) menunjukkan bahwa *usability* sistem memadai.

## B. Implikasi

Berdasarkan simpulan yang telah diuraikan, implikasi penelitian ini adalah sebagai berikut:

1. Peningkatan akurasi dan kemampuan generalisasi melalui augmentasi data menunjukkan bahwa keterbatasan variasi data pelatihan pada klasifikasi pelafalan huruf hijaiyah dapat dikurangi tanpa harus menambah rekaman baru. Oleh karena itu, augmentasi data dapat dipertimbangkan sejak tahap persiapan data dalam pengembangan model serupa, terutama ketika *dataset* berskala kecil. Namun, huruf-huruf yang makhrajnya berdekatan masih sering tertukar. Hal ini menunjukkan bahwa augmentasi belum cukup untuk membedakan bunyi yang sangat mirip, sehingga peningkatan performa model selanjutnya perlu bertumpu pada data yang lebih beragam.
2. Sistem yang dapat diakses melalui *website* dengan waktu respons di bawah satu detik dan *usability* yang memadai menunjukkan bahwa evaluasi pelafalan otomatis layak dijadikan sarana pendukung latihan mandiri di luar pertemuan dengan pengajar. Santri dapat berlatih kapan saja dan memperoleh umpan balik segera tanpa menunggu koreksi pengajar. Meskipun demikian, akurasi model pada data uji belum sepenuhnya mencerminkan performanya pada penggunaan nyata. Oleh karena itu, hasil evaluasi sistem sebaiknya diposisikan sebagai pelengkap bimbingan langsung (*talaqqi*), bukan sebagai pengganti penilaian pengajar.

## C. Saran

Berdasarkan simpulan dan implikasi penelitian, saran yang dapat diberikan adalah sebagai berikut.

1. Bagi Ma’had Kampus Tahfizh, Tarteel Space dapat digunakan sebagai sarana latihan mandiri santri di antara jadwal *talaqqi*. Hasil evaluasi sistem tetap perlu dikonfirmasi oleh pengajar pada pertemuan berikutnya.
2. Bagi pengembang sistem, saran yang dapat diberikan adalah sebagai berikut:
a. Menguji performa model menggunakan rekaman suara pengguna nyata dan memvalidasi hasil evaluasi sistem melalui penilaian pengajar Al-Qur’an.
b. Menambahkan fitur pendukung latihan berupa materi makhraj setiap huruf beserta ilustrasi visual posisi lidah.
3. Bagi peneliti selanjutnya, saran yang dapat diberikan adalah sebagai berikut:
a. Menambah variasi data latih melalui rekaman suara pengguna secara langsung atau integrasi dengan *dataset* lain, sehingga model lebih mampu membedakan huruf yang makhrajnya berdekatan, seperti zha dan dzal.
b. Membandingkan efektivitas teknik augmentasi data lain, seperti *time* *stretching*, *SpecAugment,* dan teknik-teknik augementasi lainnya.
c. Memperluas cakupan evaluasi hingga pelafalan kata, kalimat, dan penerapan hukum tajwid.

# DAFTAR PUSTAKA

Abayomi-Alli, O. O., Damaševičius, R., Qazi, A., Adedoyin-Olowe, M., & Misra,

S. (2022). Data augmentation and deep learning methods in sound classification: A systematic review. *Electronics*, *11*(22), Article 3795. [https://doi.org/10.3390/electronics11223795](https://doi.org/10.3390/electronics11223795)
Abdul, Z. K., & Al-Talabani, A. K. (2022). Mel frequency cepstral coefficient and its applications: A review. *IEEE Access*, *10*, 122136–122158. [https://doi.org/10.1109/ACCESS.2022.3223444](https://doi.org/10.1109/ACCESS.2022.3223444) Akbar, M., Yusuf, M. I. Y., Bachmid, A. S. S., Yusuf, F., Fadli, N., & Rifaldi, A. (2024). Pengembangan aplikasi notes berbasis Android dengan model Waterfall. *INTEC Journal: Information Technology Education Journal*, *3*(3), 195–200. [https://doi.org/10.59562/intec.v3i3.5926](https://doi.org/10.59562/intec.v3i3.5926) Alam, I., Sarwar, N., & Noreen, I. (2022). Statistical analysis of software development models by six-pointed star framework. *PLOS ONE*, *17*(4), Article e0264420. [https://doi.org/10.1371/journal.pone.0264420](https://doi.org/10.1371/journal.pone.0264420) Al-Fadhli, S., Al-Harbi, H., & Cherif, A. (2023). Speech recognition models for Holy Quran recitation based on modern approaches and Tajweed rules: A comprehensive overview. *International Journal of Advanced Computer* *Science and Applications*, *14*(12), 961–974. [https://doi.org/10.14569/IJACSA.2023.0141297](https://doi.org/10.14569/IJACSA.2023.0141297) Amiruddin, M. R. K., Sumardi, Moedjahedy, J. H., Erizal, Setyawan, M. R., Syah,

F., Salman, Fairuzabadi, M., Simangunsong, J., Intan, I., Pujianto, Saputra, N., Wijayanti, P. S., & Nazuli, M. F. (2026). *Deep learning: Teori, arsitektur, dan* *aplikasi modern*. Yash Media.
Amrate, M., & Tsai, P.-H. (2025). Computer-assisted pronunciation training: A systematic review. *ReCALL*, *37*(1), 22–42. [https://doi.org/10.1017/S0958344024000181](https://doi.org/10.1017/S0958344024000181) Azis, A. M. H., & Lestari, D. P. (2023). XGBoost and convolutional neural network classification models on pronunciation of Hijaiyah letters according to Sanad. *JOIN (Jurnal Online Informatika)*, *8*(2), 194–203. [https://doi.org/10.15575/join.v8i2.1081](https://doi.org/10.15575/join.v8i2.1081) Aziz, M., Hairullah, & Sitorus, I. Y. (2025). Implementasi pembelajaran PAI menggunakan metode talaqqi dan musyafahah dalam meningkatkan kemampuan membaca Al-Qur’an siswa. *ELSE (Elementary School Education* *Journal)*, *9*(1), 49–57. [https://doi.org/10.30651/else.v9i1.24949](https://doi.org/10.30651/else.v9i1.24949)

Badan Pengembangan dan Pembinaan Bahasa. (2016). *Kamus besar bahasa* *Indonesia (KBBI) daring*. Kementerian Pendidikan Dasar dan Menengah Republik Indonesia. [https://kbbi.kemendikdasmen.go.id/](https://kbbi.kemendikdasmen.go.id/) Bangor, A., Kortum, P. T., & Miller, J. T. (2009). Determining what individual SUS scores mean: Adding an adjective rating scale. *Journal of Usability Studies*, *4*(3), 114–123. Baul, S., Ahamed, J., Islam, M. A., Mazumder, M. K. A., Sultan, T., & Nandi, D. (2024). *A comprehensive study to assist decision-makers in determining* *software design between four UML diagrams*. Proceedings of the 3rd International Conference on Computing Advancements (ICCA 2024). [https://doi.org/10.1145/3723178.3723209](https://doi.org/10.1145/3723178.3723209) Brata, K. C., Nugraha, M. H., & Brata, A. H. (2022). An alternative m-learning scoring approach to automatically evaluate Iqro’s pronunciation based on pitch, volume, and rhythm features. *International Journal of Electrical and* *Computer Engineering (IJECE)*, *12*(5), 5313–5320. [https://doi.org/10.11591/ijece.v12i5.pp5313-5320](https://doi.org/10.11591/ijece.v12i5.pp5313-5320) Brooke, J. (1996). SUS: A “quick and dirty” usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation* *in industry* (pp. 189–194). Taylor & Francis. Farhadpour, S., Warner, T. A., & Maxwell, A. E. (2024). Selecting and interpreting multiclass loss and accuracy assessment metrics for classifications with class imbalance: Guidance and best practices. *Remote Sensing*, *16*(3), Article 533. [https://doi.org/10.3390/rs16030533](https://doi.org/10.3390/rs16030533) Franchitti, J.-C. (2024). *Introduction to computer science*. OpenStax. [https://openstax.org/books/introduction-computer-science/pages/1-](https://openstax.org/books/introduction-computer-science/pages/1-) introduction Gerhana, Y. A., Azis, A. M. H., Ramdania, D. R., Dzulfikar, W. B., Atmadja, A. R., Suparman, D., & Rahayu, A. P. (2022). Automatic detection of Hijaiyah letters pronunciation using convolutional neural network algorithm. *JOIN (Jurnal* *Online Informatika)*, *7*(1), 123–131. [https://doi.org/10.15575/join.v7i1.882](https://doi.org/10.15575/join.v7i1.882) Kadarisman, K., Kusumaningrum, R., Cendani, L. M., Khoerunnisa, S. F., Endah, S.

N., Khadijah, K., Rismiyati, R., Sasongko, P. S., Afriani, A., & Yusra, I. (2023). Web-based application for automated essay scoring using deep learning to support assessment process in e-learning. *ICIC Express Letters, Part B:* *Applications*, *14*(10), 1001–1009. [https://doi.org/10.24507/icicelb.14.10.1001](https://doi.org/10.24507/icicelb.14.10.1001)

Kementerian Agama Republik Indonesia. (2023). *Survei Kemenag: Indeks literasi* *Al-Qur’an kategori tinggi*. [https://kemenag.go.id/nasional/survei-kemenag-](https://kemenag.go.id/nasional/survei-kemenag-) indeks-literasi-al-qur-an-kategori-tinggi-w0A7W Kurnaedi, A. Y., & Jabal, N. S. (2019). *Metode Asy-Syafi’i ilmu tajwid praktis* (Cet. ke-11). Pustaka Imam Asy-Syafi’i. Kurniawan, G., Adnan, F., & Putra, J. A. (2023). Perancangan user interface dan user experience aplikasi e-commerce kain batik pada UMKM Rezti’s Batik menggunakan pendekatan design thinking. *Jurnal Teknologi Informasi Dan* *Ilmu Komputer*, *10*(3), 551–560. [https://doi.org/10.25126/jtiik.2023106733](https://doi.org/10.25126/jtiik.2023106733) Lewis, J. R. (2018). The System Usability Scale: Past, present, and future. *International Journal of Human–Computer Interaction*, *34*(7), 577–590. [https://doi.org/10.1080/10447318.2018.1455307](https://doi.org/10.1080/10447318.2018.1455307) Mahisarani, Sinaga, A. I., & Anas, N. (2023). Pengembangan media pembelajaran tajwid berbasis web untuk meningkatkan keterampilan membaca Alquran siswa. *Ta’dibuna: Jurnal Pendidikan Islam*, *12*(3), 218–235. [https://doi.org/10.32832/tadibuna.v12i3.9955](https://doi.org/10.32832/tadibuna.v12i3.9955) Mardiah, R. S., Roza, S. Y., & Miswar, E. (2021). Analysis of catches data collection system at Fish Landing Base (PPI) of Dumai. *Depik Jurnal Ilmu-Ilmu* *Perairan, Pesisir Dan Perikanan*, *10*(2), 125–129. [https://doi.org/10.13170/depik.10.2.18565](https://doi.org/10.13170/depik.10.2.18565) Moulaei, K., Moulaei, R., & Bahaadinbeigy, K. (2024). The most used questionnaires for evaluating the usability of robots and smart wearables: A systematic review. *Digital Health*, *10*, 1–22. [https://doi.org/10.1177/20552076241237384](https://doi.org/10.1177/20552076241237384) Muflih, M., Mappalotteng, A. M., & Lamada, M. S. (2023). Pengembangan sistem informasi monitoring pekerjaan karyawan berbasis web pada PT. Murfa Surya Mahardika Cabang Makassar. *INTEC Journal: Information Technology* *Education Journal*, *2*(3), 77–85. [https://doi.org/10.59562/intec.v2i3.584](https://doi.org/10.59562/intec.v2i3.584) Muqsith, F. I., Supriyati, E., & Listyorini, T. (2025). Klasifikasi pengucapan huruf hijaiyah berbasis Android menggunakan CNN dengan fitur mel-spectrogram. *Jurnal Informatika: Jurnal Pengembangan IT*, *10*(1), 67–78. [https://doi.org/10.30591/jpit.v10i1.8145](https://doi.org/10.30591/jpit.v10i1.8145) Nielsen, J. (1993). *Response times: The 3 important limits*. Nielsen Norman Group. [https://www.nngroup.com/articles/response-times-3-important-limits/](https://www.nngroup.com/articles/response-times-3-important-limits/)

Obigbesan, O., Graham, K., & Benzies, K. M. (2024). Software testing of eHealth interventions: Existing practices and the future of an iterative strategy. *JMIR* *Nursing*, *7*, Article e56585. [https://doi.org/10.2196/56585](https://doi.org/10.2196/56585) Ouali, S., & El Garouani, S. (2024). Efficient and robust Arabic automotive speech command recognition system. *Algorithms*, *17*(9), Article 385. [https://doi.org/10.3390/a17090385](https://doi.org/10.3390/a17090385) Pressman, R. S., & Maxim, B. R. (2015). *Software engineering: A practitioner’s* *approach* (8th ed.). McGraw-Hill Education. Putra, N. (2015). *Research & development: Penelitian dan pengembangan: Suatu* *pengantar* (Ed. 1, cet. ke-4). Rajawali Pers. Rainio, O., Teuho, J., & Klén, R. (2024). Evaluation metrics and statistical tests for machine learning. *Scientific Reports*, *14*, Article 6086. [https://doi.org/10.1038/s41598-024-56706-x](https://doi.org/10.1038/s41598-024-56706-x) Saravanos, A., & Curinga, M. X. (2023). Simulating the software development lifecycle: The Waterfall model. *Applied System Innovation*, *6*(6), Article 108. [https://doi.org/10.3390/asi6060108](https://doi.org/10.3390/asi6060108) Sarno, R., Sabilla, S. I., Malikhah, Purbawa, D. P., & Ardani, M. S. H. (2023). *Machine learning dan deep learning: Konsep dan pemrograman Python*. ANDI. Sharfina, Z., & Santoso, H. B. (2016). *An Indonesian adaptation of the System* *Usability Scale (SUS)*. 145–148. [https://doi.org/10.1109/ICACSIS.2016.7872776](https://doi.org/10.1109/ICACSIS.2016.7872776) Singh, R. B., & Zhuang, H. (2022). Measurements, analysis, classification, and detection of gunshot and gunshot-like sounds. *Sensors*, *22*(23), Article 9170. [https://doi.org/10.3390/s22239170](https://doi.org/10.3390/s22239170) Suwaid, A. R. (2018). *Panduan ilmu tajwid bergambar* (U. Mujtahid, Trans.). Zamzam. Tao, H., Shan, S., Hu, Z., Zhu, C., & Ge, H. (2023). Strong generalized speech emotion recognition based on effective data augmentation. *Entropy*, *25*(1), Article 68. [https://doi.org/10.3390/e25010068](https://doi.org/10.3390/e25010068) Taye, M. M. (2023). Theoretical understanding of convolutional neural network: Concepts, architectures, applications, future directions. *Computation*, *11*(3), Article 52. [https://doi.org/10.3390/computation11030052](https://doi.org/10.3390/computation11030052)

Ubaidi, & Dewi, N. P. (2020). Penerapan Hidden Markov Model (HMM) dan Mel- Frequency Cepstral Coefficients (MFCC) pada e-learning bahasa Madura untuk anak usia dini. *Jurnal Teknologi Informasi Dan Ilmu Komputer*, *7*(6), 1111–1120. [https://doi.org/10.25126/jtiik.202072477](https://doi.org/10.25126/jtiik.202072477) Widyantara, I. M. O., Wiharta, D. M., & Widiadnyana, P. (2022). Implementasi aplikasi mobile augmented reality untuk pengenalan materi bangun ruang. *Jurnal Teknologi Informasi Dan Ilmu Komputer*, *9*(2), 313–322. [https://doi.org/10.25126/jtiik.202295032](https://doi.org/10.25126/jtiik.202295032) Yas, Q. M., ALazzawi, A., & Rahmatullah, B. (2023). A comprehensive review of software development life cycle methodologies: Pros, cons, and future directions. *Iraqi Journal for Computer Science and Mathematics*, *4*(4), 173–

190. [https://doi.org/10.52866/ijcsm.2023.04.04.014](https://doi.org/10.52866/ijcsm.2023.04.04.014)
Zaman, K., Sah, M., Direkoglu, C., & Unoki, M. (2023). A survey of audio classification using deep learning. *IEEE Access*, *11*, 106620–106649. [https://doi.org/10.1109/ACCESS.2023.3318015](https://doi.org/10.1109/ACCESS.2023.3318015)

# LAMPIRAN

Lampiran 1. Instrumen *Black-Box Testing* (*Alpha Testing*)

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-01|Registras i akun penggun a baru|Belum memiliki akun; berada di halaman /register|Isi nama, email baru, dan kata sandi (≥ 8 karakter), lalu klik “Daftar Sekarang”|Sistem membuat akun baru dan mengarahkan pengguna ke halaman login/dasbor||
|K-02|Login dengan kredensia l valid|Belum login; akun sudah terdaftar|Masukkan email & kata sandi benar, klik “Masuk ke Akun”|Sistem mengizinkan akses dan mengarahkan ke Dasbor Pengguna||
|K-03|Login dengan kata sandi salah|Belum login; akun sudah terdaftar|Masukkan email benar & kata sandi salah, klik “Masuk ke Akun”|Sistem menolak akses dan menampilkan pesan kesalahan||
|K-04|Login dengan email tidak terdaftar|Belum login; email belum terdaftar|Masukkan email tidak terdaftar & kata sandi bebas, klik “Masuk ke Akun”|Sistem menolak akses dengan pesan kesalahan yang seragam||
|K-05|Login via SSO Google|Belum login; memiliki akun Google aktif|Klik tombol “Google” dan pilih akun Google|Sistem mengautentik asi akun Google dan masuk ke Dasbor||
|K-06|Login via SSO GitHub|Belum login; memiliki akun GitHub aktif|Klik tombol “GitHub” dan berikan otorisasi|Sistem mengautentik asi akun GitHub dan masuk ke Dasbor||

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-07|Akses halaman terprotek si tanpa login|Belum login (pengunjung anonim)|Akses langsung URL /dashboard pada browser|Sistem memblokir akses dan mengalihkan ke halaman login||
|K-08|Perminta an lupa kata sandi ( Reset Passwor d )|Di halaman Lupa Password; akun lokal terdaftar|Masukkan email terdaftar, klik “Kirim Link Pemulihan”|Sistem menampilkan konfirmasi dan mengirim tautan reset ke email||
|K-09|Pemutara n audio contoh Ustadz|Di ruang latihan (/dashboard/prac tice); huruf dipilih|Klik tombol “Dengarkan Contoh Ustadz”|Sistem memutar audio referensi pelafalan huruf terpilih||
|K-10|Perekam an suara pelafalan huruf|Di ruang latihan; izin mikrofon aktif|Pilih huruf, klik mikrofon, lafalkan huruf (1–5 detik), klik selesai|Rekaman berhenti dan langsung memicu proses evaluasi AI||
|K-11|Perekam an suara terlalu singkat|Di ruang latihan; izin mikrofon aktif|Klik mikrofon lalu langsung klik selesai (< 1,0 detik)|Sistem menolak audio dan menampilkan peringatan durasi minimal||
|K-12|Penolaka n izin akses mikrofon|Di ruang latihan; izin mikrofon diblokir browser|Klik tombol mikrofon|Sistem mendeteksi blokir mikrofon dan menampilkan pesan instruktif||
|K-13|Evaluasi pelafalan makhraj tepat|Rekaman valid (1–5 detik) dengan pelafalan tepat|Melafalkan huruf target dengan benar|Hasil evaluasi menampilkan skor tinggi (≥||

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|||||(Skor Tinggi)|80%) dan umpan balik positif|
|K-14|Evaluasi pelafalan makhraj kurang tepat (Skor Sedang/ Rendah)|Rekaman valid (1–5 detik) dengan pelafalan kurang tepat|Melafalkan huruf secara keliru atau kurang jelas|Hasil evaluasi menampilkan skor < 80% beserta saran perbaikan||
|K-15|Pengirim an laporan evaluasi & persetuju an privasi audio|Hasil evaluasi telah tampil di ruang latihan|Centang persetujuan donasi dataset audio, klik “Laporkan kesalahan prediksi”, isi alasan, klik kirim|Sistem menyimpan laporan evaluasi beserta catatan pengguna||
|K-16|Pembaru an riwayat latihan & detail status laporan|Minimal 1 latihan dan laporan telah dilakukan|Buka halaman Riwayat (/dashboard /history) lalu klik lencana status laporan|Tabel menampilkan riwayat terbaru dan pop-up detail laporan/verifi kasi||
|K-17|Pembaru an metrik statistik dasbor penggun a|Baru menyelesaikan minimal 1 latihan|Buka halaman Dasbor (/dashboard )|Indikator statistik dan grafik mingguan diperbarui otomatis||
|K-18|Pembaru an profil & foto avatar penggun a|Login sebagai pengguna; berada di /dashboard/profi le|Ubah nama/bio atau unggah foto profil baru (.jpg/.png), klik|Sistem memperbarui data profil dan menyimpan foto ke Cloudinary||

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
||||||“Simpan Perubahan”|
|K-19|Pengelol aan huruf & audio referensi oleh Admin|Login sebagai Admin; berada di /admin/letters|Pilih huruf, perbarui data atau unggah audio referensi Ustadz baru, klik simpan|Sistem memperbarui metadata huruf dan tautan audio referensi||
|K-20|Pengelol aan daftar & peran penggun a oleh Admin|Login sebagai Admin; berada di /admin/users|Ubah peran ( role ) salah satu pengguna pada tabel daftar pengguna|Sistem memperbarui hak akses peran pengguna di basis data||
|K-21|Pemutara n audio rekaman penggun a oleh Admin|Login sebagai Admin di /admin/feedback s atau /admin/dataset|Klik tombol Play pada salah satu baris data rekaman|Sistem memutar audio rekaman milik pengguna||
|K-22|Validasi laporan keluhan penggun a oleh Admin|Login sebagai Admin di halaman /admin/feedback s|Klik “Validasi Laporan”, pilih label sebenarnya, status kebenaran, & catatan, klik “Simpan ke Pool”|Data tersimpan ke Dataset Pool dan status laporan berubah menjadi tervalidasi||
|K-23|Akses panel Dataset Pool oleh Admin|Login sebagai Administrator|Buka halaman /admin/data set|Halaman Dataset Pool tampil beserta ringkasan statistik kurasi data||

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-24|Ekspor dataset terverifik asi (CSV/JS ON)|Terdapat data tervalidasi di /admin/dataset|Klik tombol “Ekspor CSV” atau “JSON”|Berkas metadata dataset terunduh ke perangkat lokal||
|K-25|Pembatas an akses halaman Admin bagi penggun a biasa|Login sebagai pengguna reguler (user)|Akses langsung URL /admin atau /admin/data set|Sistem menolak akses dan mengalihkan paksa ke dasbor pengguna||

Lampiran 2. Instrumen *System Usability Scale*

|No|Pernyataan|STS|TS|N|S|SS|
|---|---|---|---|---|---|---|
|1.|Saya berpikir akan menggunakan sistem Tarteel Space lagi||||||
|2.|Saya merasa sistem Tarteel Space rumit untuk digunakan||||||
|3.|Saya merasa sistem Tarteel Space mudah untuk digunakan||||||
|4.|Saya membutuhkan bantuan dari orang lain atau teknisi dalam menggunakan sistem Tarteel Space||||||
|5.|Saya merasa fitur-fitur di sistem Tarteel Space berjalan dengan semestinya||||||
|6.|Saya merasa ada banyak hal yang tidak konsisten (tidak serasi) pada sistem Tarteel Space||||||
|7.|Saya merasa orang lain akan memahami cara menggunakan sistem Tarteel Space dengan cepat||||||
|8.|Saya merasa sistem Tarteel Space membingungkan||||||
|9.|Saya merasa tidak ada hambatan dalam menggunakan sistem Tarteel Space||||||
|10.|Saya perlu membiasakan diri terlebih dahulu sebelum menggunakan sistem Tarteel Space||||||

Lampiran 3. Lembar Validasi Instrumen

Lampiran 4. Kinerja per Kelas Skenario A dan Skenario B (%)

|No|Kelas|P A|R A|F1 A|P B|R B|F1 B|ΔF1|
|---|---|---|---|---|---|---|---|---|
|1|ain_dommah|72,22|81,25|76,47|77,78|87,50|82,35|+5,88|
|2|ain_fathah|92,86|81,25|86,67|88,89|100,00|94,12|+7,45|
|3|ain_kasroh|92,31|75,00|82,76|100,00|75,00|85,71|+2,96|
|4|alif_dommah|100,00|62,50|76,92|100,00|75,00|85,71|+8,79|
|5|alif_fathah|87,50|93,33|90,32|93,33|93,33|93,33|+3,01|
|6|alif_kasroh|81,25|81,25|81,25|88,89|100,00|94,12|+12,87|
|7|ba_dommah|83,33|93,75|88,24|72,73|50,00|59,26|-28,98|
|8|ba_fathah|80,00|75,00|77,42|94,12|100,00|96,97|+19,55|
|9|ba_kasroh|100,00|75,00|85,71|92,31|75,00|82,76|-2,96|
|10|dad_dommah|64,71|68,75|66,67|50,00|87,50|63,64|-3,03|
|11|dad_fathah|72,22|81,25|76,47|76,19|100,00|86,49|+10,02|
|12|dad_kasroh|53,33|50,00|51,61|52,94|56,25|54,55|+2,93|
|13|dal_dommah|86,67|81,25|83,87|71,43|62,50|66,67|-17,20|
|14|dal_fathah|84,62|68,75|75,86|93,33|87,50|90,32|+14,46|
|15|dal_kasroh|88,89|50,00|64,00|78,57|68,75|73,33|+9,33|
|16|dzal_dommah|52,63|62,50|57,14|55,56|31,25|40,00|-17,14|
|17|dzal_fathah|73,68|87,50|80,00|92,86|81,25|86,67|+6,67|
|18|dzal_kasroh|63,64|87,50|73,68|63,16|75,00|68,57|-5,11|
|19|fa_dommah|94,12|100,00|96,97|94,12|100,00|96,97|0,00|
|20|fa_fathah|100,00|87,50|93,33|100,00|81,25|89,66|-3,68|
|21|fa_kasroh|72,22|81,25|76,47|83,33|93,75|88,24|+11,76|
|22|ghaiin_dommah|50,00|68,75|57,89|71,43|62,50|66,67|+8,77|
|23|ghaiin_fathah|88,24|93,75|90,91|93,33|87,50|90,32|-0,59|
|24|ghaiin_kasroh|73,33|68,75|70,97|68,42|81,25|74,29|+3,32|
|25|Ha_dommah|100,00|75,00|85,71|86,67|81,25|83,87|-1,84|
|26|Ha_fathah|83,33|93,75|88,24|100,00|100,00|100,00|+11,76|
|27|Ha_kasroh|100,00|81,25|89,66|93,75|93,75|93,75|+4,09|
|28|hah_dommah|100,00|68,75|81,48|80,00|75,00|77,42|-4,06|
|29|hah_fathah|94,12|100,00|96,97|100,00|100,00|100,00|+3,03|
|30|hah_kasroh|93,75|93,75|93,75|100,00|100,00|100,00|+6,25|
|31|jim_dommah|100,00|87,50|93,33|87,50|87,50|87,50|-5,83|
|32|jim_fathah|100,00|93,75|96,77|100,00|100,00|100,00|+3,23|
|33|jim_kasroh|66,67|87,50|75,68|100,00|100,00|100,00|+24,32|
|34|kaf_dommah|75,00|93,75|83,33|61,54|100,00|76,19|-7,14|
|35|kaf_fathah|88,24|93,75|90,91|100,00|87,50|93,33|+2,42|
|36|kaf_kasroh|94,12|100,00|96,97|88,24|93,75|90,91|-6,06|
|37|kha_dommah|82,35|87,50|84,85|100,00|87,50|93,33|+8,48|
|38|kha_fathah|100,00|100,00|100,00|100,00|100,00|100,00|0,00|
|39|kha_kasroh|93,33|87,50|90,32|93,33|87,50|90,32|0,00|
|40|lam_dommah|88,89|100,00|94,12|83,33|93,75|88,24|-5,88|
|41|lam_fathah|100,00|93,75|96,77|100,00|100,00|100,00|+3,23|
|42|lam_kasroh|83,33|93,75|88,24|80,00|75,00|77,42|-10,82|

|43|mim_dommah|100,00|87,50|93,33|94,12|100,00|96,97|+3,64|
|---|---|---|---|---|---|---|---|---|
|44|mim_fathah|92,86|81,25|86,67|100,00|93,75|96,77|+10,11|
|45|mim_kasroh|70,59|75,00|72,73|91,67|68,75|78,57|+5,84|
|46|nun_dommah|100,00|81,25|89,66|100,00|87,50|93,33|+3,68|
|47|nun_fathah|76,19|100,00|86,49|84,21|100,00|91,43|+4,94|
|48|nun_kasroh|61,11|68,75|64,71|87,50|87,50|87,50|+22,79|
|49|qaf_dommah|72,22|81,25|76,47|82,35|87,50|84,85|+8,38|
|50|qaf_fathah|93,75|93,75|93,75|83,33|93,75|88,24|-5,51|
|51|qaf_kasroh|78,95|93,75|85,71|65,22|93,75|76,92|-8,79|
|52|ra_dommah|100,00|100,00|100,00|100,00|100,00|100,00|0,00|
|53|ra_fathah|100,00|100,00|100,00|100,00|100,00|100,00|0,00|
|54|ra_kasroh|100,00|87,50|93,33|100,00|93,75|96,77|+3,44|
|55|sad_dommah|81,25|81,25|81,25|77,78|87,50|82,35|+1,10|
|56|sad_fathah|100,00|100,00|100,00|88,24|93,75|90,91|-9,09|
|57|sad_kasroh|100,00|75,00|85,71|86,67|81,25|83,87|-1,84|
|58|shin_dommah|93,75|93,75|93,75|93,33|87,50|90,32|-3,43|
|59|shin_fathah|100,00|100,00|100,00|100,00|100,00|100,00|0,00|
|60|shin_kasroh|94,12|100,00|96,97|100,00|87,50|93,33|-3,64|
|61|sin_dommah|81,25|81,25|81,25|68,42|81,25|74,29|-6,96|
|62|sin_fathah|100,00|81,25|89,66|87,50|87,50|87,50|-2,16|
|63|sin_kasroh|76,19|100,00|86,49|73,68|87,50|80,00|-6,49|
|64|ta_dommah|64,00|100,00|78,05|60,00|93,75|73,17|-4,88|
|65|ta_fathah|78,95|93,75|85,71|76,19|100,00|86,49|+0,77|
|66|ta_kasroh|82,35|87,50|84,85|93,33|87,50|90,32|+5,47|
|67|tah_dommah|85,71|75,00|80,00|81,25|81,25|81,25|+1,25|
|68|tah_fathah|100,00|87,50|93,33|92,31|75,00|82,76|-10,57|
|69|tah_kasroh|84,62|68,75|75,86|71,43|62,50|66,67|-9,20|
|70|tsa_dommah|100,00|75,00|85,71|100,00|56,25|72,00|-13,71|
|71|tsa_fathah|78,95|93,75|85,71|73,33|68,75|70,97|-14,75|
|72|tsa_kasroh|83,33|62,50|71,43|83,33|62,50|71,43|0,00|
|73|waw_dommah|78,57|68,75|73,33|86,67|81,25|83,87|+10,54|
|74|waw_fathah|100,00|87,50|93,33|100,00|87,50|93,33|0,00|
|75|waw_kasroh|88,89|100,00|94,12|94,12|100,00|96,97|+2,85|
|76|ya_dommah|100,00|87,50|93,33|100,00|100,00|100,00|+6,67|
|77|ya_fathah|100,00|100,00|100,00|94,12|100,00|96,97|-3,03|
|78|ya_kasroh|87,50|87,50|87,50|100,00|100,00|100,00|+12,50|
|79|zah_dommah|50,00|37,50|42,86|58,33|43,75|50,00|+7,14|
|80|zah_fathah|71,43|62,50|66,67|100,00|62,50|76,92|+10,26|
|81|zah_kasroh|42,86|37,50|40,00|50,00|37,50|42,86|+2,86|
|82|zay_dommah|76,19|100,00|86,49|77,78|87,50|82,35|-4,13|
|83|zay_fathah|100,00|100,00|100,00|100,00|100,00|100,00|0,00|
|84|zay_kasroh|83,33|93,75|88,24|84,21|100,00|91,43|+3,19|

Lampiran 5. Dua Puluh Pasangan Kesalahan Klasifikasi Terbanyak

|No|Skenario A: Aktual → Prediksi|Jumlah|Skenario B: Aktual → Prediksi|Jumlah|
|---|---|---|---|---|
|1|zah_kasroh → dzal_kasroh|7 (43,8%)|zah_kasroh → dzal_kasroh|7 (43,8%)|
|2|dzal_dommah → zah_dommah|6 (37,5%)|dzal_dommah → zah_dommah|5 (31,2%)|
|3|zah_dommah → dzal_dommah|6 (37,5%)|ba_kasroh → dad_kasroh|4 (25,0%)|
|4|nun_kasroh → mim_kasroh|5 (31,2%)|dal_dommah → dad_dommah|4 (25,0%)|
|5|waw_dommah → ghaiin_dommah|5 (31,2%)|zah_dommah → dzal_dommah|4 (25,0%)|
|6|Ha_dommah → ghaiin_dommah|4 (25,0%)|tsa_dommah → sin_dommah|4 (25,0%)|
|7|zah_fathah → dad_fathah|4 (25,0%)|tah_kasroh → qaf_kasroh|4 (25,0%)|
|8|tsa_kasroh → fa_kasroh|4 (25,0%)|zah_fathah → dad_fathah|4 (25,0%)|
|9|mim_kasroh → nun_kasroh|4 (25,0%)|dad_kasroh → zah_kasroh|4 (25,0%)|
|10|tah_dommah → ta_dommah|4 (25,0%)|ba_dommah → dad_dommah|3 (18,8%)|
|11|dal_kasroh → dad_kasroh|4 (25,0%)|ghaiin_dommah → hah_dommah|3 (18,8%)|
|12|dal_fathah → dzal_fathah|4 (25,0%)|dal_kasroh → dad_kasroh|3 (18,8%)|
|13|dad_kasroh → jim_kasroh|4 (25,0%)|tah_dommah → ta_dommah|3 (18,8%)|
|14|sad_kasroh → sin_kasroh|3 (18,8%)|waw_dommah → ghaiin_dommah|3 (18,8%)|
|15|dad_dommah → dzal_dommah|3 (18,8%)|tsa_fathah → ta_fathah|3 (18,8%)|
|16|dad_fathah → zah_fathah|3 (18,8%)|zah_dommah → dad_dommah|3 (18,8%)|
|17|ba_kasroh → dad_kasroh|3 (18,8%)|dzal_kasroh → zah_kasroh|2 (12,5%)|
|18|dal_kasroh → jim_kasroh|3 (18,8%)|alif_dommah → kaf_dommah|2 (12,5%)|
|19|sin_fathah → tsa_fathah|3 (18,8%)|dad_kasroh → dal_kasroh|2 (12,5%)|
|20|dad_kasroh → zah_kasroh|3 (18,8%)|dal_dommah → ta_dommah|2 (12,5%)|

|Lampiran 6.|Activity Diagram Login ke Sistem||
|---|---|---|
||162||

|Lampiran 7.|Activity Diagram Registrasi Akun||
|---|---|---|
||163||

|Lampiran 8.|Activity Diagram Reset Password||
|---|---|---|
||164||

|Lampiran 9.|Activity Diagram Logout dari Sistem||
|---|---|---|
||165||

Lampiran 10. *Activity Diagram* Melihat *Dashboard* Statistik

Lampiran 11. *Activity Diagram* Melihat Riwayat Latihan

## Lampiran 12. Activity Diagram Mengelola Profil

Lampiran 13. *Activity Diagram* Melihat *Dashboard* Admin

|Lampiran 14.|Activity Diagram Mengelola Data Pengguna||
|---|---|---|
||170||

|Lampiran 15.|Activity Diagram Mengelola Data Huruf Hijaiyah||
|---|---|---|
||171||

|Lampiran 16.|Activity Diagram Memverifikasi Laporan Feedback||
|---|---|---|
||172||

Lampiran 17. *Activity Diagram* Mengelola *Dataset Pool*

## Lampiran 18. Rancangan Antarmuka Landing Page

|Lampiran 19. Rancangan Antarmuka|Login|
|---|---|
|Lampiran 20. Rancangan Antarmuka|Registrasi|
||175|

||Lampiran 21. Rancangan Antarmuka Lupa Password|
|---|---|
|Lampiran 22. Rancangan Antarmuka|Reset Password|
||176|

|Lampiran 23. Rancangan Antarmuka|Dashboard Pengguna|
|---|---|
||Lampiran 24. Rancangan Antarmuka Riwayat Latihan|
||177|

||Lampiran 25. Rancangan Antarmuka Kelola Profil|
|---|---|
|Lampiran 26. Rancangan Antarmuka|Dashboard Admin|
||178|

## Lampiran 27. Rancangan Antarmuka Data Pengguna

Lampiran 28. Rancangan Antarmuka Data Huruf Hijaiyah

||Lampiran 29. Rancangan Antarmuka Laporan Feedback|
|---|---|
|Lampiran 30. Rancangan Antarmuka|Dataset Pool|
||180|

|Lampiran 31. Tampilan Antarmuka|Landing Page|
|---|---|
|Lampiran 32. Tampilan Antarmuka|Login|
||181|

||Lampiran 33. Tampilan Antarmuka Registrasi|
|---|---|
||Lampiran 34. Tampilan Antarmuka Lupa Password|
||182|

|Lampiran 35. Tampilan Antarmuka|Reset Password|
|---|---|
|Lampiran 36. Tampilan Antarmuka|Dashboard Pengguna|
||183|

## Lampiran 37. Tampilan Antarmuka Riwayat Latihan

## Lampiran 38. Tampilan Antarmuka Kelola Profil

|Lampiran 39. Tampilan Antarmuka|Dashboard Admin|
|---|---|
||Lampiran 40. Tampilan Antarmuka Data Pengguna|
||185|

||Lampiran 41. Tampilan Antarmuka Data Huruf Hijaiyah|
|---|---|
||Lampiran 42. Tampilan Antarmuka Laporan Feedback|
||186|

## Lampiran 43. Tampilan Antarmuka Dataset Pool

Lampiran 44. Hasil *Black-Box Testing* (*Alpha Testing*) pada Perangkat Laptop

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-01|Registrasi akun pengguna baru|Belum memiliki akun; berada di halaman /register|Isi nama, email baru, dan kata sandi (≥ 8 karakter), lalu klik “Daftar Sekarang”|Sistem membuat akun baru dan mengarahkan pengguna ke halaman login/dasbor|Sesuai|
|K-02|Login dengan kredensial valid|Belum login; akun sudah terdaftar|Masukkan email & kata sandi benar, klik “Masuk ke Akun”|Sistem mengizinkan akses dan mengarahkan ke Dasbor Pengguna|Sesuai|
|K-03|Login dengan kata sandi salah|Belum login; akun sudah terdaftar|Masukkan email benar & kata sandi salah, klik “Masuk ke Akun”|Sistem menolak akses dan menampilkan pesan kesalahan|Sesuai|
|K-04|Login dengan email tidak terdaftar|Belum login; email belum terdaftar|Masukkan email tidak terdaftar & kata sandi bebas, klik “Masuk ke Akun”|Sistem menolak akses dengan pesan kesalahan yang seragam|Sesuai|
|K-05|Login via SSO Google|Belum login; memiliki akun Google aktif|Klik tombol “Google” dan pilih akun Google|Sistem mengautentik asi akun Google dan masuk ke Dasbor|Sesuai|
|K-06|Login via SSO GitHub|Belum login; memiliki akun GitHub aktif|Klik tombol “GitHub” dan berikan otorisasi|Sistem mengautentik asi akun GitHub dan masuk ke Dasbor|Sesuai|
|K-07|Akses halaman terproteksi|Belum login (pengunjun g anonim)|Akses langsung URL /dashboard pada browser|Sistem memblokir akses dan mengalihkan|Sesuai|

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|||||tanpa login|ke halaman login|
|K-08|Permintaa n lupa kata sandi ( Reset Password )|Di halaman Lupa Password; akun lokal terdaftar|Masukkan email terdaftar, klik “Kirim Link Pemulihan”|Sistem menampilkan konfirmasi dan mengirim tautan reset ke email|Sesuai|
|K-09|Pemutaran audio contoh Ustadz|Di ruang latihan (/dashboard/ practice); huruf dipilih|Klik tombol “Dengarkan Contoh Ustadz”|Sistem memutar audio referensi pelafalan huruf terpilih|Sesuai|
|K-10|Perekama n suara pelafalan huruf|Di ruang latihan; izin mikrofon aktif|Pilih huruf, klik mikrofon, lafalkan huruf (1–5 detik), klik selesai|Rekaman berhenti dan langsung memicu proses evaluasi AI|Sesuai|
|K-11|Perekama n suara terlalu singkat|Di ruang latihan; izin mikrofon aktif|Klik mikrofon lalu langsung klik selesai (< 1,0 detik)|Sistem menolak audio dan menampilkan peringatan durasi minimal|Sesuai|
|K-12|Penolakan izin akses mikrofon|Di ruang latihan; izin mikrofon diblokir browser|Klik tombol mikrofon|Sistem mendeteksi blokir mikrofon dan menampilkan pesan instruktif|Sesuai|
|K-13|Evaluasi pelafalan makhraj tepat (Skor Tinggi)|Rekaman valid (1–5 detik) dengan pelafalan tepat|Melafalkan huruf target dengan benar|Hasil evaluasi menampilkan skor tinggi (≥ 80%) dan umpan balik positif|Sesuai|
|K-14|Evaluasi pelafalan makhraj|Rekaman valid (1–5 detik)|Melafalkan huruf secara|Hasil evaluasi menampilkan|Sesuai|

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|||kurang tepat (Skor Sedang/Re ndah)|dengan pelafalan kurang tepat|keliru atau kurang jelas|skor < 80% beserta saran perbaikan|
|K-15|Pengirima n laporan evaluasi & persetujua n privasi audio|Hasil evaluasi telah tampil di ruang latihan|Centang persetujuan donasi dataset audio, klik “Laporkan kesalahan prediksi”, isi alasan, klik kirim|Sistem menyimpan laporan evaluasi beserta catatan pengguna|Sesuai|
|K-16|Pembarua n riwayat latihan & detail status laporan|Minimal 1 latihan dan laporan telah dilakukan|Buka halaman Riwayat (/dashboard/hist ory) lalu klik lencana status laporan|Tabel menampilkan riwayat terbaru dan pop-up detail laporan/verifi kasi|Sesuai|
|K-17|Pembarua n metrik statistik dasbor pengguna|Baru menyelesaik an minimal 1 latihan|Buka halaman Dasbor (/dashboard)|Indikator statistik dan grafik mingguan diperbarui otomatis|Sesuai|
|K-18|Pembarua n profil & foto avatar pengguna|Login sebagai pengguna; berada di /dashboard/ profile|Ubah nama/bio atau unggah foto profil baru (.jpg/.png), klik “Simpan Perubahan”|Sistem memperbarui data profil dan menyimpan foto ke Cloudinary|Sesuai|
|K-19|Pengelolaa n huruf & audio referensi oleh Admin|Login sebagai Admin; berada di /admin/lette rs|Pilih huruf, perbarui data atau unggah audio referensi Ustadz baru, klik simpan|Sistem memperbarui metadata huruf dan tautan audio referensi|Sesuai|
|K-20|Pengelolaa n daftar & peran pengguna|Login sebagai Admin; berada di|Ubah peran ( role ) salah satu pengguna pada|Sistem memperbarui hak akses peran|Sesuai|

|Kode|Skenario Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|||oleh Admin|/admin/user s|tabel daftar pengguna|pengguna di basis data|
|K-21|Pemutaran audio rekaman pengguna oleh Admin|Login sebagai Admin di /admin/feed backs atau /admin/data set|Klik tombol Play pada salah satu baris data rekaman|Sistem memutar audio rekaman milik pengguna|Sesuai|
|K-22|Validasi laporan keluhan pengguna oleh Admin|Login sebagai Admin di halaman /admin/feed backs|Klik “Validasi Laporan”, pilih label sebenarnya, status kebenaran, & catatan, klik “Simpan ke Pool”|Data tersimpan ke Dataset Pool dan status laporan berubah menjadi tervalidasi|Sesuai|
|K-23|Akses panel Dataset Pool oleh Admin|Login sebagai Administrat or|Buka halaman /admin/dataset|Halaman Dataset Pool tampil beserta ringkasan statistik kurasi data|Sesuai|
|K-24|Ekspor dataset terverifika si (CSV/JSO N)|Terdapat data tervalidasi di /admin/data set|Klik tombol “Ekspor CSV” atau “JSON”|Berkas metadata dataset terunduh ke perangkat lokal|Sesuai|
|K-25|Pembatasa n akses halaman Admin bagi pengguna biasa|Login sebagai pengguna reguler (user)|Akses langsung URL /admin atau /admin/dataset|Sistem menolak akses dan mengalihkan paksa ke dasbor pengguna|Sesuai|

Lampiran 45. Hasil *Black-Box Testing* (*Alpha Testing*) pada Perangkat Mobile

|Kode|Skenari o Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-01|Registra si akun penggun a baru|Belum memiliki akun; berada di halaman /register|Isi nama, email baru, dan kata sandi (≥ 8 karakter), lalu klik “Daftar Sekarang”|Sistem membuat akun baru dan mengarahkan pengguna ke halaman login/dasbor|Sesuai|
|K-02|Login dengan kredensi al valid|Belum login; akun sudah terdaftar|Masukkan email & kata sandi benar, klik “Masuk ke Akun”|Sistem mengizinkan akses dan mengarahkan ke Dasbor Pengguna|Sesuai|
|K-03|Login dengan kata sandi salah|Belum login; akun sudah terdaftar|Masukkan email benar & kata sandi salah, klik “Masuk ke Akun”|Sistem menolak akses dan menampilkan pesan kesalahan|Sesuai|
|K-04|Login dengan email tidak terdaftar|Belum login; email belum terdaftar|Masukkan email tidak terdaftar & kata sandi bebas, klik “Masuk ke Akun”|Sistem menolak akses dengan pesan kesalahan yang seragam|Sesuai|
|K-05|Login via SSO Google|Belum login; memiliki akun Google aktif|Klik tombol “Google” dan pilih akun Google|Sistem mengautentika si akun Google dan masuk ke Dasbor|Sesuai|
|K-06|Login via SSO GitHub|Belum login; memiliki akun GitHub aktif|Klik tombol “GitHub” dan berikan otorisasi|Sistem mengautentika si akun GitHub dan masuk ke Dasbor|Sesuai|
|K-07|Akses halaman terprotek si tanpa login|Belum login (pengunju ng anonim)|Akses langsung URL /dashboard pada browser|Sistem memblokir akses dan mengalihkan ke halaman login|Sesuai|

|Kode|Skenari o Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
|K-08|Perminta an lupa kata sandi ( Reset Passwor d )|Di halaman Lupa Password; akun lokal terdaftar|Masukkan email terdaftar, klik “Kirim Link Pemulihan”|Sistem menampilkan konfirmasi dan mengirim tautan reset ke email|Sesuai|
|K-09|Pemutar an audio contoh Ustadz|Di ruang latihan (/dashboar d/practice); huruf dipilih|Klik tombol “Dengarkan Contoh Ustadz”|Sistem memutar audio referensi pelafalan huruf terpilih|Sesuai|
|K-10|Perekam an suara pelafalan huruf|Di ruang latihan; izin mikrofon aktif|Pilih huruf, klik mikrofon, lafalkan huruf (1– 5 detik), klik selesai|Rekaman berhenti dan langsung memicu proses evaluasi AI|Sesuai|
|K-11|Perekam an suara terlalu singkat|Di ruang latihan; izin mikrofon aktif|Klik mikrofon lalu langsung klik selesai (< 1,0 detik)|Sistem menolak audio dan menampilkan peringatan durasi minimal|Sesuai|
|K-12|Penolaka n izin akses mikrofo n|Di ruang latihan; izin mikrofon diblokir browser|Klik tombol mikrofon|Sistem mendeteksi blokir mikrofon dan menampilkan pesan instruktif|Sesuai|
|K-13|Evaluasi pelafalan makhraj tepat (Skor Tinggi)|Rekaman valid (1–5 detik) dengan pelafalan tepat|Melafalkan huruf target dengan benar|Hasil evaluasi menampilkan skor tinggi (≥ 80%) dan umpan balik positif|Sesuai|
|K-14|Evaluasi pelafalan makhraj kurang tepat (Skor|Rekaman valid (1–5 detik) dengan pelafalan kurang tepat|Melafalkan huruf secara keliru atau kurang jelas|Hasil evaluasi menampilkan skor < 80% beserta saran perbaikan|Sesuai|

|Kode|Skenari o Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
||||||Sedang/ Rendah)|
|K-15|Pengirim an laporan evaluasi & persetuju an privasi audio|Hasil evaluasi telah tampil di ruang latihan|Centang persetujuan donasi dataset audio, klik “Laporkan kesalahan prediksi”, isi alasan, klik kirim|Sistem menyimpan laporan evaluasi beserta catatan pengguna|Sesuai|
|K-16|Pembaru an riwayat latihan & detail status laporan|Minimal 1 latihan dan laporan telah dilakukan|Buka halaman Riwayat (/dashboard/histor y) lalu klik lencana status laporan|Tabel menampilkan riwayat terbaru dan pop-up detail laporan/verifik asi|Sesuai|
|K-17|Pembaru an metrik statistik dasbor penggun a|Baru menyelesai kan minimal 1 latihan|Buka halaman Dasbor (/dashboard)|Indikator statistik dan grafik mingguan diperbarui otomatis|Sesuai|
|K-18|Pembaru an profil & foto avatar penggun a|Login sebagai pengguna; berada di /dashboard /profile|Ubah nama/bio atau unggah foto profil baru (.jpg/.png), klik “Simpan Perubahan”|Sistem memperbarui data profil dan menyimpan foto ke Cloudinary|Sesuai|
|K-19|Pengelol aan huruf & audio referensi oleh Admin|Login sebagai Admin; berada di /admin/lett ers|Pilih huruf, perbarui data atau unggah audio referensi Ustadz baru, klik simpan|Sistem memperbarui metadata huruf dan tautan audio referensi|Sesuai|
|K-20|Pengelol aan daftar & peran penggun|Login sebagai Admin; berada di /admin/use rs|Ubah peran ( role ) salah satu pengguna pada tabel daftar pengguna|Sistem memperbarui hak akses peran pengguna di basis data|Sesuai|

|Kode|Skenari o Uji|Kondisi Awal|Input|Output yang Diharapkan|Status|
|---|---|---|---|---|---|
||||||a oleh Admin|
|K-21|Pemutar an audio rekaman penggun a oleh Admin|Login sebagai Admin di /admin/fee dbacks atau /admin/dat aset|Klik tombol Play pada salah satu baris data rekaman|Sistem memutar audio rekaman milik pengguna|Sesuai|
|K-22|Validasi laporan keluhan penggun a oleh Admin|Login sebagai Admin di halaman /admin/fee dbacks|Klik “Validasi Laporan”, pilih label sebenarnya, status kebenaran, & catatan, klik “Simpan ke Pool”|Data tersimpan ke Dataset Pool dan status laporan berubah menjadi tervalidasi|Sesuai|
|K-23|Akses panel Dataset Pool oleh Admin|Login sebagai Administra tor|Buka halaman /admin/dataset|Halaman Dataset Pool tampil beserta ringkasan statistik kurasi data|Sesuai|
|K-24|Ekspor dataset terverifi kasi (CSV/JS ON)|Terdapat data tervalidasi di /admin/dat aset|Klik tombol “Ekspor CSV” atau “JSON”|Berkas metadata dataset terunduh ke perangkat lokal|Sesuai|
|K-25|Pembata san akses halaman Admin bagi penggun a biasa|Login sebagai pengguna reguler (user)|Akses langsung URL /admin atau /admin/dataset|Sistem menolak akses dan mengalihkan paksa ke dasbor pengguna|Sesuai|

Lampiran 46. Hasil Pengujian Waktu Respons pada Perangkat Laptop

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|11/6/2026 16:24|d43e5bf6- 7291-4bed- a4f8- ceecafcddad5|desktop|887.2|90.3|
|11/6/2026 16:25|f238634e- 9c01-4006- a9c7- aadca5af03c4|desktop|459.6|4.71|
|11/6/2026 16:25|ac58a53e- 0224-4572- aa8f- fa20f2717f74|desktop|185.7|4.6|
|11/6/2026 16:25|a3ffd1a8- 8ea5-4044- a060- 1b302c3c2543|desktop|167.1|4.64|
|11/6/2026 16:25|ce345d65- c733-4957- 9d61- 198e34be584f|desktop|245.6|4.6|
|11/6/2026 16:25|8d60aec6- 19d3-46d7- b214- 27cf3a71b251|desktop|234.9|4.61|
|11/6/2026 16:26|17222a7f- 9c9e-4b47- b2e7- 2c744d834ec9|desktop|213.8|4.59|
|11/6/2026 16:26|d805e6d0- e34c-4f75- 9f1e- 4a9608fec7ca|desktop|197|4.63|
|11/6/2026 16:28|dc372bcb- 77ff-4e78- af9f- 62e582d7f9d9|desktop|552.4|5.23|
|11/6/2026 16:28|3529961e- 53c7-4da8- 80ba- 1d1afef74fef|desktop|211.8|5.04|
|11/6/2026 16:28|1c98142a- 94b9-4cda-|desktop|185.2|4.76|

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|||||8f44- c354bc934258|
|11/6/2026 16:28|3e3a49e9- 351e-4bae- b83e- e52ef0ad65c4|desktop|221.7|4.58|
|11/6/2026 16:28|9afbcc6b- ba6f-4003- 8f85- 9435a04eb2dc|desktop|320.6|4.59|
|11/6/2026 16:28|ab9574f7- 981f-40dd- 9745- 7577297a55ab|desktop|204.6|4.63|
|11/6/2026 16:28|2c2b28a7- f3ff-4756- a479- 0219a5263e01|desktop|287.6|4.55|
|11/6/2026 16:28|210090a3- c3c2-4258- 98a3- 7f04d0de7e20|desktop|379.7|4.6|
|11/6/2026 16:28|d27ad3f0- 23e8-44a7- 8a10- 8086d05b3214|desktop|303.7|4.6|
|11/6/2026 16:29|62ab40d1- eb32-48b0- 8532- 6ef125708df3|desktop|592.9|4.55|
|11/6/2026 16:29|b26a2b4a- e66b-415c- 8b82- fcc84b49d33c|desktop|319.8|4.64|
|11/6/2026 16:29|f1973cfb- 1b0a-42f2- 9cb0- b65758cca300|desktop|282.3|4.55|
|11/6/2026 16:29|cc5d8ac7- 92c9-452f- 8c9b- b1a0f0ad36a3|desktop|274.6|4.58|
|11/6/2026 16:29|8d54d4cc- 06e1-4ca8-|desktop|195.8|4.6|

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|||||acbe- 7211cbcef26c|
|11/6/2026 16:29|c103d80b- 6801-42cb- bdbb- 8be49eb42183|desktop|183.4|4.67|
|11/6/2026 16:30|65ce15a4- 455f-4ce3- afc9- a44f0bf93875|desktop|497.7|4.66|
|11/6/2026 16:30|c09bc6ce- 5cd8-40c2- 8e47- 51ecfd9a6672|desktop|212|4.56|
|11/6/2026 16:30|773c0053- 2263-4a57- 9f41- 7aa3fe76abba|desktop|301|4.62|
|11/6/2026 16:30|cc969c9e- 23d0-415d- b941- 3f465b0a7122|desktop|281.4|4.56|
|11/6/2026 16:30|6e78c746- 9a03-4f53- abaa- 044fdd8d4df0|desktop|189.6|4.67|
|11/6/2026 16:30|d7af3d40- e195-4009- b63e- 6a55c0331ced|desktop|178.7|4.73|
|11/6/2026 16:30|ec540ffc- 86d9-4709- b756- a6a99ea23f8d|desktop|189.2|4.59|

Lampiran 47. Hasil Pengujian Waktu Respons pada Perangkat *Mobile*

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|11/6/2026 16:33|ceb49689- d9ad-4b0d- 8488- c156e5e0022f|mobile|614|4.58|
|11/6/2026 16:33|bdbb0b5e- 2aea-4d36- b1ec- 8837ae1c5f61|mobile|826|4.74|
|11/6/2026 16:33|4d82760b- ac2a-4710- 9d6e- 7243627a6828|mobile|618|4.35|
|11/6/2026 16:33|5058273e- 62a8-43cc- 9bfa- 3a416733aa08|mobile|751|4.77|
|11/6/2026 16:33|330b2e4a- 7785-4d9c- a2d2- c354bd067604|mobile|793|4.62|
|11/6/2026 16:34|4ced20c2- d381-4ae1- 96f1- 663588b1267c|mobile|573|6.89|
|11/6/2026 16:34|895b2952- 5066-4cff- a798- a14dc9697520|mobile|842|4.56|
|11/6/2026 16:34|4851f50d- 9c8b-40ab- ac22- 899a1d6dc533|mobile|562|4.61|
|11/6/2026 16:34|cbacca3a- 0880-477d- a747- a0dcc3a8d85c|mobile|580|4.66|
|11/6/2026 16:34|411ac546- 6e72-4227- bc25- 86766ffcc45c|mobile|856|4.56|
|11/6/2026 16:34|60d3e829- 3419-48a8-|mobile|835|4.79|

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|||||b4db- 673ae109ec0e|
|11/6/2026 16:34|f887ce91- 729f-4361- 8873- 8058923bc131|mobile|799|4.6|
|11/6/2026 16:34|6c30a558- 7074-4470- 9164- 200425a98592|mobile|549|4.67|
|11/6/2026 16:35|332ff99a- 3bcd-458e- b416- fea62d96591b|mobile|832|4.6|
|11/6/2026 16:35|4acd3335- c7f2-4fbf- 8628- 47270ffa3092|mobile|565|4.58|
|11/6/2026 16:35|8ed02d6e- 1ff4-4acf- aa21- 47e40b57d0af|mobile|847|4.66|
|11/6/2026 16:35|a1b47c35- d531-415f- 8a13- 3261d593f555|mobile|583|4.62|
|11/6/2026 16:35|6022177e- 56d2-4b59- 9dff- af47b5159844|mobile|814|4.63|
|11/6/2026 16:35|3ff2dc4c- 4e62-426e- b855- a8362eb2f3f7|mobile|572|4.64|
|11/6/2026 16:35|dbab411e- 9d6d-4772- 85d6- 4994f0ac0d9b|mobile|900|14.68|
|11/6/2026 16:36|a1e660a1- fe34-49f4- 8c0f- cf9edd6340e5|mobile|865|7.15|
|11/6/2026 16:36|dc49e6bf- a909-4bc8-|mobile|840|4.62|

|timestamp|evaluation_id|device_type|client_e2e_ms|inference_ms|
|---|---|---|---|---|
|||||b06e- 154d6c0bdd78|
|11/6/2026 16:36|033489b9- bba4-44d5- be41- a1603d841f32|mobile|603|4.58|
|11/6/2026 16:36|a211f211- 109c-4749- 985e- 0fa7a663b65c|mobile|849|4.61|
|11/6/2026 16:36|24aeadf0- 6d4e-4b51- bc55- 990d45cbad4b|mobile|824|4.7|
|11/6/2026 16:36|dc12cffb- 973a-4746- a00c- 5cb103e5b060|mobile|841|5.1|
|11/6/2026 16:37|bafa195e- 9272-4813- b029- 800534bf0618|mobile|556|4.67|
|11/6/2026 16:37|21067db4- edf4-4e54- 868c- 8c75493b26b0|mobile|602|4.65|
|11/6/2026 16:37|42deab98- 4444-416a- 945c- f4d4e9185cba|mobile|616|4.61|
|11/6/2026 16:37|f185c1a6- c906-4c00- b897- 607930b555d8|mobile|572|6.9|

Lampiran 48. Visualisasi *Confusion Matrix* Skenario A

Lampiran 49. Visualisasi Confusion Matrix Skenario B

## Lampiran 50. Surat Izin Penelitian

## Lampiran 51. SK Pembimbing TAS

## Lampiran 52. Dokumentasi Penelitian
