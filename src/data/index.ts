import { bab1Data } from './chapters/bab1'
import { bab2Data } from './chapters/bab2'
import { bab3Data } from './chapters/bab3'
import { bab4Data } from './chapters/bab4'
import { bab5Data } from './chapters/bab5'
import type { ChapterData, DefenseQuestion } from '../types/study'

export const chapters: ChapterData[] = [
  bab1Data,
  bab2Data,
  bab3Data,
  bab4Data,
  bab5Data
]

export const allQuestions: DefenseQuestion[] = chapters.flatMap((chapter) => chapter.questions)

export const allSectionIds: string[] = chapters.flatMap((chapter) =>
  chapter.sections.map((section) => section.id)
)

export function getChapterBySlug(slug: string): ChapterData | undefined {
  return chapters.find((chapter) => chapter.slug === slug)
}

export interface SearchResultItem {
  id: string
  type: 'Bab' | 'Soal'
  title: string
  snippet: string
  route: string
  badge: string
}

export function searchStudyContent(query: string): SearchResultItem[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  const results: SearchResultItem[] = []

  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      const haystack = [
        chapter.title,
        section.code,
        section.title,
        section.summary,
        ...section.points,
        section.callout?.title ?? '',
        section.callout?.body ?? ''
      ]
        .join(' ')
        .toLowerCase()

      if (haystack.includes(normalized)) {
        results.push({
          id: section.id,
          type: 'Bab',
          title: `${section.code} ${section.title}`,
          snippet: section.summary,
          route: `/naskah/${chapter.slug}#${section.id}`,
          badge: chapter.roman
        })
      }
    }
  }

  for (const q of allQuestions) {
    const haystack = [
      q.question,
      q.shortAnswer,
      q.category,
      q.chapterLabel,
      ...q.talkingPoints,
      q.evidenceRef
    ]
      .join(' ')
      .toLowerCase()

    if (haystack.includes(normalized)) {
      results.push({
        id: q.id,
        type: 'Soal',
        title: q.question,
        snippet: q.shortAnswer,
        route: `/bank-soal?q=${encodeURIComponent(q.id)}`,
        badge: `${q.chapterLabel} · ${q.difficulty}`
      })
    }
  }

  return results.slice(0, 18)
}
