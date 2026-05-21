import type { TileState } from '../lib/types'
import { Board } from './Board'
import './QuatroBoardGrid.css'

interface QuatroBoardGridProps {
  guesses: string[]
  currentGuess: string
  boardEvaluations: TileState[][][]
  solvedBoards: boolean[]
  invalidShake: boolean
  invalidRow: boolean
  revealingRow: number | null
  maxGuesses: number
  wordLength: number
}

export function QuatroBoardGrid({
  guesses,
  currentGuess,
  boardEvaluations,
  solvedBoards,
  invalidShake,
  invalidRow,
  revealingRow,
  maxGuesses,
  wordLength,
}: QuatroBoardGridProps) {
  return (
    <div className="quatro-grid">
      {boardEvaluations.map((evaluations, boardIndex) => (
        <div
          key={boardIndex}
          className={`quatro-grid__board${solvedBoards[boardIndex] ? ' quatro-grid__board--solved' : ''}`}
          aria-label={`Board ${boardIndex + 1}${solvedBoards[boardIndex] ? ', solved' : ''}`}
        >
          <Board
            guesses={guesses}
            currentGuess={currentGuess}
            evaluations={evaluations}
            invalidShake={invalidShake}
            invalidRow={invalidRow}
            revealingRow={revealingRow}
            maxGuesses={maxGuesses}
            wordLength={wordLength}
            compact
          />
        </div>
      ))}
    </div>
  )
}
