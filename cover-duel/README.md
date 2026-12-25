# Cover Duel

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

Requires Node.js 18 or newer. No packages need installing.

```sh
npm run dev
```

Open http://localhost:5174. Run `npm test` for gameplay and physics checks.

## Implementation

Canvas rendering with a 120 Hz fixed-step simulation, ballistic bullets, swept collision tests against both cover and players, gravity-based jumps, smooth ducking, and delayed turn handoffs until bullets finish travelling. Optional synthesized sound effects; no music or external assets.
