import type { CodeWalkthroughBlock, DefenseQuestion } from '../../types/study'

export interface ExperimentFigure {
  id: string
  tab: 'preprocessing' | 'training' | 'evaluation'
  title: string
  caption: string
  src: string
  width: number
  height: number
  alt: string
}

export const modelMeta = {
  id: 'kode-model',
  title: 'Bedah Kode Model AI (model_final)',
  subtitle:
    'Penelusuran baris-per-baris 3 notebook Google Colab (preprocessing, pelatihan Skenario A & B), arsitektur CNN 2D 872.564 parameter, ekspor TFLite 0,90 MB, hingga evaluasi 84 kelas.',
  notebooks: [
    'notebook_preprosesing_final.ipynb',
    'notebook_training_noaug_final.ipynb',
    'notebook_training_aug_final.ipynb'
  ],
  keyStats: [
    { label: 'Input Tensor CNN', value: '(13, 121, 3)', note: '13 MFCC x 121 frame x 3 kanal (MFCC, Delta, Delta2)' },
    { label: 'Total Parameter', value: '872.564', note: '869.620 trainable + 2.944 non-trainable (BatchNorm)' },
    { label: 'Ukuran TFLite', value: '0,90 MB', note: 'Terkompresi ~11,7x dari model Keras 10,6 MB' },
    { label: 'Data Latih Skenario B', value: '37.296', note: '6.216 asli x 6 versi (4 pitch + 1 noise 20 dB)' }
  ]
}

export const pipelineStages = [
  { step: '01', name: 'Participant Split', detail: 'GroupShuffleSplit (seed 42) membagi 53 partisipan -> 37 train, 8 val, 8 test (overlap = 0).' },
  { step: '02', name: 'Audio Standardization', detail: '16.000 Hz mono, trim silence top_db=20, pad/truncate ke 19.200 sampel (1,2 dtk), normalisasi [-1, 1].' },
  { step: '03', name: 'Train Augmentation (6x)', detail: 'Hanya subset latih Skenario B: pitch shift (-2,-1,+1,+2 semiton) + Gaussian noise SNR 20 dB.' },
  { step: '04', name: 'MFCC + Delta + Z-Score', detail: 'Pre-emphasis 0,97, Hamming 20ms/10ms, 40 Mel, 13 MFCC + Delta + Delta2 -> Z-score global train.' },
  { step: '05', name: 'CNN 2D Training', detail: 'Transpose ke (13, 121, 3), 4 blok Conv2D (32-64-128-256), GAP, Dense 512-256, Softmax 84 kelas.' },
  { step: '06', name: 'TFLite Export', detail: 'TFLiteConverter + Optimize.DEFAULT -> 0,90 MB + label_mapping.json + norm_mean/std.npy untuk API.' }
]

