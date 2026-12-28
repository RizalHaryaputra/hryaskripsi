<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { allQuestions, allSectionIds, chapters } from '../data'
import { useStudyStore } from '../composables/useStudyStore'
import SearchModal from './SearchModal.vue'

const route = useRoute()
const { theme, toggleTheme, masteredSections, masteredQuestions, openSearch } = useStudyStore()

const sidebarCollapsed = ref(false)
const mobileDrawerOpen = ref(false)
const mobileMenuTriggerRef = ref<HTMLButtonElement | null>(null)

const totalMastered = computed(
  () => masteredSections.value.length + masteredQuestions.value.length
)
const totalItems = computed(() => allSectionIds.length + allQuestions.length)
const overallPercent = computed(() =>
  totalItems.value === 0 ? 0 : Math.round((totalMastered.value / totalItems.value) * 100)
)

function closeMobileDrawer() {
  mobileDrawerOpen.value = false
  mobileMenuTriggerRef.value?.focus()
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileDrawerOpen.value) {
    closeMobileDrawer()
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileDrawerOpen.value = false
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <div class="min-h-dvh flex flex-col lg:flex-row bg-[var(--bg-page)] text-[var(--ink-primary)]">
    <a href="#main-content" class="skip-link">Langsung ke konten utama</a>

    <!-- Mobile Top Header -->
    <header
      class="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <button
        ref="mobileMenuTriggerRef"
        type="button"
        class="min-h-[44px] px-3 py-2 rounded-lg border border-[var(--border-subtle)] text-sm font-semibold text-[var(--ink-primary)] flex items-center gap-2 hover:bg-[var(--bg-muted)]"
        :aria-expanded="mobileDrawerOpen"
        aria-controls="mobile-navigation-drawer"
        @click="mobileDrawerOpen = true"
      >
        <svg class="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M3 5h14M3 10h14M3 15h14" stroke-linecap="round" />
        </svg>
        <span>Menu</span>
      </button>

      <RouterLink
        to="/"
        class="font-display font-semibold text-base text-[var(--ink-primary)] truncate flex items-center gap-2"
      >
        <img src="/favicon.svg" alt="" width="24" height="24" class="w-6 h-6 shrink-0 rounded" />
        <span class="truncate">Sidang Tarteel Space</span>
      </RouterLink>

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="min-h-[44px] min-w-[44px] px-2.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]"
          :aria-label="theme === 'light' ? 'Aktifkan tema gelap' : 'Aktifkan tema terang'"
          @click="toggleTheme"
        >
          {{ theme === 'light' ? 'Gelap' : 'Terang' }}
        </button>
      </div>
    </header>

    <!-- Mobile Slide-Over Drawer -->
    <div
      v-if="mobileDrawerOpen"
      class="lg:hidden fixed inset-0 z-40 flex bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi panduan sidang"
      @click.self="closeMobileDrawer"
    >
      <nav
        id="mobile-navigation-drawer"
        class="w-80 max-w-[85vw] h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] flex flex-col overflow-y-auto p-4"
      >
        <div class="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
          <div>
            <p class="font-display font-semibold text-lg text-[var(--ink-primary)]">
              Sidang Tarteel Space
            </p>
            <p class="text-xs text-[var(--ink-muted)]">Rizal Haryaputra · FT UNY</p>
          </div>
          <button
            type="button"
            class="min-h-[44px] px-3 rounded-lg border border-[var(--border-subtle)] text-sm font-semibold text-[var(--ink-secondary)]"
            @click="closeMobileDrawer"
          >
            Tutup
          </button>
        </div>

        <div class="mt-4 space-y-5 flex-1">
          <div>
            <p class="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Ringkasan
            </p>
            <RouterLink
              to="/"
              class="mt-1.5 min-h-[44px] px-3 py-2.5 rounded-lg flex items-center justify-between text-sm font-medium transition-colors"
              :class="
                route.path === '/'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              "
            >
              <span>Ringkasan & Angka Kunci</span>
            </RouterLink>
          </div>

          <div>
            <p class="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Naskah Skripsi (Fase 1)
            </p>
            <div class="mt-1.5 space-y-1">
              <RouterLink
                v-for="ch in chapters"
                :key="ch.id"
                :to="`/naskah/${ch.slug}`"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === `/naskah/${ch.slug}`
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">{{ ch.number }}</span>
                <span class="truncate">{{ ch.shortTitle }}</span>
              </RouterLink>
            </div>
          </div>

          <div>
            <p class="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Bedah Kode & Arsitektur
            </p>
            <div class="mt-1.5 space-y-1">
              <RouterLink
                to="/kode/model"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/kode/model'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">ML</span>
                <span class="truncate">Model AI (model_final)</span>
              </RouterLink>
              <RouterLink
                to="/kode/backend"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/kode/backend'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">BE</span>
                <span class="truncate">Backend (tarteel-space-api)</span>
              </RouterLink>
              <RouterLink
                to="/kode/frontend"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/kode/frontend'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">FE</span>
                <span class="truncate">Frontend (tarteel-space-frontend)</span>
              </RouterLink>
            </div>
          </div>

          <div>
            <p class="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Latihan Sidang
            </p>
            <div class="mt-1.5 space-y-1">
              <RouterLink
                to="/presentasi"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/presentasi'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">PPT</span>
                <span class="truncate">Naskah Presentasi (14 Slide)</span>
              </RouterLink>
              <RouterLink
                to="/panduan-uny"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/panduan-uny'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">UNY</span>
                <span class="truncate">Panduan UNY & Rubrik</span>
              </RouterLink>
              <RouterLink
                to="/dokumen"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm transition-colors"
                :class="
                  route.path === '/dokumen'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span class="font-mono-num text-xs opacity-80">PDF</span>
                <span class="truncate">Dokumen PDF Lengkap</span>
              </RouterLink>
              <RouterLink
                to="/bank-soal"
                class="min-h-[44px] px-3 py-2.5 rounded-lg flex items-center justify-between text-sm transition-colors"
                :class="
                  route.path === '/bank-soal'
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
                "
              >
                <span>Bank Soal & Simulasi</span>
                <span class="font-mono-num text-xs">{{ allQuestions.length }}</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="pt-4 mt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--ink-muted)]">
          Progres penguasaan: <strong class="font-mono-num text-[var(--ink-primary)]">{{ overallPercent }}%</strong> ({{ totalMastered }}/{{ totalItems }})
        </div>
      </nav>
    </div>

    <!-- Desktop Collapsible Sidebar -->
    <aside
      class="hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-dvh border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all shrink-0"
      :class="sidebarCollapsed ? 'w-20' : 'w-72'"
    >
      <div class="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <RouterLink
          v-if="!sidebarCollapsed"
          to="/"
          class="min-w-0 flex items-center gap-2.5"
        >
          <img src="/favicon.svg" alt="" width="28" height="28" class="w-7 h-7 shrink-0 rounded-md" />
          <div class="min-w-0">
            <p class="font-display font-semibold text-lg leading-tight text-[var(--ink-primary)] truncate">
              Sidang Tarteel Space
            </p>
            <p class="text-xs text-[var(--ink-muted)] truncate mt-0.5">
              Rizal Haryaputra · 23051130013
            </p>
          </div>
        </RouterLink>
        <button
          type="button"
          class="min-h-[44px] min-w-[44px] rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] shrink-0"
          :aria-expanded="!sidebarCollapsed"
          :aria-label="sidebarCollapsed ? 'Perluas bilah navigasi' : 'Ciutkan bilah navigasi'"
          @click="sidebarCollapsed = !sidebarCollapsed"
        >
          <svg class="w-4 h-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path v-if="sidebarCollapsed" d="M7 4l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
            <path v-else d="M13 4l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div class="p-3 border-b border-[var(--border-subtle)]">
        <button
          type="button"
          class="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-secondary)] hover:border-[var(--brand)] flex items-center gap-2"
          :class="sidebarCollapsed ? 'justify-center px-0' : 'justify-between px-3'"
          :aria-label="'Cari materi dan soal sidang'"
          :title="sidebarCollapsed ? 'Cari materi dan soal (Ctrl+K)' : undefined"
          @click="openSearch"
        >
          <span class="flex items-center gap-2 truncate">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" stroke-linecap="round" />
            </svg>
            <span v-if="!sidebarCollapsed">Cari materi...</span>
          </span>
          <kbd
            v-if="!sidebarCollapsed"
            class="font-mono-num text-[11px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-muted)]"
          >
            Ctrl K
          </kbd>
        </button>
      </div>

      <nav class="flex-1 overflow-y-auto p-3 space-y-5" aria-label="Navigasi utama">
        <div>
          <p
            v-if="!sidebarCollapsed"
            class="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Ringkasan
          </p>
          <RouterLink
            to="/"
            :aria-label="sidebarCollapsed ? 'Ringkasan dan Angka Kunci' : undefined"
            class="mt-1.5 min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
            :class="[
              sidebarCollapsed ? 'justify-center' : '',
              route.path === '/'
                ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
            ]"
          >
            <span class="font-mono-num text-xs font-semibold">00</span>
            <span v-if="!sidebarCollapsed" class="truncate">Ringkasan Sidang</span>
          </RouterLink>
        </div>

        <div>
          <p
            v-if="!sidebarCollapsed"
            class="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Naskah Skripsi
          </p>
          <div class="mt-1.5 space-y-1">
            <RouterLink
              v-for="ch in chapters"
              :key="ch.id"
              :to="`/naskah/${ch.slug}`"
              :aria-label="sidebarCollapsed ? `${ch.roman} ${ch.shortTitle}` : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === `/naskah/${ch.slug}`
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">{{ ch.number }}</span>
              <span v-if="!sidebarCollapsed" class="truncate">{{ ch.shortTitle }}</span>
            </RouterLink>
          </div>
        </div>

        <div>
          <p
            v-if="!sidebarCollapsed"
            class="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Bedah Kode
          </p>
          <div class="mt-1.5 space-y-1">
            <RouterLink
              to="/kode/model"
              :aria-label="sidebarCollapsed ? 'Bedah Kode Model AI (model_final)' : undefined"
              :title="sidebarCollapsed ? 'Model AI (model_final)' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/kode/model'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">ML</span>
              <span v-if="!sidebarCollapsed" class="truncate">Model AI (model_final)</span>
            </RouterLink>
            <RouterLink
              to="/kode/backend"
              :aria-label="sidebarCollapsed ? 'Bedah Kode Backend (tarteel-space-api)' : undefined"
              :title="sidebarCollapsed ? 'Backend (tarteel-space-api)' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/kode/backend'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">BE</span>
              <span v-if="!sidebarCollapsed" class="truncate">Backend (tarteel-space-api)</span>
            </RouterLink>
            <RouterLink
              to="/kode/frontend"
              :aria-label="sidebarCollapsed ? 'Bedah Kode Frontend (tarteel-space-frontend)' : undefined"
              :title="sidebarCollapsed ? 'Frontend (tarteel-space-frontend)' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/kode/frontend'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">FE</span>
              <span v-if="!sidebarCollapsed" class="truncate">Frontend (tarteel-space-frontend)</span>
            </RouterLink>
          </div>
        </div>

        <div>
          <p
            v-if="!sidebarCollapsed"
            class="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Latihan Sidang
          </p>
          <div class="mt-1.5 space-y-1">
            <RouterLink
              to="/presentasi"
              :aria-label="sidebarCollapsed ? 'Naskah dan Latihan Presentasi 14 Slide' : undefined"
              :title="sidebarCollapsed ? 'Naskah Presentasi (14 Slide)' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/presentasi'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">PPT</span>
              <span v-if="!sidebarCollapsed" class="truncate">Naskah Presentasi</span>
            </RouterLink>
            <RouterLink
              to="/panduan-uny"
              :aria-label="sidebarCollapsed ? 'Panduan Skripsi UNY 2023 dan Rubrik Sidang' : undefined"
              :title="sidebarCollapsed ? 'Panduan UNY & Rubrik' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/panduan-uny'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">UNY</span>
              <span v-if="!sidebarCollapsed" class="truncate">Panduan UNY & Rubrik</span>
            </RouterLink>
            <RouterLink
              to="/dokumen"
              :aria-label="sidebarCollapsed ? 'Dokumen PDF Skripsi dan Panduan UNY' : undefined"
              :title="sidebarCollapsed ? 'Dokumen PDF Lengkap' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-3 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/dokumen'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="font-mono-num text-xs font-semibold">PDF</span>
              <span v-if="!sidebarCollapsed" class="truncate">Dokumen PDF Lengkap</span>
            </RouterLink>
            <RouterLink
              to="/bank-soal"
              :aria-label="sidebarCollapsed ? 'Bank Soal dan Simulasi Sidang' : undefined"
              :title="sidebarCollapsed ? 'Bank Soal & Simulasi' : undefined"
              class="min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-sm transition-colors"
              :class="[
                sidebarCollapsed ? 'justify-center' : '',
                route.path === '/bank-soal'
                  ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold border border-[var(--brand)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span class="flex items-center gap-3 min-w-0">
                <span class="font-mono-num text-xs font-semibold">QA</span>
                <span v-if="!sidebarCollapsed" class="truncate">Bank Soal & Simulasi</span>
              </span>
              <span
                v-if="!sidebarCollapsed"
                class="font-mono-num text-xs px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-secondary)]"
              >
                {{ allQuestions.length }}
              </span>
            </RouterLink>
          </div>
        </div>
      </nav>

      <div class="p-3 border-t border-[var(--border-subtle)] space-y-2.5">
        <div v-if="!sidebarCollapsed" class="px-2">
          <div class="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
            <span>Progres Belajar</span>
            <span class="font-mono-num font-semibold text-[var(--ink-primary)]">{{ overallPercent }}%</span>
          </div>
          <div class="mt-1.5 h-2 rounded-full bg-[var(--bg-muted)] overflow-hidden">
            <div
              class="h-full rounded-full transition-all"
              :style="`width: ${overallPercent}%; background-color: var(--brand);`"
            />
          </div>
        </div>

        <button
          type="button"
          class="w-full min-h-[44px] rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] flex items-center justify-center gap-2"
          :class="sidebarCollapsed ? 'px-0' : 'px-3'"
          :aria-label="theme === 'light' ? 'Ganti ke Mode Tinta Malam (Gelap)' : 'Ganti ke Mode Kertas Naskah (Terang)'"
          :title="theme === 'light' ? 'Mode Tinta Malam (Gelap)' : 'Mode Kertas Naskah (Terang)'"
          @click="toggleTheme"
        >
          <svg
            v-if="theme === 'light'"
            class="w-4 h-4 shrink-0"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path d="M16.2 12.6A6.8 6.8 0 0 1 7.4 3.8a7 7 0 1 0 8.8 8.8Z" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg
            v-else
            class="w-4 h-4 shrink-0"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="3.5" />
            <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" stroke-linecap="round" />
          </svg>
          <span v-if="!sidebarCollapsed" class="truncate">
            {{ theme === 'light' ? 'Mode Gelap' : 'Mode Terang' }}
          </span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 min-w-0 flex flex-col">
      <main id="main-content" class="flex-1 px-4 sm:px-8 lg:px-12 py-6 sm:py-10 pb-24 lg:pb-12 max-w-5xl w-full mx-auto">
        <slot />
      </main>

      <footer class="hidden lg:block border-t border-[var(--border-subtle)] px-12 py-5 text-xs text-[var(--ink-muted)]">
        <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>Panduan Belajar Sidang Skripsi · Rizal Haryaputra (NIM 23051130013) · FT UNY 2026</span>
          <span>Seluruh angka merujuk langsung pada naskah SKRIPSI RIZAL FINAL</span>
        </div>
      </footer>
    </div>

    <!-- Mobile Fixed Bottom Navigation -->
    <nav
      aria-label="Navigasi cepat ponsel"
      class="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5"
      style="padding-bottom: max(0.375rem, env(safe-area-inset-bottom));"
    >
      <div class="grid grid-cols-4 gap-1">
        <RouterLink
          to="/"
          class="min-h-[44px] rounded-lg flex flex-col items-center justify-center text-xs font-medium"
          :class="route.path === '/' ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold' : 'text-[var(--ink-secondary)]'"
        >
          <span>Ringkasan</span>
        </RouterLink>
        <button
          type="button"
          class="min-h-[44px] rounded-lg flex flex-col items-center justify-center text-xs font-medium"
          :class="route.path.startsWith('/naskah/') ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold' : 'text-[var(--ink-secondary)]'"
          @click="mobileDrawerOpen = true"
        >
          <span>Bab 1-5</span>
        </button>
        <RouterLink
          to="/bank-soal"
          class="min-h-[44px] rounded-lg flex flex-col items-center justify-center text-xs font-medium"
          :class="route.path === '/bank-soal' ? 'bg-[var(--brand-soft)] text-[var(--brand-ink)] font-semibold' : 'text-[var(--ink-secondary)]'"
        >
          <span>Bank Soal</span>
        </RouterLink>
        <button
          type="button"
          class="min-h-[44px] rounded-lg flex flex-col items-center justify-center text-xs font-medium text-[var(--ink-secondary)]"
          @click="openSearch"
        >
          <span>Cari</span>
        </button>
      </div>
    </nav>

    <SearchModal />
  </div>
</template>
