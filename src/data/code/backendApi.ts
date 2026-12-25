import type { CodeWalkthroughBlock, DefenseQuestion } from '../../types/study'

export const backendMeta = {
  id: 'kode-backend',
  title: 'Bedah Kode Backend (tarteel-space-api)',
  subtitle:
    'Arsitektur FastAPI modular, pemuatan model LiteRT sekali saat startup (atomic swap), dekode audio lintas browser (PyAV), penyaring VAD 3 lapis, BackgroundTasks Cloudinary, dan deployment Docker.',
  keyStats: [
    { label: 'Framework & Runtime', value: 'FastAPI + LiteRT', note: 'Python 3.11-slim, Uvicorn ASGI + ai_edge_litert' },
    { label: 'Connection Pool MySQL', value: '5 Koneksi', note: 'tarteel_pool utf8mb4 + SET time_zone +07:00 (WIB)' },
    { label: 'Rate Limit Evaluasi', value: '30 / menit', note: 'SlowAPI per IP asli via --proxy-headers' },
    { label: 'Inferensi Server', value: '~4,6 ms', note: 'Model 0,90 MB di RAM; upload Cloudinary di background' }
  ]
}

export const backendFastApiRationale = {
  definition:
    'FastAPI adalah framework web Python modern berbasis standar ASGI (Asynchronous Server Gateway Interface, dijalankan di atas server Uvicorn) yang dibangun di atas Starlette dan Pydantic untuk membuat REST API berperforma tinggi, validasi data otomatis berbasis type hints, serta dokumentasi interaktif OpenAPI/Swagger (/docs) secara otomatis.',
  reasons: [
    {
      title: '1. Satu Ekosistem Python dengan Pipeline AI (vs Express.js / Laravel)',
      detail:
        'Seluruh pipeline audio dan inferensi (PyAV, soundfile, Librosa, NumPy, dan LiteRT) berjalan native di Python. Memakai FastAPI membuat backend dan inferensi model berada dalam satu proses tanpa perlu jembatan antarbahasa atau microservice terpisah yang menambah latensi jaringan.'
    },
    {
      title: '2. Asinkron (ASGI) & BackgroundTasks Bawaan (vs Flask WSGI)',
      detail:
        'Berbeda dengan Flask (yang secara default memakai WSGI sinkron seperti pada Muqsith et al., 2025), FastAPI berbasis ASGI mendukung async/await dan menyediakan BackgroundTasks bawaan. Fitur ini dipakai untuk memindahkan konversi WAV dan unggah Cloudinary ke belakang layar agar waktu respons tetap di bawah 1 detik.'
    },
    {
      title: '3. Ringan & Fokus REST API (vs Django)',
      detail:
        'Karena antarmuka web sudah dipisahkan memakai Nuxt (arsitektur decoupled frontend-backend), fitur monolitik Django seperti template engine dan admin bawaan tidak diperlukan. FastAPI lebih ramping dan cepat untuk melayani REST API + inferensi.'
    },
    {
      title: '4. Dependency Injection (Depends), Lifespan, & Validasi Pydantic',
      detail:
        'Dependency injection (get_db, get_current_user, get_current_admin) membuat 9 router tetap modular dan bersih, lifespan() memuat serta memanaskan model TFLite sekali saat startup, dan Pydantic memvalidasi struktur input/output secara otomatis.'
    }
  ],
  comparison: {
    headers: ['Aspek', 'FastAPI (Dipilih)', 'Flask (Muqsith et al.)', 'Django (+ DRF)', 'Starlette / Tornado'],
    rows: [
      [
        'Protokol & Konkurensi',
        'ASGI (async/await native via Uvicorn)',
        'WSGI (sinkron default; async terbatas)',
        'WSGI utama (monolitik; ASGI terbatas)',
        'ASGI / non-blocking I/O'
      ],
      [
        'Validasi Skema',
        'Otomatis via Pydantic + type hints Python',
        'Manual / butuh ekstensi (Marshmallow)',
        'Ada via DRF Serializer (lebih verbose)',
        'Manual (tidak ada skema bawaan)'
      ],
      [
        'Background Tasks',
        'Bawaan (BackgroundTasks untuk Cloudinary)',
        'Tidak bawaan (butuh Celery / thread manual)',
        'Tidak bawaan (butuh worker Celery/Redis)',
        'Ada di Starlette (dasar FastAPI); manual di Tornado'
      ],
      [
        'Dokumentasi API',
        'Otomatis OpenAPI / Swagger UI (/docs)',
        'Manual / ekstensi tambahan',
        'Butuh paket tambahan (drf-spectacular)',
        'Manual'
      ],
      [
        'Kecocokan untuk Tarteel Space',
        'Ramping, cepat, modular 9 router + lifespan & Depends, ideal untuk REST API + AI < 1 detik',
        'Cocok untuk prototipe kecil, tetapi kurang siap pakai untuk 9 modul + async upload',
        'Terlalu berat (template/admin/ORM bawaan tidak terpakai karena frontend memakai Nuxt)',
        'Terlalu low-level; butuh banyak kode boilerplate yang sudah disederhanakan FastAPI'
      ]
    ]
  }
}

