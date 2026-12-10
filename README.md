# Typing Letters Game

A small React game that tests your reaction speed and touch typing: a random letter appears and you have to press the matching key before time runs out. Every correct answer shortens the time limit.

**Live demo:** https://typing-letters-game.vercel.app *(replace with your actual Vercel URL after deploying)*

## How the code works

All game logic lives in `src/App.jsx` and is driven by a single piece of state, `round`.

### State

```js
const [round, setRound] = useState(null);
```

- `null` means no game is running, so the start screen is rendered.
- `{ letter, time }` means a round is active: `letter` is the letter to type and `time` is the time limit in milliseconds.

### Picking a letter

```js
function getRandomLetter(time = 3000) {
  const randomIndex = Math.floor(Math.random() * alpha.length);
  return { letter: alpha[randomIndex], time };
}
```

Picks a random character from `"ABCDEFGHIJKLMNOPQRSTUVWXYZ"` and returns a new round object. The default time limit is 3000 ms.

### Round lifecycle (`useEffect`)

The effect depends on `round`, so it re-runs every time a new round starts:

1. If `round` is `null`, it does nothing.
2. Otherwise it starts a `setTimeout` that sets `round` back to `null` when `round.time` expires (game over by timeout).
3. It attaches a `keydown` listener to `window`. On the first key press it clears the timer and removes the listener, then compares `event.key.toUpperCase()` with `round.letter`:
   - **match:** starts a new round with `getRandomLetter(Math.max(700, round.time - 150))`
   - **mismatch:** sets `round` to `null` (game over)
4. The cleanup function clears the timer and removes the listener, so nothing leaks between rounds or on unmount.

### Difficulty curve

Each correct answer reduces the time limit by 150 ms, with a floor of 700 ms:

```
3000 → 2850 → 2700 → ... → 700 (minimum)
```

### Rendering

```jsx
{round === null ? <StartScreen /> : <h1>{round.letter}</h1>}
```

A simple conditional render: the start screen with the **Start Game** button when `round` is `null`, otherwise the current letter in large type. Styles are in `src/index.css`.

## Tech stack

- React 19
- Vite
- Plain CSS

## Project structure

```
src/
├── App.jsx      # game logic and UI
├── main.jsx     # React entry point
└── index.css    # styles
```

## Run locally

```bash
git clone https://github.com/MOODDDII/typing-letters-game.git
cd typing-letters-game
npm install
npm run dev
```

Production build:

```bash
npm run build     # output in dist/
npm run preview   # preview the build locally
```

## Deploy to Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import `typing-letters-game`.
3. Vercel detects Vite automatically (Build Command `npm run build`, Output Directory `dist`).
4. Click **Deploy**, then paste the resulting URL into the "Live demo" line above.
