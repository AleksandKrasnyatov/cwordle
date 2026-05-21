import type { TileState } from '../lib/types'
import { Tile } from './Tile'
import './Row.css'

interface RowProps {
  rowKey: number
  guess: string
  evaluation?: TileState[]
  isCurrent?: boolean
  shake?: boolean
  invalid?: boolean
  reveal?: boolean
  wordLength: number
}

export function Row({
  rowKey,
  guess,
  evaluation,
  isCurrent = false,
  shake = false,
  invalid = false,
  reveal = false,
  wordLength,
}: RowProps) {
  const letters = Array.from({ length: wordLength }, (_, i) => guess[i] ?? '')
  const hasEvaluation = evaluation != null && evaluation.length > 0
  const activeIndex = isCurrent ? Math.min(guess.length, wordLength) : -1

  return (
    <div className={`row${shake ? ' row--shake' : ''}${invalid ? ' row--invalid' : ''}`}>
      {letters.map((letter, i) => {
        const char = letter
        let state: TileState = 'empty'
        if (hasEvaluation) {
          state = evaluation[i] ?? 'absent'
        } else if (char) {
          state = 'filled'
        }

        return (
          <Tile
            key={`${rowKey}-${i}`}
            letter={char}
            state={state}
            animate={reveal && hasEvaluation}
            delay={i * 300}
            isActive={isCurrent && i === activeIndex}
          />
        )
      })}
    </div>
  )
}
