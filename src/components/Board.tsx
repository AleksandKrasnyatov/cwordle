import type { TileState } from '../lib/types'
import { Row } from './Row'
import './Board.css'

interface BoardProps {
  guesses: string[]
  currentGuess: string
  evaluations: TileState[][]
  invalidShake: boolean
  invalidRow?: boolean
  revealingRow: number | null
  maxGuesses: number
  wordLength: number
  compact?: boolean
}

export function Board({
  guesses,
  currentGuess,
  evaluations,
  invalidShake,
  invalidRow = false,
  revealingRow,
  maxGuesses,
  wordLength,
  compact = false,
}: BoardProps) {
  const rows = Array.from({ length: maxGuesses }, (_, i) => {
    const isCurrent = i === guesses.length
    const isPast = i < guesses.length
    const isFuture = i > guesses.length

    if (isPast) {
      return (
        <Row
          key={i}
          rowKey={i}
          guess={guesses[i]!}
          evaluation={evaluations[i]}
          reveal={revealingRow === i}
          wordLength={wordLength}
        />
      )
    }

    if (isCurrent) {
      return (
        <Row
          key={i}
          rowKey={i}
          guess={currentGuess}
          isCurrent
          shake={invalidShake}
          invalid={invalidRow}
          wordLength={wordLength}
        />
      )
    }

    if (isFuture) {
      return <Row key={i} rowKey={i} guess="" wordLength={wordLength} />
    }

    return null
  })

  return <div className={`board${compact ? ' board--compact' : ''}`}>{rows}</div>
}
