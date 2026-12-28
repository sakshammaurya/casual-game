# 3D motion verification

## Verified

- 13 automated tests pass: two-axis movement, diagonal normalization, field bounds, camera projection across five aspect ratios, 3D swept collisions, wall penetration and damage attenuation, destruction, flanking, dodging, turn ownership, crouch stamina, jumping/landing, scoring, pause/resume and restart.
- The actual Three.js renderer and local GLB asset loaded in an isolated headless Chromium session. Front/side screenshots and menu/gameplay UI screenshots were inspected.
- 365 deterministic world-space samples cover idle, recoil, crouch/rise, walking and jumping. Both wrist-to-rifle anchor checks pass a 0.035 m tolerance. All 16 measured upper/lower limb segments pass the 1% length-variation tolerance; maximum observed fractional variation was approximately 0.000002.
- Numerical results are sampled from final skeleton world matrices, after inverse kinematics. Gameplay tests separately verify swept collision behavior.

## Limits

- Contact checks measure wrist/grip anchors, not individual finger wrapping. They do not certify visual realism.
- Grounded toe anchors were inspected during the stationary crouch sequence; a full mesh-based boot/ground contact audit was not performed.
- Continuous normal-speed and slow-motion playback still needs human review. Use `qa-review.html` for a deterministic six-second sequence and alternate views.
- The headless browser used software rendering with GPU disabled. Its frame timing is not representative of a hardware-accelerated browser; target-device frame rate remains unverified. Low quality disables shadows and uses device pixel ratio 1.
- The scene is an interactive game, not an exported movie. Encoded audio synchronization and source-to-video matching are not applicable to this delivery and were not verified.
- Jump height, projectile speed and cover durability are gameplay tuning, not a real-world physical calibration.

Local generated traces, reports and screenshots are kept under `out/field-audit/` and excluded from Git. The overall motion audit remains **INCOMPLETE** because numerical checks do not replace continuous visual review.
