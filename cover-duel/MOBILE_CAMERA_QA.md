# Mobile camera and aiming update

The follow camera uses a wider 55-degree vertical field of view, an offset shoulder position, and a closer look target that keeps the complete player inside portrait framing. The rifle sits forward of the torso; the support wrist targets the receiver within reach. Projectile launch coordinates include the same forward and lateral muzzle offset.

The sight projects the first swept collision on the actual ballistic path. Amber means the shot passes through cover; green means a direct target hit. During the opponent's turn it displays TAKE COVER. Aiming remains automatic. The label sits above the sight to leave the weapon visible.

## Verification, 2026-12-31

- 18 Node tests pass. Added tests compare predicted impact coordinates with actual shot events for both players, with and without walls, including an offset/crouched opponent, and ensure a muzzle pressed into cover cannot bypass wall damage. Preview does not mutate game state.
- Production Vite build succeeds.
- Connected Redmi K20 Pro: rendered the revised scene in its actual WebView, inspected native ADB screenshots, and dispatched touch input through its WebView debugger. Joystick movement changed both ground coordinates; touch fire consumed one round and damaged the opponent through cover.
- All four field corners plus spawn: player skeletal points and muzzle remained in the portrait camera frustum, with a visible sight. These checks do not establish visibility behind every possible wall arrangement.
- Desktop browser captures checked mobile portrait and landscape layouts. Local evidence: `out/aim-camera-final/` and `out/device/` (ignored by git).
- 365 skeletal samples: segment rigidity and wrist-to-grip distance checks pass. Worst wrist gap 0.024339 m, below the existing 0.035 m threshold. See `out/aim-camera-final/report.md`. Finger wrapping, natural continuous motion and audio are not validated by those measurements.

This update addresses camera framing, rifle placement and the aim indicator. It does not change turn duration or audio defaults.
