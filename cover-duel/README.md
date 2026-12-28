# Cover Duel 3D — Field Standoff

A local two-player shoot-and-hide game in a grassy 3D field. Move freely across both ground axes, flank brick walls, and take turns attacking. An optional computer opponent moves and dodges in the field too.

## Play

Requires Node.js 18+ and a browser with WebGL 2 / hardware acceleration.

```sh
npm ci
npm run dev
```

Open http://localhost:5174. Run `npm test` for the 13 gameplay, camera-framing, and UI-runtime tests.

| Action | Blue | Orange |
| --- | --- | --- |
| Move across the field | WASD | Arrow keys |
| Jump | Space | Enter |
| Crouch while defending | C | K |
| Shoot while attacking | F | L |
| Pause | P / Escape | P / Escape |

Touch buttons include all four movement directions. Landscape orientation works best on a phone. This is local multiplayer, not online multiplayer.

## Rules

- Each attack turn lasts seven seconds with three shots. Shots aim at the rival's position when fired; moving after a shot can evade it.
- Walls block movement, but bullets penetrate them. Each wall crossed reduces damage to 60% of the incoming damage. An unobstructed shot deals 1 HP; one wall reduces that to 0.6 HP, two walls to 0.36 HP.
- Each wall breaks after four bullet hits. Cracks, impact marks and rubble show its condition. Destroyed walls no longer block movement or reduce bullet damage.
- Crouching lowers your profile and consumes stamina. Release crouch to recover. Cover offers protection, not immunity.
- Both players start with 4 HP. First to two round wins takes the match. Walls and health reset between rounds.

## 3D and camera

The perspective camera frames the complete playable volume, including jump height, with padding for the HUD. Field bounds prevent either player leaving the arena. Camera projection tests cover landscape, portrait and ultrawide aspect ratios.

Three.js renders grass, trees, terrain and brick walls. Rigged soldiers turn toward one another while moving and strafing. Inverse kinematics keeps hands on the rifle and bends the knees during crouching. Bullets, wall impacts and particles use the same ground-depth coordinate as the simulation. The fixed-step simulation performs swept collision tests in all three axes and processes wall crossings before player hits.

Use **Quality: high/low** to disable shadows and reduce resolution on slower machines. Projectile and jump behavior are arcade-tuned, not a real-world ballistics model. Optional synthesized sound effects; no music.

The local soldier asset is credited in [assets/ATTRIBUTION.md](assets/ATTRIBUTION.md). Open [qa-review.html](http://localhost:5174/qa-review.html) for the deterministic animation scrubber. Numerical rig checks supplement, rather than replace, visual motion review.