export const backendFolderStructure = [
  { path: 'main.py', role: 'Titik masuk FastAPI: lifespan warm-up model, CORS, SessionMiddleware, SlowAPI handler, dan 9 router.' },
  { path: 'core/config.py & limiter.py', role: 'Membaca environment variable (.env), parameter MFCC, DB_CONFIG, dan instance limiter SlowAPI.' },
  { path: 'db/database.py', role: 'MySQLConnectionPool berukuran 5 koneksi dengan utf8mb4 dan zona waktu WIB.' },
  { path: 'api/deps.py', role: 'Dependency injection get_db(), validasi JWT get_current_user(), dan penjaga peran get_current_admin().' },
  { path: 'api/routers/*.py', role: '9 modul endpoint: auth, oauth, letters, evaluate, sessions, history, feedback, admin, profile.' },
  { path: 'services/ml_service.py', role: 'Dekode audio PyAV/soundfile/librosa, noise gate + VAD 3 lapis, MFCC, inferensi TFLite, dan warm-up.' },
  { path: 'services/cloudinary_service.py & email_service.py', role: 'Unggah audio/avatar ke Cloudinary dan kirim email reset password via SMTP Gmail.' },
  { path: 'model/', role: 'Menyimpan hijaiyah_model_full_aug.tflite, label_mapping.json, norm_mean_full_aug.npy, norm_std_full_aug.npy.' }
]

export const backendEndpoints = [
  { group: 'Autentikasi', method: 'POST', path: '/auth/register, /auth/login, /auth/forgot-password, /auth/reset-password', auth: 'Publik' },
  { group: 'OAuth SSO', method: 'GET', path: '/auth/login/{provider}, /auth/callback/{provider}', auth: 'Publik (Google/GitHub)' },
  { group: 'Huruf Hijaiyah', method: 'GET', path: '/letters/, /letters/{letter_id}', auth: 'User / Publik' },
  { group: 'Sesi Latihan', method: 'POST', path: '/sessions/start, /sessions/{session_id}/end', auth: 'JWT User' },
  { group: 'Evaluasi AI', method: 'POST', path: '/evaluate/{letter_id}', auth: 'JWT User (30/mnt)' },
  { group: 'Benchmark', method: 'POST / GET', path: '/evaluate/metrics, /evaluate/benchmark-log/download', auth: 'JWT User' },
  { group: 'Riwayat & Dasbor', method: 'GET', path: '/history/, /history/weekly, /history/dashboard', auth: 'JWT User' },
  { group: 'Umpan Balik & Profil', method: 'POST / GET / PUT / DELETE', path: '/feedback/, /profile/me, /profile/me/password, /profile/me/avatar', auth: 'JWT User' },
  { group: 'Admin Panel', method: 'GET / POST / PUT / PATCH / DELETE', path: '/admin/stats, /admin/users, /admin/letters, /admin/feedbacks, /admin/dataset-pool/*, /admin/model/upload', auth: 'JWT Admin (403 jika bukan)' }
]

