<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface PdfDocumentItem {
  id: 'skripsi' | 'panduan'
  title: string
  shortLabel: string
  subtitle: string
  url: string
  downloadName: string
  sizeLabel: string
  pagesHint: string
}

const documents: PdfDocumentItem[] = [
  {
    id: 'skripsi',
    title: 'Naskah Skripsi Final (Rizal Haryaputra)',
    shortLabel: 'PDF Skripsi Final',
    subtitle: 'Pengembangan Model CNN-MFCC dengan Augmentasi Data untuk Evaluasi Pelafalan Huruf Hijaiyah Berbasis Website (Bab I hingga Lampiran).',
    url: '/docs/skripsi-rizal-final.pdf',
    downloadName: 'SKRIPSI-RIZAL-FINAL.pdf',
    sizeLabel: '8,10 MB',
    pagesHint: 'Naskah lengkap + 52 Lampiran'
  },
  {
    id: 'panduan',
    title: 'Panduan Penulisan Tugas Akhir UNY 2023',
    shortLabel: 'PDF Panduan UNY 2023',
    subtitle: 'Pedoman resmi Keputusan Rektor Universitas Negeri Yogyakarta: sistematika TAS, tata tulis, alokasi waktu 60 menit, dan rubrik penilaian sidang.',
    url: '/docs/panduan-skripsi-uny-2023.pdf',
    downloadName: 'Panduan-Skripsi-UNY-2023.pdf',
    sizeLabel: '7,69 MB',
    pagesHint: 'Bab I hingga Bab VIII + Lampiran'
  }
]

const route = useRoute()
const router = useRouter()
const activeId = ref<'skripsi' | 'panduan'>('skripsi')

watch(
  () => route.query.doc,
  (val) => {
    if (val === 'panduan') {
      activeId.value = 'panduan'
    } else if (val === 'skripsi') {
      activeId.value = 'skripsi'
    }
  },
  { immediate: true }
)

const activeDoc = computed(
  () => documents.find((doc) => doc.id === activeId.value) ?? documents[0]
)

function selectDoc(id: 'skripsi' | 'panduan') {
  activeId.value = id
  router.replace({ query: { doc: id } })
}
</script>

<template>
  <div class="space-y-6">
    <header class="pb-6 border-b border-[var(--border-subtle)] space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num text-[var(--ink-muted)]">
        <span>ARSIP DOKUMEN RESMI · FORMAT PDF</span>
        <span>{{ activeDoc.sizeLabel }} · {{ activeDoc.pagesHint }}</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-semibold leading-tight text-[var(--ink-primary)]">
        Dokumen Lengkap (PDF)
      </h1>

      <p class="text-sm sm:text-base text-[var(--ink-secondary)] max-w-3xl">
        Baca langsung naskah skripsi final maupun Panduan Skripsi UNY 2023 dari satu tempat untuk mengecek halaman tabel, gambar, atau lampiran saat latihan sidang.
      </p>

      <!-- Document Switcher Tabs -->
      <div
        role="tablist"
        aria-label="Pilih dokumen PDF"
        class="flex flex-wrap gap-2 pt-1"
      >
        <button
          v-for="doc in documents"
          :id="`tab-pdf-${doc.id}`"
          :key="doc.id"
          type="button"
          role="tab"
          :aria-selected="activeId === doc.id"
          :aria-controls="`panel-pdf-${doc.id}`"
          class="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors"
          :style="
            activeId === doc.id
              ? 'background-color: var(--brand); color: var(--brand-on); border-color: var(--brand);'
              : 'background-color: var(--bg-surface); color: var(--ink-primary); border-color: var(--border-strong);'
          "
          @click="selectDoc(doc.id)"
        >
          {{ doc.shortLabel }}
        </button>
      </div>
    </header>

    <!-- Active PDF Card -->
    <section
      :id="`panel-pdf-${activeDoc.id}`"
      role="tabpanel"
      :aria-labelledby="`tab-pdf-${activeDoc.id}`"
      class="surface-card rounded-xl overflow-hidden"
    >
      <div class="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1 min-w-0">
          <h2 class="text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
            {{ activeDoc.title }}
          </h2>
          <p class="text-xs sm:text-sm text-[var(--ink-secondary)]">
            {{ activeDoc.subtitle }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <a
            :href="activeDoc.url"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center"
            style="background-color: var(--brand); color: var(--brand-on);"
          >
            Buka di Tab Baru
          </a>
          <a
            :href="activeDoc.url"
            :download="activeDoc.downloadName"
            class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] inline-flex items-center justify-center"
          >
            Unduh PDF ({{ activeDoc.sizeLabel }})
          </a>
        </div>
      </div>

      <!-- Mobile helpful tip -->
      <div class="sm:hidden px-4 py-3 bg-[var(--bg-muted)] border-b border-[var(--border-subtle)] text-xs text-[var(--ink-secondary)]">
        Di sebagian peramban ponsel, tampilan pratinjau PDF di dalam bingkai terbatas. Gunakan tombol <strong>Buka di Tab Baru</strong> atau <strong>Unduh PDF</strong> di atas untuk pengalaman baca penuh.
      </div>

      <!-- Embedded PDF Viewer -->
      <div class="w-full bg-[var(--bg-muted)]">
        <iframe
          :key="activeDoc.url"
          :src="`${activeDoc.url}#view=FitH`"
          :title="activeDoc.title"
          width="100%"
          height="780"
          class="w-full h-[72dvh] sm:h-[78dvh] min-h-[520px] border-0 block"
        />
      </div>
    </section>
  </div>
</template>
