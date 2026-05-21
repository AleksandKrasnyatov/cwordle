import { useState } from 'react'
import { Header } from '../components/Header'
import { Keyboard } from '../components/Keyboard'
import { Modal } from '../components/Modal'
import { QuatroBoardGrid } from '../components/QuatroBoardGrid'
import { useQuatroWordle } from '../hooks/useQuatroWordle'
import '../App.css'

export function QuatroGamePage() {
  const [modalDismissed, setModalDismissed] = useState(false)
  const {
    answers,
    guesses,
    currentGuess,
    boardEvaluations,
    solvedBoards,
    status,
    invalidShake,
    invalidRow,
    revealingRow,
    keyStates,
    message,
    handleKey,
    startNewGame,
    isCustomGame,
    maxGuesses,
    wordLength,
  } = useQuatroWordle()

  const handleStartNewGame = () => {
    startNewGame()
    setModalDismissed(false)
  }

  const isPlaying = status === 'playing'
  const guessCount = guesses.length
  const solvedCount = solvedBoards.filter(Boolean).length

  return (
    <div className="app app--quatro">
      <Header
        title="quatro-cwordle"
        showBack
        onStartNewGame={handleStartNewGame}
        isCustomGame={isCustomGame}
      />

      {message && (
        <div className="toast" role="status" aria-live="polite">
          {message}
        </div>
      )}

      <main className="app__main">
        <QuatroBoardGrid
          guesses={guesses}
          currentGuess={currentGuess}
          boardEvaluations={boardEvaluations}
          solvedBoards={solvedBoards}
          invalidShake={invalidShake}
          invalidRow={invalidRow}
          revealingRow={revealingRow}
          maxGuesses={maxGuesses}
          wordLength={wordLength}
        />

        <Keyboard
          keyStates={keyStates}
          onKey={handleKey}
          disabled={!isPlaying || revealingRow !== null}
        />
      </main>

      <Modal
        open={status === 'won' && !modalDismissed}
        title="You won!"
        onClose={() => setModalDismissed(true)}
      >
        <p>
          Amazing! You solved all four boards in {guessCount}{' '}
          {guessCount === 1 ? 'guess' : 'guesses'}.
        </p>
      </Modal>

      <Modal
        open={status === 'lost' && !modalDismissed}
        title="Game over"
        onClose={() => setModalDismissed(true)}
      >
        <p>
          You solved {solvedCount} of 4 boards. The words were:
        </p>
        <ul className="quatro-answers">
          {answers.map((answer, i) => (
            <li key={i}>
              Board {i + 1}: <strong>{answer.toUpperCase()}</strong>
              {solvedBoards[i] ? ' ✓' : ''}
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  )
}
