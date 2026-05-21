# Cwordle

A mobile-friendly Wordle clone built with Vite, React, and TypeScript. Choose between two daily game modes from the main menu.

## Game modes

### uno-cwordle

Classic single-board Wordle. Guess the daily 5-letter word in six tries.

### quatro-cwordle

Quordle-style mode with **four boards at once**. One guess is submitted to all four boards simultaneously. Each board has its own secret word. Win by solving all four; lose if you run out of six shared guesses.

## Stack

- **Frontend:** Vite + React + TypeScript + React Router
- **Styling:** CSS (mobile-first, dark theme)
- **Serving:** nginx in Docker
- **Backend:** none — daily words are computed client-side from the date

## Game rules

- 6 guesses × 5 letters (shared across all boards in quatro mode)
- Green = correct letter, correct spot
- Yellow = correct letter, wrong spot
- Gray = letter not in the word
- Physical keyboard (desktop) and on-screen QWERTY keyboard (mobile)
- Invalid or unknown words are rejected with a shake animation and red border on the current row
- In quatro mode, keyboard letter colors reflect the best state across all four boards

## Routing

| Path | Page |
|------|------|
| `/` | Main menu — pick uno-cwordle or quatro-cwordle |
| `/uno` | Single-board game |
| `/quatro` | Four-board game |

## Daily words

Words are **deterministic per calendar day**, cycling through a list of 2,315 answer words (Wordle-style bank). The epoch is January 1, 2022.

Each calendar day reserves a block of **5 non-overlapping words** so uno and quatro never share an answer on the same day:

- **uno-cwordle:** slot 0 — index `(dayIndex × 5) % N`
- **quatro-cwordle:** slots 1–4 — indices `(dayIndex × 5 + 1) % N` … `(dayIndex × 5 + 4) % N`

Progress for each mode is saved separately in `localStorage` (`cwordle-uno-state`, `cwordle-quatro-state`). Saves include the game kind (`daily` or `custom`), answer word(s), and a session id so refresh keeps mid-game progress.

## Practice games

Each game page has a **Start new game** button in the header. It clears saved progress for that mode, picks fresh random word(s) (four unique words in quatro), and switches to a practice session labeled “Practice game” in the header. Daily puzzles load automatically on first visit each day.

## Word lists

- `src/data/answers.txt` — daily answer words (2,315)
- `src/data/guesses.txt` — valid guess words (12,972)

Source: [seanpatlan/wordle-words](https://github.com/seanpatlan/wordle-words) (open-source Wordle word lists).

## Run locally (development)

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Run locally (Docker)

```bash
docker compose up --build
```

Open **http://localhost:8080**

Or without Compose:

```bash
docker build -t cwordle .
docker run --rm -p 8080:80 cwordle
```

## Build for production

```bash
npm run build
npm run preview   # optional: serve dist locally
```

## Project structure

```
src/
  pages/        # Menu, uno-cwordle, quatro-cwordle
  components/   # Board, Row, Tile, Keyboard, Modal, Header, QuatroBoardGrid
  hooks/        # useWordle, useQuatroWordle
  lib/          # evaluation, daily word, word list, storage
  data/         # answer and guess word lists
```

#