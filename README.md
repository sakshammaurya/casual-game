# casual-game

A collection of browser games.

- **2048** — the original game in the repository root.
- **Wildwood** — stickman archery survival in [`wildwood/`](./wildwood/), with gravity, wind, headshots, enemy waves, and local high scores.

## Run Wildwood

Requires Node.js 18 or newer. No dependency installation is needed.

```sh
cd wildwood
npm run dev
```

Open http://localhost:5173. Hold the mouse to draw, release to shoot, use A/D to move, Space to jump, and P to pause. Touch controls are included.

Run its physics and gameplay tests with `npm test` from the `wildwood` directory. See [the game README](./wildwood/README.md) for details.
