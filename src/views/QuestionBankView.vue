<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { allQuestions, chapters } from '../data'
import type { DefenseQuestion, QuestionDifficulty } from '../types/study'
import { useStudyStore } from '../composables/useStudyStore'
import QuestionCard from '../components/QuestionCard.vue'

const route = useRoute()
const { isQuestionMastered, toggleQuestionMastered } = useStudyStore()

// Tabs: browse | simulate
const activeTab = ref<'browse' | 'simulate'>('browse')

// Browse filters
const selectedChapter = ref<string>('all')
const selectedDifficulty = ref<'all' | QuestionDifficulty>('all')
const selectedStatus = ref<'all' | 'unmastered' | 'mastered'>('all')
const keyword = ref('')
const highlightedId = ref<string | null>(null)

watch(
  () => route.query.q,
  (qParam) => {
    if (typeof qParam === 'string' && qParam) {
      activeTab.value = 'browse'
      highlightedId.value = qParam
      selectedChapter.value = 'all'
      selectedDifficulty.value = 'all'
      selectedStatus.value = 'all'
      keyword.value = ''
    }
  },
  { immediate: true }
)

const filteredQuestions = computed(() => {
  const qText = keyword.value.trim().toLowerCase()
  return allQuestions.filter((item) => {
    if (selectedChapter.value !== 'all' && item.chapterId !== selectedChapter.value) return false
    if (selectedDifficulty.value !== 'all' && item.difficulty !== selectedDifficulty.value) return false
    const mastered = isQuestionMastered(item.id)
    if (selectedStatus.value === 'mastered' && !mastered) return false
    if (selectedStatus.value === 'unmastered' && mastered) return false
    if (qText) {
      const hay = [item.question, item.shortAnswer, item.category, item.evidenceRef, ...item.talkingPoints]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(qText)) return false
    }
    return true
  })
})

function resetFilters() {
  selectedChapter.value = 'all'
  selectedDifficulty.value = 'all'
  selectedStatus.value = 'all'
  keyword.value = ''
  highlightedId.value = null
}

// Simulation mode state
const simCount = ref<number>(5)
const simScope = ref<'all' | 'critical' | 'unmastered'>('all')
const simSecondsPerQuestion = ref<number>(90)

const simState = ref<'setup' | 'running' | 'finished'>('setup')
const simQueue = ref<DefenseQuestion[]>([])
const simIndex = ref(0)
const simReveal = ref(false)
const simRemaining = ref(90)
const simPaused = ref(false)
const simResults = ref<{ id: string; question: string; status: 'lancar' | 'ulang' }[]>([])
let timerHandle: number | null = null

const currentSimQuestion = computed(() => simQueue.value[simIndex.value] ?? null)

const simCandidatePool = computed(() => {
  if (simScope.value === 'critical') {
    return allQuestions.filter((q) => q.difficulty === 'Kritis')
  }
  if (simScope.value === 'unmastered') {
    return allQuestions.filter((q) => !isQuestionMastered(q.id))
  }
  return allQuestions
})

function stopTimer() {
  if (timerHandle !== null) {
    window.clearInterval(timerHandle)
    timerHandle = null
  }
}

