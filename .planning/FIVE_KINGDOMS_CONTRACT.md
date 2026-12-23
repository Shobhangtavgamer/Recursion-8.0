# RECURSION 8.0: THE FIVE KINGDOMS — Shared Swarm Interface Contract

## CRITICAL WORKSPACE PATH NOTICE FOR ALL AGENTS
The project folder is located at:
`C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0`

- **NEVER** use `c:\Users\Shobhankar\Downloads\Recursion 8.0` (that old path no longer exists and causes `run_command` to fail with `no such directory`).
- Always pass exact absolute paths under `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\...` to `read_file`, `write_file`, and `edit_file`.
- Do NOT edit files owned by another swarm agent.

---

## 1. Strict Visual & Color Rules (Mandatory Across All Files)
- **FORBIDDEN COLORS:** NO gold, NO golden-yellow (`#C8A45D`, `#C9A45C`, `#E3C580`, `#D6B26B`), NO bronze, NO brown-gold gradients, NO generic black-and-gold luxury styling, NO grey monochromatic cards/environments, NO floating circular islands, NO circle-based UI cards/buttons (`rounded-full` avatars/circles forbidden; use crisp architectural `2px–4px` chamfered/rectangular panels and rotated diamond indicators).
- **REQUIRED BASE PALETTE:**
  - Deep Midnight Blue: `#040914` / `#060D1F`
  - Dark Navy Surface: `#0A1428` / `#0E1B36`
  - Deep Indigo Accent Surface: `#132042` / `#1A2750`
  - Pale Icy White Primary Text: `#E6F1FF` / `#F0F7FF`
  - Cool Mist Secondary Text: `#9BB4D4` / `#6E89AD`
- **FIVE KINGDOM IDENTITIES & OFFICIAL RECURSION 8.0 TRACKS:**
  1. **KINGDOM 01 — `THE REALM OF INTELLIGENCE`** | Track: **`AGENTIC AI & AUTOMATION`**
     - Colors: Electric Blue `#2563EB`, Ice Cyan `#22D3EE`, Deep Indigo `#1E1B4B`
     - Position: North (`center: { x: 0, z: -135 }`, `gatePosition: { x: 0, z: -100 }`, `relicPosition: { x: 14, z: -124 }`)
  2. **KINGDOM 02 — `THE GREEN METROPOLIS`** | Track: **`SMART MUMBAI – URBAN & CLIMATE`**
     - Colors: Emerald Green `#10B981`, Teal `#14B8A6`, Deep Forest Blue `#0B2942`
     - Position: East Coast (`center: { x: 132, z: -40 }`, `gatePosition: { x: 96, z: -28 }`, `relicPosition: { x: 118, z: -56 }`)
  3. **KINGDOM 03 — `THE CITADEL OF VALUE`** | Track: **`FINTECH & DIGITAL PAYMENTS`**
     - Colors: Crimson Red `#E11D48`, Deep Violet `#7C3AED`, Electric Blue `#3B82F6` (NO floating coins or crypto clichés!)
     - Position: South-East (`center: { x: 86, z: 118 }`, `gatePosition: { x: 62, z: 85 }`, `relicPosition: { x: 98, z: 102 }`)
  4. **KINGDOM 04 — `THE SANCTUARY OF LIFE`** | Track: **`HEALTHTECH`**
     - Colors: Ice Cyan `#38BDF8`, Turquoise `#2DD4BF`, Cool Blue `#0284C7`, Icy White `#E0F2FE`
     - Position: South-West Alpine (`center: { x: -88, z: 118 }`, `gatePosition: { x: -64, z: 85 }`, `relicPosition: { x: -102, z: 102 }`)
  5. **KINGDOM 05 — `THE FRONTIER OF IDEAS`** | Track: **`OPEN INNOVATION`**
     - Colors: Violet `#8B5CF6`, Electric Purple `#A855F7`, Electric Blue `#3B82F6`
     - Position: West Peaks (`center: { x: -134, z: -42 }`, `gatePosition: { x: -98, z: -30 }`, `relicPosition: { x: -120, z: -58 }`)

---

## 2. File Ownership & Exact Module Interfaces