export const codeBlocks: CodeWalkthroughBlock[] = [
  {
    id: 'code-split',
    tab: 'preprocessing',
    step: 'Tahap 1',
    title: 'Ekstraksi Partisipan & Participant-Based Split (Anti Data Leakage)',
    sourceFile: 'notebook_preprosesing_final.ipynb (Cell 9, 13, 14)',
    summary:
      'Identitas penutur diekstrak dari nama berkas WAV menggunakan regex, lalu dataset dibagi menggunakan GroupShuffleSplit berdasarkan participant_id dan diverifikasi secara eksplisit dengan assert bahwa irisan antar-split bernilai 0.',
    language: 'python',
    code: `def extract_participant_id(filename, label):
    pattern = rf'_{re.escape(label)}(_\\d+)?\\.wav$'
    return re.sub(pattern, '', filename, flags=re.IGNORECASE)

# Split 1: pisahkan train (70%) vs sisanya (30%) berdasarkan partisipan
gss1 = GroupShuffleSplit(n_splits=1, test_size=0.3, random_state=42)
train_idx, temp_idx = next(gss1.split(df, groups=df['participant_id']))
train_df = df.iloc[train_idx].reset_index(drop=True)
temp_df  = df.iloc[temp_idx].reset_index(drop=True)

# Split 2: pecah sisa 30% menjadi val (15%) dan test (15%)
gss2 = GroupShuffleSplit(n_splits=1, test_size=0.5, random_state=42)
val_idx, test_idx = next(gss2.split(temp_df, groups=temp_df['participant_id']))
val_df  = temp_df.iloc[val_idx].reset_index(drop=True)
test_df = temp_df.iloc[test_idx].reset_index(drop=True)

# Verifikasi ketat bebas kebocoran penutur
assert len(set(train_df['participant_id']) & set(val_df['participant_id'])) == 0
assert len(set(train_df['participant_id']) & set(test_df['participant_id'])) == 0
assert len(set(val_df['participant_id'])   & set(test_df['participant_id'])) == 0`,
    highlights: [
      'Menggunakan GroupShuffleSplit(groups=df["participant_id"]), bukan train_test_split biasa, sehingga 1 penutur tidak pernah muncul di train sekaligus test.',
      'Hasil split: 37 partisipan train (6.216 file), 8 partisipan val (1.345 file), dan 8 partisipan test (1.343 file).',
      'Tiga baris assert di akhir menjadi bukti terprogram bahwa overlap antar-subset benar-benar nol.'
    ],
    defenseTip:
      'Jika penguji bertanya "kenapa tidak pakai StratifiedShuffleSplit?", jawab bahwa StratifiedShuffleSplit membagi per file sehingga suara penutur yang sama bocor ke data uji (speaker leakage). Dengan dataset yang sudah seimbang 106/kelas, GroupShuffleSplit tetap menjaga 84 kelas hadir lengkap di semua subset.'
  },
  {
    id: 'code-preprocess',
    tab: 'preprocessing',
    step: 'Tahap 2',
    title: 'Standardisasi Sinyal Audio (16 kHz, Trim Silence, 1,2 Detik)',
    sourceFile: 'notebook_preprosesing_final.ipynb (Cell 20, 21)',
    summary:
      'Setiap berkas audio dimuat pada frekuensi asli 16.000 Hz mono, dipangkas keheningannya, diseragamkan menjadi tepat 19.200 sampel (1,2 detik berdasarkan persentil ke-99 data latih = 1,12 detik), lalu dinormalisasi amplitudonya ke [-1, 1].',
    language: 'python',
    code: `SAMPLE_RATE = 16000
DURATION    = 1.2
MAX_LEN     = int(SAMPLE_RATE * DURATION)  # 19.200 sampel

def preprocess_audio(file_path, sr=SAMPLE_RATE, max_len=MAX_LEN):
    # 1. Load audio mono 16 kHz
    y, _ = librosa.load(file_path, sr=sr, mono=True)

    # 2. Trim silence di awal & akhir sinyal (ambang 20 dB)
    y, _ = librosa.effects.trim(y, top_db=20)

    # 3. Pad (zero-padding di akhir) atau truncate ke 19.200 sampel
    if len(y) < max_len:
        y = np.pad(y, (0, max_len - len(y)), mode='constant')
    else:
        y = y[:max_len]

    # 4. Peak normalization ke rentang [-1, 1]
    if np.max(np.abs(y)) > 0:
        y = y / np.max(np.abs(y))

    return y`,
    highlights: [
      'Pemeriksaan EDA pada 6.216 file latih memastikan 100% file sudah 16.000 Hz sehingga tidak butuh resampling.',
      'Durasi 1,2 detik dipilih dari P99 data latih (1,12 detik) sehingga 99,73% audio utuh (hanya 17 file yang di-truncate).',
      'Peak normalization y / max(|y|) menghilangkan perbedaan volume mikrofon antar-rekaman.'
    ]
  },
  {
    id: 'code-augment',
    tab: 'preprocessing',
    step: 'Tahap 3',
    title: 'Augmentasi Data Latih 6x (Pitch Shifting & Gaussian Noise SNR 20 dB)',
    sourceFile: 'notebook_preprosesing_final.ipynb (Cell 26, 27)',
    summary:
      'Setiap sampel latih menghasilkan 5 salinan tambahan (4 pergeseran nada semiton + 1 derau Gaussian terkontrol pada SNR 20 dB), menggandakan data latih dari 6.216 menjadi 37.296 sampel tanpa menyentuh subset validasi maupun uji.',
    language: 'python',
    code: `AUG_PITCH_STEPS     = [-2, -1, 1, 2]
AUG_BINS_PER_OCTAVE = 12
AUG_SNR_DB          = 20
aug_rng             = np.random.default_rng(42)

def add_gaussian_noise(y, snr_db, rng):
    y = np.asarray(y, dtype=np.float32)
    p_signal = np.mean(y ** 2)
    if p_signal == 0:
        return y.copy()
    p_noise = p_signal / (10 ** (snr_db / 10))
    noise = rng.normal(0.0, np.sqrt(p_noise), size=y.shape).astype(np.float32)
    return np.clip(y + noise, -1.0, 1.0)

def augment_audio(y, sr=SAMPLE_RATE):
    y = np.asarray(y, dtype=np.float32)
    augmented = []
    for s in AUG_PITCH_STEPS:
        y_p = librosa.effects.pitch_shift(
            y, sr=sr, n_steps=s, bins_per_octave=AUG_BINS_PER_OCTAVE
        )
        augmented.append((f'pitch{s:+d}', y_p.astype(np.float32)))
    augmented.append((f'noise_{AUG_SNR_DB}dB', add_gaussian_noise(y, AUG_SNR_DB, aug_rng)))
    return augmented`,
    highlights: [
      'Rumus daya derau p_noise = p_signal / (10 ** (snr_db / 10)) memastikan intensitas derau proporsional terhadap energi sinyal asli (SNR tepat 20 dB).',
      'np.clip(..., -1.0, 1.0) menjaga sinyal hasil penambahan derau tidak melewati batas amplitudo audio standar.',
      'Urutan deterministik per sampel: [original, pitch-2, pitch-1, pitch+1, pitch+2, noise_20dB] dengan random generator seed=42 agar 100% reproducible.'
    ]
  },
  {
    id: 'code-mfcc-norm',
    tab: 'preprocessing',
    step: 'Tahap 4',
    title: 'Ekstraksi MFCC 3 Kanal (13 x 121) & Normalisasi Global Z-Score',
    sourceFile: 'notebook_preprosesing_final.ipynb (Cell 31, 33, 41)',
    summary:
      'Sinyal melewati filter pre-emphasis (alpha=0,97), diekstraksi menjadi 13 koefisien MFCC beserta turunan pertama (Delta) dan kedua (Delta-Delta), lalu dinormalisasi menggunakan mean dan std global yang dihitung terpisah dari data latih tiap skenario.',
    language: 'python',
    code: `def pre_emphasis(y, alpha=0.97):
    return np.append(y[0], y[1:] - alpha * y[:-1])

def extract_mfcc(y, sr=16000):
    y = pre_emphasis(y, alpha=0.97)
    mfcc = librosa.feature.mfcc(
        y=y, sr=sr, n_mfcc=13, n_mels=40,
        n_fft=512, hop_length=160, win_length=320,
        window='hamming'
    )
    delta_mfcc  = librosa.feature.delta(mfcc, width=9, order=1)
    delta2_mfcc = librosa.feature.delta(mfcc, width=9, order=2)
    # Output shape: (3, 13, 121) float32
    return np.stack([mfcc, delta_mfcc, delta2_mfcc], axis=0).astype(np.float32)

# Normalisasi Z-Score global (statistik HANYA dari X_train masing-masing skenario)
PER_CHANNEL_NORM = False
mean_aug, std_aug = X_train_full_aug.mean(), X_train_full_aug.std()
# mean_aug = -9.2670, std_aug = 59.9556

def apply_normalization(X, mean, std):
    return ((X - mean) / (std + 1e-8)).astype(np.float32)`,
    highlights: [
      'EXPECTED_FRAMES = 1 + (19200 // 160) = 121 frame waktu karena librosa default menggunakan center=True.',
      'Tambahan + 1e-8 pada penyebut (std + 1e-8) mencegah pembagian dengan nol secara numerik.',
      'Mean (-9,2670) dan std (59,9556) Skenario B disimpan ke norm_mean_full_aug.npy & norm_std_full_aug.npy untuk dipakai persis sama oleh backend FastAPI.'
    ]
  },
  {
    id: 'code-transpose-cnn',
    tab: 'training',
    step: 'Tahap 5',
    title: 'Transpose Channels-Last & Arsitektur CNN 2D (872.564 Parameter)',
    sourceFile: 'notebook_training_aug_final.ipynb (Cell 8, 10)',
    summary:
      'Tensor fitur ditranspos dari (N, 3, 13, 121) menjadi (N, 13, 121, 3) sesuai konvensi channels-last Keras/TensorFlow, lalu diproses melalui 4 blok konvolusi, GlobalAveragePooling2D, 2 lapisan Dense ber-regularisasi L2, dan Softmax 84 kelas.',
    language: 'python',
    code: `# Ubah dari (N, 3, 13, 121) ke channels-last (N, 13, 121, 3)
X_train = np.transpose(X_train, (0, 2, 3, 1))
X_val   = np.transpose(X_val,   (0, 2, 3, 1))
X_test  = np.transpose(X_test,  (0, 2, 3, 1))

def build_cnn_model(input_shape=(13, 121, 3), num_classes=84):
    inputs = keras.Input(shape=input_shape, name='mfcc_input')

    # Blok 1 (32 filter) -> MaxPool (6 x 60 x 32)
    x = layers.Conv2D(32, (3, 3), padding='same')(inputs)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Conv2D(32, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.MaxPooling2D((2, 2))(x); x = layers.Dropout(0.25)(x)

    # Blok 2 (64 filter) -> MaxPool (3 x 30 x 64)
    x = layers.Conv2D(64, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Conv2D(64, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.MaxPooling2D((2, 2))(x); x = layers.Dropout(0.25)(x)

    # Blok 3 (128 filter) -> MaxPool (1 x 15 x 128)
    x = layers.Conv2D(128, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Conv2D(128, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.MaxPooling2D((2, 2))(x); x = layers.Dropout(0.30)(x)

    # Blok 4 (256 filter, TANPA MaxPool karena tinggi sudah = 1)
    x = layers.Conv2D(256, (3, 3), padding='same')(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Dropout(0.30)(x)

    x = layers.GlobalAveragePooling2D()(x)  # -> vektor 256
    x = layers.Dense(512, kernel_regularizer=regularizers.l2(1e-4))(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Dropout(0.50)(x)

    x = layers.Dense(256, kernel_regularizer=regularizers.l2(1e-4))(x)
    x = layers.BatchNormalization()(x); x = layers.Activation('relu')(x)
    x = layers.Dropout(0.40)(x)

    outputs = layers.Dense(num_classes, activation='softmax')(x)
    return keras.Model(inputs, outputs)`,
    highlights: [
      'Jejak dimensi spasial: (13, 121) -> Pool1 (6, 60) -> Pool2 (3, 30) -> Pool3 (1, 15). Itulah alasan Blok 4 tidak memakai MaxPooling2D(2,2).',
      'GlobalAveragePooling2D merangkum (1, 15, 256) langsung ke vektor 256 tanpa ledakan parameter seperti Flatten (3.840).',
      'Regularisasi berlapis: BatchNormalization + Dropout progresif (0,25 -> 0,30 -> 0,50 -> 0,40) + L2 weight decay (1e-4) pada lapisan Dense.'
    ]
  },
  {
    id: 'code-callbacks-export',
    tab: 'training',
    step: 'Tahap 6',
    title: 'Callbacks Pelatihan Seragam & Ekspor Kuantisasi TFLite (0,90 MB)',
    sourceFile: 'notebook_training_aug_final.ipynb (Cell 12, 14, 26)',
    summary:
      'Kedua skenario memakai 3 callback identik yang memantau val_accuracy. Bobot terbaik dari checkpoint kemudian diekspor ke Keras (.keras), SavedModel, dan TFLite dengan kuantisasi bawaan (Optimize.DEFAULT) sehingga ukuran menyusut dari 10,6 MB menjadi 0,90 MB.',
    language: 'python',
    code: `CHECKPOINT_MONITOR = 'val_accuracy'

early_stop = EarlyStopping(
    monitor=CHECKPOINT_MONITOR, mode='max',
    patience=15, restore_best_weights=True
)
reduce_lr = ReduceLROnPlateau(
    monitor=CHECKPOINT_MONITOR, mode='max',
    factor=0.5, patience=7, min_lr=1e-7
)
checkpoint = ModelCheckpoint(
    filepath=f'{DATA_DIR}/best_model_{COMBO}.keras',
    monitor=CHECKPOINT_MONITOR, mode='max', save_best_only=True
)

history = model.fit(
    X_train, y_train_ohe,
    validation_data=(X_val, y_val_ohe),
    epochs=100, batch_size=64,
    callbacks=[early_stop, reduce_lr, checkpoint]
)

# Ekspor 3 format artefak model terbaik
best_model.save(f'{DATA_DIR}/hijaiyah_model_{COMBO}_final.keras')
best_model.export(f'{DATA_DIR}/hijaiyah_savedmodel_{COMBO}')

converter = tf.lite.TFLiteConverter.from_keras_model(best_model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]
tflite_model = converter.convert()
with open(f'{DATA_DIR}/hijaiyah_model_{COMBO}.tflite', 'wb') as f:
    f.write(tflite_model)`,
    highlights: [
      'ReduceLROnPlateau (patience 7) selalu bekerja lebih dulu menurunkan learning rate setengahnya sebelum EarlyStopping (patience 15) menghentikan pelatihan.',
      'tf.lite.Optimize.DEFAULT menerapkan dynamic range quantization (bobot float32 -> int8), menekan ukuran file dari 10,6 MB menjadi 0,90 MB dan menjaga inferensi server di ~4,6 ms.',
      'Tepat 4 berkas yang disalin ke backend FastAPI: hijaiyah_model_full_aug.tflite, label_mapping.json, norm_mean_full_aug.npy, dan norm_std_full_aug.npy.'
    ]
  }
]