function startTimer() {
  stopTimer()
  if (simSecondsPerQuestion.value <= 0) return
  simRemaining.value = simSecondsPerQuestion.value
  simPaused.value = false
  timerHandle = window.setInterval(() => {
    if (!simPaused.value && simRemaining.value > 0) {
      simRemaining.value -= 1
    }
  }, 1000)
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function startSimulation() {
  const pool = simCandidatePool.value
  if (pool.length === 0) return
  const picked = shuffleArray(pool).slice(0, Math.min(simCount.value, pool.length))
  simQueue.value = picked
  simIndex.value = 0
  simReveal.value = false
  simResults.value = []
  simState.value = 'running'
  startTimer()
}

function recordSimAnswer(status: 'lancar' | 'ulang') {
  const q = currentSimQuestion.value
  if (!q) return
  simResults.value.push({ id: q.id, question: q.question, status })
  if (status === 'lancar' && !isQuestionMastered(q.id)) {
    toggleQuestionMastered(q.id)
  }
  if (simIndex.value + 1 < simQueue.value.length) {
    simIndex.value += 1
    simReveal.value = false
    startTimer()
  } else {
    stopTimer()
    simState.value = 'finished'
  }
}

function exitSimulation() {
  stopTimer()
  simState.value = 'setup'
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

onBeforeUnmount(() => {
  stopTimer()
})
</script>

<template>
  <div class="space-y-8">
    <header class="pb-6 border-b border-[var(--border-subtle)] space-y-3">
      <h1 class="text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)]">
        Bank Soal & Simulasi Sidang
      </h1>
      <p class="text-base text-[var(--ink-secondary)] max-w-3xl">
        Total {{ allQuestions.length }} pertanyaan dari Bab 1 hingga Bab 5 yang disusun berdasarkan detail metodologi, angka eksperimen, dan titik kritis skripsimu.
      </p>

      <!-- Mode Switcher Tabs -->
      <div
        role="tablist"
        aria-label="Mode latihan bank soal"
        class="pt-2 flex flex-wrap gap-2"
      >
        <button
          id="tab-browse"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'browse'"
          aria-controls="panel-browse"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'browse'
              ? 'background-color: var(--brand); color: #ffffff; border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'browse'"
        >
          <span :class="activeTab === 'browse' ? 'dark:text-[#111315]' : ''">
            Jelajah Bank Soal ({{ allQuestions.length }})
          </span>
        </button>

        <button
          id="tab-simulate"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'simulate'"
          aria-controls="panel-simulate"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'simulate'
              ? 'background-color: var(--brand); color: #ffffff; border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'simulate'"
        >
          <span :class="activeTab === 'simulate' ? 'dark:text-[#111315]' : ''">
            Mode Simulasi Sidang (Timer)
          </span>
        </button>
      </div>
    </header>

    <!-- TAB 1: BROWSE BANK SOAL -->
    <section
      v-if="activeTab === 'browse'"
      id="panel-browse"
      role="tabpanel"
      aria-labelledby="tab-browse"
      class="space-y-6"
    >
      <div class="surface-card rounded-xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label for="filter-keyword" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
            Cari Kata Kunci
          </label>
          <input
            id="filter-keyword"
            v-model="keyword"
            type="search"
            placeholder="Misal: zha, SUS, loss..."
            class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>

        <div>
          <label for="filter-chapter" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
            Filter Bab
          </label>
          <select
            id="filter-chapter"
            v-model="selectedChapter"
            class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">Semua Modul (Bab 1-5 & Kode)</option>
            <option v-for="ch in chapters" :key="ch.id" :value="ch.id">
              {{ ch.roman }}: {{ ch.shortTitle }}
            </option>
            <option value="kode-model">Kode Model AI (model_final)</option>
            <option value="kode-backend">Kode Backend (tarteel-space-api)</option>
            <option value="kode-frontend">Kode Frontend (tarteel-space-frontend)</option>
            <option value="panduan-uny">Panduan Skripsi UNY 2023</option>
          </select>
        </div>

        <div>
          <label for="filter-difficulty" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
            Tingkat Pertanyaan
          </label>
          <select
            id="filter-difficulty"
            v-model="selectedDifficulty"
            class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">Semua Tingkat</option>
            <option value="Dasar">Dasar</option>
            <option value="Menengah">Menengah</option>
            <option value="Kritis">Kritis / Jebakan</option>
          </select>
        </div>

        <div>
          <label for="filter-status" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
            Status Penguasaan
          </label>
          <select
            id="filter-status"
            v-model="selectedStatus"
            class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">Semua Status</option>
            <option value="unmastered">Belum Dikuasai</option>
            <option value="mastered">Sudah Dikuasai</option>
          </select>
        </div>
      </div>

      <div class="flex items-center justify-between text-sm text-[var(--ink-secondary)]">
        <span>
          Menampilkan <strong class="font-mono-num text-[var(--ink-primary)]">{{ filteredQuestions.length }}</strong> dari {{ allQuestions.length }} soal
        </span>
        <button
          v-if="selectedChapter !== 'all' || selectedDifficulty !== 'all' || selectedStatus !== 'all' || keyword.trim()"
          type="button"
          class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
          @click="resetFilters"
        >
          Reset Filter
        </button>
      </div>

      <div
        v-if="filteredQuestions.length === 0"
        class="surface-card rounded-xl p-8 text-center space-y-3"
      >
        <p class="text-lg font-semibold text-[var(--ink-primary)]">
          Tidak ada soal yang cocok dengan filter saat ini
        </p>
        <p class="text-sm text-[var(--ink-secondary)]">
          Coba ubah pilihan bab, tingkat pertanyaan, atau hapus kata kunci pencarian.
        </p>
        <button
          type="button"
          class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
          @click="resetFilters"
        >
          Reset Semua Filter
        </button>
      </div>

      <div v-else class="space-y-4">
        <QuestionCard
          v-for="(q, idx) in filteredQuestions"
          :key="q.id"
          :question="q"
          :index-number="idx + 1"
          :default-open="highlightedId === q.id"
          :show-chapter-tag="true"
        />
      </div>
    </section>

    <!-- TAB 2: SIMULATION MODE -->
    <section
      v-else
      id="panel-simulate"
      role="tabpanel"
      aria-labelledby="tab-simulate"
      class="space-y-6"
    >
      <!-- Setup Screen -->
      <div v-if="simState === 'setup'" class="surface-card rounded-xl p-6 sm:p-8 space-y-6 max-w-2xl">
        <div>
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Atur Sesi Simulasi Sidang
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Sistem akan mengacak pertanyaan satu per satu dengan penghitung waktu agar kamu terbiasa menjawab ringkas dan terstruktur.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label for="sim-count" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
              Jumlah Soal
            </label>
            <select
              id="sim-count"
              v-model.number="simCount"
              class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
            >
              <option :value="5">5 Soal</option>
              <option :value="10">10 Soal</option>
              <option :value="15">15 Soal</option>
            </select>
          </div>

          <div>
            <label for="sim-scope" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
              Cakupan Materi
            </label>
            <select
              id="sim-scope"
              v-model="simScope"
              class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
            >
              <option value="all">Semua Bab ({{ allQuestions.length }})</option>
              <option value="critical">Khusus Soal Kritis</option>
              <option value="unmastered">Soal Belum Dikuasai</option>
            </select>
          </div>

          <div>
            <label for="sim-timer" class="block text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
              Waktu per Soal
            </label>
            <select
              id="sim-timer"
              v-model.number="simSecondsPerQuestion"
              class="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)]"
            >
              <option :value="60">60 detik</option>
              <option :value="90">90 detik</option>
              <option :value="120">120 detik</option>
              <option :value="0">Tanpa Timer</option>
            </select>
          </div>
        </div>

        <div v-if="simCandidatePool.length === 0" class="rounded-lg p-4 surface-muted text-sm text-[var(--ink-secondary)]">
          Tidak ada soal tersedia untuk cakupan "{{ simScope === 'unmastered' ? 'Soal Belum Dikuasai' : simScope }}". Semua soal pada cakupan ini sudah ditandai dikuasai. Pilih cakupan lain untuk tetap berlatih.
        </div>

        <div class="pt-2">
          <button
            type="button"
            :disabled="simCandidatePool.length === 0"
            class="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50"
            style="background-color: var(--brand); color: #ffffff;"
            @click="startSimulation"
          >
            <span class="dark:text-[#111315]">Mulai Simulasi Sekarang</span>
          </button>
        </div>
      </div>

      <!-- Running Simulation -->
      <div v-else-if="simState === 'running' && currentSimQuestion" class="surface-card rounded-xl p-6 sm:p-8 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
          <div class="text-sm font-mono-num text-[var(--ink-secondary)]">
            SOAL {{ simIndex + 1 }} / {{ simQueue.length }} · {{ currentSimQuestion.chapterLabel }} · {{ currentSimQuestion.difficulty }}
          </div>

          <div class="flex items-center gap-2">
            <span
              v-if="simSecondsPerQuestion > 0"
              class="font-mono-num text-base font-semibold px-3 py-1.5 rounded-lg border"
              :style="
                simRemaining <= 15
                  ? 'background-color: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent);'
                  : 'background-color: var(--bg-muted); color: var(--ink-primary); border-color: var(--border-subtle);'
              "
            >
              {{ formatTimer(simRemaining) }}
            </span>
            <button
              v-if="simSecondsPerQuestion > 0"
              type="button"
              class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
              @click="simPaused = !simPaused"
            >
              {{ simPaused ? 'Lanjut Timer' : 'Jeda Timer' }}
            </button>
            <button
              type="button"
              class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]"
              @click="exitSimulation"
            >
              Keluar
            </button>
          </div>
        </div>

        <h2 class="text-xl sm:text-2xl font-semibold leading-snug text-[var(--ink-primary)]">
          {{ currentSimQuestion.question }}
        </h2>

        <div v-if="!simReveal" class="pt-2">
          <button
            type="button"
            class="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold"
            style="background-color: var(--brand); color: #ffffff;"
            @click="simReveal = true"
          >
            <span class="dark:text-[#111315]">Saya Sudah Jawab Lisan, Cek Pembahasan</span>
          </button>
        </div>

        <div v-else class="space-y-5 pt-4 border-t border-[var(--border-subtle)]">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--brand-ink)]">
              Jawaban Inti
            </p>
            <p class="mt-1.5 text-base leading-relaxed text-[var(--ink-primary)]">
              {{ currentSimQuestion.shortAnswer }}
            </p>
          </div>

          <ul class="space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
            <li v-for="(point, idx) in currentSimQuestion.talkingPoints" :key="idx">
              {{ point }}
            </li>
          </ul>

          <p class="text-xs text-[var(--ink-muted)]">Rujukan: {{ currentSimQuestion.evidenceRef }}</p>

          <div class="pt-3 flex flex-wrap gap-3">
            <button
              type="button"
              class="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold"
              style="background-color: var(--brand); color: #ffffff;"
              @click="recordSimAnswer('lancar')"
            >
              <span class="dark:text-[#111315]">Jawab Lancar (Tandai Paham)</span>
            </button>
            <button
              type="button"
              class="min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
              @click="recordSimAnswer('ulang')"
            >
              Masih Ragu (Perlu Diulang)
            </button>
          </div>
        </div>
      </div>

      <!-- Finished Summary -->
      <div v-else class="surface-card rounded-xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Sesi Simulasi Selesai
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Lancar: <strong class="font-mono-num text-[var(--brand-ink)]">{{ simResults.filter((r) => r.status === 'lancar').length }}</strong> dari {{ simResults.length }} soal.
          </p>
        </div>

        <ul class="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-xl overflow-hidden">
          <li
            v-for="(item, idx) in simResults"
            :key="item.id"
            class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
          >
            <span class="text-[var(--ink-primary)]">
              <strong class="font-mono-num mr-2">{{ idx + 1 }}.</strong>{{ item.question }}
            </span>
            <span
              class="text-xs font-semibold px-2.5 py-1 rounded shrink-0 self-start sm:self-center"
              :style="
                item.status === 'lancar'
                  ? 'background-color: var(--brand-soft); color: var(--brand-ink);'
                  : 'background-color: var(--accent-soft); color: var(--accent-ink);'
              "
            >
              {{ item.status === 'lancar' ? 'Lancar' : 'Perlu Diulang' }}
            </span>
          </li>
        </ul>

        <div class="flex flex-wrap gap-3">
          <button
            type="button"
            class="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold"
            style="background-color: var(--brand); color: #ffffff;"
            @click="startSimulation"
          >
            <span class="dark:text-[#111315]">Ulangi Simulasi Baru</span>
          </button>
          <button
            type="button"
            class="min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
            @click="exitSimulation"
          >
            Ubah Pengaturan
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
