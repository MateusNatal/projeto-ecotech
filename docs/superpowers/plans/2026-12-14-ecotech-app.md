# EcoTech App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A basic, working mobile web app for EcoTech: 5 screens, 5 playable minigames, points, medals, and a demo ranking, all saved in localStorage.

**Architecture:** A single React app with no router. `App.jsx` keeps the current screen (and the active game) in state and renders a fixed bottom nav. Game logic that can be tested on its own (scoring, medals, word-search grid, puzzle) is written as pure functions in `src/logic/`. Content lives in `src/data/`.

**Tech Stack:** React 18, Vite 5, Vitest (tests for pure logic only). No other dependencies.

**Spec:** `docs/superpowers/specs/2026-12-14-ecotech-app-design.md`

## Global Constraints
- UI text in Brazilian Portuguese: short sentences, simple language.
- Colors: green `#0f8a55`, dark green `#0b4f33`, light green `#cfeccf`, cream `#f6f3df`, orange `#e8692c`, blue `#1f86b8`.
- Layout: column `max-width: 480px` centered. Touch targets at least 48px tall. Rounded corners.
- Scoring: +10 per correct answer, plus +5 bonus on every 3rd correct answer in a row. A wrong answer removes 0 points and always shows an explanation.
- No statistics without a source. Never suggest opening or taking apart a device. Always reinforce collection points and donating devices that still work.
- Not a git repo: skip the commit steps unless the user runs `git init`.

## Review Focus
- Corrupted or old localStorage data → the app still loads, falling back to the default progress (test in Task 1).
- Replaying a game → points add up correctly, and "completed games" counts each distinct game once while plays are counted separately (test in Task 1).
- Every word fits in the word-search grid, including SUSTENTABILIDADE (16 letters): the grid size must be ≥ the longest word (test in Task 2).
- A shuffled puzzle is never already solved at the start (test in Task 2).
- Dragging on touch screens must not scroll the page: use `touch-action: none` on drag areas (manual check in Task 6).

## File Structure
```
index.html, package.json, vite.config.js
public/img/            mascote.jpg, mascote-lixeira.jpg, mascote-fala.jpg, reciclagem.svg, planeta.svg
src/main.jsx           entry point
src/App.jsx            screen state + BottomNav + onboarding gate
src/styles.css         all styles (CSS variables for the palette)
src/logic/progress.js  pure progress functions + medals
src/logic/wordsearch.js, src/logic/puzzle.js
src/logic/*.test.js
src/state/useProgress.js   React hook wrapping progress + localStorage
src/data/              discard.js, quiz.js, words.js, sort.js, facts.js, ranking.js, medals.js, avatars.js
src/components/        BottomNav, TopBar (points), Mascot (SVG), GameShell (header + progress bar + result screen), Feedback
src/screens/           Onboarding, Home, Play, Learn, Ranking, Profile
src/games/             DiscardGame, QuizGame, WordSearchGame, PuzzleGame, SortGame
```

---

### Task 1: Scaffold + progress logic

**Files:** Create `package.json` (scripts `dev`, `build`, `test` = `vitest run`), `vite.config.js`, `index.html`, `src/main.jsx`, `src/logic/progress.js`, `src/data/medals.js`, `src/logic/progress.test.js`, `src/state/useProgress.js`. Copy images to `public/img/`.

**Interfaces – Produces:**
- `defaultProgress(): { name: '', avatar: '', points: 0, plays: 0, completed: {[gameId]: bestScore}, medals: string[], stats: { correct: 0, wrong: 0, eCorrect: 0, bestStreak: 0 } }`
- `streakPoints(streak: number): number` → 10, plus 5 when `streak % 3 === 0`
- `applyResult(p, gameId, { points, correct, wrong, eCorrect, bestStreak }): { progress, newMedals: string[] }`
- `loadProgress(raw: string|null)` → parsed progress merged over the defaults; on invalid JSON, returns `defaultProgress()`
- `MEDALS: [{ id, name, desc, icon, test(p) }]` with ids `primeiro-passo` (plays ≥1), `guardiao` (points ≥200), `especialista` (eCorrect ≥10), `mestre` (completed all 5 games), `heroi` (points ≥600 and all 5 completed).
- `useProgress()` → `{ progress, setProfile(name, avatar), recordResult(gameId, result) → newMedals, reset() }`. localStorage key `ecotech-progress-v1`.

