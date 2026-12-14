<script setup lang="ts">
import { ref, watch } from 'vue'
import type { DefenseQuestion } from '../types/study'
import { useStudyStore } from '../composables/useStudyStore'

const props = defineProps<{
  question: DefenseQuestion
  indexNumber?: number
  defaultOpen?: boolean
  showChapterTag?: boolean
}>()

const { isQuestionMastered, toggleQuestionMastered } = useStudyStore()
const isOpen = ref(Boolean(props.defaultOpen))

watch(
  () => props.defaultOpen,
  (val) => {
    if (val) isOpen.value = true
  }
)

function difficultyStyle(level: DefenseQuestion['difficulty']): string {
  if (level === 'Kritis') {
    return 'background-color: var(--accent-soft); color: var(--accent-ink); border-color: var(--border-strong);'
  }
  if (level === 'Menengah') {
    return 'background-color: var(--brand-soft); color: var(--brand-ink); border-color: var(--border-subtle);'
  }
  return 'background-color: var(--bg-muted); color: var(--ink-secondary); border-color: var(--border-subtle);'
}
</script>

<template>
  <article
    :id="question.id"
    class="surface-card rounded-xl p-5 sm:p-6 transition-colors"
    :style="isQuestionMastered(question.id) ? 'border-color: var(--brand);' : ''"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span
          v-if="indexNumber !== undefined"
          class="font-mono-num px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-secondary)]"
        >
          Q{{ String(indexNumber).padStart(2, '0') }}
        </span>
        <span
          v-if="showChapterTag"
          class="px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-primary)]"
        >
          {{ question.chapterLabel }}
        </span>
        <span class="text-[var(--ink-muted)]">{{ question.category }}</span>
        <span
          class="px-2 py-0.5 rounded border text-xs font-semibold"
          :style="difficultyStyle(question.difficulty)"
        >
          {{ question.difficulty }}
        </span>
      </div>

      <button
        type="button"
        class="min-h-[44px] px-3 py-2 rounded-lg border text-xs font-semibold transition-colors"
        :aria-pressed="isQuestionMastered(question.id)"
        :style="
          isQuestionMastered(question.id)
            ? 'background-color: var(--brand-soft); color: var(--brand-ink); border-color: var(--brand);'
            : 'background-color: transparent; color: var(--ink-secondary); border-color: var(--border-subtle);'
        "
        @click="toggleQuestionMastered(question.id)"
      >
        {{ isQuestionMastered(question.id) ? 'Sudah Dikuasai' : 'Tandai Paham' }}
      </button>
    </div>

    <h3 class="mt-3 text-lg sm:text-xl font-medium leading-snug text-[var(--ink-primary)]">
      {{ question.question }}
    </h3>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <button
        type="button"
        class="min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        :aria-expanded="isOpen"
        :aria-controls="`${question.id}-answer`"
        :style="
          isOpen
            ? 'background-color: var(--bg-muted); color: var(--ink-primary); border: 1px solid var(--border-strong);'
            : 'background-color: var(--brand); color: #ffffff;'
        "
        @click="isOpen = !isOpen"
      >
        <span :class="!isOpen ? 'dark:text-[#111315]' : ''">
          {{ isOpen ? 'Sembunyikan Pembahasan' : 'Buka Pembahasan Jawaban' }}
        </span>
      </button>

      <span class="text-xs text-[var(--ink-muted)]">
        Rujukan: {{ question.evidenceRef }}
      </span>
    </div>

    <div
      v-if="isOpen"
      :id="`${question.id}-answer`"
      class="mt-5 pt-5 border-t border-[var(--border-subtle)] space-y-4"
    >
      <div>
        <p class="text-xs font-semibold uppercase tracking-wider text-[var(--brand-ink)]">
          Jawaban Inti (30 Detik Pertama)
        </p>
        <p class="mt-1.5 text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]">
          {{ question.shortAnswer }}
        </p>
      </div>

      <div>
        <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
          Poin Pendukung Saat Dicecar Penguji
        </p>
        <ul class="mt-2 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
          <li v-for="(point, idx) in question.talkingPoints" :key="idx">
            {{ point }}
          </li>
        </ul>
      </div>

      <div
        v-if="question.trapNote"
        class="rounded-lg p-3.5 text-sm leading-relaxed border"
        style="background-color: var(--accent-soft); border-color: var(--border-strong); color: var(--accent-ink);"
      >
        <p class="font-semibold">Catatan Jebakan Penguji</p>
        <p class="mt-1 text-[var(--ink-primary)]">{{ question.trapNote }}</p>
      </div>
    </div>
  </article>
</template>
