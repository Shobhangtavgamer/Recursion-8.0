# Recursion 8.0 — The Five Kingdoms Architecture Plan

## Active Project Root
`C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0`

## Four-Slice `/swarm` Division

1. **@world** — `public/kingdoms/src/terrain_math.js`, `public/kingdoms/src/world.js`, `public/kingdoms/src/kingdoms.js`, `public/kingdoms/src/environment.js`
2. **@physics** — `public/kingdoms/src/player.js`
3. **@gameplay** — `public/kingdoms/src/gameplay.js`, `public/kingdoms/src/audio.js`, `public/kingdoms/src/interface.js`, `public/kingdoms/src/main.js`, `public/kingdoms/index.html`, plus main site video/audio fixes & palette alignment (`HeroMediaBackdrop.tsx`, `SoundControl.tsx`, `ambientSound.ts`, `HeroSection.tsx`, `Navbar.tsx`, `tokens.css`, `global.css`, `tracks.ts`)
4. **@verifier** — `tests/world_math.test.mjs` + test & browser verification
