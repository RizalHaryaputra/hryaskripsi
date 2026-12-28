<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { presentationMeta, presentationSlides } from '../data/presentationScript'

type ViewMode = 'teleprompter' | 'full'

const mode = ref<ViewMode>('teleprompter')
const currentIndex = ref(0)

// Practice stopwatch state
const isRunning = ref(false)
const totalElapsed = ref(0)
const slideElapsed = ref(0)
let timerHandle: number | null = null

const currentSlide = computed(() => presentationSlides[currentIndex.value] ?? presentationSlides[0])

const slideProgressPct = computed(() => {
  const target = currentSlide.value.targetSeconds || 1
  return Math.min(100, Math.round((slideElapsed.value / target) * 100))
})

const isSlideOverTarget = computed(
  () => slideElapsed.value > currentSlide.value.targetSeconds
)

function formatClock(totalSec: number): string {
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function startTimer() {
  if (isRunning.value) return
  isRunning.value = true
  timerHandle = window.setInterval(() => {
    totalElapsed.value += 1
    slideElapsed.value += 1
  }, 1000)
}

function pauseTimer() {
  isRunning.value = false
  if (timerHandle !== null) {
    clearInterval(timerHandle)
    timerHandle = null
  }
}

function toggleTimer() {
  if (isRunning.value) {
    pauseTimer()
  } else {
    startTimer()
  }
}

function resetTimer() {
  pauseTimer()
  totalElapsed.value = 0
  slideElapsed.value = 0
}

function goToSlide(idx: number) {
  if (idx < 0 || idx >= presentationSlides.length) return
  currentIndex.value = idx
  slideElapsed.value = 0
}

function prevSlide() {
  if (currentIndex.value > 0) {
    goToSlide(currentIndex.value - 1)
  }
}

function nextSlide() {
  if (currentIndex.value < presentationSlides.length - 1) {
    goToSlide(currentIndex.value + 1)
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (mode.value !== 'teleprompter') return
  const tag = (e.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    nextSlide()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prevSlide()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  pauseTimer()
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="space-y-8">
    <!-- Header -->
    <header class="pb-6 border-b border-[var(--border-subtle)] space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>LATIHAN SIDANG · NASKAH PRESENTASI {{ presentationSlides.length }} SLIDE UTAMA</span>
        <span>TARGET ~8 MENIT 35 DETIK (BATAS MAKS 10 MENIT)</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ presentationMeta.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ presentationMeta.subtitle }}
      </p>

      <!-- Mode Switcher -->
      <div class="flex flex-wrap gap-2.5 pt-1">
        <button
          type="button"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer"
          :style="
            mode === 'teleprompter'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="mode = 'teleprompter'"
        >
          Mode Latihan Per Slide + Timer
        </button>
        <button
          type="button"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer"
          :style="
            mode === 'full'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="mode = 'full'"
        >
          Baca Utuh Semua Slide (1-{{ presentationSlides.length }})
        </button>
      </div>
    </header>

    <!-- MODE 1: TELEPROMPTER + TIMER -->
    <section v-if="mode === 'teleprompter'" class="space-y-5">
      <!-- Stopwatch Bar -->
      <div class="surface-card rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-6">
          <div>
            <p class="text-xs text-[var(--ink-muted)]">Total Waktu Bicara</p>
            <p class="font-mono-num text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
              {{ formatClock(totalElapsed) }}
              <span class="text-xs font-normal text-[var(--ink-muted)]">
                / {{ formatClock(presentationMeta.totalTargetSeconds) }}
              </span>
            </p>
          </div>

          <div class="h-9 w-px bg-[var(--border-subtle)] hidden sm:block" />

          <div>
            <p class="text-xs text-[var(--ink-muted)]">Waktu di Slide {{ currentSlide.slideNumber }}</p>
            <p
              class="font-mono-num text-xl sm:text-2xl font-semibold"
              :class="isSlideOverTarget ? 'text-amber-500' : 'text-[var(--brand)]'"
            >
              {{ slideElapsed }} dtk
              <span class="text-xs font-normal text-[var(--ink-muted)]">
                / target {{ currentSlide.targetSeconds }} dtk
              </span>
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
            style="background-color: var(--brand); color: var(--brand-on);"
            @click="toggleTimer"
          >
            {{ isRunning ? 'Jeda Timer' : totalElapsed > 0 ? 'Lanjutkan Timer' : 'Mulai Latihan' }}
          </button>
          <button
            type="button"
            class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            @click="resetTimer"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Slide Number Pills -->
      <div class="flex flex-wrap gap-1.5" role="navigation" aria-label="Pilih nomor slide">
        <button
          v-for="(s, idx) in presentationSlides"
          :key="s.slideNumber"
          type="button"
          class="min-h-[38px] min-w-[38px] px-2.5 rounded-lg font-mono-num text-xs font-semibold border transition-colors cursor-pointer"
          :style="
            idx === currentIndex
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-secondary); border-color: var(--border-subtle);'
          "
          :aria-label="`Lompat ke Slide ${s.slideNumber}: ${s.title}`"
          @click="goToSlide(idx)"
        >
          {{ String(s.slideNumber).padStart(2, '0') }}
        </button>
      </div>

      <!-- Active Slide Script Card -->
      <article class="surface-card rounded-2xl p-5 sm:p-8 space-y-6">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-mono-num font-semibold uppercase tracking-wider text-[var(--brand)]">
              SLIDE {{ currentSlide.slideNumber }} / {{ presentationSlides.length }}
              <template v-if="currentSlide.originalSlideNote"> ({{ currentSlide.originalSlideNote }})</template>
              · {{ currentSlide.blockLabel }}
            </span>
            <span class="text-xs font-mono-num px-2.5 py-1 rounded-md bg-[var(--bg-muted)] text-[var(--ink-secondary)]">
              Target: ~{{ currentSlide.targetSeconds }} detik
            </span>
          </div>

          <h2 class="text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            {{ currentSlide.title }}
          </h2>

          <!-- Slide pacing progress bar -->
          <div class="h-1.5 rounded-full bg-[var(--bg-muted)] overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-300"
              :style="`width: ${slideProgressPct}%; background-color: ${isSlideOverTarget ? '#f59e0b' : 'var(--brand)'};`"
            />
          </div>
        </div>

        <!-- Pointer / Gesture Cues -->
        <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 p-3.5 sm:p-4 space-y-1.5">
          <p class="text-xs font-mono-num font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Petunjuk Pointer & Gestur (Jangan Dibaca Lisan)
          </p>
          <ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
            <li v-for="(cue, cIdx) in currentSlide.cues" :key="cIdx">{{ cue }}</li>
          </ul>
        </div>

        <!-- Spoken Script Paragraphs -->
        <div class="space-y-4">
          <p
            v-for="(para, pIdx) in currentSlide.paragraphs"
            :key="pIdx"
            class="text-base sm:text-lg leading-relaxed text-[var(--ink-primary)]"
          >
            "{{ para }}"
          </p>
        </div>

        <!-- Optional Defense Note -->
        <div
          v-if="currentSlide.defenseTip"
          class="rounded-xl border border-[var(--brand)] bg-[var(--brand-soft)]/50 p-4 space-y-1"
        >
          <p class="text-xs font-mono-num font-semibold uppercase tracking-wider text-[var(--brand-ink)]">
            Catatan Antisipasi Penguji di Slide Ini
          </p>
          <p class="text-xs sm:text-sm leading-relaxed text-[var(--ink-primary)]">
            {{ currentSlide.defenseTip }}
          </p>
        </div>

        <!-- Prev / Next Navigation -->
        <div class="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <button
            type="button"
            :disabled="currentIndex === 0"
            class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            @click="prevSlide"
          >
            &larr; Slide Sebelumnya
          </button>

          <span class="text-xs font-mono-num text-[var(--ink-muted)] hidden sm:inline">
            Gunakan tombol panah &larr; / &rarr; di keyboard
          </span>

          <button
            type="button"
            :disabled="currentIndex === presentationSlides.length - 1"
            class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            style="background-color: var(--brand); color: var(--brand-on);"
            @click="nextSlide"
          >
            Slide Berikutnya &rarr;
          </button>
        </div>
      </article>
    </section>

    <!-- MODE 2: FULL ALL-SLIDES READING VIEW -->
    <section v-else class="space-y-6">
      <!-- Pacing Summary & Quick Tips -->
      <div class="surface-card rounded-xl p-5 sm:p-6 space-y-4">
        <h2 class="text-lg font-semibold text-[var(--ink-primary)]">
          Ringkasan Pacing Waktu & Tips Membawakan
        </h2>

        <div class="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
          <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
            <thead>
              <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] font-semibold text-[var(--ink-primary)]">
                <th class="py-2.5 px-3">Blok</th>
                <th class="py-2.5 px-3">Slide</th>
                <th class="py-2.5 px-3">Topik</th>
                <th class="py-2.5 px-3 text-right">Target Waktu</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-subtle)]">
              <tr v-for="(b, idx) in presentationMeta.pacingBlocks" :key="idx">
                <td class="py-2 px-3 font-medium text-[var(--ink-primary)] whitespace-nowrap">{{ b.block }}</td>
                <td class="py-2 px-3 font-mono-num text-[var(--brand)] whitespace-nowrap">{{ b.slides }}</td>
                <td class="py-2 px-3 text-[var(--ink-secondary)]">{{ b.topic }}</td>
                <td class="py-2 px-3 font-mono-num text-right font-medium text-[var(--ink-primary)] whitespace-nowrap">{{ b.target }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
          <li v-for="(tip, tIdx) in presentationMeta.quickTips" :key="tIdx">{{ tip }}</li>
        </ul>

        <!-- 6 Slide Cadangan (Appendix) -->
        <div class="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
          <h3 class="text-sm font-semibold text-[var(--ink-primary)]">
            6 Slide Cadangan (Appendix setelah Slide Terima Kasih)
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              v-for="(app, aIdx) in presentationMeta.appendixSlides"
              :key="aIdx"
              class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3 space-y-0.5"
            >
              <p class="text-xs font-semibold text-[var(--ink-primary)]">
                <span class="font-mono-num text-[var(--brand)]">{{ app.original }}</span> · {{ app.title }}
              </p>
              <p class="text-xs leading-relaxed text-[var(--ink-secondary)]">{{ app.reason }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- All 20 Slides List -->
      <div class="space-y-4">
        <article
          v-for="(slide, idx) in presentationSlides"
          :key="slide.slideNumber"
          class="surface-card rounded-xl p-5 sm:p-6 space-y-3.5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="font-mono-num text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--brand-soft)] text-[var(--brand-ink)]">
                Slide {{ String(slide.slideNumber).padStart(2, '0') }}
              </span>
              <span
                v-if="slide.originalSlideNote"
                class="font-mono-num text-[11px] px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-secondary)]"
              >
                {{ slide.originalSlideNote }}
              </span>
              <span class="text-xs font-mono-num text-[var(--ink-muted)]">{{ slide.blockLabel }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono-num text-[var(--ink-muted)]">~{{ slide.targetSeconds }} dtk</span>
              <button
                type="button"
                class="text-xs font-semibold text-[var(--brand)] hover:underline cursor-pointer"
                @click="goToSlide(idx); mode = 'teleprompter'"
              >
                Latih Slide Ini &rarr;
              </button>
            </div>
          </div>

          <h3 class="text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
            {{ slide.title }}
          </h3>

          <div class="text-xs text-[var(--ink-muted)] flex flex-wrap gap-2">
            <span
              v-for="(cue, cIdx) in slide.cues"
              :key="cIdx"
              class="px-2.5 py-1 rounded bg-[var(--bg-muted)] text-[var(--ink-secondary)]"
            >
              [{{ cue }}]
            </span>
          </div>

          <div class="space-y-3 pt-1">
            <p
              v-for="(para, pIdx) in slide.paragraphs"
              :key="pIdx"
              class="text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]"
            >
              "{{ para }}"
            </p>
          </div>

          <div
            v-if="slide.defenseTip"
            class="rounded-lg border border-[var(--brand)] bg-[var(--brand-soft)]/40 p-3 text-xs sm:text-sm text-[var(--ink-primary)]"
          >
            <strong class="text-[var(--brand-ink)]">Antisipasi:</strong> {{ slide.defenseTip }}
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
