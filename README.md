# Recursion 8.0 — Game of Codes

> *"When Kingdoms Compete, Only the Strongest Ideas Survive."*

Official website and interactive 3D world explorer for **Recursion 8.0**, the flagship **24-hour hackathon** presented by **RGIT CodeCell & CESS** at **Manjara Charitable Trust's Rajiv Gandhi Institute of Technology, Mumbai** on **5–6 March**.

Built with an original dark medieval-futuristic aesthetic, the experience pairs a chapter-based React landing page with **The Five Kingdoms** — a playable, zero-bundler Three.js 3D world where visitors can explore all five official hackathon tracks in third-person before registering.

---

## Event Overview

| Detail | Information |
| :--- | :--- |
| **Event** | Recursion 8.0 (`Recursion VIII · Game of Codes`) |
| **Dates** | 5–6 March |
| **Duration** | 24-Hour Hackathon |
| **Official Prize Pool** | ₹3,00,000 *(as announced on the official event banner)* |
| **Presented By** | RGIT CodeCell & CESS |
| **Host Institution** | Manjara Charitable Trust — Rajiv Gandhi Institute of Technology, Mumbai |

---

## The Five Kingdoms (Official Hackathon Tracks)

| # | Kingdom | Official Track | Theme |
| :---: | :--- | :--- | :--- |
| **01** | **The Realm of Intelligence** | `Agentic AI & Automation` | Multi-agent workflows, verifiable automation pipelines, and real-time reasoning engines |
| **02** | **The Green Metropolis** | `Smart Mumbai – Urban & Climate` | Coastal climate resilience, monsoon intelligence, sustainable transit, and civic infrastructure |
| **03** | **The Citadel of Value** | `FinTech & Digital Payments` | Real-time payment rails, millisecond fraud defense, micro-merchant tools, and transparent credit |
| **04** | **The Sanctuary of Life** | `HealthTech` | Clinical triage intelligence, accessible diagnostic workflows, and patient-first care networks |
| **05** | **The Frontier of Ideas** | `Open Innovation` | Developer tools, spatial computing, cybersecurity, scientific software, and wildcard builds |

---

## Key Features

### 1. Chapter-Based Cinematic Website (`index.html` + `src/`)
- **Sharp Frosted-Glass Navigation:** Fixed full-width `backdrop-blur-2xl` header with RGIT CodeCell branding, scroll-spy active section tabs, 3D Explorer trigger, and accessible mobile drawer.
- **Hero Stage & Official Assets:** Full-bleed hero video backdrop (`realm-trailer-faststart.mp4`) with reliable muted autoplay and poster fallback, sculpted `Cinzel Decorative` typography, and uncropped official event banner (`banner (8x15).webp`) with a full-resolution lightbox.
- **8-Chapter Narrative Flow:** Announcement Strip → Royal Proclamation (`invitation.webp`) → Interactive 5-Kingdom Track Dossier → Royal Chronicles Timeline → Sovereign Rewards Podium → Gathering & Eligibility Charter → Royal Alliance (3-column RGIT, CodeCell, and CESS showcase) → Searchable/Filterable FAQ → Final Summons CTA → Interactive Full-Color Google Maps Venue Section → Open Full-Width Footer with `VIII` watermark.
- **Opt-In Web Audio Engine:** Muted by default to respect browser autoplay policies; unlocks synchronously on user click with a dynamically limited multi-register atmospheric pad, wind texture, and hero video audio sync.
- **Registration Modal & Deep Linking:** Validated team/solo registration form with honeypot spam protection, track pre-selection, and `?register=<trackId>` URL support from the 3D Explorer.
- **Accessibility & Motion Safety:** Respects `prefers-reduced-motion`, includes skip-to-content navigation, keyboard-accessible tabs/accordions/modals, and auto-hiding desktop scroll HUDs (`ChapterRail`, `ViewportHud`) when reaching the footer.

### 2. Playable 3D World — The Five Kingdoms (`explore.html` + `explorer/src/`)
- **Zero-Bundler ES Module Architecture:** Runs directly in modern browsers using a native `<script type="importmap">` loading `three@0.170.0`.
- **Connected Procedural Mainland:** Traversable 3D terrain with mountain ranges, rivers, coastal bay, 5 arched stone bridges, instanced forests, Crossroads Overlook wayfinders, and 5 architecturally distinct Kingdom landmarks.
- **Third-Person Explorer & Dual Cameras:** Articulated character with sub-stepped movement, sprinting, jumping (with coyote time & jump buffering), terrain/bridge collision resolution, deep-water rescue, and `follow` / `orbit` cameras with terrain anti-clipping.
- **Three Dynamic Sky Presets (`T` Key):** Live shader sky dome, clouds, fog, and lighting transitions across **Starlight**, **Daylight**, and **Crimson Dusk**.
- **Kingdom Dossiers & Discovery Relics:** Walk up to any Kingdom gate and press `E` to inspect its official track and jump straight into registration, or collect all 5 crystalline Discovery Relics (`sessionStorage`-persisted) with procedural Web Audio chimes.

---

## Tech Stack

- **Core:** React 19, TypeScript 5.8, Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), custom obsidian/charcoal design tokens
- **Typography:** `Cinzel Decorative`, `Cinzel`, `Cormorant Garamond`, `Manrope`, `JetBrains Mono`
- **Motion & Smooth Scroll:** GSAP + ScrollTrigger, Motion for React, Lenis (desktop smooth scroll; native touch scroll preserved on mobile)
- **3D & Audio:** Three.js (`0.187.0` in app / `0.170.0` CDN import map in standalone explorer), Web Audio API
- **Icons:** Lucide React
- **Testing:** Node.js built-in test runner (`node:test`)

