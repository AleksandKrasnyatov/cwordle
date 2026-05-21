import type { KeyState, TileState } from './types'

export function evaluateGuess(answer: string, guess: string): TileState[] {
  const result: TileState[] = Array(5).fill('absent')
  const answerChars = answer.split('')
  const guessChars = guess.split('')
  const answerUsed = Array(5).fill(false)

  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === answerChars[i]) {
      result[i] = 'correct'
      answerUsed[i] = true
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i] === 'correct') continue

    const letter = guessChars[i]
    const idx = answerChars.findIndex((c, j) => c === letter && !answerUsed[j])
    if (idx !== -1) {
      result[i] = 'present'
      answerUsed[idx] = true
    }
  }

  return result
}

const KEY_PRIORITY: Record<KeyState, number> = {
  unused: 0,
  absent: 1,
  present: 2,
  correct: 3,
}

export function mergeKeyState(current: KeyState, next: KeyState): KeyState {
  return KEY_PRIORITY[next] > KEY_PRIORITY[current] ? next : current
}

export function tileToKeyState(tile: TileState): KeyState {
  if (tile === 'correct') return 'correct'
  if (tile === 'present') return 'present'
  if (tile === 'absent') return 'absent'
  return 'unused'
}
