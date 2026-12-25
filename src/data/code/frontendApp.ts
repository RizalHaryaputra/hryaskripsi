import type { CodeWalkthroughBlock, DefenseQuestion } from '../../types/study'

export const frontendMeta = {
  id: 'kode-frontend',
  title: 'Bedah Kode Frontend (tarteel-space-frontend)',
  subtitle:
    'Arsitektur Nuxt 4 + Vue 3 + Pinia + Tailwind CSS, perekaman Web Audio API lintas iOS/Android, VAD sisi klien & encoder WAV 16-bit mono, telemetri performance.now(), serta autentikasi SSR Cookie.',
  keyStats: [
    { label: 'Framework Frontend', value: 'Nuxt 4 + Pinia', note: 'Vue 3.5, Tailwind CSS, SSR-ready route middleware' },
    { label: 'Encoder Audio Klien', value: 'WAV 16-bit Mono', note: 'Web Audio API + ScriptProcessor + silentGain (gain=0)' },
    { label: 'VAD Klien & Durasi', value: '1 - 5 detik', note: 'Tolak sinyal sunyi (peak < 0,06 / RMS < 0,008) sebelum upload' },
    { label: 'Usability Teruji', value: 'SUS 80,92 (A)', note: '30 responden santri & alumni; 28/30 di atas batas 68' }
  ]
}

export const frontendNuxtRationale = {
  definition:
    'Nuxt.js (Nuxt 4) adalah meta-framework modern di atas Vue 3 dengan server engine Nitro yang menyediakan file-based routing, Server-Side Rendering (SSR), auto-imports, route middleware bawaan, manajemen cookie SSR (useCookie), dan konfigurasi runtime (runtimeConfig) untuk membangun aplikasi web produksi yang cepat dan terstruktur.',
  reasons: [
    {
      title: '1. File-Based Routing, Layout, & Middleware Bawaan (vs Vue SPA Polos)',
      detail:
        'Struktur folder app/pages/, app/layouts/ (dashboard & admin), serta app/middleware/ (auth.ts & admin.ts) langsung memisahkan area publik, santri, dan administrator secara rapi tanpa harus merakit konfigurasi Vue Router dan layout manual.'
    },
    {
      title: '2. SSR-Safe Auth (useCookie) & Optimasi Nitro',
      detail:
        'Dengan SSR dan useCookie, status login santri maupun admin langsung dikenali di server saat halaman di-refresh tanpa kedipan redirect ke /login. Nitro juga otomatis mengompresi aset publik (compressPublicAssets) dan memasang header cache agar akses lewat HP tetap ringan.'
    },
    {
      title: '3. Nyaman untuk UI Interaktif Web Audio API & Canvas',
      detail:
        'Halaman practice.vue memadukan reaktivitas Vue 3 Composition API dengan Web Audio API, kanvas waveform real-time, VAD sisi klien, dan encoder WAV 16-bit mono, sambil berbagi state bersih lewat Pinia (stores/auth.ts) dan composable useApi.ts.'
    },
    {
      title: '4. Sintaks Rapi & Integrasi Cepat dengan Tailwind CSS',
      detail:
        'Pemisahan jelas antara <script>, <template>, dan <style> pada Vue/Nuxt serta runtimeConfig.public.apiBase untuk transisi lokal ke VPS mempercepat iterasi antarmuka responsif hingga meraih skor SUS 80,92 (Nilai A).'
    }
  ],
  comparison: {
    headers: ['Aspek', 'Nuxt.js (Dipilih)', 'Vue 3 + Vite (SPA)', 'Next.js (React)', 'SvelteKit / Blade'],
    rows: [
      [
        'Basis & Mode Render',
        'Meta-framework Vue 3 (SSR + SPA hibrida, Nitro)',
        'Vue 3 murni (Client-Side SPA saja)',
        'Meta-framework React (SSR / Server Components)',
        'Compiler JS (SvelteKit) / Template server PHP (Blade)'
      ],
      [
        'Routing & Proteksi Halaman',
        'File-based routing, layouts, & middleware bawaan (auth.ts, admin.ts)',
        'Harus setup vue-router, layout, & guard manual',
        'File-based App Router + middleware',
        'File-based (SvelteKit) / Routing backend PHP (Blade)'
      ],
      [
        'SSR & Cookie Auth',
        'useCookie SSR-safe (bebas kedipan redirect saat refresh)',
        'Client-side saja (localStorage), rawan kedipan loading/redirect',
        'Mendukung SSR + cookies (perlu pisah Client vs Server Component)',
        'SSR penuh (Blade kurang cocok untuk state klien kompleks)'
      ],
      [
        'Kurva Belajar & Keterbacaan',
        'SFC Vue (<template>/<script>/<style>) sangat rapi & intuitif',
        'Sangat ringan & simpel untuk proyek kecil tanpa SSR',
        'Ekosistem luas, tetapi aturan hooks & batas RSC lebih kompleks',
        'SvelteKit ekosistem lebih kecil; Blade sulit untuk UI audio real-time'
      ],
      [
        'Kecocokan untuk Tarteel Space',
        'Paling seimbang: multi-peran rapi, SSR cepat, & mulus menangani Web Audio API + Canvas',
        'Bisa dipakai, tetapi butuh konfigurasi manual tambahan untuk SSR, cookie auth, & kompresi aset',
        'Kuat, tetapi Nuxt/Vue lebih ringkas untuk pengembangan tunggal dan iterasi UI cepat',
        'Blade tidak ideal untuk interaksi audio/canvas real-time; SvelteKit kurang familiar'
      ]
    ]
  }
}

