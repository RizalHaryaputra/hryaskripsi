<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import type { ExperimentFigure } from '../data/code/modelFinal'

const props = defineProps<{
  figure: ExperimentFigure | null
}>()

const emit = defineEmits<{
  close: []
}>()

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.figure) {
    event.preventDefault()
    emit('close')
  }
}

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
      v-if="figure"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75"
      role="dialog"
      aria-modal="true"
      :aria-label="`Perbesar gambar: ${figure.title}`"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-6xl max-h-[92dvh] flex flex-col rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden shadow-2xl">
        <div class="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="font-display font-semibold text-base sm:text-lg text-[var(--ink-primary)] truncate">
              {{ figure.title }}
            </p>
          </div>
          <button
            type="button"
            class="min-h-[44px] px-4 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] shrink-0"
            @click="emit('close')"
          >
            Tutup (Esc)
          </button>
        </div>

        <div class="flex-1 overflow-auto p-4 bg-white">
          <img
            :src="figure.src"
            :alt="figure.alt"
            :width="figure.width"
            :height="figure.height"
            class="w-full h-auto max-w-none block mx-auto"
          />
        </div>

        <div class="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-muted)] text-xs sm:text-sm text-[var(--ink-secondary)]">
          {{ figure.caption }}
        </div>
      </div>
    </div>
  </Teleport>
</template>
