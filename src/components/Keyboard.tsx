import type { KeyState } from '../lib/types'
import './Keyboard.css'

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['Backspace', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'Enter'],
]

interface KeyboardProps {
  keyStates: Record<string, KeyState>
  onKey: (key: string) => void
  disabled?: boolean
}

export function Keyboard({ keyStates, onKey, disabled = false }: KeyboardProps) {
  return (
    <div className="keyboard" role="group" aria-label="On-screen keyboard">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard__row">
          {row.map((key) => {
            const isWide = key === 'Enter' || key === 'Backspace'
            const letter = key.length === 1 ? key : ''
            const state = letter ? (keyStates[letter] ?? 'unused') : 'unused'

            return (
              <button
                key={key}
                type="button"
                className={[
                  'keyboard__key',
                  isWide ? 'keyboard__key--wide' : '',
                  letter && state !== 'unused' ? `keyboard__key--${state}` : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => onKey(key === 'Enter' ? 'Enter' : key === 'Backspace' ? 'Backspace' : key)}
                disabled={disabled}
                aria-label={key === 'Backspace' ? 'Backspace' : key === 'Enter' ? 'Enter' : key}
              >
                {key === 'Backspace' ? '⌫' : key === 'Enter' ? 'Enter' : key.toUpperCase()}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
