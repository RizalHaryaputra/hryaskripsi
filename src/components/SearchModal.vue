<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { searchStudyContent } from '../data'
import { useStudyStore } from '../composables/useStudyStore'

const router = useRouter()
const { searchOpen, openSearch, closeSearch } = useStudyStore()
const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

const results = computed(() => searchStudyContent(query.value))

const quickTopics = [
  '85,26%',
  'generalization gap',
  'MFCC',
  'zha',
  'SUS',
  'Nielsen',
  'data leakage',
  'Waterfall'
]

function selectResult(route: string) {
  closeSearch()
  query.value = ''
  router.push(route)
}

function handleKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (searchOpen.value) {
      closeSearch()
    } else {
      openSearch()
    }
  } else if (event.key === 'Escape' && searchOpen.value) {
    event.preventDefault()
    closeSearch()
  }
}

watch(searchOpen, async (open) => {
  if (open) {
    await nextTick()
    inputRef.value?.focus()
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="searchOpen"
      class="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      @click.self="closeSearch"
    >
      <div
        class="w-full max-w-2xl rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl overflow-hidden"
      >
        <div class="p-4 border-b border-[var(--border-subtle)] flex items-center gap-3">
          <div class="flex-1">
            <label for="global-study-search" id="search-modal-title" class="sr-only">
              Cari materi bab atau pertanyaan sidang
            </label>
            <input
              id="global-study-search"
              ref="inputRef"
              v-model="query"
              type="search"
              placeholder="Cari angka, istilah, bab, atau pertanyaan (misal: MFCC, SUS, zha, 85,26%)..."
              class="w-full min-h-[44px] px-3 py-2 rounded-lg bg-[var(--bg-muted)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] border border-[var(--border-subtle)] text-sm sm:text-base"
            />
          </div>
          <button
            type="button"
            class="min-h-[44px] min-w-[44px] px-3 rounded-lg border border-[var(--border-subtle)] text-sm font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)]"
            @click="closeSearch"
          >
            Tutup
          </button>
        </div>

        <div class="max-h-[65dvh] overflow-y-auto p-4">
          <div v-if="!query.trim()" class="space-y-3">
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Topik cepat yang sering dicari saat latihan sidang
            </p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="topic in quickTopics"
                :key="topic"
                type="button"
                class="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--ink-primary)] hover:border-[var(--brand)]"
                @click="query = topic"
              >
                {{ topic }}
              </button>
            </div>
          </div>

          <div v-else-if="results.length === 0" class="py-8 text-center space-y-3">
            <p class="text-base font-semibold text-[var(--ink-primary)]">
              Tidak ada materi atau soal yang cocok dengan "{{ query }}"
            </p>
            <p class="text-sm text-[var(--ink-secondary)]">
              Coba kata kunci lain seperti MFCC, pitch shift, SUS, Waterfall, atau zha.
            </p>
            <button
              type="button"
              class="min-h-[44px] px-4 py-2 rounded-lg border border-[var(--border-strong)] text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
              @click="query = ''"
            >
              Hapus kata kunci
            </button>
          </div>

          <ul v-else class="space-y-2">
            <li v-for="item in results" :key="`${item.type}-${item.id}`">
              <button
                type="button"
                class="w-full text-left p-3.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] transition-colors"
                @click="selectResult(item.route)"
              >
                <div class="flex items-center justify-between gap-2 text-xs">
                  <span class="font-semibold text-[var(--brand-ink)]">{{ item.type }}</span>
                  <span class="font-mono-num text-[var(--ink-muted)]">{{ item.badge }}</span>
                </div>
                <p class="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                  {{ item.title }}
                </p>
                <p class="mt-1 text-xs text-[var(--ink-secondary)] line-clamp-2">
                  {{ item.snippet }}
                </p>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>
