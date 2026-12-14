export interface KeyMetric {
  id: string
  label: string
  value: string
  detail: string
  chapterSlug: string
  chapterLabel: string
  highlight?: boolean
}

export interface DataTable {
  caption: string
  headers: string[]
  rows: string[][]
  footnote?: string
}

export interface SectionCallout {
  kind: 'justification' | 'warning' | 'formula' | 'connection'
  title: string
  body: string
}

export interface ThesisSection {
  id: string
  code: string
  title: string
  summary: string
  points: string[]
  tables?: DataTable[]
  callout?: SectionCallout
}

export type QuestionDifficulty = 'Dasar' | 'Menengah' | 'Kritis'

export interface DefenseQuestion {
  id: string
  chapterId: string
  chapterLabel: string
  category: string
  difficulty: QuestionDifficulty
  question: string
  shortAnswer: string
  talkingPoints: string[]
  evidenceRef: string
  trapNote?: string
}

export interface ChapterData {
  id: string
  number: string
  roman: string
  slug: string
  shortTitle: string
  title: string
  subtitle: string
  readingMinutes: number
  coreObjective: string
  alignmentNote: string
  keyStats: { label: string; value: string; note: string }[]
  sections: ThesisSection[]
  questions: DefenseQuestion[]
}

export interface AlignmentRow {
  rumusan: string
  pertanyaan: string
  metode: string
  hasil: string
  simpulan: string
  chapterSlug: string
}

export interface CodeWalkthroughBlock {
  id: string
  tab: string
  step: string
  title: string
  sourceFile: string
  summary: string
  code: string
  language: string
  highlights: string[]
  defenseTip?: string
}
