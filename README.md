# casual-game

A collection of browser games.

- **2048** — the original game in the repository root.
- **Wildwood** — stickman archery survival in [`wildwood/`](./wildwood/), with gravity, wind, headshots, enemy waves, and local high scores.

- **Cover Duel 3D** — local two-player shoot-and-hide field battles in [`cover-duel/`](./cover-duel/), with animated soldier rigs, dynamic lighting, alternating attack turns, stamina, full ground-plane movement, penetrable brick walls, and an optional computer opponent.

## Run Cover Duel

```sh
cd cover-duel
npm ci
npm run dev
```

Open http://localhost:5174. Blue uses WASD to move, Space to jump, C to crouch, and F to shoot. Orange uses arrow keys to move, Enter to jump, K to crouch, and L to shoot. Walls break after four hits, and penetrating bullets deal reduced damage. First to two round wins takes the match. Run `npm test` in `cover-duel` for its 16 gameplay, runtime, and camera tests. Mobile solo play includes a follow camera and analog joystick. An Android project is included; see [release preparation](./cover-duel/ANDROID_RELEASE.md). See [the controls and rules](./cover-duel/README.md).

## Run Wildwood

Requires Node.js 18 or newer. No dependency installation is needed.

```sh
cd wildwood
npm run dev
```

Open http://localhost:5173. Hold the mouse to draw, release to shoot, use A/D to move, Space to jump, and P to pause. Touch controls are included.

Run its physics and gameplay tests with `npm test` from the `wildwood` directory. See [the game README](./wildwood/README.md) for details.