- [ ] Write tests: `streakPoints(1)===10`, `streakPoints(3)===15`; `applyResult` twice on the same game → points summed, `plays===2`, `Object.keys(completed).length===1`; the first result unlocks `primeiro-passo` and it is not unlocked again on the second; `loadProgress('{bad')` deep-equals the defaults; `loadProgress('{"points":5}')` keeps the default `stats`.
- [ ] `npm install && npm test` → FAIL. Implement. `npm test` → PASS.

### Task 2: Word-search and puzzle logic

**Files:** `src/logic/wordsearch.js`, `src/logic/puzzle.js`, tests next to them.

**Interfaces – Produces:**
- `buildGrid(words: string[], size: number, rand = Math.random): { grid: string[][], placed: [{ word, cells: [r,c][] }] }`. Directions: horizontal, vertical, diagonal down-right, all forward only. Accents removed (ELETRÔNICO → ELETRONICO). Empty cells filled with random A–Z. After 200 failed attempts on a word, restart the whole grid.
- `normalize(word): string` — uppercase, accents removed.
- `shuffleTiles(n: number, rand): number[]` — permutation of 0..n-1, never the identity.
- `isSolved(tiles: number[]): boolean`; `swap(tiles, i, j): number[]` (new array).

- [ ] Tests: with a seeded rand, all 8 words appear in `placed`, and reading their cells in `grid` spells each word; with size 16, SUSTENTABILIDADE fits; `shuffleTiles(9)` is not solved (100 runs); `isSolved([0,1,2])` is true.
- [ ] FAIL → implement → PASS.

### Task 3: Content data
**Files:** `src/data/discard.js` (8+ items `{ id, name, emoji, question: 'Reciclar este item?' | choices, answer, isE, explain }`, including old phone, battery, PET bottle, newspaper, aluminum can, banana peel, charger, used tissue paper (not recyclable)), `quiz.js` (10 questions `{ q, options[4], answer, explain, isE }` covering the 5 examples from the request), `words.js` (the 8 words), `sort.js` (bins papel=blue, plástico=red, vidro=green, metal=yellow, orgânico=brown, eletrônico=orange + 12 items), `facts.js` (7 topics `{ title, icon, text, tip }`; the Brazil fact carries "Fonte: Global E-waste Monitor 2020 (ONU)"), `ranking.js` (fictional players/classes/schools), `avatars.js` (8 emojis).
- [ ] Review the content against the Global Constraints (no invented numbers; no opening devices).

### Task 4: App shell, components, styles
**Files:** `src/App.jsx`, `src/styles.css`, `src/components/*`.
- `App` state: `screen` ∈ `home|play|learn|ranking|profile`, `game` (id or null). If `progress.name` is empty, show `Onboarding`. While a game is open, hide the BottomNav.
- `GameShell({ title, step, total, onExit, children })` and `GameResult({ points, correct, total, newMedals, onReplay, onExit })`.
- `Mascot({ mood: 'happy'|'think'|'cheer', size })` — simple SVG phone character.
- `Feedback({ ok, text, onNext })` — green panel with "Muito bem!" on a correct answer, a gentle orange panel with "Quase!" plus the explanation on a wrong one.
- [ ] `npm run dev`, open at 375×812: onboarding → home with points shown.

### Task 5: Screens
Home (logo, mascot image, greeting, JOGAR → play, QUIZZES → quiz game, RANKING, points/progress bar), Play (5 game cards with best score and ✓), Learn (fact cards that expand), Ranking (3 tabs; the player inserted into the players list and sorted; position, name, points, medals), Profile (avatar, name, points, medals unlocked/locked, completed X/5, progress %, button to change the name, reset button with confirmation).
- [ ] Manual check: every button navigates.

### Task 6: Five games
All use GameShell + the `streakPoints` streak and call `recordResult` at the end.
- Discard: 8 random items, SIM/NÃO, feedback after each.
- Quiz: 8 random questions, 4 options, feedback + explanation.
- Word search: 10×10 grid with 6 random words (12×12 when SUSTENTABILIDADE is drawn; up to 16); select by tapping the first and the last letter (simpler and more reliable on touch than dragging). Points: 10 per word.
- Puzzle: choose 1 of 3 images, 3×3 grid; tap two tiles to swap them; points 30 when solved in fewer than 20 moves, otherwise 20.
- Sort: 8 items, drag (Pointer Events, `touch-action:none`) to one of 6 bins; tapping the item and then the bin also works.
- [ ] Manual check of each game at 375×812: play to the end, points go up, replay works.

### Task 7: Verification
- [ ] `npm test` PASS, `npm run build` with no errors, browser walk-through with no console errors.