export const cnnParamCalculation = {
  summary: [
    {
      label: 'Total Parameter',
      value: '872.564',
      detail: 'Conv2D (582.176) + Dense (284.500) + BatchNorm (5.888)'
    },
    {
      label: 'Trainable Params (99,66%)',
      value: '869.620',
      detail: 'Bobot & bias Conv2D (582.176) + Dense (284.500) + gamma & beta 9 lapis BN (2.944). Diperbarui oleh optimizer Adam lewat backpropagation.'
    },
    {
      label: 'Non-Trainable Params (0,34%)',
      value: '2.944',
      detail: '100% berasal dari moving_mean (1.472) & moving_variance (1.472) milik 9 lapisan BatchNormalization. Diperbarui lewat rata-rata bergerak saat training, bukan backpropagation.'
    }
  ],
  formulas: [
    {
      layerType: 'Conv2D (kernel 3x3, padding="same")',
      outputRule: 'H & W tetap sama karena padding="same"; jumlah kanal berubah menjadi jumlah filter (F).',
      paramRule: '((kH x kW x C_in) + 1 bias) x F = ((3 x 3 x C_in) + 1) x F. Seluruhnya Trainable.'
    },
    {
      layerType: 'BatchNormalization (C kanal / neuron)',
      outputRule: 'Output Shape tidak berubah sama sekali.',
      paramRule: '4 x C -> 2 x C Trainable (gamma untuk skala, beta untuk geser) + 2 x C Non-Trainable (moving_mean & moving_variance untuk inferensi).'
    },
    {
      layerType: 'MaxPooling2D (2, 2)',
      outputRule: 'H_out = floor(H_in / 2), W_out = floor(W_in / 2), kanal C tetap. Contoh: (13, 121) -> (6, 60) -> (3, 30) -> (1, 15).',
      paramRule: '0 parameter (hanya operasi mengambil nilai maksimum per jendela 2x2).'
    },
    {
      layerType: 'GlobalAveragePooling2D (GAP)',
      outputRule: 'Merata-ratakan seluruh dimensi spasial (H x W) per kanal -> (None, 1, 15, 256) diringkas menjadi vektor (None, 256).',
      paramRule: '0 parameter (hanya operasi rata-rata spasial).'
    },
    {
      layerType: 'Dense (N_in -> N_out)',
      outputRule: 'Vektor 1D berukuran (None, N_out).',
      paramRule: '(N_in + 1 bias) x N_out. Seluruhnya Trainable.'
    },
    {
      layerType: 'InputLayer, Activation (ReLU), & Dropout',
      outputRule: 'Output Shape persis sama dengan masukannya.',
      paramRule: '0 parameter (tidak punya bobot yang dipelajari).'
    }
  ],
  layers: [
    { layer: 'mfcc_input (InputLayer)', outputShape: '(None, 13, 121, 3)', formula: 'Input tensor MFCC + Delta + Delta-Delta', total: '0', trainable: '0', nonTrainable: '0' },
    { layer: 'conv1 (Conv2D, 32)', outputShape: '(None, 13, 121, 32)', formula: '(3 x 3 x 3 + 1) x 32', total: '896', trainable: '896', nonTrainable: '0' },
    { layer: 'bn1 (BatchNorm, 32)', outputShape: '(None, 13, 121, 32)', formula: '4 x 32 (2x32 train + 2x32 non-train)', total: '128', trainable: '64', nonTrainable: '64' },
    { layer: 'conv1b (Conv2D, 32)', outputShape: '(None, 13, 121, 32)', formula: '(3 x 3 x 32 + 1) x 32', total: '9.248', trainable: '9.248', nonTrainable: '0' },
    { layer: 'bn1b (BatchNorm, 32)', outputShape: '(None, 13, 121, 32)', formula: '4 x 32', total: '128', trainable: '64', nonTrainable: '64' },
    { layer: 'pool1 + drop1 (MaxPool 2x2)', outputShape: '(None, 6, 60, 32)', formula: 'floor(13/2)=6, floor(121/2)=60', total: '0', trainable: '0', nonTrainable: '0' },
    { layer: 'conv2 (Conv2D, 64)', outputShape: '(None, 6, 60, 64)', formula: '(3 x 3 x 32 + 1) x 64', total: '18.496', trainable: '18.496', nonTrainable: '0' },
    { layer: 'bn2 (BatchNorm, 64)', outputShape: '(None, 6, 60, 64)', formula: '4 x 64', total: '256', trainable: '128', nonTrainable: '128' },
    { layer: 'conv2b (Conv2D, 64)', outputShape: '(None, 6, 60, 64)', formula: '(3 x 3 x 64 + 1) x 64', total: '36.928', trainable: '36.928', nonTrainable: '0' },
    { layer: 'bn2b (BatchNorm, 64)', outputShape: '(None, 6, 60, 64)', formula: '4 x 64', total: '256', trainable: '128', nonTrainable: '128' },
    { layer: 'pool2 + drop2 (MaxPool 2x2)', outputShape: '(None, 3, 30, 64)', formula: 'floor(6/2)=3, floor(60/2)=30', total: '0', trainable: '0', nonTrainable: '0' },
    { layer: 'conv3 (Conv2D, 128)', outputShape: '(None, 3, 30, 128)', formula: '(3 x 3 x 64 + 1) x 128', total: '73.856', trainable: '73.856', nonTrainable: '0' },
    { layer: 'bn3 (BatchNorm, 128)', outputShape: '(None, 3, 30, 128)', formula: '4 x 128', total: '512', trainable: '256', nonTrainable: '256' },
    { layer: 'conv3b (Conv2D, 128)', outputShape: '(None, 3, 30, 128)', formula: '(3 x 3 x 128 + 1) x 128', total: '147.584', trainable: '147.584', nonTrainable: '0' },
    { layer: 'bn3b (BatchNorm, 128)', outputShape: '(None, 3, 30, 128)', formula: '4 x 128', total: '512', trainable: '256', nonTrainable: '256' },
    { layer: 'pool3 + drop3 (MaxPool 2x2)', outputShape: '(None, 1, 15, 128)', formula: 'floor(3/2)=1, floor(30/2)=15', total: '0', trainable: '0', nonTrainable: '0' },
    { layer: 'conv4 (Conv2D, 256)', outputShape: '(None, 1, 15, 256)', formula: '(3 x 3 x 128 + 1) x 256', total: '295.168', trainable: '295.168', nonTrainable: '0' },
    { layer: 'bn4 (BatchNorm, 256)', outputShape: '(None, 1, 15, 256)', formula: '4 x 256 (tanpa pool4 karena H=1)', total: '1.024', trainable: '512', nonTrainable: '512' },
    { layer: 'gap (GlobalAveragePooling2D)', outputShape: '(None, 256)', formula: 'Rata-rata spasial 1 x 15 per kanal', total: '0', trainable: '0', nonTrainable: '0' },
    { layer: 'dense1 (Dense, 512)', outputShape: '(None, 512)', formula: '(256 + 1) x 512', total: '131.584', trainable: '131.584', nonTrainable: '0' },
    { layer: 'bn_d1 (BatchNorm, 512)', outputShape: '(None, 512)', formula: '4 x 512', total: '2.048', trainable: '1.024', nonTrainable: '1.024' },
    { layer: 'dense2 (Dense, 256)', outputShape: '(None, 256)', formula: '(512 + 1) x 256', total: '131.328', trainable: '131.328', nonTrainable: '0' },
    { layer: 'bn_d2 (BatchNorm, 256)', outputShape: '(None, 256)', formula: '4 x 256', total: '1.024', trainable: '512', nonTrainable: '512' },
    { layer: 'output (Dense 84, Softmax)', outputShape: '(None, 84)', formula: '(256 + 1) x 84', total: '21.588', trainable: '21.588', nonTrainable: '0' }
  ]
}

