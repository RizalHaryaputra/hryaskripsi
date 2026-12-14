<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { allQuestions, allSectionIds, chapters } from '../data'
import { cheatSheetMetrics, phaseRoadmap, thesisAlignment, thesisMeta } from '../data/overview'
import { useStudyStore } from '../composables/useStudyStore'
import QuestionCard from '../components/QuestionCard.vue'

const { masteredSections, masteredQuestions, resetAllProgress } = useStudyStore()
const confirmReset = ref(false)

const sectionPercent = computed(() =>
  Math.round((masteredSections.value.length / allSectionIds.length) * 100)
)
const questionPercent = computed(() =>
  Math.round((masteredQuestions.value.length / allQuestions.length) * 100)
)

const spotlightQuestions = computed(() =>
  allQuestions.filter((q) => ['q-bab1-3', 'q-bab4-1', 'q-bab4-5'].includes(q.id))
)

function chapterSectionProgress(slug: string) {
  const ch = chapters.find((item) => item.slug === slug)
  if (!ch) return { done: 0, total: 0 }
  const done = ch.sections.filter((s) => masteredSections.value.includes(s.id)).length
  return { done, total: ch.sections.length }
}

function chapterQuestionProgress(slug: string) {
  const ch = chapters.find((item) => item.slug === slug)
  if (!ch) return { done: 0, total: 0 }
  const done = ch.questions.filter((q) => masteredQuestions.value.includes(q.id)).length
  return { done, total: ch.questions.length }
}

function handleReset() {
  resetAllProgress()
  confirmReset.value = false
}
</script>

