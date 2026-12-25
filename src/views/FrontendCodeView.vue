<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  frontendCodeBlocks,
  frontendFolderStructure,
  frontendMeta,
  frontendNuxtRationale,
  frontendQuestions
} from '../data/code/frontendApp'
import CodeBlockCard from '../components/CodeBlockCard.vue'
import QuestionCard from '../components/QuestionCard.vue'

type FrontendTab = 'audio' | 'ux' | 'arch'

const activeTab = ref<FrontendTab>('audio')
const expandAllQuestions = ref(false)

const audioBlocks = computed(() => frontendCodeBlocks.filter((b) => b.tab === 'audio'))
const uxBlocks = computed(() => frontendCodeBlocks.filter((b) => b.tab === 'ux'))
const archBlocks = computed(() => frontendCodeBlocks.filter((b) => b.tab === 'arch'))
</script>

<template>
  <div class="space-y-10">
    <!-- Header -->
    <header class="pb-8 border-b border-[var(--border-subtle)] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>BEDAH KODE · FRONTEND (TARTEEL-SPACE-FRONTEND)</span>
        <span>NUXT 4 · VUE 3 · PINIA · WEB AUDIO API</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ frontendMeta.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ frontendMeta.subtitle }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#pertanyaan-frontend"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
          style="background-color: var(--brand); color: var(--brand-on);"
        >
          Langsung ke Pertanyaan Kode Frontend ({{ frontendQuestions.length }})
        </a>
        <RouterLink
          to="/kode/backend"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Lihat Kode Backend API
        </RouterLink>
      </div>

      <!-- 4 Key Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
        <div
          v-for="(stat, idx) in frontendMeta.keyStats"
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

      <!-- Apa itu Nuxt.js & Alasan Memilih Nuxt.js -->
      <div class="surface-card rounded-xl p-5 sm:p-6 space-y-4">
        <div class="space-y-1.5">
          <p class="text-xs font-mono-num uppercase tracking-wider text-[var(--brand)] font-semibold">
            Landasan Pilihan Framework
          </p>
          <h2 class="text-lg font-semibold text-[var(--ink-primary)]">
            Apa itu Nuxt.js & Mengapa Memilih Nuxt.js?
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ frontendNuxtRationale.definition }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div
            v-for="(item, idx) in frontendNuxtRationale.reasons"
            :key="idx"
            class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3.5 space-y-1"
          >
            <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ item.title }}</p>
            <p class="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.detail }}</p>
          </div>
        </div>

        <div class="space-y-2 pt-1">
          <p class="text-xs font-mono-num uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
            Perbandingan Nuxt.js vs Framework Frontend Lainnya
          </p>
          <div class="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
            <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]">
                  <th
                    v-for="(h, hIdx) in frontendNuxtRationale.comparison.headers"
                    :key="hIdx"
                    class="py-2.5 px-3 font-semibold"
                    :class="hIdx === 1 ? 'text-[var(--brand)]' : 'text-[var(--ink-primary)]'"
                  >
                    {{ h }}
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)]">
                <tr
                  v-for="(row, rIdx) in frontendNuxtRationale.comparison.rows"
                  :key="rIdx"
                  class="align-top"
                >
                  <td
                    v-for="(cell, cIdx) in row"
                    :key="cIdx"
                    class="py-2.5 px-3 leading-relaxed"
                    :class="
                      cIdx === 0
                        ? 'font-medium text-[var(--ink-primary)] whitespace-nowrap'
                        : cIdx === 1
                          ? 'text-[var(--ink-primary)] bg-[var(--brand-soft)]/40 font-medium'
                          : 'text-[var(--ink-secondary)]'
                    "
                  >
                    {{ cell }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </header>

    <!-- 3-Tab Switcher -->
    <div class="space-y-8">
      <div
        role="tablist"
        aria-label="Bagian bedah kode frontend"
        class="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
      >
        <button
          id="tab-fe-audio"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'audio'"
          aria-controls="panel-fe-audio"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'audio'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'audio'"
        >
          1. Web Audio API, VAD & WAV Encoder
        </button>

        <button
          id="tab-fe-ux"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'ux'"
          aria-controls="panel-fe-ux"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'ux'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'ux'"
        >
          2. Telemetri Latency & Privasi Feedback
        </button>

        <button
          id="tab-fe-arch"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'arch'"
          aria-controls="panel-fe-arch"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'arch'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'arch'"
        >
          3. Auth SSR, Middleware & Struktur Nuxt
        </button>
      </div>

      <!-- TAB 1: WEB AUDIO, VAD, WAV -->
      <section
        v-if="activeTab === 'audio'"
        id="panel-fe-audio"
        role="tabpanel"
        aria-labelledby="tab-fe-audio"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in audioBlocks" :key="block.id" :block="block" />
      </section>

      <!-- TAB 2: TELEMETRY & PRIVACY -->
      <section
        v-else-if="activeTab === 'ux'"
        id="panel-fe-ux"
        role="tabpanel"
        aria-labelledby="tab-fe-ux"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in uxBlocks" :key="block.id" :block="block" />
      </section>

      <!-- TAB 3: AUTH, MIDDLEWARE, STRUCTURE -->
      <section
        v-else
        id="panel-fe-arch"
        role="tabpanel"
        aria-labelledby="tab-fe-arch"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in archBlocks" :key="block.id" :block="block" />

        <div class="space-y-3">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Struktur Proyek Nuxt 4 (`tarteel-space-frontend`)
          </h2>
          <div class="overflow-x-auto surface-card rounded-xl">
            <table class="w-full text-left border-collapse text-sm min-w-[540px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  <th class="p-3.5">Folder / Berkas</th>
                  <th class="p-3.5">Peran di Aplikasi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)]">
                <tr v-for="item in frontendFolderStructure" :key="item.path">
                  <td class="p-3.5 font-mono-num text-xs sm:text-sm font-medium text-[var(--brand-ink)]">{{ item.path }}</td>
                  <td class="p-3.5 text-[var(--ink-secondary)]">{{ item.role }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>

    <!-- Contextual Technical Questions for Frontend -->
    <section id="pertanyaan-frontend" class="pt-6 border-t-2 border-[var(--border-strong)] space-y-5 scroll-mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            LATIHAN TANYA JAWAB TEKNIS · TARTEEL-SPACE-FRONTEND
          </p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Pertanyaan & Pembahasan Kode Frontend ({{ frontendQuestions.length }} Soal)
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Fokus pada Web Audio API di iOS/Android, encoder WAV 16-bit, VAD klien, performance.now(), SSR cookie, dan faktor pembentuk skor SUS 80,92.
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
          v-for="(q, idx) in frontendQuestions"
          :key="`${q.id}-${expandAllQuestions}`"
          :question="q"
          :index-number="idx + 1"
          :default-open="expandAllQuestions"
        />
      </div>
    </section>
  </div>
</template>
