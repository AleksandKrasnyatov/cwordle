import type { GameState } from './types'

export type GameMode = 'uno' | 'quatro'
export type GameKind = 'daily' | 'custom'

const STORAGE_KEYS: Record<GameMode, string> = {
  uno: 'cwordle-uno-state',
  quatro: 'cwordle-quatro-state',
}

export interface SavedGame {
  kind: GameKind
  gameId: string
  dayIndex?: number
  words: string[]
  guesses: string[]
  status: GameState['status']
}

/** @deprecated Legacy save format before session-based storage. */
interface LegacySavedGame {
  dayIndex: number
  guesses: string[]
  status: GameState['status']
}

function isLegacySavedGame(value: unknown): value is LegacySavedGame {
  return (
    typeof value === 'object' &&
    value !== null &&
    'dayIndex' in value &&
    !('kind' in value) &&
    !('words' in value)
  )
}

function parseSavedGame(raw: string): SavedGame | null {
  try {
    const parsed = JSON.parse(raw) as SavedGame | LegacySavedGame
    if ('kind' in parsed && 'gameId' in parsed && 'words' in parsed) {
      return parsed as SavedGame
    }
    if (isLegacySavedGame(parsed)) {
      return null
    }
    return null
  } catch {
    return null
  }
}

export function loadSavedGame(mode: GameMode): SavedGame | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[mode])
    if (!raw) return null
    return parseSavedGame(raw)
  } catch {
    return null
  }
}

export function saveGame(mode: GameMode, payload: SavedGame): void {
  localStorage.setItem(STORAGE_KEYS[mode], JSON.stringify(payload))
}

export function clearSavedGame(mode: GameMode): void {
  localStorage.removeItem(STORAGE_KEYS[mode])
}
