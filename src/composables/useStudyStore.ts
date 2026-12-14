import { ref, watch } from 'vue'

const THEME_KEY = 'tarteel-sidang-theme'
const MASTERED_SECTIONS_KEY = 'tarteel-sidang-sections'
const MASTERED_QUESTIONS_KEY = 'tarteel-sidang-questions'

function readStringSet(key: string): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref<'light' | 'dark'>(getInitialTheme())
const masteredSections = ref<string[]>(readStringSet(MASTERED_SECTIONS_KEY))
const masteredQuestions = ref<string[]>(readStringSet(MASTERED_QUESTIONS_KEY))
const searchOpen = ref(false)

function applyTheme(value: 'light' | 'dark') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (value === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

applyTheme(theme.value)

watch(theme, (next) => {
  applyTheme(next)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(THEME_KEY, next)
  }
})

watch(
  masteredSections,
  (next) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(MASTERED_SECTIONS_KEY, JSON.stringify(next))
    }
  },
  { deep: true }
)

watch(
  masteredQuestions,
  (next) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(MASTERED_QUESTIONS_KEY, JSON.stringify(next))
    }
  },
  { deep: true }
)

export function useStudyStore() {
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  function isSectionMastered(id: string): boolean {
    return masteredSections.value.includes(id)
  }

  function toggleSectionMastered(id: string) {
    if (masteredSections.value.includes(id)) {
      masteredSections.value = masteredSections.value.filter((item) => item !== id)
    } else {
      masteredSections.value = [...masteredSections.value, id]
    }
  }

  function isQuestionMastered(id: string): boolean {
    return masteredQuestions.value.includes(id)
  }

  function toggleQuestionMastered(id: string) {
    if (masteredQuestions.value.includes(id)) {
      masteredQuestions.value = masteredQuestions.value.filter((item) => item !== id)
    } else {
      masteredQuestions.value = [...masteredQuestions.value, id]
    }
  }

  function resetAllProgress() {
    masteredSections.value = []
    masteredQuestions.value = []
  }

  function openSearch() {
    searchOpen.value = true
  }

  function closeSearch() {
    searchOpen.value = false
  }

  return {
    theme,
    masteredSections,
    masteredQuestions,
    searchOpen,
    toggleTheme,
    isSectionMastered,
    toggleSectionMastered,
    isQuestionMastered,
    toggleQuestionMastered,
    resetAllProgress,
    openSearch,
    closeSearch
  }
}