export const modelArtifacts = [
  { file: 'hijaiyah_model_full_aug.tflite', size: '0,90 MB', role: 'Model CNN terkuantisasi yang dijalankan oleh interpreter LiteRT di FastAPI.' },
  { file: 'label_mapping.json', size: '3,8 KB', role: 'Pemetaan dua arah label2idx & idx2label untuk 84 kelas huruf hijaiyah.' },
  { file: 'norm_mean_full_aug.npy', size: '132 B', role: 'Skalar mean global data latih Skenario B (-9,2670) untuk normalisasi inferensi.' },
  { file: 'norm_std_full_aug.npy', size: '132 B', role: 'Skalar std global data latih Skenario B (59,9556) untuk normalisasi inferensi.' },
  { file: 'preprocessing_params.json', size: '713 B', role: 'Dokumentasi parameter audio & MFCC (16 kHz, 1,2 dtk, 13 MFCC, 40 Mel) agar sinkron dengan backend.' },
  { file: 'hijaiyah_model_full_aug_final.keras', size: '10,6 MB', role: 'Arsip model Keras penuh (float32) untuk kebutuhan evaluasi ulang atau fine-tuning.' }
]

export const experimentFigures: ExperimentFigure[] = [
  {
    id: 'fig-mfcc-aug',
    tab: 'preprocessing',
    title: 'Visualisasi MFCC Asli vs 5 Variasi Augmentasi (ba_fathah)',
    caption: 'Memperlihatkan struktur spektral huruf ba_fathah tetap terjaga pada pergeseran pitch -2 s.d. +2 semiton, sementara Gaussian noise SNR 20 dB menambah sebaran energi halus di latar.',
    src: '/images/model/visualisasi_augmentasi_mfcc_ba_fathah.png',
    width: 4533,
    height: 1834,
    alt: 'Enam panel spektrogram MFCC sampel ba_fathah asli beserta lima variasi augmentasi pitch shift dan Gaussian noise'
  },
  {
    id: 'fig-curve-noaug',
    tab: 'training',
    title: 'Kurva Pelatihan Skenario A (Tanpa Augmentasi)',
    caption: 'Berjalan 74 epoch (terbaik epoch 59: val_acc 83,64%). Terlihat lonjakan val_loss ke 8,1677 pada epoch 2 dan kurva baru menembus 80% setelah epoch 30.',
    src: '/images/model/kurva_training_full_noaug.png',
    width: 2684,
    height: 740,
    alt: 'Grafik loss, akurasi, dan Top-3 akurasi pelatihan Skenario A tanpa augmentasi selama 74 epoch'
  },
  {
    id: 'fig-curve-aug',
    tab: 'training',
    title: 'Kurva Pelatihan Skenario B (Dengan Augmentasi 6x)',
    caption: 'Berjalan 58 epoch (terbaik epoch 43: val_acc 86,84%). Konvergen lebih cepat dan stabil, sudah melewati val_acc 80% sejak epoch 7 dengan gap menyempit ke 9,80%.',
    src: '/images/model/kurva_training_full_aug.png',
    width: 2681,
    height: 740,
    alt: 'Grafik loss, akurasi, dan Top-3 akurasi pelatihan Skenario B dengan augmentasi 6 kali lipat selama 58 epoch'
  },
  {
    id: 'fig-compare-2',
    tab: 'training',
    title: 'Perbandingan 4 Metrik Utama Skenario A vs Skenario B',
    caption: 'Skenario B unggul konsisten pada Test Accuracy (+1,27%), Macro Precision (+1,04%), Macro Recall (+1,26%), dan Macro F1-Score (+1,11%).',
    src: '/images/model/perbandingan_2_skenario.png',
    width: 1784,
    height: 883,
    alt: 'Diagram batang perbandingan accuracy, macro precision, macro recall, dan macro F1 antara Skenario A dan Skenario B'
  },
  {
    id: 'fig-weak-15',
    tab: 'evaluation',
    title: 'Dampak Augmentasi pada 15 Kelas Terlemah Skenario A',
    caption: '9 dari 15 kelas terlemah naik recall dan 10 dari 15 kelas naik F1-score (rata-rata recall 60,42% -> 65,42%). Kenaikan terbesar pada dal_kasroh, nun_kasroh, dal_fathah, dan dad_dommah (+18,75%).',
    src: '/images/model/kontribusi_augmentasi_kelas_lemah_recall_precision.png',
    width: 2684,
    height: 1031,
    alt: 'Perbandingan horizontal recall, precision, dan F1-score pada 15 kelas terlemah sebelum dan sesudah augmentasi'
  },
  {
    id: 'fig-per-class',
    tab: 'evaluation',
    title: '15 Kelas Recall Terendah vs 15 Kelas Recall Tertinggi (Skenario B)',
    caption: '25 kelas mencapai recall sempurna 100%, sedangkan kelas terlemah didominasi pasangan makhraj berdekatan seperti dzal_dommah (31,25%), zah_kasroh (37,50%), dan zah_dommah (43,75%).',
    src: '/images/model/analisis_per_kelas_full_aug.png',
    width: 2676,
    height: 1181,
    alt: 'Grafik 15 kelas recall terendah dan 15 kelas recall tertinggi pada model Skenario B'
  },
  {
    id: 'fig-cm-aug',
    tab: 'evaluation',
    title: 'Confusion Matrix 84 x 84 Skenario B (Raw Count & Normalized)',
    caption: 'Konsentrasi kuat di sepanjang diagonal utama menandakan akurasi merata di 84 kelas. Klik gambar untuk memperbesar dan memeriksa klaster kesalahan zha dan dzal.',
    src: '/images/model/confusion_matrix_full_aug.png',
    width: 4043,
    height: 1770,
    alt: 'Heatmap confusion matrix 84 kali 84 raw count dan ternormalisasi untuk model Skenario B'
  }
]

