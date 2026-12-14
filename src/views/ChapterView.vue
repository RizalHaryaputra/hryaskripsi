<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { chapters, getChapterBySlug } from '../data'
import { useStudyStore } from '../composables/useStudyStore'
import QuestionCard from '../components/QuestionCard.vue'

const route = useRoute()
const { isSectionMastered, toggleSectionMastered } = useStudyStore()

const expandAllQuestions = ref(false)

const chapter = computed(() => {
  const slug = typeof route.params.slug === 'string' ? route.params.slug : ''
  return getChapterBySlug(slug)
})

const chapterIndex = computed(() =>
  chapter.value ? chapters.findIndex((item) => item.slug === chapter.value?.slug) : -1
)

const prevChapter = computed(() =>
  chapterIndex.value > 0 ? chapters[chapterIndex.value - 1] : null
)

const nextChapter = computed(() =>
  chapterIndex.value >= 0 && chapterIndex.value < chapters.length - 1
    ? chapters[chapterIndex.value + 1]
    : null
)

const masteredCount = computed(() => {
  if (!chapter.value) return 0
  return chapter.value.sections.filter((s) => isSectionMastered(s.id)).length
})

watch(
  () => route.params.slug,
  () => {
    expandAllQuestions.value = false
  }
)

function calloutLabel(kind: string): string {
  if (kind === 'justification') return 'Justifikasi Penguji'
  if (kind === 'warning') return 'Titik Kritis Sidang'
  if (kind === 'formula') return 'Rumus Wajib Hafal'
  return 'Koneksi Antar-Bab'
}

function calloutBorder(kind: string): string {
  if (kind === 'warning') return 'border-top: 3px solid var(--accent); background-color: var(--accent-soft);'
  return 'border-top: 3px solid var(--brand); background-color: var(--brand-soft);'
}
</script>

