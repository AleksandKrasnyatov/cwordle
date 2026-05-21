import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import './MenuPage.css'

export function MenuPage() {
  return (
    <div className="menu">
      <Header title="Cwordle" />

      <main className="menu__main">
        <p className="menu__subtitle">Choose a game mode</p>

        <div className="menu__modes">
          <Link to="/uno" className="menu__card">
            <span className="menu__card-title">uno-cwordle</span>
            <span className="menu__card-desc">
              Classic daily Wordle — one board, one word, six guesses.
            </span>
          </Link>

          <Link to="/quatro" className="menu__card">
            <span className="menu__card-title">quatro-cwordle</span>
            <span className="menu__card-desc">
              Four boards at once — one guess applies to all four daily words.
            </span>
          </Link>
        </div>
      </main>
    </div>
  )
}