export const modelQuestions: DefenseQuestion[] = [
  {
    id: 'q-model-1',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Anti Data Leakage',
    difficulty: 'Kritis',
    question: 'Coba tunjukkan di kode preprocessing bagian mana tepatnya yang menjamin tidak ada data leakage antara train, val, dan test?',
    shortAnswer:
      'Ada tiga titik kode eksplisit: (1) GroupShuffleSplit(groups=df["participant_id"]) disertai 3 baris assert overlap == 0 di Cell 13-14; (2) loop augmentasi di Cell 29 hanya dijalankan pada train_audio dengan assert val == 1345 & test == 1343; (3) compute_normalization_stats() di Cell 41 hanya memanggil .mean() dan .std() pada X_train.',
    talkingPoints: [
      'Cell 9 mengekstrak participant_id dari nama file menggunakan regex sebelum split.',
      'Cell 18 menghitung persentil ke-99 durasi (1,12 dtk) hanya dari train_df, bukan seluruh dataset (mencegah data snooping).',
      'Statistik normalisasi Skenario A dan Skenario B juga dipisah (mean_full_noaug vs mean_full_aug) sehingga tidak saling mencemari.'
    ],
    evidenceRef: 'notebook_preprosesing_final.ipynb (Cell 9, 13-14, 18, 29, 41)'
  },
  {
    id: 'q-model-2',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Ekstraksi MFCC',
    difficulty: 'Menengah',
    question: 'Dari mana angka dimensi waktu 121 frame pada shape fitur (3, 13, 121) berasal di kode Anda?',
    shortAnswer:
      'Dari rumus 1 + (MAX_LEN // HOP_LEN) = 1 + (19.200 // 160) = 121 frame, karena audio diseragamkan ke 1,2 detik pada 16.000 Hz (19.200 sampel) dan librosa.feature.mfcc secara default menggunakan center=True dengan hop_length 160 sampel (10 ms).',
    talkingPoints: [
      'win_length = 0,020 * 16.000 = 320 sampel (20 ms) dengan jendela Hamming.',
      'n_fft = 512 dipilih sebagai pangkat dua terkecil yang lebih besar atau sama dengan win_length (320) agar perhitungan FFT efisien.',
      'Shape (3, 13, 121) berarti 3 kanal (MFCC, Delta, Delta-Delta), 13 koefisien cepstral, dan 121 frame waktu.'
    ],
    evidenceRef: 'notebook_preprosesing_final.ipynb (Cell 33) & preprocessing_params.json'
  },
  {
    id: 'q-model-3',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Normalisasi',
    difficulty: 'Kritis',
    question: 'Di Cell 41 notebook preprocessing ada variabel PER_CHANNEL_NORM = False. Kenapa Anda memakai Z-score global (1 mean & 1 std skalar), bukan per-channel?',
    shortAnswer:
      'Agar konsisten dengan pipeline eksperimen yang sudah disinkronkan dengan backend FastAPI, dan tetap menjaga proporsi relatif energi antara kanal MFCC utama dengan kanal turunan Delta/Delta-Delta.',
    talkingPoints: [
      'Mean global Skenario B = -9,2670 dan std global = 59,9556 menghasilkan distribusi data latih akhir tepat mean 0,0000 dan std 1,0000.',
      'Nilai skalar yang sama disimpan dalam norm_mean_full_aug.npy dan norm_std_full_aug.npy lalu langsung dipakai di ml_service.py tanpa risiko mismatch dimensi broadcasting.',
      'Di dalam kode juga sudah disediakan opsi per-channel sebagai bahan eksplorasi pada penelitian lanjutan.'
    ],
    evidenceRef: 'notebook_preprosesing_final.ipynb (Cell 40-41)'
  },
  {
    id: 'q-model-4',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Augmentasi Audio',
    difficulty: 'Menengah',
    question: 'Bagaimana kode add_gaussian_noise() memastikan derau yang ditambahkan benar-benar berskala SNR 20 dB dan tidak merusak sinyal?',
    shortAnswer:
      'Dengan menghitung daya sinyal rata-rata p_signal = mean(y^2), lalu menurunkan daya derau melalui rumus p_noise = p_signal / 10^(20/10) = p_signal / 100, membangkitkan noise berdistribusi normal dengan deviasi sqrt(p_noise), dan memotong hasilnya dengan np.clip(-1.0, 1.0).',
    talkingPoints: [
      'Pada SNR 20 dB, daya sinyal 100 kali lebih kuat daripada daya derau (amplitudo sinyal ~10x amplitudo derau), sehingga lafal huruf tetap jelas terdengar.',
      'Di Cell 28 dilakukan sanity check langsung terhadap SNR aktual sampel pertama untuk memverifikasi ketepatan rumus.',
      'Generator rng = np.random.default_rng(42) membuat derau 100% reproducible jika notebook dijalankan ulang.'
    ],
    evidenceRef: 'notebook_preprosesing_final.ipynb (Cell 27-28)'
  },
  {
    id: 'q-model-5',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Tensor & Arsitektur',
    difficulty: 'Dasar',
    question: 'Kenapa di notebook training dilakukan np.transpose(X_train, (0, 2, 3, 1)) sebelum masuk ke build_cnn_model()?',
    shortAnswer:
      'Karena saat ekstraksi di preprocessing, np.stack([mfcc, delta, delta2], axis=0) menghasilkan format channels-first (N, 3, 13, 121), sedangkan Conv2D di TensorFlow/Keras secara default menerima format channels-last (N, tinggi, lebar, kanal) yaitu (N, 13, 121, 3).',
    talkingPoints: [
      'Dengan transpose (0, 2, 3, 1), sumbu 0 tetap jumlah sampel N, sumbu 1 menjadi 13 koefisien MFCC, sumbu 2 menjadi 121 frame waktu, dan sumbu 3 menjadi 3 kanal fitur (analog RGB).',
      'Baris assert INPUT_SHAPE == (13, 121, 3) memastikan bentuk masukan tidak pernah keliru.'
    ],
    evidenceRef: 'notebook_training_aug_final.ipynb (Cell 8)'
  },
  {
    id: 'q-model-6',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Arsitektur CNN',
    difficulty: 'Menengah',
    question: 'Dalam build_cnn_model(), kenapa BatchNormalization diletakkan sebelum Activation("relu") dan kenapa ada 2.944 parameter non-trainable?',
    shortAnswer:
      'Menaruh BatchNormalization sebelum ReLU menstabilkan distribusi aktivasi pra-non-linearitas sehingga mengurangi internal covariate shift dan mempercepat konvergensi. Adapun 2.944 parameter non-trainable adalah statistik moving mean dan moving variance milik seluruh lapisan BatchNormalization yang dipakai saat inferensi.',
    talkingPoints: [
      'Total parameter model adalah 872.564: 869.620 trainable (bobot/bias Conv2D, Dense, serta gamma/beta BatchNorm) dan 2.944 non-trainable (moving_mean & moving_variance BatchNorm).',
      'Saat inferensi di server, BatchNormalization otomatis menggunakan statistik moving mean/variance tersebut, bukan statistik batch tunggal.'
    ],
    evidenceRef: 'notebook_training_aug_final.ipynb (Cell 10)'
  },
  {
    id: 'q-model-7',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Training Callbacks',
    difficulty: 'Menengah',
    question: 'Kenapa EarlyStopping, ReduceLROnPlateau, dan ModelCheckpoint semuanya memantau val_accuracy (bukan val_loss)?',
    shortAnswer:
      'Karena pada pelatihan dengan regularisasi L2 dan distribusi Softmax tajam, val_loss dapat mulai naik tipis sementara ketepatan klasifikasi (val_accuracy) masih meningkat. Memantau val_accuracy memastikan bobot yang disimpan benar-benar menghasilkan ketepatan prediksi tertinggi di data validasi.',
    talkingPoints: [
      'Ketiga callback disinkronkan lewat satu variabel CHECKPOINT_MONITOR = "val_accuracy" agar tidak ada konflik antara bobot yang disimpan checkpoint dan bobot yang dipulihkan EarlyStopping.',
      'Skenario A dan Skenario B memakai konfigurasi callback 100% seragam agar perbandingan eksperimen adil.'
    ],
    evidenceRef: 'notebook_training_aug_final.ipynb (Cell 4, 12)'
  },
  {
    id: 'q-model-8',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Ekspor TFLite',
    difficulty: 'Kritis',
    question: 'Bagaimana kode TFLiteConverter mengecilkan model dari 10,6 MB (.keras) menjadi 0,90 MB (.tflite), dan apakah itu merusak akurasi?',
    shortAnswer:
      'Melalui baris converter.optimizations = [tf.lite.Optimize.DEFAULT] yang menerapkan dynamic range quantization: bobot model dikonversi dari float32 (32-bit) ke int8 (8-bit) saat disimpan, lalu didekuantisasi dinamis saat komputasi. Selain memangkas ukuran ~4x dari bobot saja (dan menghilangkan state optimizer Adam yang ikut tersimpan di file .keras), penurunannya terhadap akurasi sangat minimal.',
    talkingPoints: [
      'File .keras (10,6 MB) juga menyimpan graf pelatihan dan state optimizer Adam (momentum m & v untuk tiap parameter), sedangkan .tflite (0,90 MB) hanya menyimpan graf inferensi terkuantisasi.',
      'Hasilnya, model sangat ringan dimuat di RAM VPS dan waktu inferensi median hanya ~4,6 ms.'
    ],
    evidenceRef: 'notebook_training_aug_final.ipynb (Cell 26)'
  },
  {
    id: 'q-model-9',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Evaluasi 84 Kelas',
    difficulty: 'Menengah',
    question: 'Pada hasil 84 kelas, kelas ba_dommah mengalami penurunan F1 paling besar (-28,98%, dari 88,24% ke 59,26%). Bagaimana Anda membacanya?',
    shortAnswer:
      'Pada data uji yang hanya berisi 16 sampel per kelas, pergeseran 6-7 sampel saja pada kelas tertentu sudah mengubah recall sebesar ~40%. Penurunan di kelas tertentu (31 kelas turun vs 44 kelas naik) menunjukkan trade-off augmentasi: secara makro model lebih general pada 84 kelas (+1,11% Macro F1 dan +1,27% Test Accuracy), tetapi variasi pitch tidak seragam membantu semua konsonan.',
    talkingPoints: [
      'Secara keseluruhan, kelas yang meningkat F1-nya jauh lebih banyak (44 kelas) daripada yang turun (31 kelas), dan kelas ber-recall 100% naik dari 17 menjadi 25 kelas.',
      'Kelas seperti jim_kasroh (+24,32% F1), nun_kasroh (+22,79% F1), dan ba_fathah (+19,55% F1) justru melonjak sangat tajam setelah augmentasi.'
    ],
    evidenceRef: 'perbandingan_performa_aug_vs_noaug_full.csv & Bab IV Subbab B.3'
  },
  {
    id: 'q-model-10',
    chapterId: 'kode-model',
    chapterLabel: 'Kode Model',
    category: 'Perhitungan Output & Parameter',
    difficulty: 'Kritis',
    question: 'Coba jelaskan cara menghitung Output Shape dan jumlah parameter pada model CNN Anda (total 872.564), serta dari mana saja asal parameter trainable (869.620) dan non-trainable (2.944)?',
    shortAnswer:
      'Output Shape dijaga tetap oleh Conv2D padding="same", dibagi dua (pembulatan ke bawah) oleh tiap MaxPooling2D(2,2) dari (13,121) -> (6,60) -> (3,30) -> (1,15), lalu diringkas GAP menjadi vektor 256. Total 872.564 parameter terdiri atas 869.620 trainable (Conv2D 582.176 + Dense 284.500 + gamma/beta 9 lapis BatchNorm 2.944) dan 2.944 non-trainable (100% dari moving_mean dan moving_variance 9 lapis BatchNorm).',
    talkingPoints: [
      'Rumus Conv2D: ((kH x kW x C_in) + 1 bias) x F. Contoh: conv1 = (3x3x3 + 1) x 32 = 896; conv1b = (3x3x32 + 1) x 32 = 9.248; conv4 = (3x3x128 + 1) x 256 = 295.168. Total 7 lapis Conv2D = 582.176 (semuanya trainable).',
      'Rumus Dense: (N_in + 1 bias) x N_out. Contoh: dense1 = (256+1)x512 = 131.584; dense2 = (512+1)x256 = 131.328; output = (256+1)x84 = 21.588. Total 3 lapis Dense = 284.500 (semuanya trainable).',
      'Rumus BatchNormalization: 4 x C (2xC trainable: gamma & beta; 2xC non-trainable: moving_mean & moving_variance). Total 9 lapis BN (32+32+64+64+128+128+256+512+256 = 1.472 kanal) -> 4 x 1.472 = 5.888 (2.944 trainable + 2.944 non-trainable).',
      'Layer dengan 0 parameter: InputLayer, Activation (ReLU), MaxPooling2D, Dropout, dan GlobalAveragePooling2D karena hanya melakukan transformasi matematis/seleksi tanpa bobot yang dipelajari.',
      'Cek jumlah akhir: 869.620 (trainable) + 2.944 (non-trainable) = 872.564 parameter.'
    ],
    evidenceRef: 'notebook_training_aug_final.ipynb (Cell 10, model.summary())',
    trapNote: 'Penguji sering menunjuk acak 1 baris di tabel model.summary() (misalnya conv1 = 896 atau bn1 = 128) lalu menyuruh menghitung di tempat. Cukup ingat 3 rumus: Conv2D = (3x3xC_in + 1) x F, Dense = (N_in + 1) x N_out, dan BatchNorm = 4 x C (separuh trainable, separuh non-trainable).'
  }
]
