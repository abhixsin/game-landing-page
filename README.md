# AETHERFALL: Echoes of Orion — Game Landing Page

An original AAA sci-fi / cyber-fantasy action RPG landing page built from scratch using semantic **HTML**, modern **CSS**, and **GSAP 3 + ScrollTrigger**, featuring procedural SVG/Canvas artwork with zero external image dependencies.

**Live Demo:** [https://abhixsin.github.io/game-landing-page/](https://abhixsin.github.io/game-landing-page/)

## Key Features

- **Sticky Glassmorphic Navbar & Scroll Progress**: Frosted navigation header with active section highlighting, responsive mobile drawer, and an animated scroll progress bar along the bottom edge.
- **Multi-Layer Parallax Hero**:
  - Real-time HTML5 Canvas starfield and floating Aether embers.
  - Four layered SVG & atmospheric depth planes reacting to both pointer movement (`data-depth`) and scroll position (`data-speed`).
  - Live Closed Beta countdown badge and an interactive **Watch Trailer** modal powered by a 4-chapter animated Canvas storyboard preview.
- **Lore & Planetary Sector Selector**: Switch between four biomes (*Caelum Spire*, *Vespera Hollow*, *Pyre Basin*, *Nyx Archive*) to dynamically update SVG planetary art, threat telemetry, lore dossiers, and landmarks.
- **Playable Vanguards Showcase**: Interactive switcher for four classes (*Valen // Riftblade*, *Lyra // Astral Weaver*, *Kael // Iron Bastion*, *Nyx-7 // Chrono Ranger*) featuring custom SVG weapon crests, animated stat bars (`Power`, `Agility`, `Tech`, `Defense`), and clickable `Q` / `E` / `R` ability breakdowns.
- **Combat Mechanics, System Specs & Pre-Registration**:
  - Six-card combat & systems overview grid.
  - Interactive **Minimum / Recommended** PC system requirements switcher.
  - Pre-registration form with platform selection (**PC**, **PS5**, **Xbox Series X|S**), inline validation, and a custom **Vanguard Enlistment Confirmation** modal generating a unique Beta Pass serial.

## GSAP Animations & Fallbacks

- Powered by **GSAP `3.12.5`** and **ScrollTrigger `3.12.5`** via Cloudflare CDN:
  - Staggered hero entrance timeline and floating monolith shard oscillations.
  - `quickTo`-smoothed mouse-move depth parallax and ScrollTrigger vertical scrub parallax.
  - Scroll-linked progress bar and viewport-triggered `.reveal` animations.
  - Smooth stat bar and showcase transitions on tab switches.
- **Graceful Fallbacks**: If GSAP fails to load or `prefers-reduced-motion: reduce` is enabled, all content remains visible by default, CSS transitions handle UI state changes, and a lightweight scroll listener maintains the progress bar.

## Project Structure

```text
game-landing-page/
├── index.html   # Semantic markup, inline SVG artwork, modals
├── styles.css   # Responsive layout, glassmorphism, reduced-motion styles
├── app.js       # GSAP/ScrollTrigger animations, Canvas visuals, interactive UI
└── README.md    # Documentation
```

## Local Preview

Open `index.html` directly in a browser or serve the directory with any static server:

```bash
npx serve .
```