<template>
  <div class="space-y-12">
    <!-- Editorial Hero Header -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pb-8 border-b border-[var(--border-subtle)]">
      <div class="lg:col-span-8 space-y-4">
        <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
          Persiapan Sidang Skripsi: {{ thesisMeta.systemName }}
        </h1>
        <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
          {{ thesisMeta.title }}. Ruang belajar terstruktur untuk menguasai alur naskah Bab 1 hingga Bab 5, angka hasil eksperimen, serta latihan menjawab pertanyaan kritis penguji.
        </p>
        <div class="pt-2 flex flex-wrap gap-3">
          <RouterLink
            to="/naskah/bab-1"
            class="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center justify-center transition-colors"
            style="background-color: var(--brand); color: #ffffff;"
          >
            <span class="dark:text-[#111315]">Mulai Review Bab 1</span>
          </RouterLink>
          <RouterLink
            to="/bank-soal"
            class="min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center justify-center"
          >
            Latihan Bank Soal ({{ allQuestions.length }})
          </RouterLink>
          <RouterLink
            to="/dokumen?doc=skripsi"
            class="min-h-[44px] px-5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center justify-center"
          >
            Baca PDF Skripsi
          </RouterLink>
        </div>
      </div>

      <aside class="lg:col-span-4 surface-card rounded-xl p-5 space-y-3 text-sm">
        <p class="text-xs font-semibold uppercase tracking-wider text-[var(--brand-ink)]">
          Identitas Naskah
        </p>
        <dl class="space-y-2 text-xs sm:text-sm">
          <div class="flex justify-between gap-2">
            <dt class="text-[var(--ink-muted)]">Penulis</dt>
            <dd class="font-semibold text-[var(--ink-primary)] text-right">{{ thesisMeta.author }}</dd>
          </div>
          <div class="flex justify-between gap-2">
            <dt class="text-[var(--ink-muted)]">NIM</dt>
            <dd class="font-mono-num text-[var(--ink-primary)]">{{ thesisMeta.nim }}</dd>
          </div>
          <div class="flex justify-between gap-2">
            <dt class="text-[var(--ink-muted)]">Pembimbing</dt>
            <dd class="text-[var(--ink-primary)] text-right">{{ thesisMeta.advisor }}</dd>
          </div>
          <div class="flex justify-between gap-2">
            <dt class="text-[var(--ink-muted)]">Lokasi Uji</dt>
            <dd class="text-[var(--ink-primary)] text-right">Kampus Tahfizh YPIA</dd>
          </div>
          <div class="flex justify-between gap-2">
            <dt class="text-[var(--ink-muted)]">Produksi</dt>
            <dd class="text-right">
              <a
                :href="thesisMeta.productionUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono-num underline text-[var(--brand-ink)]"
              >
                tarteelspace.web.id
              </a>
            </dd>
          </div>
        </dl>
      </aside>
    </section>

    <!-- Live Study Progress Strip -->
    <section class="surface-muted rounded-xl p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-semibold text-[var(--ink-primary)]">
            Progres Penguasaan Sidang
          </h2>
          <p class="text-sm text-[var(--ink-secondary)] mt-0.5">
            Tandai sub-bab dan soal yang sudah kamu kuasai. Data tersimpan otomatis di peramban ini.
          </p>
        </div>

        <div v-if="masteredSections.length > 0 || masteredQuestions.length > 0">
          <button
            v-if="!confirmReset"
            type="button"
            class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)]"
            @click="confirmReset = true"
          >
            Reset Progres
          </button>
          <div v-else class="flex items-center gap-2">
            <button
              type="button"
              class="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold text-white"
              style="background-color: var(--danger);"
              @click="handleReset"
            >
              Ya, Hapus Progres
            </button>
            <button
              type="button"
              class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)]"
              @click="confirmReset = false"
            >
              Batal
            </button>
          </div>
        </div>
      </div>

      <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="surface-card rounded-lg p-4">
          <div class="flex items-baseline justify-between">
            <span class="text-sm font-medium text-[var(--ink-secondary)]">Sub-bab Naskah Dikuasai</span>
            <span class="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">
              {{ masteredSections.length }} / {{ allSectionIds.length }} ({{ sectionPercent }}%)
            </span>
          </div>
          <div class="mt-2.5 h-2 rounded-full bg-[var(--bg-muted)] overflow-hidden">
            <div
              class="h-full rounded-full transition-all"
              :style="`width: ${sectionPercent}%; background-color: var(--brand);`"
            />
          </div>
        </div>

        <div class="surface-card rounded-lg p-4">
          <div class="flex items-baseline justify-between">
            <span class="text-sm font-medium text-[var(--ink-secondary)]">Soal Sidang Dikuasai</span>
            <span class="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">
              {{ masteredQuestions.length }} / {{ allQuestions.length }} ({{ questionPercent }}%)
            </span>
          </div>
          <div class="mt-2.5 h-2 rounded-full bg-[var(--bg-muted)] overflow-hidden">
            <div
              class="h-full rounded-full transition-all"
              :style="`width: ${questionPercent}%; background-color: var(--accent);`"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Cheat Sheet: Angka Keramat Sidang -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Angka Kunci Wajib Hafal (Cheat Sheet)
          </h2>
          <p class="text-sm text-[var(--ink-secondary)] mt-1">
            Seluruh angka di bawah ini diambil langsung dari hasil eksperimen dan pengujian di naskah final.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RouterLink
          v-for="item in cheatSheetMetrics"
          :key="item.id"
          :to="`/naskah/${item.chapterSlug}`"
          class="surface-card rounded-xl p-5 block hover:border-[var(--brand)] transition-colors"
          :style="item.highlight ? 'border-top: 3px solid var(--brand);' : ''"
        >
          <div class="flex items-baseline justify-between gap-3">
            <span class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {{ item.label }}
            </span>
            <span class="font-mono-num text-xs text-[var(--brand-ink)]">
              {{ item.chapterLabel }}
            </span>
          </div>
          <p
            class="mt-2 font-mono-num text-2xl font-semibold"
            :style="item.highlight ? 'color: var(--brand-ink);' : 'color: var(--ink-primary);'"
          >
            {{ item.value }}
          </p>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ item.detail }}
          </p>
        </RouterLink>
      </div>
    </section>

    <!-- Chapter Directory (Manuscript Index Style) -->
    <section class="space-y-4">
      <div>
        <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
          Peta Naskah Skripsi (Bab 1 hingga Bab 5)
        </h2>
        <p class="text-sm text-[var(--ink-secondary)] mt-1">
          Setiap bab memiliki ringkasan sub-bab, tabel data kunci, justifikasi metodologi, dan latihan soal penguji.
        </p>
      </div>

      <div class="divide-y divide-[var(--border-subtle)] surface-card rounded-xl overflow-hidden">
        <RouterLink
          v-for="ch in chapters"
          :key="ch.id"
          :to="`/naskah/${ch.slug}`"
          class="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-muted)] transition-colors"
        >
          <div class="flex items-start gap-4 min-w-0">
            <span class="font-mono-num text-lg font-semibold text-[var(--brand-ink)] shrink-0 pt-0.5">
              {{ ch.number }}
            </span>
            <div class="min-w-0">
              <h3 class="text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
                {{ ch.roman }}: {{ ch.title }}
              </h3>
              <p class="mt-1 text-sm text-[var(--ink-secondary)] leading-relaxed">
                {{ ch.subtitle }}
              </p>
            </div>
          </div>

          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pl-9 sm:pl-0 text-xs font-mono-num text-[var(--ink-muted)]">
            <span>Materi {{ chapterSectionProgress(ch.slug).done }}/{{ chapterSectionProgress(ch.slug).total }}</span>
            <span>Soal {{ chapterQuestionProgress(ch.slug).done }}/{{ chapterQuestionProgress(ch.slug).total }}</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Benang Merah Skripsi -->
    <section class="space-y-4">
      <div>
        <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
          Benang Merah Skripsi (Alur Logika Penguji)
        </h2>
        <p class="text-sm text-[var(--ink-secondary)] mt-1">
          Peta keselarasan 1 banding 1 dari Rumusan Masalah Bab 1 hingga Simpulan Bab 5.
        </p>
      </div>

      <div class="overflow-x-auto surface-card rounded-xl">
        <table class="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              <th class="p-4">Rumusan Masalah (Bab 1)</th>
              <th class="p-4">Pertanyaan & Metode (Bab 2-3)</th>
              <th class="p-4">Temuan Kunci (Bab 4)</th>
              <th class="p-4">Simpulan (Bab 5)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-subtle)] text-sm">
            <tr v-for="(row, idx) in thesisAlignment" :key="idx" class="align-top">
              <td class="p-4 font-medium text-[var(--ink-primary)]">{{ row.rumusan }}</td>
              <td class="p-4 text-[var(--ink-secondary)]">
                <p>{{ row.pertanyaan }}</p>
                <p class="mt-2 text-xs text-[var(--ink-muted)]">{{ row.metode }}</p>
              </td>
              <td class="p-4 text-[var(--ink-secondary)]">{{ row.hasil }}</td>
              <td class="p-4 text-[var(--ink-primary)] font-medium">{{ row.simpulan }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Spotlight Critical Questions Right on Dashboard -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Tiga Pertanyaan Kritis Paling Sering Menguji Kesiapan
          </h2>
          <p class="text-sm text-[var(--ink-secondary)] mt-1">
            Coba jawab lisan terlebih dahulu sebelum membuka pembahasan di bawah ini.
          </p>
        </div>
        <RouterLink
          to="/bank-soal"
          class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Lihat Semua {{ allQuestions.length }} Soal
        </RouterLink>
      </div>

      <div class="space-y-4">
        <QuestionCard
          v-for="(q, idx) in spotlightQuestions"
          :key="q.id"
          :question="q"
          :index-number="idx + 1"
          :show-chapter-tag="true"
        />
      </div>
    </section>

    <!-- Phase Roadmap -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
        Tahapan Pembangunan Ruang Belajar
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="stage in phaseRoadmap"
          :key="stage.phase"
          class="surface-card rounded-xl p-5 space-y-3"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
              {{ stage.phase }}
            </span>
            <span class="text-xs px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-secondary)]">
              {{ stage.status }}
            </span>
          </div>
          <h3 class="text-lg font-semibold text-[var(--ink-primary)]">
            {{ stage.title }}
          </h3>
          <ul class="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
            <li v-for="(item, idx) in stage.items" :key="idx">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
