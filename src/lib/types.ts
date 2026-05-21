export type TileState = 'empty' | 'filled' | 'correct' | 'present' | 'absent'

export type KeyState = 'unused' | 'correct' | 'present' | 'absent'

export type GameStatus = 'playing' | 'won' | 'lost'

export interface GameState {
  answer: string
  guesses: string[]
  currentGuess: string
  evaluations: TileState[][]
  status: GameStatus
  invalidShake: boolean
  revealingRow: number | null
}
