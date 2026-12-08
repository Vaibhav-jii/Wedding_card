# Anusha & Mohit — Wedding Invitation Website

Interactive single-page Indian wedding invitation built with **React**, **Vite**, **JavaScript**, **GSAP + ScrollTrigger**, **CSS**, and **SVG**, reverse-engineered from [New_facebook_video.mp4](New_facebook_video.mp4) and documented in [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md).

## Tech Stack

- React 19
- Vite 6
- GSAP + ScrollTrigger (`gsap`)
- Modular CSS, inline SVG filigree, and HTML5 Canvas confetti

## Project Structure

- `src/components/EnvelopeScene/` — Embossed ivory envelope cover gate (`शुभ विवाह`, Sanskrit shloka, 3D Ganesha wax seal)
- `src/components/HeroScene/` — Full-bleed lakeside mandap illustration, swaying antique brass lanterns, Ganesh crest, and couple names (`#AnuMoh-ment`)
- `src/components/GoldenScrollScene/` — Scroll-driven dual-roller golden parchment unroll with family blessings
- `src/components/SaveTheDateScene/` — Torn-paper maroon section with pull-down `PULL` seal shutter split, Canvas confetti burst, and wedding date reveal
- `src/components/FunctionsBookScene/` — 3D left-spine hinged burgundy hardcover booklet revealing `Engagement` (`Fri, 22 Jan 2027`), `Haldi Carnival` (`Wed, 27 Jan 2027`), and `Wedding` (`Thu, 28 Jan 2027`)
- `src/components/VenueClosingScene/` — Radisson Blu Kaushambi venue details, scannable location QR code, and Bansal & Mittal Family closing
- `src/animations/` — `ambientAnimations.js` (petals, lantern sway, confetti) and `scrollOrchestrator.js` (GSAP ScrollTrigger timelines + reduced-motion support, kept separate from UI components)

## Setup & Local Development

1. Navigate to the project directory:
   ```bash
   cd Wedding
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Implementation Phases

- [x] **Video Reverse-Engineering:** `REFERENCE_ANALYSIS.md`, 2 fps contact sheet, 5 fps reference frames
- [x] **Phase 1–2:** Static opening envelope viewport (`EnvelopeScene`), matched & refined via Chrome DevTools MCP
- [x] **Phase 3:** Remaining visual scenes & reusable React components (including extended Wedding & Family Closing)
- [x] **Phase 4:** Complete bi-directional GSAP + ScrollTrigger choreography tested across Start, Middle, and End states