export const frontendFolderStructure = [
  { path: 'nuxt.config.ts', role: 'Konfigurasi runtimeConfig.public.apiBase, Nitro compressPublicAssets, header cache 1 tahun, dan skrip tema anti-FOUC.' },
  { path: 'app/pages/dashboard/practice.vue', role: 'Inti ruang latihan: pemutar contoh ustadz, perekam Web Audio API, kanvas waveform, VAD klien, WAV encoder, hasil & Top-3.' },
  { path: 'app/composables/useApi.ts', role: 'Satu-satunya jalur HTTP ke FastAPI: sisipkan JWT Bearer, deteksi FormData, dan tangani sesi 401 otomatis.' },
  { path: 'app/stores/auth.ts', role: 'Pinia store yang menyinkronkan token & peran ke useCookie (SSR-safe, 7 hari) serta localStorage cadangan.' },
  { path: 'app/middleware/auth.ts & admin.ts', role: 'Penjaga rute halaman santri (/dashboard/*) dan administrator (/admin/*), teruji pada skenario K-07 & K-25.' },
  { path: 'app/pages/admin/*.vue', role: 'Panel admin: statistik, kelola pengguna, kelola huruf & audio referensi, validasi laporan feedback, dan ekspor dataset pool.' },
  { path: 'app/layouts/dashboard.vue & admin.vue', role: 'Kerangka navigasi bersama untuk peran santri dan administrator.' }
]

