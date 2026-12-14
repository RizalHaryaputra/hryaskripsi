<script setup lang="ts">
import { ref } from 'vue'
import type { CodeWalkthroughBlock } from '../data/code/modelFinal'
import { useStudyStore } from '../composables/useStudyStore'

const props = defineProps<{
  block: CodeWalkthroughBlock
}>()

const { isSectionMastered, toggleSectionMastered } = useStudyStore()
const copied = ref(false)

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.block.code)
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <article :id="block.id" class="surface-card rounded-xl p-5 sm:p-7 space-y-5 scroll-mt-20">
    <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
      <div class="space-y-1 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-mono-num">
          <span class="font-semibold text-[var(--brand-ink)]">{{ block.step }}</span>
          <span class="text-[var(--ink-muted)]">{{ block.sourceFile }}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
          {{ block.title }}
        </h3>
      </div>

      <button
        type="button"
        class="min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors shrink-0"
        :aria-pressed="isSectionMastered(block.id)"
        :style="
          isSectionMastered(block.id)
            ? 'background-color: var(--brand-soft); color: var(--brand-ink); border-color: var(--brand);'
            : 'background-color: transparent; color: var(--ink-secondary); border-color: var(--border-subtle);'
        "
        @click="toggleSectionMastered(block.id)"
      >
        {{ isSectionMastered(block.id) ? 'Sudah Dikuasai' : 'Tandai Paham' }}
      </button>
    </div>

    <p class="text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]">
      {{ block.summary }}
    </p>

    <!-- Code Snippet Container -->
    <div class="rounded-xl border border-[var(--border-strong)] overflow-hidden bg-[#181715] text-[#f2ede4]">
      <div class="flex items-center justify-between gap-2 px-4 py-2 border-b border-[#2e2b26] bg-[#211f1c] text-xs">
        <span class="font-mono-num text-[#c4bcb0] uppercase">{{ block.language }}</span>
        <button
          type="button"
          class="min-h-[36px] px-3 py-1 rounded-md border border-[#3f3a33] text-xs font-semibold text-[#f2ede4] hover:bg-[#2e2b26]"
          @click="copyCode"
        >
          {{ copied ? 'Tersalin' : 'Salin Kode' }}
        </button>
      </div>
      <div class="overflow-x-auto p-4">
        <pre class="m-0 font-mono-num text-xs sm:text-[13px] leading-relaxed whitespace-pre"><code>{{ block.code }}</code></pre>
      </div>
    </div>

    <!-- Line-by-line / Key Takeaways -->
    <div>
      <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        Poin Penting untuk Dijelaskan ke Penguji
      </p>
      <ul class="mt-2 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
        <li v-for="(item, idx) in block.highlights" :key="idx">
          {{ item }}
        </li>
      </ul>
    </div>

    <div
      v-if="block.defenseTip"
      class="rounded-xl p-4 border border-[var(--border-subtle)] text-sm leading-relaxed"
      style="border-top: 3px solid var(--accent); background-color: var(--accent-soft);"
    >
      <p class="text-xs font-semibold uppercase tracking-wider text-[var(--accent-ink)]">
        Antisipasi Pertanyaan Kode
      </p>
      <p class="mt-1 text-[var(--ink-primary)]">{{ block.defenseTip }}</p>
    </div>
  </article>
</template>
