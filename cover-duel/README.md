# Cover Duel 3D

A local two-player rooftop shooting game. Each attacker gets **3 shots in 7 seconds**. The defender can duck behind a crate, move, or jump. Ducking consumes stamina; release hide to recover. Cover takes damage and can break. Four hits win a round; first to two round wins takes the match. Health and cover reset between rounds, and the starting player alternates.

Choose **Two players** for shared-keyboard play or **Vs computer** to practice as Blue. This is local multiplayer, not online multiplayer.

| Action | Blue | Orange |
| --- | --- | --- |
| Move | A / D | Left / Right |
| Jump | W | Up |
| Hide on defense / aim low on attack | S | Down |
| Shoot while attacking | F | L |
| Pause | P / Escape | P / Escape |

Hold shoot for repeated shots; the firing cooldown limits the rate. Aiming is automatic toward the rival's standing position: duck or jump to dodge. Hold S (Blue) or Down (Orange) while attacking to aim low and break the rival's cover. Once the crate breaks, low shots can hit a hiding rival. Jumping changes your shot's angle. Hiding takes a short moment to lower your character. Once exhausted, release hide and recover some stamina before hiding again. Touch controls are available; landscape orientation works best.

## Run

Requires Node.js 18 or newer and a browser with WebGL 2 / hardware acceleration.

```sh
npm ci
npm run dev
```

Open http://localhost:5174. Run `npm test` for gameplay and physics checks.

## Implementation

Three.js renders a perspective rooftop arena with textured skeletal characters, dynamic shadows, a fogged city skyline, rooftop machinery, and physically based materials. The presentation uses 3D geometry; the local duel still plays along one horizontal combat lane so two people can share a keyboard.

Character animation combines the imported idle clip with two-bone inverse kinematics for rifle grips and crouching, distance-driven foot cycles, airborne leg tucking, recoil, hit reactions, and a defeat pose. Bullets, cover damage, shell particles, and camera feedback follow gameplay events. The 120 Hz gameplay simulation preserves the existing ballistic shots, swept collision checks, turn limits, stamina, and win conditions. Projectile speed and jump height are intentionally arcade-tuned, not a real-world ballistics simulation.

Use **Quality: high/low** to reduce GPU load. Low quality disables shadows and reduces render resolution. Optional synthesized sound effects; no music.

The soldier model is loaded locally from `assets/soldier.glb`; dependency versions are pinned by `package-lock.json`. See [asset attribution](assets/ATTRIBUTION.md).

## Motion review

Open http://localhost:5174/qa-review.html to scrub the deterministic six-second animation sequence at normal or quarter speed, with front and side cameras. The `window.animationQA` adapter in the main page samples final world-space limb segments and hand/grip anchors after posing the skeleton. `?qa` suspends the live loop for automated collection.

Automated gameplay tests use a mock renderer and do not establish WebGL rendering correctness. Browser-rendered evidence and numerical motion traces are collected separately. Numeric contact/rigidity checks do not certify natural motion or correct finger wrapping; visual review remains necessary.