export const frontendCodeBlocks: CodeWalkthroughBlock[] = [
  {
    id: 'fe-webaudio-ios',
    tab: 'audio',
    step: 'Bagian 1',
    title: 'Perekaman Web Audio API Lintas Perangkat (`silentGain` untuk iOS/Android)',
    sourceFile: 'app/pages/dashboard/practice.vue (Baris 288-360)',
    summary:
      'Perekaman mengaktifkan noiseSuppression, echoCancellation, dan autoGainControl, lalu menyambungkan aliran audio ke AnalyserNode (kanvas waveform) dan ScriptProcessorNode (tangkap PCM mentah) melalui GainNode bernilai 0 agar iOS Safari dan Android Chrome tetap memompa frame tanpa menimbulkan gema speaker.',
    language: 'typescript',
    code: `// Start session di background agar user-gesture activation di iOS/Android tidak hilang
if (!currentSessionId.value) {
  api.startSession()
    .then(session => { currentSessionId.value = session.session_id })
    .catch(e => console.error('Gagal memulai sesi', e))
}

const stream = await navigator.mediaDevices.getUserMedia({
  audio: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
    channelCount: 1
  }
})

const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext
audioContext = new AudioContextClass()
if (audioContext.state === 'suspended') {
  await audioContext.resume()
}

const source = audioContext.createMediaStreamSource(stream)
analyser = audioContext.createAnalyser()
analyser.fftSize = 1024

scriptProcessor = audioContext.createScriptProcessor(2048, 1, 1)
const silentGain = audioContext.createGain()
silentGain.gain.value = 0

scriptProcessor.onaudioprocess = (e: AudioProcessingEvent) => {
  if (!isRecording.value) return
  const copy = new Float32Array(e.inputBuffer.getChannelData(0))
  pcmChunks.push(copy)
  latestPcmFrame = copy
}

// Hubungkan ke destination via silentGain=0 agar iOS Safari tetap memompa frame
source.connect(analyser)
analyser.connect(scriptProcessor)
scriptProcessor.connect(silentGain)
silentGain.connect(audioContext.destination)`,
    highlights: [
      'Menjalankan api.startSession() tanpa await sebelum getUserMedia() mencegah pemblokiran izin mikrofon di iOS Safari yang ketat terhadap user-gesture.',
      'silentGain (gain = 0) adalah trik krusial Web Audio API: tanpa tersambung ke audioContext.destination, Safari/Chrome mobile menghentikan callback onaudioprocess.',
      'Kanvas waveform (drawVisualizer) juga memiliki fallback ke latestPcmFrame jika AnalyserNode menghasilkan data datar di sebagian peramban mobile.'
    ],
    defenseTip:
      'Jika penguji bertanya mengapa tidak langsung pakai MediaRecorder bawaan browser saja, jawab bahwa MediaRecorder menghasilkan codec berbeda antar-OS (WebM di Chrome, MP4/AAC di Safari). Menangkap PCM langsung lalu mengemasnya ke WAV 16-bit mono membuat input jauh lebih seragam, sementara MediaRecorder tetap disiapkan sebagai cadangan sekunder.'
  },
  {
    id: 'fe-vad-wav',
    tab: 'audio',
    step: 'Bagian 2',
    title: 'VAD Sisi Klien & Normalisasi Selektif Encoder WAV 16-bit Mono',
    sourceFile: 'app/pages/dashboard/practice.vue (Baris 76-128 & 246-278)',
    summary:
      'Begitu rekaman dihentikan, frontend memeriksa durasi (1 hingga 5 detik) dan melakukan VAD awal (tolak jika peak < 0,06 atau RMS < 0,008) sebelum mengirim apa pun ke server. Sinyal valid dinormalisasi secara selektif (0,08 <= peak < 0,85) dan dikodekan ke berkas WAV PCM 16-bit mono.',
    language: 'typescript',
    code: `if (duration > 5000) {
  showCustomAlert('Durasi rekaman terlalu lama. Maksimal 5 detik.', 'Rekaman Terlalu Lama')
  return
}
if (duration < 1000) {
  showCustomAlert('Durasi rekaman terlalu singkat.', 'Rekaman Terlalu Singkat')
  return
}

// VAD awal di sisi klien sebelum kirim ke server
const rms = totalSamples > 0 ? Math.sqrt(sumSq / totalSamples) : 0
if (maxPeak < 0.06 || rms < 0.008) {
  showCustomAlert('Suara pelafalan tidak terdeteksi...', 'Suara Tidak Terdeteksi')
  return
}

// Normalisasi selektif pada encodePcmToWavBlob():
// Jangan angkat volume jika peak < 0.08 (agar desis ruangan tidak teramplifikasi)
let gain = 1.0
if (peak >= 0.08 && peak < 0.85) {
  gain = 0.85 / peak
}

// Tulis 44-byte header RIFF/WAVE PCM 16-bit mono + sampel Int16
writeString(0, 'RIFF')
writeString(8, 'WAVE')
view.setUint16(20, 1, true)   // PCM
view.setUint16(22, 1, true)   // Mono
view.setUint32(24, sampleRate, true)
view.setUint16(34, 16, true)  // 16-bit
return new Blob([buffer], { type: 'audio/wav' })`,
    highlights: [
      'Validasi durasi 1-5 detik dan VAD di sisi klien langsung menghemat kuota jaringan seluler dan beban server jika pengguna tidak sengaja menekan tombol rekam.',
      'Normalisasi selektif (hanya saat 0,08 <= peak < 0,85) menghindari kesalahan umum yang malah membesarkan suara kipas atau keheningan.',
      'Skenario validasi durasi < 1 detik diuji secara langsung pada Alpha Testing kode K-11.'
    ]
  },
  {
    id: 'fe-telemetry-feedback',
    tab: 'ux',
    step: 'Bagian 3',
    title: 'Pengukuran Latency `performance.now()` & Persetujuan Privasi Donasi Audio',
    sourceFile: 'app/pages/dashboard/practice.vue (Baris 369-500)',
    summary:
      'Setiap pengiriman evaluasi diukur waktu end-to-end-nya menggunakan performance.now() lalu dikirim secara asinkron (fire-and-forget) ke /evaluate/metrics tanpa menunda tampilan skor. Fitur pelaporan kesalahan prediksi mewajibkan persetujuan privasi opt-in yang disimpan di localStorage.',
    language: 'typescript',
    code: `const processAudio = async (audioBlob: Blob) => {
  isProcessing.value = true
  const startTime = performance.now()

  try {
    const result = await api.evaluate(targetLetter.value.id, audioBlob, currentSessionId.value || undefined)
    evalId.value = result.id
    top3Predictions.value = result.top3_predictions || []
    evaluationResult.value.score = Math.round(result.accuracy_score)
    evaluationResult.value.feedback = result.feedback

    const e2eTimeMs = performance.now() - startTime
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

    // Kirim telemetri latensi asinkron tanpa memblokir UI
    api.recordMetric({
      evaluation_id: result.id,
      client_e2e_ms: Number(e2eTimeMs.toFixed(2)),
      device_type: isMobile ? 'mobile' : 'desktop'
    }).catch(() => {})
  } finally {
    isProcessing.value = false
    showResult.value = true
  }
}

// Pelaporan kesalahan prediksi wajib menyetujui donasi dataset (opt-in)
const sendFeedback = async () => {
  if (!evalId.value || !feedbackComment.value.trim() || !consentChecked.value) return
  localStorage.setItem('tarteel_dataset_consent', 'true')
  await api.submitFeedback(evalId.value, feedbackComment.value)
}`,
    highlights: [
      'performance.now() memberikan resolusi sub-milidetik yang menjadi sumber langsung data 60 percobaan di Tabel 38 (median 240,25 ms laptop & 772,00 ms ponsel).',
      'Panggilan api.recordMetric() dijalankan tanpa await (fire-and-forget) sehingga pencatatan benchmark tidak pernah memperlambat pengalaman pengguna.',
      'Mekanisme consentChecked pada sendFeedback() merealisasikan kebutuhan nonfungsional privasi (diuji pada Alpha Testing K-15).'
    ]
  },
  {
    id: 'fe-api-auth',
    tab: 'arch',
    step: 'Bagian 4',
    title: 'Composable `useApi.ts`, Auth Store SSR Cookie, & Middleware Penjaga Rute',
    sourceFile: 'app/composables/useApi.ts, stores/auth.ts, middleware/admin.ts',
    summary:
      'Seluruh komunikasi HTTP terpusat di useApi.ts yang menyisipkan JWT Bearer otomatis dan menangani kedaluwarsa sesi (401). Pinia useAuthStore menyimpan token di useCookie (7 hari) sekaligus localStorage agar SSR Nuxt tidak melakukan redirect palsu saat halaman di-refresh.',
    language: 'typescript',
    code: `// app/composables/useApi.ts
const request = async <T = any>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const headers: Record<string, string> = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers as Record<string, string> || {}),
  }
  if (authStore.token) headers['Authorization'] = \`Bearer \${authStore.token}\`

  const response = await fetch(\`\${BASE_URL}\${endpoint}\`, { ...options, headers })
  if (response.status === 401 && !endpoint.includes('/login')) {
    authStore.logout()
    router.push('/login')
    throw new Error('Sesi habis. Silakan login kembali.')
  }
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.detail || \`Error \${response.status}\`)
  }
  return response.status === 204 ? (null as T) : response.json()
}

// app/middleware/admin.ts
export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  if (!authStore.isLoggedIn) authStore.restoreAuth()
  if (!authStore.isLoggedIn) return navigateTo(\`/login?redirect=\${encodeURIComponent(to.fullPath)}\`)
  if (!authStore.isAdmin) return navigateTo('/dashboard')
})`,
    highlights: [
      'Pengecekan options.body instanceof FormData mencegah Content-Type: application/json menimpa boundary multipart/form-data saat mengunggah file audio WAV.',
      'Login memakai URLSearchParams (application/x-www-form-urlencoded) menyesuaikan standar OAuth2PasswordRequestForm milik FastAPI.',
      'Kombinasi useCookie + restoreAuth() pada middleware memastikan proteksi halaman terotentikasi (K-07) dan pembatasan halaman admin (K-25) bekerja mulus di SSR maupun CSR.'
    ]
  },
  {
    id: 'fe-nuxt-perf',
    tab: 'arch',
    step: 'Bagian 5',
    title: 'Optimasi Performa & Anti-FOUC di `nuxt.config.ts`',
    sourceFile: 'nuxt.config.ts',
    summary:
      'Konfigurasi Nuxt 4 mengatur runtimeConfig publik untuk URL API, kompresi aset statis Nitro, cache header 1 tahun immutable untuk bundle & font, serta inline script kecil di <head> agar tidak terjadi kedipan tema (FOUC) saat halaman pertama kali dimuat.',
    language: 'typescript',
    code: `export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000',
    },
  },
  nitro: {
    compressPublicAssets: true,
  },
  routeRules: {
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  },
})`,
    highlights: [
      'NUXT_PUBLIC_API_BASE diatur melalui Environment Variables di Coolify sehingga build frontend dapat berpindah mulus antara localhost dan subdomain produksi API.',
      'Cache immutable 1 tahun dan preload font mendukung pengalaman muat cepat yang berkontribusi pada skor usability SUS 80,92 (Nilai A).'
    ]
  }
]

