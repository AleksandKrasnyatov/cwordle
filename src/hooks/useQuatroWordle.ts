import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { normalizeCurrentGuess } from '../lib/currentGuess'
import {
  createCustomGameId,
  getDailyGameId,
  getDailyQuatroWords,
  getDayIndex,
  getRandomQuatroWords,
} from '../lib/dailyWord'
import { evaluateGuess, mergeKeyState, tileToKeyState } from '../lib/evaluate'
import { clearSavedGame, loadSavedGame, saveGame, type GameKind } from '../lib/storage'
import type { GameStatus, KeyState, TileState } from '../lib/types'
import { isValidGuess } from '../lib/words'

const MAX_GUESSES = 6
const WORD_LENGTH = 5
const REVEAL_MS = 1700

function buildBoardEvaluations(guesses: string[], answer: string): TileState[][] {
  return guesses.map((guess) => evaluateGuess(answer, guess))
}

function getSolvedBoards(answers: string[], guesses: string[]): boolean[] {
  return answers.map((answer) => guesses.some((guess) => guess === answer))
}

export function useQuatroWordle() {
  const dayIndex = getDayIndex()
  const dailyGameId = getDailyGameId(dayIndex)
  const dailyWords = useMemo(() => getDailyQuatroWords(), [dayIndex])

  const [gameId, setGameId] = useState(dailyGameId)
  const [words, setWords] = useState<string[]>(dailyWords)
  const [kind, setKind] = useState<GameKind>('daily')
  const answers = words

  const [guesses, setGuesses] = useState<string[]>([])
  const [currentGuess, setCurrentGuessState] = useState('')
  const currentGuessRef = useRef('')
  const [status, setStatus] = useState<GameStatus>('playing')
  const [invalidShake, setInvalidShake] = useState(false)
  const [invalidRow, setInvalidRow] = useState(false)
  const [revealingRow, setRevealingRow] = useState<number | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const setCurrentGuess = useCallback((value: string | ((prev: string) => string)) => {
    setCurrentGuessState((prev) => {
      const next = typeof value === 'function' ? value(prev) : value
      const normalized = normalizeCurrentGuess(next, WORD_LENGTH)
      currentGuessRef.current = normalized
      return normalized
    })
  }, [])

  const persistGame = useCallback(
    (nextGuesses: string[], nextStatus: GameStatus) => {
      saveGame('quatro', {
        kind,
        gameId,
        dayIndex: kind === 'daily' ? dayIndex : undefined,
        words,
        guesses: nextGuesses,
        status: nextStatus,
      })
    },
    [dayIndex, gameId, kind, words],
  )

  useEffect(() => {
    const saved = loadSavedGame('quatro')
    if (!saved) return

    if (saved.kind === 'daily' && saved.dayIndex !== dayIndex) {
      clearSavedGame('quatro')
      setGameId(dailyGameId)
      setWords(dailyWords)
      setKind('daily')
      setGuesses([])
      setStatus('playing')
      setCurrentGuess('')
      return
    }

    setGameId(saved.gameId)
    setWords(saved.words)
    setKind(saved.kind)
    setGuesses(saved.guesses)
    setStatus(saved.status)
    setCurrentGuess('')
  }, [dayIndex, dailyGameId, dailyWords, setCurrentGuess])

  const boardEvaluations = useMemo(
    () => answers.map((answer) => buildBoardEvaluations(guesses, answer)),
    [answers, guesses],
  )

  const solvedBoards = useMemo(() => getSolvedBoards(answers, guesses), [answers, guesses])

  const keyStates = useMemo(() => {
    const states: Record<string, KeyState> = {}
    guesses.forEach((guess, row) => {
      guess.split('').forEach((letter, i) => {
        let best: KeyState = 'unused'
        boardEvaluations.forEach((evaluations) => {
          const rowEval = evaluations[row] ?? []
          const tile = rowEval[i] ?? 'absent'
          const keyState = tileToKeyState(tile)
          best = mergeKeyState(best, keyState)
        })
        states[letter] = mergeKeyState(states[letter] ?? 'unused', best)
      })
    })
    return states
  }, [boardEvaluations, guesses])

  const showMessage = useCallback((text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(null), 2000)
  }, [])

  useEffect(() => {
    if (currentGuess.length === WORD_LENGTH) {
      setInvalidRow(!isValidGuess(currentGuess))
    } else {
      setInvalidRow(false)
    }
  }, [currentGuess])

  const submitGuess = useCallback(() => {
    if (status !== 'playing' || revealingRow !== null) return

    const typed = currentGuessRef.current

    if (typed.length < WORD_LENGTH) {
      setInvalidRow(true)
      setInvalidShake(true)
      window.setTimeout(() => setInvalidShake(false), 600)
      showMessage('Not enough letters')
      return
    }

    if (!isValidGuess(typed)) {
      setInvalidRow(true)
      setInvalidShake(true)
      window.setTimeout(() => setInvalidShake(false), 600)
      showMessage('Not in word list')
      return
    }

    setInvalidRow(false)

    const guess = typed
    const nextGuesses = [...guesses, guess]
    const rowIndex = guesses.length

    setCurrentGuess('')
    setGuesses(nextGuesses)
    setRevealingRow(rowIndex)

    window.setTimeout(() => {
      setRevealingRow(null)

      const allSolved = answers.every((answer) => nextGuesses.some((g) => g === answer))
      if (allSolved) {
        setStatus('won')
        persistGame(nextGuesses, 'won')
        return
      }

      if (nextGuesses.length >= MAX_GUESSES) {
        setStatus('lost')
        persistGame(nextGuesses, 'lost')
        return
      }

      persistGame(nextGuesses, 'playing')
    }, REVEAL_MS)
  }, [answers, guesses, persistGame, revealingRow, showMessage, status])

  const addLetter = useCallback(
    (letter: string) => {
      if (status !== 'playing' || revealingRow !== null) return
      setCurrentGuess((prev) => {
        if (prev.length >= WORD_LENGTH) return prev
        return prev + letter.toLowerCase()
      })
    },
    [revealingRow, setCurrentGuess, status],
  )

  const removeLetter = useCallback(() => {
    if (status !== 'playing' || revealingRow !== null) return
    setCurrentGuess((prev) => prev.slice(0, -1))
  }, [revealingRow, setCurrentGuess, status])

  const handleKey = useCallback(
    (key: string) => {
      if (key === 'Enter') {
        submitGuess()
      } else if (key === 'Backspace') {
        removeLetter()
      } else if (/^[a-zA-Z]$/.test(key)) {
        addLetter(key)
      }
    },
    [addLetter, removeLetter, submitGuess],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const key = event.key
      if (key === 'Enter' || key === 'Backspace' || /^[a-zA-Z]$/.test(key)) {
        event.preventDefault()
      }
      handleKey(key)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKey])

  const startNewGame = useCallback(() => {
    const newId = createCustomGameId()
    const newWords = getRandomQuatroWords()

    setGameId(newId)
    setWords(newWords)
    setKind('custom')
    setGuesses([])
    setCurrentGuess('')
    setStatus('playing')
    setInvalidShake(false)
    setInvalidRow(false)
    setRevealingRow(null)
    setMessage(null)

    saveGame('quatro', {
      kind: 'custom',
      gameId: newId,
      words: newWords,
      guesses: [],
      status: 'playing',
    })
  }, [setCurrentGuess])

  return {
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
    isCustomGame: kind === 'custom',
    maxGuesses: MAX_GUESSES,
    wordLength: WORD_LENGTH,
  }
}