### Slice 1 — `@world`
Owns ONLY:
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\terrain_math.js` *(Pure JS — ZERO Three.js/DOM imports so `node --test` runs it directly in Node!)*
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\kingdoms.js`
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\environment.js`
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\world.js`

#### Required Exports from `terrain_math.js`:
- `export const WORLD_BOUNDS = { minX: -240, maxX: 240, minZ: -240, maxZ: 240, waterLevel: -2.4 };`
- `export const SPAWN_POINT = { x: 0, z: 16, yaw: 0 };` *(yaw 0 faces `-Z` toward Central Overlook & Kingdom 01)*
- `export const KINGDOM_DEFS` — array of 5 objects with:
  `{ id, number, kingdomTitle, trackLabel, motto, colorPrimary, colorSecondary, colorDeep, center: { x, z }, gatePosition: { x, z }, triggerRadius: 22, plateauRadius: 32, relicPosition: { x, z }, relicTitle, description, themes: string[], stack: string[] }`
- `export function getTerrainHeight(x, z)` -> finite `number`
- `export function getBridgeHeight(x, z)` -> `number | null`
- `export function getWalkableHeight(x, z)` -> finite `number` (max of terrain and bridge deck)
- `export function getTerrainNormal(x, z)` -> `{ x, y, z }` unit vector
- `export function isPositionWalkable(x, z)` -> `boolean` (true on land/bridges within bounds; false in deep ocean `< waterLevel - 0.35`)
- `export function clampToWorldBounds(x, z, margin = 8)` -> `{ x, z }`
- `export function getColliders()` -> array of `{ id, type: 'box' | 'cylinder', x, z, halfX?, halfZ?, radius?, minY?, maxY? }` (must NEVER block `SPAWN_POINT`, road splines, bridge decks, `gatePosition`, or `relicPosition`!)
- `export function resolveHorizontalCollision(x, z, prevX = x, prevZ = z, playerRadius = 0.8)` -> `{ x, z, collided: boolean }`
- `export function findNearestKingdom(x, z)` -> `{ kingdom, distanceToGate, distanceToCenter, inGateZone: boolean, inTerritory: boolean }`
- `export function createDiscoveryTracker(initialIds = [])` -> `{ discover(id): boolean, has(id): boolean, count(): number, total: 5, list(): string[] }`

#### Required Exports from `environment.js`:
- `export const SKY_PRESETS = ['STARLIGHT', 'DAYLIGHT', 'CRIMSON_DUSK'];`
- `export const SKY_PRESET_LABELS = { STARLIGHT: 'Starlight', DAYLIGHT: 'Daylight', CRIMSON_DUSK: 'Crimson Dusk' };`
- `export function createEnvironment(scene)` -> `{ getPreset(): string, getPresetLabel(): string, applyPreset(key: string): string, cyclePreset(): string, update(dt: number, elapsed: number, playerPos?: { x: number, y: number, z: number }): void }`

#### Required Exports from `kingdoms.js`:
- `export function createKingdoms(scene)` -> `{ kingdoms: KINGDOM_DEFS, markRelicCollected(id: string): void, setEmissiveBoost(boost: number): void, update(dt: number, elapsed: number): void }`

#### Required Exports from `world.js`:
- `export function createWorld(scene)` -> `{ environment, kingdomsController, getWalkableHeight, resolveHorizontalCollision, findNearestKingdom, update(dt: number, elapsed: number, playerPos: { x: number, y: number, z: number }): void }`

---

