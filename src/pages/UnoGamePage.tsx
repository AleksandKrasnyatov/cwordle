import { useState } from 'react'
import { Board } from '../components/Board'
import { Header } from '../components/Header'
import { Keyboard } from '../components/Keyboard'
import { Modal } from '../components/Modal'
import { useWordle } from '../hooks/useWordle'
import '../App.css'

export function UnoGamePage() {
  const [modalDismissed, setModalDismissed] = useState(false)
  const {
    answer,
    guesses,
    currentGuess,
    evaluations,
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
  } = useWordle()

  const handleStartNewGame = () => {
    startNewGame()
    setModalDismissed(false)
  }

  const isPlaying = status === 'playing'
  const guessCount = guesses.length

  return (
    <div className="app">
      <Header
        title="uno-cwordle"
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
        <Board
          guesses={guesses}
          currentGuess={currentGuess}
          evaluations={evaluations}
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
          Great job! You solved today&apos;s uno-cwordle in {guessCount}{' '}
          {guessCount === 1 ? 'guess' : 'guesses'}.
        </p>
      </Modal>

      <Modal
        open={status === 'lost' && !modalDismissed}
        title="Game over"
        onClose={() => setModalDismissed(true)}
      >
        <p>
          The word was <strong>{answer.toUpperCase()}</strong>. Better luck tomorrow!
        </p>
      </Modal>
    </div>
  )
}
