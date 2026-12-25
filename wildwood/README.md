# Wildwood

A standalone Canvas stickman archery survival game. Run `npm run dev`, then open http://localhost:5173. No package installation is required. Run `npm test` for physics checks.

Aim with the pointer, hold to build draw strength, and release to shoot. A/D or arrow keys move; Space jumps; P or Escape pauses. Touch controls are provided. Headshots deal double damage. Clear each wave to recover one health segment. Wind changes between waves; the dotted guide previews the beginning of your shot. Enemies signal an approaching shot with a small amber ring.

Physics uses a 120 Hz fixed simulation, analytical gravity and wind integration, swept arrow collisions, ballistic enemy aim, and grounded jump motion. Scores are stored locally. Sound is optional synthesized effects, with no music or external game assets.
