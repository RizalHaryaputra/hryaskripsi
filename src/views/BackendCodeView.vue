<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  backendCodeBlocks,
  backendEndpoints,
  backendFastApiRationale,
  backendFolderStructure,
  backendMeta,
  backendQuestions
} from '../data/code/backendApi'
import CodeBlockCard from '../components/CodeBlockCard.vue'
import QuestionCard from '../components/QuestionCard.vue'

type BackendTab = 'core' | 'audio' | 'deploy'

const activeTab = ref<BackendTab>('core')
const expandAllQuestions = ref(false)

const coreBlocks = computed(() => backendCodeBlocks.filter((b) => b.tab === 'core'))
const audioBlocks = computed(() => backendCodeBlocks.filter((b) => b.tab === 'audio'))
const deployBlocks = computed(() => backendCodeBlocks.filter((b) => b.tab === 'deploy'))
</script>

<template>
  <div class="space-y-10">
    <!-- Header -->
    <header class="pb-8 border-b border-[var(--border-subtle)] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>BEDAH KODE · BACKEND (TARTEEL-SPACE-API)</span>
        <span>FASTAPI · LITERT · MYSQL POOL · DOCKER</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ backendMeta.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ backendMeta.subtitle }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#pertanyaan-backend"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
          style="background-color: var(--brand); color: var(--brand-on);"
        >
          Langsung ke Pertanyaan Kode Backend ({{ backendQuestions.length }})
        </a>
        <RouterLink
          to="/kode/model"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Lihat Kode Model AI
        </RouterLink>
      </div>

      <!-- 4 Key Stats -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
        <div
          v-for="(stat, idx) in backendMeta.keyStats"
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

      <!-- Apa itu FastAPI & Alasan Memilih FastAPI -->
      <div class="surface-card rounded-xl p-5 sm:p-6 space-y-4">
        <div class="space-y-1.5">
          <p class="text-xs font-mono-num uppercase tracking-wider text-[var(--brand)] font-semibold">
            Landasan Pilihan Framework
          </p>
          <h2 class="text-lg font-semibold text-[var(--ink-primary)]">
            Apa itu FastAPI & Mengapa Memilih FastAPI?
          </h2>
          <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
            {{ backendFastApiRationale.definition }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div
            v-for="(item, idx) in backendFastApiRationale.reasons"
            :key="idx"
            class="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3.5 space-y-1"
          >
            <p class="text-sm font-semibold text-[var(--ink-primary)]">{{ item.title }}</p>
            <p class="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.detail }}</p>
          </div>
        </div>

        <div class="space-y-2 pt-1">
          <p class="text-xs font-mono-num uppercase tracking-wider text-[var(--ink-muted)] font-semibold">
            Perbandingan FastAPI vs Framework Web Python Lainnya
          </p>
          <div class="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
            <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]">
                  <th
                    v-for="(h, hIdx) in backendFastApiRationale.comparison.headers"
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
                  v-for="(row, rIdx) in backendFastApiRationale.comparison.rows"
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
        aria-label="Bagian bedah kode backend"
        class="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
      >
        <button
          id="tab-be-core"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'core'"
          aria-controls="panel-be-core"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'core'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'core'"
        >
          1. Startup, MySQL Pool & Auth
        </button>

        <button
          id="tab-be-audio"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'audio'"
          aria-controls="panel-be-audio"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'audio'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'audio'"
        >
          2. VAD 3 Lapis & Evaluasi AI
        </button>

        <button
          id="tab-be-deploy"
          type="button"
          role="tab"
          :aria-selected="activeTab === 'deploy'"
          aria-controls="panel-be-deploy"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeTab === 'deploy'
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="activeTab = 'deploy'"
        >
          3. Struktur Folder, Endpoint & Docker
        </button>
      </div>

      <!-- TAB 1: STARTUP, DB, AUTH -->
      <section
        v-if="activeTab === 'core'"
        id="panel-be-core"
        role="tabpanel"
        aria-labelledby="tab-be-core"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in coreBlocks" :key="block.id" :block="block" />
      </section>

      <!-- TAB 2: AUDIO VAD & EVALUATION -->
      <section
        v-else-if="activeTab === 'audio'"
        id="panel-be-audio"
        role="tabpanel"
        aria-labelledby="tab-be-audio"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in audioBlocks" :key="block.id" :block="block" />
      </section>

      <!-- TAB 3: STRUCTURE, ENDPOINTS, DOCKER -->
      <section
        v-else
        id="panel-be-deploy"
        role="tabpanel"
        aria-labelledby="tab-be-deploy"
        class="space-y-8"
      >
        <CodeBlockCard v-for="block in deployBlocks" :key="block.id" :block="block" />

        <!-- Folder Structure -->
        <div class="space-y-3">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Struktur Modular Proyek `tarteel-space-api`
          </h2>
          <div class="overflow-x-auto surface-card rounded-xl">
            <table class="w-full text-left border-collapse text-sm min-w-[540px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  <th class="p-3.5">Folder / Berkas</th>
                  <th class="p-3.5">Tanggung Jawab</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)]">
                <tr v-for="item in backendFolderStructure" :key="item.path">
                  <td class="p-3.5 font-mono-num text-xs sm:text-sm font-medium text-[var(--brand-ink)]">{{ item.path }}</td>
                  <td class="p-3.5 text-[var(--ink-secondary)]">{{ item.role }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Endpoints Table -->
        <div class="space-y-3">
          <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
            Peta Endpoint Utama REST API
          </h2>
          <div class="overflow-x-auto surface-card rounded-xl">
            <table class="w-full text-left border-collapse text-sm min-w-[640px]">
              <thead>
                <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  <th class="p-3.5">Kelompok</th>
                  <th class="p-3.5">Metode</th>
                  <th class="p-3.5">Endpoint</th>
                  <th class="p-3.5">Akses</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)]">
                <tr v-for="ep in backendEndpoints" :key="ep.group">
                  <td class="p-3.5 font-medium text-[var(--ink-primary)]">{{ ep.group }}</td>
                  <td class="p-3.5 font-mono-num text-xs text-[var(--brand-ink)]">{{ ep.method }}</td>
                  <td class="p-3.5 font-mono-num text-xs text-[var(--ink-secondary)]">{{ ep.path }}</td>
                  <td class="p-3.5 text-xs text-[var(--ink-muted)]">{{ ep.auth }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>

    <!-- Contextual Technical Questions for Backend -->
    <section id="pertanyaan-backend" class="pt-6 border-t-2 border-[var(--border-strong)] space-y-5 scroll-mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            LATIHAN TANYA JAWAB TEKNIS · TARTEEL-SPACE-API
          </p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Pertanyaan & Pembahasan Kode Backend ({{ backendQuestions.length }} Soal)
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Fokus pada strategi latency &lt; 1 detik, penyaringan audio 4 lapis, PyAV lintas perangkat, keamanan JWT, dan Docker proxy headers.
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
          v-for="(q, idx) in backendQuestions"
          :key="`${q.id}-${expandAllQuestions}`"
          :question="q"
          :index-number="idx + 1"
          :default-open="expandAllQuestions"
        />
      </div>
    </section>
  </div>
</template>
