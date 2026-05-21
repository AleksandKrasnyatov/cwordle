import type { TileState } from '../lib/types'
import './Tile.css'

interface TileProps {
  letter: string
  state: TileState
  animate?: boolean
  delay?: number
  isActive?: boolean
}

export function Tile({ letter, state, animate = false, delay = 0, isActive = false }: TileProps) {
  const isEvaluated = state === 'correct' || state === 'present' || state === 'absent'

  const classes = [
    'tile',
    letter ? 'tile--filled' : '',
    isEvaluated ? `tile--${state}` : '',
    animate && isEvaluated ? 'tile--reveal' : '',
    isActive ? 'tile--active' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      style={animate && isEvaluated ? { animationDelay: `${delay}ms` } : undefined}
    >
      <div className="tile__content">{letter}</div>
    </div>
  )
}