export const frontendQuestions: DefenseQuestion[] = [
  {
    id: 'q-fe-7',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'Pemilihan Framework',
    difficulty: 'Dasar',
    question: 'Apa itu Nuxt.js, dan mengapa Anda memilih Nuxt.js dibanding Vue SPA polos (Vite), Next.js (React), atau template server seperti Laravel Blade untuk frontend Tarteel Space?',
    shortAnswer:
      'Nuxt.js adalah meta-framework di atas Vue 3 dengan server engine Nitro yang menyediakan file-based routing, SSR, middleware bawaan, dan useCookie SSR-safe. Nuxt dipilih karena langsung memberi struktur rapi untuk multi-peran (publik, santri, admin), mempercepat muat awal lintas perangkat lewat SSR + kompresi Nitro, sekaligus nyaman menangani interaksi real-time Web Audio API dan kanvas waveform.',
    talkingPoints: [
      'Vs Vue 3 + Vite SPA polos: pada SPA polos, routing, layout (dashboard vs admin), proteksi rute, dan optimasi aset harus dirakit manual serta tidak punya SSR. Dengan Nuxt, useCookie membuat sesi login langsung terbaca di server saat refresh tanpa kedipan redirect ke /login.',
      'Vs Next.js (React): keduanya sama-sama meta-framework kuat, tetapi sintaks Single File Component Vue/Nuxt (<script>, <template>, <style>) lebih ringkas dan tidak terbebani kompleksitas pemisahan React Server Component vs Client Component saat menangani banyak API browser (Web Audio API, Canvas).',
      'Vs Template Server (Laravel Blade / Jinja2): Tarteel Space membutuhkan antarmuka sangat interaktif di sisi klien (merekam audio, menggambar gelombang suara 60 fps, menghitung VAD & encoding WAV di browser, lalu menampilkan skor tanpa reload halaman), sehingga framework reaktif modern jauh lebih tepat.',
      'Fitur Nuxt yang benar-benar dipakai di kode: runtimeConfig.public.apiBase, Nitro compressPublicAssets, middleware/auth.ts & admin.ts, stores/auth.ts (Pinia + useCookie), dan composables/useApi.ts.'
    ],
    evidenceRef: 'nuxt.config.ts, app/middleware/*.ts, app/stores/auth.ts & Bab IV Subbab A.2.c.3',
    trapNote: 'Sama seperti pertanyaan FastAPI, jangan menjelekkan Next.js atau Vue polos. Tekankan kecocokan teknis fitur Nuxt yang benar-benar dipakai di kodemu (SSR cookie, route middleware, Nitro cache, dan kenyamanan integrasi Web Audio API).'
  },
  {
    id: 'q-fe-1',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'Web Audio API',
    difficulty: 'Kritis',
    question: 'Di kode practice.vue, kenapa Anda menghubungkan ScriptProcessorNode ke audioContext.destination lewat GainNode bernilai 0 (silentGain)?',
    shortAnswer:
      'Karena pada peramban mobile (terutama iOS Safari dan Android Chrome), Web Audio API tidak akan menjalankan callback onaudioprocess jika graf audio tidak terhubung sampai ke output destination. Memasang gain = 0 memastikan frame PCM tetap dipompa tanpa mengeluarkan suara gema ke speaker perangkat.',
    talkingPoints: [
      'Selain itu, audioContext.resume() dipanggil eksplisit karena kebijakan autoplay browser menahan AudioContext dalam status suspended.',
      'api.startSession() juga dijalankan secara asinkron tanpa await sebelum getUserMedia() agar izin mikrofon di iOS tidak kehilangan konteks klik pengguna.'
    ],
    evidenceRef: 'app/pages/dashboard/practice.vue (Baris 288-346)'
  },
  {
    id: 'q-fe-2',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'Audio Encoding & VAD',
    difficulty: 'Menengah',
    question: 'Kenapa frontend mengodekan audio sendiri ke WAV 16-bit mono dengan normalisasi selektif (0,08 <= peak < 0,85), bukan langsung mengirim output MediaRecorder?',
    shortAnswer:
      'Agar format audio dari seluruh perangkat (iOS Safari, Android Chrome, Windows, macOS) 100% seragam sebagai WAV PCM 16-bit mono, sekaligus memastikan suara pelan terangkat ke level optimal tanpa ikut memperkuat desis ruangan (peak < 0,08).',
    talkingPoints: [
      'MediaRecorder menghasilkan format yang berbeda-beda antar-browser (WebM di Chrome, MP4/AAC di Safari).',
      'Sebelum encoding pun, VAD klien sudah menolak rekaman sunyi (maxPeak < 0,06 atau rms < 0,008) dan durasi di luar 1-5 detik agar tidak membebani jaringan.'
    ],
    evidenceRef: 'app/pages/dashboard/practice.vue (Baris 76-128 & 246-278)'
  },
  {
    id: 'q-fe-3',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'Pengukuran Waktu Respons',
    difficulty: 'Menengah',
    question: 'Bagaimana Anda menjamin pencatatan waktu respons end-to-end di browser tidak ikut menambah waktu tunggu pengguna?',
    shortAnswer:
      'Pengukuran dilakukan dengan performance.now() tepat sebelum dan sesudah await api.evaluate(), lalu pengiriman angkanya ke /evaluate/metrics dijalankan secara fire-and-forget (asinkron tanpa await) sehingga hasil evaluasi langsung tampil di layar tanpa menunggu log selesai dicatat.',
    talkingPoints: [
      'Rentang waktu mencakup upload WAV, preprocessing + MFCC, inferensi TFLite, simpan ke MySQL, hingga JSON diterima klien.',
      'Jenis perangkat (mobile vs desktop) dideteksi otomatis dari navigator.userAgent lalu digabungkan di server dengan inference_ms berdasarkan evaluation_id yang sama.'
    ],
    evidenceRef: 'app/pages/dashboard/practice.vue (Baris 372-406)'
  },
  {
    id: 'q-fe-4',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'SSR & Autentikasi',
    difficulty: 'Menengah',
    question: 'Kenapa Auth Store di Pinia menyimpan token di useCookie sekaligus localStorage, tidak cukup localStorage saja?',
    shortAnswer:
      'Karena Nuxt berjalan dengan Server-Side Rendering (SSR): server tidak dapat membaca localStorage saat halaman di-refresh. Menyimpan token di useCookie membuat middleware auth.ts dan admin.ts langsung mengenali sesi di server tanpa kedipan redirect ke /login.',
    talkingPoints: [
      'Cookie diset 7 hari dengan sameSite: "lax" untuk keseimbangan keamanan dan kenyamanan OAuth callback.',
      'localStorage dipertahankan sebagai cadangan sisi klien jika pengguna login sebelum migrasi cookie.'
    ],
    evidenceRef: 'app/stores/auth.ts (Baris 41-125) & app/middleware/auth.ts'
  },
  {
    id: 'q-fe-5',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'UX & Usability (SUS)',
    difficulty: 'Dasar',
    question: 'Keputusan desain frontend apa saja yang menurut Anda paling berkontribusi terhadap skor SUS 80,92 (Nilai A)?',
    shortAnswer:
      'Alur ruang latihan 2 kolom yang fokus (kiri target huruf + audio contoh ustadz, kanan tombol rekam + waveform + kartu hasil), kode warna skor yang langsung terbaca (hijau >= 80%, kuning 60-79%, merah < 60%), tampilan diagram batang Top-3 kemiripan CNN, serta respons instan < 1 detik tanpa instalasi.',
    talkingPoints: [
      'Catatan disclaimer AI dan tautan koreksi prediksi memberi transparansi ketika mikrofon atau kebisingan memengaruhi prediksi.',
      'Tombol "Coba Lagi" dan "Lanjut Huruf Berikutnya" memangkas jumlah klik saat santri berlatih berulang.'
    ],
    evidenceRef: 'app/pages/dashboard/practice.vue (Baris 504-650) & Bab IV Subbab B.6'
  },
  {
    id: 'q-fe-6',
    chapterId: 'kode-frontend',
    chapterLabel: 'Kode Frontend',
    category: 'Keamanan & Integrasi API',
    difficulty: 'Dasar',
    question: 'Bagaimana frontend mencegah pengguna biasa membuka halaman /admin dan menangani token JWT yang sudah kedaluwarsa?',
    shortAnswer:
      'Halaman admin dilindungi middleware/admin.ts yang mengalihkan akun non-admin ke /dashboard (diuji pada K-25), sementara composable useApi.ts menangkap status HTTP 401 di satu tempat, memanggil authStore.logout(), dan mengarahkan pengguna kembali ke /login.',
    talkingPoints: [
      'Proteksi di frontend hanyalah lapisan UX; keamanan sesungguhnya tetap ditegakkan di backend melalui dependency get_current_admin() yang mengembalikan 403 Forbidden.'
    ],
    evidenceRef: 'app/middleware/admin.ts & app/composables/useApi.ts (Baris 40-48)'
  }
]