<template>
  <div v-if="!chapter" class="surface-card rounded-xl p-8 text-center space-y-4">
    <h1 class="text-2xl font-semibold text-[var(--ink-primary)]">Halaman bab tidak ditemukan</h1>
    <p class="text-sm text-[var(--ink-secondary)]">
      Pastikan tautan bab berada di antara Bab 1 hingga Bab 5.
    </p>
    <RouterLink
      to="/"
      class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
      style="background-color: var(--brand); color: #ffffff;"
    >
      <span class="dark:text-[#111315]">Kembali ke Ringkasan</span>
    </RouterLink>
  </div>

  <div v-else class="space-y-10">
    <!-- Chapter Header -->
    <header class="pb-8 border-b border-[var(--border-subtle)] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>{{ chapter.roman }} · ESTIMASI BACA {{ chapter.readingMinutes }} MENIT</span>
        <span>PENGUASAAN SUB-BAB: {{ masteredCount }}/{{ chapter.sections.length }}</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ chapter.roman }}: {{ chapter.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ chapter.subtitle }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#pertanyaan-bab"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
          style="background-color: var(--brand); color: #ffffff;"
        >
          <span class="dark:text-[#111315]">Langsung ke Pertanyaan Bab Ini ({{ chapter.questions.length }})</span>
        </a>
        <RouterLink
          to="/bank-soal"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Buka Bank Soal Lengkap
        </RouterLink>
      </div>

      <!-- Objective & Alignment -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div class="surface-muted rounded-xl p-4">
          <p class="text-xs font-semibold uppercase tracking-wider text-[var(--brand-ink)]">
            Fokus Pertahanan di Bab Ini
          </p>
          <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ chapter.coreObjective }}
          </p>
        </div>
        <div class="surface-muted rounded-xl p-4">
          <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
            Keterkaitan dengan Bab Lain
          </p>
          <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ chapter.alignmentNote }}
          </p>
        </div>
      </div>
    </header>

    <!-- Chapter Key Metrics -->
    <section aria-label="Angka ringkas bab ini" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      <div
        v-for="(stat, idx) in chapter.keyStats"
        :key="idx"
        class="surface-card rounded-xl p-4"
      >
        <p class="text-xs text-[var(--ink-muted)]">{{ stat.label }}</p>
        <p class="mt-1.5 font-mono-num text-xl font-semibold text-[var(--ink-primary)]">
          {{ stat.value }}
        </p>
        <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{{ stat.note }}</p>
      </div>
    </section>

    <!-- In-Page Section Jump Nav -->
    <nav aria-label="Daftar sub-bab" class="surface-card rounded-xl p-4">
      <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
        Lompat ke Sub-bab
      </p>
      <div class="flex flex-wrap gap-2">
        <a
          v-for="sec in chapter.sections"
          :key="sec.id"
          :href="`#${sec.id}`"
          class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center gap-2"
        >
          <span class="font-mono-num text-[var(--brand-ink)]">{{ sec.code }}</span>
          <span>{{ sec.title }}</span>
        </a>
      </div>
    </nav>

    <!-- Chapter Sections -->
    <div class="space-y-8">
      <section
        v-for="sec in chapter.sections"
        :key="sec.id"
        :id="sec.id"
        class="surface-card rounded-xl p-5 sm:p-7 space-y-5 scroll-mt-20"
      >
        <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div class="space-y-1">
            <span class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
              SUB-BAB {{ sec.code }}
            </span>
            <h2 class="text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {{ sec.title }}
            </h2>
          </div>

          <button
            type="button"
            class="min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors shrink-0"
            :aria-pressed="isSectionMastered(sec.id)"
            :style="
              isSectionMastered(sec.id)
                ? 'background-color: var(--brand-soft); color: var(--brand-ink); border-color: var(--brand);'
                : 'background-color: transparent; color: var(--ink-secondary); border-color: var(--border-subtle);'
            "
            @click="toggleSectionMastered(sec.id)"
          >
            {{ isSectionMastered(sec.id) ? 'Sub-bab Dikuasai' : 'Tandai Paham' }}
          </button>
        </div>

        <p class="text-base leading-relaxed text-[var(--ink-primary)]">
          {{ sec.summary }}
        </p>

        <ul class="space-y-2.5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
          <li v-for="(point, pIdx) in sec.points" :key="pIdx">
            {{ point }}
          </li>
        </ul>

        <!-- Optional Data Tables -->
        <div v-if="sec.tables && sec.tables.length > 0" class="space-y-4 pt-2">
          <div
            v-for="(tbl, tIdx) in sec.tables"
            :key="tIdx"
            class="rounded-xl border border-[var(--border-subtle)] overflow-hidden"
          >
            <div class="px-4 py-2.5 bg-[var(--bg-muted)] border-b border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)]">
              {{ tbl.caption }}
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
                <thead>
                  <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                    <th v-for="(head, hIdx) in tbl.headers" :key="hIdx" class="p-3 font-semibold">
                      {{ head }}
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--border-subtle)]">
                  <tr v-for="(row, rIdx) in tbl.rows" :key="rIdx">
                    <td
                      v-for="(cell, cIdx) in row"
                      :key="cIdx"
                      class="p-3 align-top"
                      :class="cIdx === 0 ? 'font-medium text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'"
                    >
                      {{ cell }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Optional Editorial Callout -->
        <div
          v-if="sec.callout"
          class="rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)]"
          :style="calloutBorder(sec.callout.kind)"
        >
          <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
            {{ calloutLabel(sec.callout.kind) }}: {{ sec.callout.title }}
          </p>
          <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ sec.callout.body }}
          </p>
        </div>
      </section>
    </div>

    <!-- Contextual Chapter Defense Questions -->
    <section id="pertanyaan-bab" class="pt-6 border-t-2 border-[var(--border-strong)] space-y-5 scroll-mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            LATIHAN TANYA JAWAB {{ chapter.roman }}
          </p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Pertanyaan & Pembahasan Penguji ({{ chapter.questions.length }} Soal)
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Latih jawaban lisanmu terlebih dahulu untuk setiap pertanyaan di bab ini, lalu buka pembahasannya untuk mengecek ketepatan bukti.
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
          v-for="(q, idx) in chapter.questions"
          :key="`${q.id}-${expandAllQuestions}`"
          :question="q"
          :index-number="idx + 1"
          :default-open="expandAllQuestions"
        />
      </div>
    </section>

    <!-- Prev / Next Chapter Navigation -->
    <nav
      aria-label="Navigasi antar-bab"
      class="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
    >
      <RouterLink
        v-if="prevChapter"
        :to="`/naskah/${prevChapter.slug}`"
        class="surface-card rounded-xl p-4 hover:border-[var(--brand)] transition-colors flex-1"
      >
        <p class="text-xs text-[var(--ink-muted)]">Bab Sebelumnya</p>
        <p class="mt-1 font-display font-semibold text-base text-[var(--ink-primary)]">
          {{ prevChapter.roman }}: {{ prevChapter.title }}
        </p>
      </RouterLink>
      <div v-else class="flex-1" />

      <RouterLink
        v-if="nextChapter"
        :to="`/naskah/${nextChapter.slug}`"
        class="surface-card rounded-xl p-4 hover:border-[var(--brand)] transition-colors flex-1 sm:text-right"
      >
        <p class="text-xs text-[var(--ink-muted)]">Bab Berikutnya</p>
        <p class="mt-1 font-display font-semibold text-base text-[var(--ink-primary)]">
          {{ nextChapter.roman }}: {{ nextChapter.title }}
        </p>
      </RouterLink>
      <RouterLink
        v-else
        to="/bank-soal"
        class="surface-card rounded-xl p-4 hover:border-[var(--brand)] transition-colors flex-1 sm:text-right"
      >
        <p class="text-xs text-[var(--ink-muted)]">Tahap Lanjutan</p>
        <p class="mt-1 font-display font-semibold text-base text-[var(--brand-ink)]">
          Lanjut ke Bank Soal & Simulasi Sidang
        </p>
      </RouterLink>
    </nav>
  </div>
</template>