### Slice 2 — `@physics`
Owns ONLY:
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\player.js`

#### Required Exports from `player.js`:
- Imports `* as THREE from 'three'` and math helpers from `./terrain_math.js`.
- `export function createPlayerSystem({ scene, camera, domElement, world })` -> returns:
  - `mesh`: `THREE.Group` (medieval-futuristic explorer in midnight-navy/indigo cloak & glowing cyan crest; NO gold/circles)
  - `getPosition()`: `THREE.Vector3`
  - `getState()`: `{ cameraMode: 'follow' | 'orbit', isMoving: boolean, isSprinting: boolean, isGrounded: boolean, speed: number, yaw: number }`
  - `toggleCameraMode()`: `'follow' | 'orbit'` *(NOTE: `player.js` must NOT bind `KeyC` directly if `gameplay.js` binds `KeyC`, OR bind `KeyC` only in `gameplay.js` calling `player.toggleCameraMode()` — **Rule: `gameplay.js` handles `KeyC`, `KeyT`, `KeyE`, `Escape`; `player.js` handles `KeyW/A/S/D`, `ArrowUp/Down/Left/Right`, `Space`, `ShiftLeft/ShiftRight`, and pointer/mouse camera look!**)*
  - `setControlsEnabled(enabled: boolean): void`
  - `setVirtualInput(input: { moveX?: number, moveZ?: number, sprint?: boolean, jump?: boolean }): void`
  - `teleportTo(x: number, z: number, yaw?: number): void`
  - `update(dt: number, elapsed: number): void`
  - `dispose(): void`

---

### Slice 3 — `@gameplay`
Owns ONLY:
- Standalone 3D Explorer UI, Audio, Gameplay & Entry:
  - `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explore.html` (with `<script type="importmap">` for `three@0.170.0`, inline midnight/cyan SVG favicon, cinematic intro with real `<video>` castle reveal + storm clouds + `RECURSION 8.0` / `FIVE KINGDOMS. ONE FRONTIER.` / `ENTER THE REALM` + `Skip Intro`, dark-navy glass HUD, rectangular Kingdom Dossier panel, discovery banner, pause/fast-travel overlay, mobile touch controls)
  - `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\audio.js`
  - `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\interface.js`
  - `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\gameplay.js`
  - `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\explorer\src\main.js`
- Main Existing React Website Fixes & Integration (preserving all confirmed Recursion 8.0 sections, official banner & invitation, 5–6 March, 24-Hour Hackathon, ₹3,00,000, RGIT/CodeCell/CESS logos, map, and registration modal):
  - Fix video playback bug in `src/components/atmosphere/HeroMediaBackdrop.tsx` (`defaultMuted = true`, `muted = true`, `preload="auto"`, `onLoadedData` + `onCanPlay` + `onPlaying` + `readyState >= 2` check, explicit `.play()` handling)
  - Fix audio user-gesture bug & audible multi-register synthesis in `src/lib/audio/ambientSound.ts` & `src/components/audio/SoundControl.tsx` (synchronous unlock inside `onClick`!)
  - Update `src/data/tracks.ts` & `src/types/hackathon.ts` to the 5 official Recursion 8.0 Kingdom tracks (`Agentic AI & Automation`, `Smart Mumbai – Urban & Climate`, `FinTech & Digital Payments`, `HealthTech`, `Open Innovation`) with their distinct non-gold color identities
  - Replace all gold/bronze/grey monochrome tokens in `src/styles/tokens.css`, `src/styles/global.css`, `src/components\ui\Button.tsx`, `src\assets\sigils\BrandCrest.tsx`, `public\favicon.svg`, `src\components\three\OneThreadScene.tsx` with the **Midnight Navy + Ice Cyan + Electric Blue + Violet + Emerald + Selective Crimson** palette
  - Add `src/components/explorer/ExplorerPortalModal.tsx` & prominent **"ENTER 3D REALM (PLAYABLE)"** buttons in `HeroSection.tsx`, `Navbar.tsx`, and `TracksSection.tsx` (plus `?register=<trackId>` URL param handling in `App.tsx` so clicking Register inside any 3D Kingdom opens `RegistrationModal` for that exact track!)

---

### Slice 4 — `@verifier`
Owns ONLY:
- `C:\Users\Shobhankar\OneDrive\Desktop\llm\Recursion 8.0\tests\world_math.test.mjs`
- Comprehensive cross-slice integration audit (verifying all imports/exports match across `terrain_math.js`, `environment.js`, `kingdoms.js`, `world.js`, `player.js`, `audio.js`, `interface.js`, `gameplay.js`, `main.js`, `explore.html`, and React `src/` files; checking zero gold hex codes, zero circular UI classes, all 3 sky presets, collision & walkable invariants, and browser verification if reachable).
