<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  examTimeAllocation,
  guidelineDefenses,
  panduanMeta,
  panduanQuestions,
  tasGradingRubric
} from '../data/panduanUny'
import QuestionCard from '../components/QuestionCard.vue'

const expandAllQuestions = ref(false)
</script>

<template>
  <div class="space-y-10">
    <!-- Header -->
    <header class="pb-8 border-b border-[var(--border-subtle)] space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>PEDOMAN RESMI · KEPUTUSAN REKTOR UNY 2023</span>
        <span>SISTEMATIKA TAS · ALOKASI 60 MENIT · RUBRIK PENILAIAN</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        {{ panduanMeta.title }}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
        {{ panduanMeta.subtitle }}
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#pertanyaan-panduan"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center"
          style="background-color: var(--brand); color: var(--brand-on);"
        >
          Langsung ke Pertanyaan Berbasis Panduan ({{ panduanQuestions.length }})
        </a>
        <RouterLink
          to="/bank-soal"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Buka Simulasi Sidang
        </RouterLink>
        <RouterLink
          to="/dokumen?doc=panduan"
          class="min-h-[44px] px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center"
        >
          Baca PDF Panduan UNY 2023
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
        <div
          v-for="(stat, idx) in panduanMeta.keyStats"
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

    <!-- Dalil Panduan UNY untuk Membela Skripsi -->
    <section class="space-y-4">
      <div>
        <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
          Enam Dalil Resmi Panduan UNY 2023 untuk Argumentasi Sidang
        </h2>
        <p class="mt-1 text-sm text-[var(--ink-secondary)]">
          Gunakan rujukan bab dan halaman resmi berikut ketika penguji menanyakan keputusan sistematika atau metodologi penulisan.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article
          v-for="item in guidelineDefenses"
          :key="item.code"
          class="surface-card rounded-xl p-5 space-y-2.5"
          style="border-top: 3px solid var(--brand);"
        >
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            {{ item.code }}
          </p>
          <h3 class="text-lg font-semibold text-[var(--ink-primary)]">
            {{ item.ruleTitle }}
          </h3>
          <p class="text-sm text-[var(--ink-secondary)] leading-relaxed">
            <strong class="text-[var(--ink-primary)]">Ketentuan:</strong> {{ item.officialRule }}
          </p>
          <p class="text-sm text-[var(--ink-secondary)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
            <strong class="text-[var(--brand-ink)]">Penerapan di Skripsimu:</strong> {{ item.application }}
          </p>
        </article>
      </div>
    </section>

    <!-- Alokasi Waktu 60 Menit -->
    <section class="space-y-4">
      <div>
        <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
          Alokasi Waktu Ujian Tugas Akhir (Tabel 2, Hal. 43)
        </h2>
        <p class="mt-1 text-sm text-[var(--ink-secondary)]">
          Total durasi maksimum 60 menit dengan porsi presentasi hanya 10 menit dan Penguji Utama 20 menit.
        </p>
      </div>

      <div class="overflow-x-auto surface-card rounded-xl">
        <table class="w-full text-left border-collapse text-sm min-w-[600px]">
          <thead>
            <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              <th class="p-3.5">No</th>
              <th class="p-3.5">Tahap Ujian</th>
              <th class="p-3.5">Durasi</th>
              <th class="p-3.5">Strategi Persiapan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-subtle)]">
            <tr v-for="row in examTimeAllocation" :key="row.no">
              <td class="p-3.5 font-mono-num text-xs text-[var(--ink-muted)]">{{ row.no }}</td>
              <td class="p-3.5 font-medium text-[var(--ink-primary)]">{{ row.activity }}</td>
              <td class="p-3.5 font-mono-num font-semibold text-[var(--brand-ink)]">{{ row.duration }}</td>
              <td class="p-3.5 text-[var(--ink-secondary)]">{{ row.tip }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Rubrik Penilaian TAS -->
    <section class="space-y-4">
      <div>
        <h2 class="text-2xl font-semibold text-[var(--ink-primary)]">
          Rubrik Penilaian TAS UNY (Tabel 3, Hal. 44-45)
        </h2>
        <p class="mt-1 text-sm text-[var(--ink-secondary)]">
          Rumus nilai akhir per penguji: <code class="font-mono-num text-xs">N = Sigma(Bobot x Skor) / 20</code>. Lulus minimal nilai C (56).
        </p>
      </div>

      <div class="overflow-x-auto surface-card rounded-xl">
        <table class="w-full text-left border-collapse text-sm min-w-[580px]">
          <thead>
            <tr class="border-b border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              <th class="p-3.5">Kelompok</th>
              <th class="p-3.5">Komponen Penilaian</th>
              <th class="p-3.5">Bobot</th>
              <th class="p-3.5">Porsi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border-subtle)]">
            <tr v-for="(item, idx) in tasGradingRubric" :key="idx">
              <td class="p-3.5 font-mono-num text-xs text-[var(--brand-ink)]">{{ item.group }}</td>
              <td class="p-3.5 text-[var(--ink-primary)]">{{ item.component }}</td>
              <td class="p-3.5 font-mono-num font-semibold text-[var(--ink-primary)]">{{ item.weight }}</td>
              <td class="p-3.5 font-mono-num text-[var(--ink-secondary)]">{{ item.share }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Contextual Questions Based on Panduan UNY 2023 -->
    <section id="pertanyaan-panduan" class="pt-6 border-t-2 border-[var(--border-strong)] space-y-5 scroll-mt-20">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="font-mono-num text-xs font-semibold text-[var(--brand-ink)]">
            LATIHAN TANYA JAWAB · BERBASIS PANDUAN UNY 2023
          </p>
          <h2 class="mt-1 text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
            Pertanyaan Metodologi & Sistematika ({{ panduanQuestions.length }} Soal)
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Setiap jawaban menyertakan rujukan bab dan halaman langsung dari Panduan Skripsi UNY 2023.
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
          v-for="(q, idx) in panduanQuestions"
          :key="`${q.id}-${expandAllQuestions}`"
          :question="q"
          :index-number="idx + 1"
          :default-open="expandAllQuestions"
        />
      </div>
    </section>
  </div>
</template>
