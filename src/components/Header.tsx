import { Link } from 'react-router-dom'
import { getDailyWordLabel } from '../lib/dailyWord'
import './Header.css'

interface HeaderProps {
  title?: string
  showBack?: boolean
  onStartNewGame?: () => void
  isCustomGame?: boolean
}

export function Header({
  title = 'Cwordle',
  showBack = false,
  onStartNewGame,
  isCustomGame = false,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header__left">
        {showBack ? (
          <Link to="/" className="header__back" aria-label="Back to menu">
            ← Menu
          </Link>
        ) : (
          <span className="header__spacer" />
        )}
      </div>
      <h1 className="header__title">{title}</h1>
      <div className="header__right">
        {onStartNewGame && (
          <button type="button" className="header__new-game" onClick={onStartNewGame}>
            Start new game
          </button>
        )}
        <div className="header__date" title={isCustomGame ? 'Practice game' : 'Daily puzzle'}>
          {isCustomGame ? 'Practice game' : getDailyWordLabel()}
        </div>
      </div>
    </header>
  )
}
