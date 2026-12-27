<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  cnnParamCalculation,
  codeBlocks,
  experimentFigures,
  modelArtifacts,
  modelMeta,
  modelQuestions,
  pipelineStages,
  type ExperimentFigure
} from '../data/code/modelFinal'
import { modelClassPerf } from '../data/code/modelClassPerf'
import CodeBlockCard from '../components/CodeBlockCard.vue'
import ImageLightboxModal from '../components/ImageLightboxModal.vue'
import QuestionCard from '../components/QuestionCard.vue'

type ModelTab = 'preprocessing' | 'training' | 'evaluation'

const activeTab = ref<ModelTab>('preprocessing')
const activeFigure = ref<ExperimentFigure | null>(null)
const expandAllQuestions = ref(false)

// 84-class explorer filters
const classSearch = ref('')
const classFilter = ref<'all' | 'improved' | 'declined' | 'perfect' | 'weak'>('all')
const classSort = ref<'rB_asc' | 'dF1_desc' | 'dF1_asc' | 'label_asc'>('rB_asc')

const preprocessingBlocks = computed(() =>
  codeBlocks.filter((b) => b.tab === 'preprocessing')
)
const trainingBlocks = computed(() =>
  codeBlocks.filter((b) => b.tab === 'training')
)

const preprocessingFigures = computed(() =>
  experimentFigures.filter((f) => f.tab === 'preprocessing')
)
const trainingFigures = computed(() =>
  experimentFigures.filter((f) => f.tab === 'training')
)
const evaluationFigures = computed(() =>
  experimentFigures.filter((f) => f.tab === 'evaluation')
)

const filteredClasses = computed(() => {
  const q = classSearch.value.trim().toLowerCase()
  const list = modelClassPerf.filter((row) => {
    if (q && !row.label.toLowerCase().includes(q)) return false
    if (classFilter.value === 'improved' && row.dF1 <= 0) return false
    if (classFilter.value === 'declined' && row.dF1 >= 0) return false
    if (classFilter.value === 'perfect' && row.rB < 100) return false
    if (classFilter.value === 'weak' && row.rB >= 70) return false
    return true
  })

  return [...list].sort((a, b) => {
    if (classSort.value === 'rB_asc') return a.rB - b.rB || a.f1B - b.f1B
    if (classSort.value === 'dF1_desc') return b.dF1 - a.dF1
    if (classSort.value === 'dF1_asc') return a.dF1 - b.dF1
    return a.label.localeCompare(b.label)
  })
})

function resetClassFilters() {
  classSearch.value = ''
  classFilter.value = 'all'
  classSort.value = 'rB_asc'
}

function formatDelta(val: number): string {
  const fixed = val.toFixed(2).replace('.', ',')
  return val > 0 ? `+${fixed}%` : `${fixed}%`
}

function formatPct(val: number): string {
  return `${val.toFixed(2).replace('.', ',')}%`
}
</script>