export const backendCodeBlocks: CodeWalkthroughBlock[] = [
  {
    id: 'be-startup-warmup',
    tab: 'core',
    step: 'Bagian 1',
    title: 'Startup Lifespan, Warm-up Model, & Atomic Swap (`ml_state`)',
    sourceFile: 'main.py & services/ml_service.py',
    summary:
      'Model TFLite, pemetaan label, dan statistik Z-score dimuat ke memori sekali saat server menyala melalui context manager lifespan. Sebelum mengganti model aktif, server menjalankan inferensi dummy 440 Hz (warm-up) lalu melakukan atomic swap ke dictionary global ml_state.',
    language: 'python',
    code: `@asynccontextmanager
async def lifespan(app: FastAPI):
    log_dir = Path("logs")
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = log_dir / "benchmark_latency.csv"
    if not log_file.exists() or log_file.stat().st_size == 0:
        log_file.write_text("timestamp,evaluation_id,device_type,client_e2e_ms,inference_ms\\n", encoding="utf-8")

    reload_and_warmup_model(
        model_path=str(MODEL_PATH),
        mean_path=str(NORM_MEAN_PATH),
        std_path=str(NORM_STD_PATH),
        label_path=str(LABEL_MAP_PATH)
    )
    yield
    ml_state.clear()

def reload_and_warmup_model(model_path, mean_path, std_path, label_path):
    new_interpreter = Interpreter(model_path=str(model_path))
    new_interpreter.allocate_tensors()
    # ... muat label_mapping.json & norm_mean/std.npy ...

    # Warm-up dengan sinyal sinus 440 Hz sepanjang 1,2 detik
    t = np.linspace(0, DURATION, MAX_LEN, endpoint=False)
    dummy_audio = 0.5 * np.sin(2 * np.pi * 440 * t).astype(np.float32)
    # ... jalankan preprocess_and_extract_mfcc + new_interpreter.invoke() ...

    # Atomic swap ke ml_state global (zero downtime saat admin reload model)
    ml_state["interpreter"] = new_interpreter
    ml_state["idx2label"] = new_idx2label
    ml_state["label2idx"] = new_label2idx
    ml_state["norm_mean"] = new_norm_mean
    ml_state["norm_std"] = new_norm_std`,
    highlights: [
      'Memuat model di lifespan() mencegah pembacaan file .tflite berulang-ulang pada setiap request evaluasi.',
      'Warm-up di awal memaksa alokasi tensor LiteRT dan cache Librosa siap sebelum request pengguna pertama masuk.',
      'Pola atomic swap menjaga endpoint /evaluate/{letter_id} tetap melayani tanpa downtime ketika admin mengunggah model baru via /admin/model/upload.'
    ]
  },
  {
    id: 'be-db-auth',
    tab: 'core',
    step: 'Bagian 2',
    title: 'MySQL Connection Pooling (WIB + utf8mb4) & Penjaga JWT/Role',
    sourceFile: 'core/config.py, db/database.py, api/deps.py',
    summary:
      'Koneksi basis data dikelola menggunakan MySQLConnectionPool berukuran 5 koneksi dengan pengodean utf8mb4 untuk aksara Arab dan zona waktu +07:00 (WIB), sementara akses endpoint dilindungi dependency injection JWT dan validasi peran admin.',
    language: 'python',
    code: `DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "database": os.getenv("DB_DATABASE", "db_tarteel_space"),
    "charset": "utf8mb4",
    "init_command": "SET time_zone = '+07:00'",
}

db_pool = pooling.MySQLConnectionPool(
    pool_name="tarteel_pool",
    pool_size=5,
    **DB_CONFIG
)

def get_db():
    conn = get_db_connection()
    try:
        yield conn
    finally:
        conn.close()  # Kembalikan koneksi ke pool

def get_current_admin(current_user: dict = Depends(get_current_user)) -> dict:
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Akses ditolak. Halaman khusus Admin.")
    return current_user`,
    highlights: [
      'charset="utf8mb4" wajib agar karakter huruf Arab (glip hijaiyah) tersimpan utuh di tabel hijaiyah_letters.',
      'conn.close() pada objek pool tidak memutus koneksi TCP ke MySQL, melainkan mengembalikan koneksi ke pool agar siap dipakai ulang request berikutnya.',
      'Semua kredensial dibaca dari environment variable via python-dotenv (tidak ada secret hardcode).'
    ]
  },
  {
    id: 'be-audio-vad',
    tab: 'audio',
    step: 'Bagian 3',
    title: 'Dekode Audio Lintas Browser (PyAV) & Penyaring VAD 3 Lapis',
    sourceFile: 'services/ml_service.py (Baris 21-223)',
    summary:
      'Audio dari peramban (WebM, MP4/AAC iOS, OGG, WAV) didekode dengan fallback 3 lapis (PyAV -> soundfile -> librosa), lalu disaring oleh noise gate, durasi aktif minimal 0,25 detik, VAD berbasis frame, dan spectral flatness sebelum diubah menjadi tensor MFCC (13, 121, 3).',
    language: 'python',
    code: `def preprocess_and_extract_mfcc(audio_bytes: bytes) -> np.ndarray:
    y, sr = load_audio_robust(audio_bytes)  # PyAV -> soundfile -> librosa (16 kHz mono)

    peak = float(np.max(np.abs(y)))
    rms  = float(np.sqrt(np.mean(y**2)))
    # Lapisan 1: Noise Gate (tolak keheningan / desis pelan)
    if peak < 0.08 or rms < 0.010:
        raise ValueError("Suara pelafalan tidak terdeteksi...")

    # Lapisan 2: Trim silence (top_db=20) & durasi vokal aktif minimal 0.25 dtk
    y_trimmed, _ = librosa.effects.trim(y, top_db=TRIM_TOP_DB)
    if len(y_trimmed) < int(SAMPLE_RATE * 0.25):
        raise ValueError("Durasi pelafalan terlalu singkat atau hanya berupa ketukan...")

    # Lapisan 3: VAD frame & analisis spektral (tolak bising statis / white noise)
    frame_rms = librosa.feature.rms(y=y_trimmed, frame_length=WIN_LENGTH, hop_length=HOP_LEN)[0]
    active_frames = int(np.sum(frame_rms >= 0.025))
    std_rms = float(np.std(frame_rms))
    flatness = float(np.mean(librosa.feature.spectral_flatness(y=y_trimmed)))

    if active_frames < 6 or std_rms < 0.005 or flatness > 0.35:
        raise ValueError("Audio terdeteksi sebagai derau atau tidak utuh...")

    # Pad/truncate 19.200 sampel -> peak norm [-1, 1] -> pre-emphasis -> MFCC+Delta+Delta2
    # Z-score global (ml_state["norm_mean"], ml_state["norm_std"]) -> transpose (13, 121, 3)`,
    highlights: [
      'PyAV (berbasis FFmpeg) mampu mendekode kontainer audio langsung di memori (io.BytesIO) tanpa menulis file sementara ke disk.',
      'Tiga lapisan penyaring (Noise Gate, Trim >= 0,25s, VAD + Spectral Flatness) mencegah model Softmax closed-set mengklasifikasikan suara ketukan mouse atau desis kipas.',
      'Parameter MFCC dan normalisasi Z-score di baris akhir 100% identik dengan notebook_preprosesing_final.ipynb.'
    ],
    defenseTip:
      'Jika ditanya "kenapa di backend ada filter VAD padahal di frontend sudah ada?", jelaskan prinsip defense-in-depth: validasi klien bisa dilewati atau berbeda antar-peramban, sehingga backend wajib tetap memvalidasi kualitas sinyal sebelum menjalankan inferensi.'
  },
  {
    id: 'be-evaluate-endpoint',
    tab: 'audio',
    step: 'Bagian 4',
    title: 'Endpoint Evaluasi (`POST /evaluate/{letter_id}`) & BackgroundTasks Cloudinary',
    sourceFile: 'api/routers/evaluate.py (Baris 23-220)',
    summary:
      'Endpoint utama evaluasi dibatasi 30 request/menit, menghitung waktu inferensi murni via perf_counter(), menentukan 5 kondisi predikat skor, menyimpan hasil ke MySQL secara langsung, dan memindahkan konversi WAV + unggah Cloudinary ke BackgroundTasks agar latency respons tetap di bawah 1 detik.',
    language: 'python',
    code: `@router.post("/{letter_id}", response_model=EvaluationResult)
@limiter.limit("30/minute")
async def evaluate_pronunciation(
    request: Request, letter_id: int, background_tasks: BackgroundTasks,
    audio: UploadFile = File(...), session_id: Optional[str] = None,
    current_user: dict = Depends(get_current_user), db=Depends(get_db),
):
    # ... validasi tipe file, huruf di DB, panjang bytes >= 1000 ...
    mfcc_feature = preprocess_and_extract_mfcc(audio_bytes)

    t_inf_start = time.perf_counter()
    top_label, top_confidence, top3, expected_confidence = run_inference(
        mfcc_feature, letter["model_label"]
    )
    inference_ms = (time.perf_counter() - t_inf_start) * 1000
    accuracy_score = round(expected_confidence, 2)

    if accuracy_score < 40.0 and top_confidence < 40.0:
        status_label, accuracy_score, top_label, top3 = "Tidak Dikenali", 0.0, "", []
    elif accuracy_score < 40.0:
        status_label = "Perlu Latihan"  # beri tahu huruf lain yg lebih mirip (top_label)
    elif accuracy_score >= 80.0:
        status_label = "Sangat Baik"
    elif accuracy_score >= 60.0:
        status_label = "Cukup Baik"
    else:
        status_label = "Perlu Latihan"

    # Simpan evaluasi ke DB, lalu unggah WAV ternormalisasi ke Cloudinary di background
    background_tasks.add_task(upload_audio_background_task, eval_id, audio_bytes, audio_filename)
    SERVER_BENCHMARK_CACHE[eval_id] = {"inference_ms": round(inference_ms, 2)}
    return result`,
    highlights: [
      'Penggunaan BackgroundTasks memangkas ratusan milidetik karena klien menerima JSON hasil evaluasi tanpa harus menunggu upload ke Cloudinary selesai.',
      'Kondisi Tidak Dikenali (skor target < 40% dan top_confidence < 40%) mengosongkan top3 dan menolkan skor agar pengguna tidak bingung oleh tebakan acak.',
      'SERVER_BENCHMARK_CACHE menyimpan inference_ms sementara untuk dipasangkan dengan client_e2e_ms saat frontend memanggil POST /evaluate/metrics.'
    ]
  },
  {
    id: 'be-dockerfile',
    tab: 'deploy',
    step: 'Bagian 5',
    title: 'Kontainerisasi Docker Produksi (`python:3.11-slim`, FFmpeg, Proxy Headers)',
    sourceFile: 'Dockerfile',
    summary:
      'Dockerfile mengemas FastAPI dan model .tflite di atas citra python:3.11-slim bersama paket sistem libsndfile1, ffmpeg, dan tzdata Asia/Jakarta, lalu menjalankan Uvicorn dengan flag proxy headers agar SlowAPI membaca IP asli pengguna di balik Cloudflare & Coolify.',
    language: 'dockerfile',
    code: `FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1 \\
    PYTHONDONTWRITEBYTECODE=1 \\
    TZ=Asia/Jakarta

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \\
    libsndfile1 \\
    ffmpeg \\
    tzdata \\
    && ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone \\
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .

EXPOSE 8000
CMD sh -c "uvicorn main:app --host 0.0.0.0 --port \${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"`,
    highlights: [
      'ffmpeg dan libsndfile1 adalah dependensi native yang wajib ada agar PyAV dan soundfile bisa mendekode audio peramban.',
      '--proxy-headers --forwarded-allow-ips="*" membuat FastAPI menghormati header X-Forwarded-For dari reverse proxy Cloudflare & Coolify sehingga rate limiter tidak memblokir seluruh user secara massal.',
      'Penyalinan requirements.txt sebelum COPY . . memanfaatkan Docker layer caching agar rebuild kode tidak perlu mengunduh ulang pustaka Python.'
    ]
  }
]

