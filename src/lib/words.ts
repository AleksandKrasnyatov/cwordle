import answersRaw from '../data/answers.txt?raw'
import guessesRaw from '../data/guesses.txt?raw'

export const ANSWERS = answersRaw.trim().split('\n').map((w) => w.toLowerCase())

const guessSet = new Set(guessesRaw.trim().split('\n').map((w) => w.toLowerCase()))
for (const word of ANSWERS) {
  guessSet.add(word)
}

export const VALID_GUESSES = guessSet

export function isValidGuess(word: string): boolean {
  return VALID_GUESSES.has(word.toLowerCase())
}
