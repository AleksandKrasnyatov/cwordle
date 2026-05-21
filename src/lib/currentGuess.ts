/** Keep in-progress guess as lowercase a–z only, max `wordLength` characters. */
export function normalizeCurrentGuess(raw: string, wordLength: number): string {
  return raw.toLowerCase().replace(/[^a-z]/g, '').slice(0, wordLength)
}