---

## Project Structure

```text
Recursion 8.0/
├── index.html                        # Main React application entry & SEO metadata
├── explore.html                      # Standalone zero-bundler 3D Five Kingdoms entry
├── package.json                      # Scripts & dependencies
├── vite.config.ts                    # Vite + React + Tailwind v4 config
├── public/
│   └── favicon.svg                   # CodeCell faceted hexagon browser tab icon
├── explorer/
│   └── src/
│       ├── main.js                   # Three.js renderer bootstrap & animation loop
│       ├── terrain_math.js           # Pure ES module: heightmap, bridges, colliders, kingdoms
│       ├── world.js                  # Terrain mesh, bridges, forests & Crossroads Overlook
│       ├── kingdoms.js               # 5 Kingdom architectures & 5 Discovery Relics
│       ├── environment.js            # Sky shader, clouds, water & 3 sky presets
│       ├── player.js                 # Third-person explorer, physics & follow/orbit cameras
│       ├── gameplay.js               # Proximity triggers, relic collection & keybinds
│       ├── interface.js              # Glass HUD, Kingdom dossiers & Quick-Travel atlas
│       └── audio.js                  # Procedural Web Audio pad, wind, footsteps & chimes
├── src/
│   ├── App.tsx                       # Root app layout, modals & ?register= deep-linking
│   ├── main.tsx                      # React 19 mount + MotionConfig + ErrorBoundary
│   ├── assets/                       # Official banner, invitation, logos, video & sigils
│   ├── components/
│   │   ├── atmosphere/               # HeroMediaBackdrop & AtmosphericCanvas
│   │   ├── audio/                    # Opt-in SoundControl button
│   │   ├── explorer/                 # Full-screen ExplorerPortalModal (/explore.html)
│   │   ├── layout/                   # Navbar, Footer, ChapterRail, ViewportHud, SkipToContent
│   │   ├── motion/                   # CinematicPreloader & SplitRevealText
│   │   ├── registration/             # Accessible RegistrationModal
│   │   ├── three/                    # GlobalThreeStage
│   │   └── ui/                       # Button, Container, SectionHeader, OrnamentDivider, LogoBadge
│   ├── data/                         # Single-source configurable event, track, timeline, prize & FAQ data
│   ├── lib/                          # GSAP, Lenis, Web Audio, media & registration service helpers
│   ├── sections/                     # Hero, Announcement, About, Tracks, Timeline, Prizes, Participate, Sponsors, FAQ, FinalCTA, Location
│   ├── styles/                       # global.css & tokens.css (Tailwind v4 + obsidian tokens)
│   └── types/                        # TypeScript interfaces
└── tests/
    └── world_math.test.mjs           # Node test suite for terrain, bounds, kingdoms & collisions
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18` (Node `20+` recommended for `node --test`)
- **npm** `>= 9`

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open in your browser:
- **Main Website:** `http://localhost:5173/`
- **Standalone 3D Five Kingdoms Explorer:** `http://localhost:5173/explore.html`

### Production Build & Typecheck

```bash
# TypeScript type-check
npm run typecheck

# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

### Running Unit Tests

```bash
node --test tests/world_math.test.mjs
```

Verifies terrain height finiteness, world boundary clamping, bridge/corridor walkability, all five official Kingdom definitions, horizontal collider push-out, proximity lookup, and discovery tracking.

---

## 3D Explorer Controls

| Input | Action |
| :--- | :--- |
| `W` `A` `S` `D` or `Arrow Keys` | Move explorer |
| `Shift` | Sprint |
| `Space` | Jump |
| `Mouse` / `Click-Drag` / `Touch-Drag` | Rotate camera |
| `Scroll Wheel` | Adjust camera zoom |
| `E` | Open Kingdom Track Dossier when near a Kingdom gate |
| `C` | Toggle camera mode (`Follow` / `Orbit`) |
| `T` | Cycle sky preset (`Starlight` → `Daylight` → `Crimson Dusk`) |
| `ESC` | Open/close 5-Kingdom Quick-Travel Atlas |

---

## Configuration

All event details are centralized in `src/data/` so upcoming announcements can be updated without touching UI components:

- **`src/data/event.ts`** — Update `year`, `venue.addressLines`, `venue.hallDetail`, `venue.coordinates`, `registrationDeadlineDisplay`, `countdownTargetIso`, `contactEmail`, or `externalRegistrationUrl`.
- **`src/data/tracks.ts`** — Official Five Kingdoms tracks, descriptions, problem themes, and tech stacks.
- **`src/data/sponsors.ts`** — Add confirmed Crown Patrons, High House Partners, and Guild Allies.
- **`.env` (Optional)** — Set `VITE_REGISTRATION_ENDPOINT` to POST registration submissions to a live backend API.

---

## Credits & Notice

- **Organizers:** RGIT CodeCell & CESS — Rajiv Gandhi Institute of Technology, Mumbai (Manjara Charitable Trust).
- **Creative Notice:** All visual direction, emblems, and 3D environments are original dark-fantasy designs created for Recursion 8.0 and are not affiliated with or endorsed by any television series or entertainment franchise.