export const backendQuestions: DefenseQuestion[] = [
  {
    id: 'q-be-7',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Pemilihan Framework',
    difficulty: 'Dasar',
    question: 'Apa itu FastAPI, dan mengapa Anda memilih FastAPI dibanding Flask (seperti Muqsith et al., 2025), Django, atau Express.js/Laravel untuk backend Tarteel Space?',
    shortAnswer:
      'FastAPI adalah framework web Python modern berbasis ASGI (Starlette + Pydantic) untuk membangun REST API cepat dengan validasi otomatis dan dokumentasi OpenAPI bawaan. FastAPI dipilih karena satu ekosistem Python dengan pipeline audio/AI (Librosa, PyAV, LiteRT), mendukung proses asinkron & BackgroundTasks untuk menjaga latency < 1 detik, serta lebih ringan dan terstruktur untuk arsitektur REST API dibanding Flask maupun Django.',
    talkingPoints: [
      'Vs Express.js / Laravel (non-Python): pustaka audio (Librosa, PyAV) dan inferensi (.tflite via LiteRT) berjalan native di Python. Memakai FastAPI menghilangkan overhead jembatan antarbahasa atau layanan terpisah sehingga inferensi tetap ~4,6 ms.',
      'Vs Flask (dipakai di Muqsith et al., 2025): Flask secara tradisional berbasis WSGI sinkron dan tidak punya validasi skema maupun BackgroundTasks bawaan. Di FastAPI, BackgroundTasks dipakai langsung untuk unggah audio ke Cloudinary di belakang layar, dan Pydantic otomatis memvalidasi payload serta membuat dokumentasi /docs.',
      'Vs Django: Django dirancang sebagai framework monolitik (dengan template engine & ORM berat), padahal Tarteel Space memisahkan frontend menggunakan Nuxt. FastAPI jauh lebih ramping untuk REST API + AI serving.',
      'Fitur kunci yang dimanfaatkan di kode: lifespan() untuk memuat & warm-up model sekali di RAM, Depends() untuk koneksi MySQL pool & penjaga JWT/role admin, serta Uvicorn ASGI dengan --proxy-headers di Docker.'
    ],
    evidenceRef: 'main.py, api/deps.py, api/routers/evaluate.py & Bab IV Subbab A.2.c.2',
    trapNote: 'Pertanyaan "kenapa pakai teknologi X dibanding Y" hampir selalu muncul saat penguji melihat daftar tech stack di Bab IV. Jawab selalu dengan mengaitkan fitur spesifik FastAPI yang benar-benar dipakai di kodemu (BackgroundTasks, lifespan, Depends, ekosistem Python ML).'
  },
  {
    id: 'q-be-1',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Performa & Latency',
    difficulty: 'Kritis',
    question: 'Bagaimana arsitektur kode backend menjaga waktu respons end-to-end tetap di bawah 1 detik meskipun harus menyimpan rekaman audio ke Cloudinary?',
    shortAnswer:
      'Dengan memindahkan proses konversi WAV dan unggah ke Cloudinary ke FastAPI BackgroundTasks setelah respons JSON dikembalikan ke pengguna, serta memuat model TFLite ke RAM sekali saja saat startup.',
    talkingPoints: [
      'Di POST /evaluate/{letter_id}, evaluasi langsung mencatat initial_audio_path = "uploading..." di MySQL lalu mengembalikan skor ke frontend.',
      'upload_audio_background_task() berjalan asinkron di belakang layar untuk menormalisasi WAV 16-bit, mengunggah ke Cloudinary, dan meng-UPDATE kolom audio_path.',
      'MySQLConnectionPool (5 koneksi) juga menghilangkan overhead membuka koneksi TCP baru pada tiap request.'
    ],
    evidenceRef: 'api/routers/evaluate.py (Baris 23-40, 178-205) & db/database.py'
  },
  {
    id: 'q-be-2',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Pemrosesan Audio',
    difficulty: 'Kritis',
    question: 'Model Softmax 84 kelas selalu memaksa memilih salah satu huruf. Bagaimana backend mencegah suara bising, batuk, atau ketukan mouse ikut dinilai sebagai huruf hijaiyah?',
    shortAnswer:
      'Melalui pertahanan 4 lapis di backend: (1) Noise Gate (peak >= 0,08 & rms >= 0,010); (2) Trim silence + durasi vokal aktif minimal 0,25 detik; (3) VAD frame aktif >= 6, std_rms >= 0,005, & spectral_flatness <= 0,35; serta (4) ambang keyakinan output Softmax (< 40% pada target & top prediction -> status "Tidak Dikenali").',
    talkingPoints: [
      'Jika gagal di lapisan 1-3, endpoint mengembalikan HTTP 422 dengan pesan instruktif spesifik sebelum inferensi dijalankan.',
      'Jika lolos penyaring sinyal tetapi keyakinan model rendah (< 40% pada huruf target dan prediksi teratas), status ditetapkan "Tidak Dikenali" dengan skor 0% dan daftar Top-3 dikosongkan.'
    ],
    evidenceRef: 'services/ml_service.py (Baris 144-182) & api/routers/evaluate.py (Baris 147-155)'
  },
  {
    id: 'q-be-3',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Kompatibilitas Lintas Perangkat',
    difficulty: 'Menengah',
    question: 'Browser iOS Safari dan Android Chrome menghasilkan format rekaman audio yang berbeda (MP4/AAC vs WebM/Opus). Bagaimana backend menanganinya?',
    shortAnswer:
      'Fungsi load_audio_robust() menggunakan dekoder berjenjang 3 lapis: pertama PyAV (berbasis FFmpeg) yang membaca WebM, MP4, OGG, maupun WAV langsung dari memori, lalu fallback ke soundfile dan librosa, sebelum di-resample ke 16.000 Hz mono.',
    talkingPoints: [
      'Endpoint menerima daftar MIME type luas termasuk audio/webm, audio/mp4, audio/ogg, dan audio/wav.',
      'Untuk pemutaran ulang di halaman riwayat lintas perangkat, background task mengonversi audio ke WAV PCM 16-bit ternormalisasi via convert_to_normalized_wav_bytes() sebelum disimpan di Cloudinary.'
    ],
    evidenceRef: 'services/ml_service.py (Baris 21-114) & Dockerfile'
  },
  {
    id: 'q-be-4',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Operasional & Deployment',
    difficulty: 'Menengah',
    question: 'Di Dockerfile ada parameter --proxy-headers dan --forwarded-allow-ips="*". Apa fungsinya dan apa risikonya jika dihapus?',
    shortAnswer:
      'Agar Uvicorn membaca header X-Forwarded-For dari reverse proxy Cloudflare dan Coolify sehingga SlowAPI rate limiter (30/menit) mengenali IP asli tiap pengguna. Jika dihapus, semua pengguna terlihat memakai IP internal proxy yang sama dan bisa saling terkena blokir 429 Too Many Requests.',
    talkingPoints: [
      'Rate limiter SlowAPI di core/limiter.py menggunakan key_func=get_remote_address.',
      'Di lingkungan produksi Coolify + Cloudflare Tunnel/Proxy, koneksi ke kontainer FastAPI datang dari proxy lokal.'
    ],
    evidenceRef: 'Dockerfile (Baris 36) & core/limiter.py'
  },
  {
    id: 'q-be-5',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Inferensi & Model',
    difficulty: 'Menengah',
    question: 'Kenapa di ml_service.py ada TEMPERATURE = 1.0 dan fungsi reload_and_warmup_model() dengan atomic swap?',
    shortAnswer:
      'TEMPERATURE = 1.0 mempertahankan distribusi probabilitas Softmax asli model tanpa pelunakan buatan, sedangkan reload_and_warmup_model() memuat dan menghangatkan model baru di variabel sementara sebelum menukar referensi ml_state agar pembaruan model dari panel admin tidak menyebabkan downtime.',
    talkingPoints: [
      'Jika warm-up gagal (misal file .tflite korup), blok try-except mengembalikan norm_mean dan norm_std lama sehingga layanan produksi tetap aman.',
      'Pada run_inference(), kode juga mengecek apakah raw_output sudah berupa probabilitas Softmax (jumlah ~1,0) sebelum memutuskan perlu softmax_with_temperature atau tidak.'
    ],
    evidenceRef: 'services/ml_service.py (Baris 226-351)'
  },
  {
    id: 'q-be-6',
    chapterId: 'kode-backend',
    chapterLabel: 'Kode Backend',
    category: 'Keamanan & Basis Data',
    difficulty: 'Dasar',
    question: 'Bagaimana backend melindungi endpoint sensitif dan memastikan aksara Arab huruf hijaiyah tidak rusak di MySQL?',
    shortAnswer:
      'Endpoint dilindungi dependency injection JWT (get_current_user) serta pengecekan peran eksplisit (get_current_admin yang mengembalikan 403 Forbidden bagi user biasa), sementara konfigurasi MySQL menetapkan charset="utf8mb4" dan parameterized query (%s) untuk mencegah SQL injection.',
    talkingPoints: [
      'Seluruh kueri SQL memakai placeholder %s milik mysql-connector-python, bukan string interpolation.',
      'Kredensial DB, SECRET_KEY JWT, dan kunci OAuth/Cloudinary tidak ditulis di kode melainkan dibaca dari environment variables.'
    ],
    evidenceRef: 'core/config.py (Baris 25-34) & api/deps.py'
  }
]