<template>
  <div class="space-y-10">
    <!-- Header -->
    <header class="pb-8 border-b border-[var(--border-subtle)] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>BEDAH KODE · MODEL AI (MODEL_FINAL)</span>
        <span>3 NOTEBOOK COLAB · TENSORFLOW 2.21 · LIBROSA</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ modelMeta.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ modelMeta.subtitle }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#pertanyaan-model"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
          style="background-color: var(--brand); color: var(--brand-on);"
        >
          Langsung ke Pertanyaan Kode Model ({{ modelQuestions.length }})
        </a>
        <RouterLink
          to="/naskah/bab-4"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Bandingkan dengan Bab 4
        </RouterLink>
      </div>

      <!-- 4 Key Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
        <div
          v-for="(stat, idx) in modelMeta.keyStats"
          :key="idx"
          class="surface-card rounded-xl p-4"
        >
          <p class="text-xs text-[var(--ink-muted)]">{{ stat.label }}</p>
          <p class="mt-1.5 font-mono-num text-xl font-semibold text-[var(--ink-primary)]">
            {{ stat.value }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{{ stat.note }}</p>
        </div>
      </div>
    </header>

    <!-- 6-Step Pipeline Map -->
    <section class="space-y-3">
      <h2 class="text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
        Peta Alur Pipeline (Preprocessing hingga TFLite)
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div
          v-for="stage in pipelineStages"
          :key="stage.step"
          class="surface-muted rounded-xl p-4 space-y-1.5"
        >
          <div class="flex items-center gap-2">
            <span class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">{{ stage.step }}</span>
            <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ stage.name }}</p>
          </div>
          <p class="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ stage.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- 3-Tab Switcher -->
    <div class="space-y-8">
      <div
        role="tablist"
        aria-label="Bagian bedah kode model"
        class="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
      >
        <button
          id="tab-prep"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'preprocessing'"
          aria-controls="panel-prep"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'preprocessing'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'preprocessing'"
        >
          1. Preprocessing & Augmentasi
        </button>

        <button
          id="tab-train"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'training'"
          aria-controls="panel-train"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'training'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'training'"
        >
          2. Arsitektur CNN, Training & TFLite
        </button>

        <button
          id="tab-eval"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'evaluation'"
          aria-controls="panel-eval"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'evaluation'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'evaluation'"
        >
          3. Evaluasi 84 Kelas & Grafik
        </button>
      </div>

      <!-- TAB 1: PREPROCESSING & AUGMENTATION -->
      <section
        v-if="activeTab === 'preprocessing'"
        id="panel-prep"
        role="tabpanel"
        aria-labelledby="tab-prep"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in preprocessingBlocks" :key="block.id" :block="block" />

        <div class="space-y-4">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Visualisasi Hasil Augmentasi MFCC (Sampel Asli Notebook)
          </h2>
          <div v-for="fig in preprocessingFigures" :key="fig.id" class="surface-card rounded-xl overflow-hidden">
            <div class="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <h3 class="text-lg font-semibold text-[var(--ink-primary)]">{{ fig.title }}</h3>
              <button
                type="button"
                class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
                @click="activeFigure = fig"
              >
                Perbesar Gambar
              </button>
            </div>
            <div class="p-4 bg-white">
              <img
                :src="fig.src"
                :alt="fig.alt"
                :width="fig.width"
                :height="fig.height"
                loading="lazy"
                class="w-full h-auto rounded block"
              />
            </div>
            <p class="px-5 py-3.5 text-sm text-[var(--ink-secondary)] bg-[var(--bg-muted)]">
              {{ fig.caption }}
            </p>
          </div>
        </div>
      </section>

      <!-- TAB 2: ARCHITECTURE, TRAINING, TFLITE -->
      <section
        v-else-if="activeTab === 'training'"
        id="panel-train"
        role="tabpanel"
        aria-labelledby="tab-train"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in trainingBlocks" :key="block.id" :block="block" />

        <!-- Cara Menghitung Output Shape & Parameter CNN -->
        <div class="surface-card rounded-xl p-5 sm:p-6 space-y-5">
          <div class="space-y-1.5">
            <p class="text-xs font-mono-num uppercase tracking-wider text-[var(--brand)] font-semibold">
              Bedah model.summary()
            </p>
            <h2 class="text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              Cara Menghitung Output Shape, Trainable & Non-Trainable Parameters
            </h2>
            <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Rincian rumus matematis di balik setiap angka pada tabel <code class="font-mono-num">model.summary()</code> sehingga mudah dihitung ulang di depan penguji.
            </p>
          </div>

          <!-- 3 Summary Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div
              v-for="(item, idx) in cnnParamCalculation.summary"
              :key="idx"
              class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-4 space-y-1.5"
            >
              <p class="text-xs font-medium text-[var(--ink-muted)]">{{ item.label }}</p>
              <p class="font-mono-num text-xl font-semibold text-[var(--brand)]">{{ item.value }}</p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">{{ item.detail }}</p>
            </div>
          </div>

          <!-- Rumus Cepat per Jenis Layer -->
          <div class="space-y-2.5">
            <h3 class="text-sm font-semibold text-[var(--ink-primary)]">
              Rumus Cepat Output Shape & Param # per Jenis Lapisan
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div
                v-for="(f, idx) in cnnParamCalculation.formulas"
                :key="idx"
                class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1.5"
              >
                <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ f.layerType }}</p>
                <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span class="font-semibold text-[var(--ink-primary)]">Output:</span> {{ f.outputRule }}
                </p>
                <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span class="font-semibold text-[var(--ink-primary)]">Param #:</span> {{ f.paramRule }}
                </p>
              </div>
            </div>
          </div>

          <!-- Tabel Rincian Lengkap Semua Lapisan -->
          <div class="space-y-2">
            <h3 class="text-sm font-semibold text-[var(--ink-primary)]">
              Tabel Rincian Hitungan Tiap Lapisan (Verifikasi Total 872.564)
            </h3>
            <div class="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
              <table class="w-full text-left border-collapse text-xs sm:text-sm min-w-[740px]">
                <thead>
                  <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    <th class="py-2.5 px-3">Layer</th>
                    <th class="py-2.5 px-3">Output Shape</th>
                    <th class="py-2.5 px-3">Rumus Hitung</th>
                    <th class="py-2.5 px-3 text-right">Total</th>
                    <th class="py-2.5 px-3 text-right">Trainable</th>
                    <th class="py-2.5 px-3 text-right">Non-Train</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--border-subtle)]">
                  <tr v-for="(row, rIdx) in cnnParamCalculation.layers" :key="rIdx">
                    <td class="py-2 px-3 font-mono-num font-medium text-[var(--ink-primary)] whitespace-nowrap">{{ row.layer }}</td>
                    <td class="py-2 px-3 font-mono-num text-[var(--ink-secondary)] whitespace-nowrap">{{ row.outputShape }}</td>
                    <td class="py-2 px-3 text-[var(--ink-secondary)]">{{ row.formula }}</td>
                    <td class="py-2 px-3 font-mono-num text-right font-semibold text-[var(--ink-primary)]">{{ row.total }}</td>
                    <td class="py-2 px-3 font-mono-num text-right text-[var(--ink-secondary)]">{{ row.trainable }}</td>
                    <td
                      class="py-2 px-3 font-mono-num text-right"
                      :class="row.nonTrainable !== '0' ? 'font-semibold text-[var(--brand)]' : 'text-[var(--ink-muted)]'"
                    >
                      {{ row.nonTrainable }}
                    </td>
                  </tr>
                  <tr class="bg-[var(--brand-soft)]/50 font-semibold">
                    <td class="py-2.5 px-3 text-[var(--ink-primary)]" colspan="3">
                      TOTAL KESELURUHAN (7 Conv2D + 3 Dense + 9 BatchNormalization)
                    </td>
                    <td class="py-2.5 px-3 font-mono-num text-right text-[var(--brand)]">872.564</td>
                    <td class="py-2.5 px-3 font-mono-num text-right text-[var(--ink-primary)]">869.620</td>
                    <td class="py-2.5 px-3 font-mono-num text-right text-[var(--brand)]">2.944</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="text-xs text-[var(--ink-muted)]">
              Catatan: Lapisan ReLU dan Dropout bernilai 0 parameter dengan Output Shape tetap sama seperti lapisan sebelumnya sehingga diringkas pada baris pool/blok masing-masing.
            </p>
          </div>
        </div>

        <!-- Training Curves & Comparison Gallery -->
        <div class="space-y-5">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Grafik Kurva Pelatihan & Perbandingan Skenario (Asli Notebook)
          </h2>
          <div class="space-y-5">
            <div v-for="fig in trainingFigures" :key="fig.id" class="surface-card rounded-xl overflow-hidden">
              <div class="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <h3 class="text-lg font-semibold text-[var(--ink-primary)]">{{ fig.title }}</h3>
                <button
                  type="button"
                  class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
                  @click="activeFigure = fig"
                >
                  Perbesar Gambar
                </button>
              </div>
              <div class="p-4 bg-white">
                <img
                  :src="fig.src"
                  :alt="fig.alt"
                  :width="fig.width"
                  :height="fig.height"
                  loading="lazy"
                  class="w-full h-auto rounded block"
                />
              </div>
              <p class="px-5 py-3.5 text-sm text-[var(--ink-secondary)] bg-[var(--bg-muted)]">
                {{ fig.caption }}
              </p>
            </div>
          </div>
        </div>

        <!-- Artifacts Table -->
        <div class="space-y-3">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Daftar Artefak Ekspor Model (`hijaiyah_model_final/`)
          </h2>
          <div class="overflow-x-auto surface-card rounded-xl">
            <table class="w-full text-left border-collapse text-sm min-w-[560px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  <th class="p-3.5">Nama Berkas</th>
                  <th class="p-3.5">Ukuran</th>
                  <th class="p-3.5">Peran di Pipeline / Produksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)]">
                <tr v-for="art in modelArtifacts" :key="art.file">
                  <td class="p-3.5 font-mono-num text-xs sm:text-sm font-medium text-[var(--ink-primary)]">{{ art.file }}</td>
                  <td class="p-3.5 font-mono-num text-xs sm:text-sm text-[var(--brand-ink)]">{{ art.size }}</td>
                  <td class="p-3.5 text-[var(--ink-secondary)]">{{ art.role }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- TAB 3: 84-CLASS EXPLORER & EVALUATION FIGURES -->
      <section
        v-else
        id="panel-eval"
        role="tabpanel"
        aria-labelledby="tab-eval"
        class="space-y-8"
      >
        <!-- Interactive 84-class Performance Explorer -->
        <div class="space-y-4">
          <div>
            <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
              Explorer Performa 84 Kelas (Skenario A vs Skenario B)
            </h2>
            <p class="mt-1 text-sm text-[var(--ink-secondary)]">
              Data lengkap dari <code class="font-mono-num text-xs">perbandingan_performa_aug_vs_noaug_full.csv</code>. Cari huruf tertentu atau urutkan dari recall terendah untuk melatih analisis kesalahan saat sidang.
            </p>
          </div>

          <div class="surface-card rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label for="class-search" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
                Cari Kelas Huruf
              </label>
              <input
                id="class-search"
                v-model="classSearch"
                type="search"
                placeholder="Misal: zah, dzal, nun, ba..."
                class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div>
              <label for="class-filter" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
                Filter Perubahan
              </label>
              <select
                id="class-filter"
                v-model="classFilter"
                class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
              >
                <option value="all">Semua 84 Kelas</option>
                <option value="improved">F1 Naik Setelah Augmentasi (44)</option>
                <option value="declined">F1 Turun Setelah Augmentasi (31)</option>
                <option value="perfect">Recall Skenario B = 100% (25)</option>
                <option value="weak">Recall Skenario B &lt; 70% (14)</option>
              </select>
            </div>

            <div>
              <label for="class-sort" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
                Urutkan Berdasarkan
              </label>
              <select
                id="class-sort"
                v-model="classSort"
                class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
              >
                <option value="rB_asc">Recall Skenario B Terendah</option>
                <option value="dF1_desc">Kenaikan F1 Tertinggi</option>
                <option value="dF1_asc">Penurunan F1 Terbesar</option>
                <option value="label_asc">Nama Kelas (A - Z)</option>
              </select>
            </div>
          </div>

          <div class="flex items-center justify-between text-xs sm:text-sm text-[var(--ink-secondary)]">
            <span>
              Menampilkan <strong class="font-mono-num text-[var(--ink-primary)]">{{ filteredClasses.length }}</strong> dari 84 kelas
            </span>
            <button
              v-if="classSearch.trim() || classFilter !== 'all' || classSort !== 'rB_asc'"
              type="button"
              class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
              @click="resetClassFilters"
            >
              Reset Filter
            </button>
          </div>

          <div v-if="filteredClasses.length === 0" class="surface-card rounded-xl p-8 text-center space-y-3">
            <p class="text-base font-semibold text-[var(--ink-primary)]">
              Tidak ada kelas huruf yang cocok dengan pencarian "{{ classSearch }}"
            </p>
            <p class="text-sm text-[var(--ink-secondary)]">
              Gunakan nama label di dataset seperti zah, dzal, dad, dal, nun, atau alif.
            </p>
            <button
              type="button"
              class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
              @click="resetClassFilters"
            >
              Tampilkan Semua 84 Kelas
            </button>
          </div>

          <div v-else class="overflow-x-auto surface-card rounded-xl max-h-[520px] overflow-y-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
              <thead class="sticky top-0 bg-[var(--bg-muted)] border-b border-[var(--border-subtle)] text-[var(--ink-secondary)]">
                <tr>
                  <th class="p-3 font-semibold">Kelas</th>
                  <th class="p-3 font-semibold">Recall A</th>
                  <th class="p-3 font-semibold">Recall B</th>
                  <th class="p-3 font-semibold">F1 A</th>
                  <th class="p-3 font-semibold">F1 B</th>
                  <th class="p-3 font-semibold">Selisih F1</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)] font-mono-num">
                <tr v-for="row in filteredClasses" :key="row.label">
                  <td class="p-3 font-medium text-[var(--ink-primary)]">{{ row.label }}</td>
                  <td class="p-3 text-[var(--ink-secondary)]">{{ formatPct(row.rA) }}</td>
                  <td class="p-3 font-semibold text-[var(--ink-primary)]">{{ formatPct(row.rB) }}</td>
                  <td class="p-3 text-[var(--ink-secondary)]">{{ formatPct(row.f1A) }}</td>
                  <td class="p-3 font-semibold text-[var(--ink-primary)]">{{ formatPct(row.f1B) }}</td>
                  <td class="p-3 font-semibold">
                    <span
                      :style="
                        row.dF1 > 0
                          ? 'color: var(--brand-ink);'
                          : row.dF1 < 0
                            ? 'color: var(--accent-ink);'
                            : 'color: var(--ink-muted);'
                      "
                    >
                      {{ formatDelta(row.dF1) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Evaluation Figures Gallery -->
        <div class="space-y-5">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Grafik Evaluasi & Confusion Matrix 84 x 84 (Klik untuk Perbesar)
          </h2>
          <div v-for="fig in evaluationFigures" :key="fig.id" class="surface-card rounded-xl overflow-hidden">
            <div class="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <h3 class="text-lg font-semibold text-[var(--ink-primary)]">{{ fig.title }}</h3>
              <button
                type="button"
                class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
                @click="activeFigure = fig"
              >
                Perbesar Gambar
              </button>
            </div>
            <div class="p-4 bg-white">
              <img
                :src="fig.src"
                :alt="fig.alt"
                :width="fig.width"
                :height="fig.height"
                loading="lazy"
                class="w-full h-auto rounded block"
              />
            </div>
            <p class="px-5 py-3.5 text-sm text-[var(--ink-secondary)] bg-[var(--bg-muted)]">
              {{ fig.caption }}
            </p>
          </div>
        </div>
      </section>
    </div>

    <!-- Contextual Technical Questions for model_final -->
    <section id="pertanyaan-model" class="pt-6 border-t-2 border-[var(--border-strong)] space-y-5 scroll-mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            LATIHAN TANYA JAWAB TEKNIS · MODEL_FINAL
          </p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Pertanyaan & Pembahasan Kode Model ({{ modelQuestions.length }} Soal)
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Fokus pada baris kode Python, rumus MFCC/SNR, dimensi tensor, callback pelatihan, dan kuantisasi TFLite.
          </p>
        </div>

        <button
          type="button"
          class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
          @click="expandAllQuestions = !expandAllQuestions"
        >
          {{ expandAllQuestions ? 'Tutup Semua Pembahasan' : 'Buka Semua Pembahasan' }}
        </button>
      </div>

      <div class="space-y-4">
        <QuestionCard
          v-for="(q, idx) in modelQuestions"
          :key="`${q.id}-${expandAllQuestions}`"
          :question="q"
          :index-number="idx + 1"
          :default-open="expandAllQuestions"
        />
      </div>
    </section>

    <ImageLightboxModal :figure="activeFigure" @close="activeFigure = null" />
  </div>
</template>
