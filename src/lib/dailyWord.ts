import { ANSWERS } from './words'

/** Wordle launched Jan 1, 2022 — same epoch keeps daily words stable. */
const EPOCH = new Date(2022, 0, 1)

/** One uno word + four quatro words per calendar day, with no overlap. */
export const WORDS_PER_DAY = 5

export function getDayIndex(date: Date = new Date()): number {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const epochUtc = Date.UTC(EPOCH.getFullYear(), EPOCH.getMonth(), EPOCH.getDate())
  const days = Math.floor((utc - epochUtc) / 86_400_000)
  return ((days % ANSWERS.length) + ANSWERS.length) % ANSWERS.length
}

function getDailyBlockStartIndex(date: Date = new Date()): number {
  const dayIndex = getDayIndex(date)
  return ((dayIndex * WORDS_PER_DAY) % ANSWERS.length + ANSWERS.length) % ANSWERS.length
}

function getDailyWordAtBlockOffset(blockOffset: number, date: Date = new Date()): string {
  const start = getDailyBlockStartIndex(date)
  const index = ((start + blockOffset) % ANSWERS.length + ANSWERS.length) % ANSWERS.length
  return ANSWERS[index]!
}

/** Daily uno-cwordle word (slot 0 of the day's block). */
export function getDailyWord(date: Date = new Date()): string {
  return getDailyWordAtBlockOffset(0, date)
}

/** Daily quatro-cwordle words (slots 1–4 of the day's block). */
export function getDailyQuatroWords(date: Date = new Date()): string[] {
  return Array.from({ length: 4 }, (_, i) => getDailyWordAtBlockOffset(i + 1, date))
}

export function getDailyWordLabel(date: Date = new Date()): string {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function pickRandomWords(count: number, exclude: Set<string> = new Set()): string[] {
  const pool = ANSWERS.filter((word) => !exclude.has(word))
  if (pool.length < count) {
    throw new Error(`Not enough words to pick ${count} unique answers`)
  }

  const picked: string[] = []
  const used = new Set(exclude)

  while (picked.length < count) {
    const word = pool[Math.floor(Math.random() * pool.length)]!
    if (used.has(word)) continue
    used.add(word)
    picked.push(word)
  }

  return picked
}

export function getRandomUnoWord(exclude: string[] = []): string {
  return pickRandomWords(1, new Set(exclude))[0]!
}

export function getRandomQuatroWords(exclude: string[] = []): string[] {
  return pickRandomWords(4, new Set(exclude))
}

export function getDailyGameId(dayIndex: number = getDayIndex()): string {
  return `daily-${dayIndex}`
}

export function createCustomGameId(): string {
  return crypto.randomUUID()
}
