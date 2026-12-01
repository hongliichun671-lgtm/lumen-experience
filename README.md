# LUMEN — A Journey Through Light

An immersive, cinematic interactive web experience exploring the nature of light, consciousness, and digital perception.

## 🌐 Live Demo

[https://hongliichun671-lgtm.github.io/lumen-experience/](https://hongliichun671-lgtm.github.io/lumen-experience/)

## Concept

LUMEN is a scroll-driven journey through five scenes:
1. **Origin** — The beginning, a cinematic entrance
2. **The Spectrum** — Interactive exploration of visible light frequencies
3. **Consciousness** — An interactive field representing the mind
4. **Transcendence** — Beyond the visible spectrum
5. **Final Reveal** — The culmination of the journey

## Features

### Visual
- **3D WebGL particle system** with scene-based color grading (background & accent shift as you scroll)
- Particle background with connection lines (spatial grid optimized)
- Scroll-based color shifting across scenes
- Custom cursor with magnetic effects
- Scroll-triggered animations
- Interactive spectrum explorer
- Consciousness field with ripple effects
- Animated counters
- Parallax effects
- Fully responsive design
- Reduced motion support

### Audio
- Ambient drone soundscape (Web Audio API)
- Interactive tones when selecting spectrum colors
- Sound effects on consciousness field interaction
- Audio toggle button

### Language
- **English** and **Khmer (ខ្មែរ)** support
- Language toggle in navigation
- Persists language preference via localStorage
- Khmer font support (Noto Sans Khmer)

### Gamification & Journey
- **Light Journey progress tracker** — fixed widget showing which of the 5 scenes you've visited, with clickable dots for quick navigation
- **Achievement system** — unlock badges for exploring scenes, interacting with the spectrum, touching the consciousness field, and more
- **Konami Code easter egg** (↑ ↑ ↓ ↓ ← → ← → B A) reveals a hidden "Beyond the Light" scene
- **Progress counter** (e.g., 3/5) updates in real time

### Dynamic Themes
- **Time-of-day theme engine** — the site's palette (background, accent, text) adapts to the current hour:
  - 🌅 Dawn (5–9h): warm orange/rose accents
  - ☀️ Day (9–17h): cool blue accents
  - 🌇 Dusk (17–20h): magenta/pink accents
  - 🌙 Night (20–5h): classic white-on-dark

### PWA
- Installable as a Progressive Web App
- Offline support via service worker
- Install prompt on desktop

### ✨ v2.0 Advanced Features

#### 🧘 Zen Mode (Z)
- Minimalist meditation mode that dims all UI elements
- Slows down particle animation for a calming effect
- Plays a gentle chime (C-E-G chord)
- Toggle with `Z` key or the ☯ button

#### 📷 Photo Mode (P)
- Capture a screenshot of the current view
- Flash effect on capture
- LUMEN watermark with date
- Uses html2canvas for full-page capture, falls back to WebGL canvas
- Toggle with `P` key or the 📷 button

#### 🔗 Share Journey (S)
- Share your progress and achievements
- Uses Web Share API on mobile, clipboard on desktop
- Shows scene progress percentage and achievement count
- Toggle with `S` key or the 🔗 button

#### ⛶ Fullscreen Mode (F)
- Toggle fullscreen for an immersive experience
- Toggle with `F` key or the ⛶ button

#### 🎵 Ambient Soundscapes
- 4 unique ambient soundscapes generated with Web Audio API:
  - 🌌 **Cosmic** — Deep space drone with slow modulation
  - 🌊 **Ocean** — Low frequency waves with gentle LFO
  - 🌲 **Forest** — Mid-range nature-inspired tones
  - 💎 **Crystal** — High frequency shimmering harmonics
- Each soundscape uses layered oscillators with LFO modulation
- Stop button to end the soundscape

#### ✨ Scene Transition Effects
- Light burst effect when transitioning between scenes
- Subtle haptic feedback on mobile (navigator.vibrate)
- Smooth 600ms animation

### Tech
- Vanilla HTML/CSS/JS
- **Three.js** for 3D WebGL particles
- **html2canvas** for Photo Mode
- Canvas 2D for particles (spatial grid optimization)
- Web Audio API for sound
- Intersection Observer for scroll animations
- Web Speech API for speech-to-text (EN/KM)

### Performance Optimizations
- Spatial grid for O(n) particle connection detection (was O(n²))
- Adaptive particle count on mobile devices (1200 vs 2500 on desktop)
- Organic wave motion computed with delta-time normalization
- Debounced window resize
- Reduced particle count on mobile devices
- Passive scroll event listeners

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `Z` | Toggle Zen Mode |
| `P` | Capture Photo |
| `S` | Share Journey |
| `F` | Toggle Fullscreen |
| `↑ ↑ ↓ ↓ ← → ← → B A` | Konami Code Easter Egg |

## Deployment

Deployed via GitHub Pages.

## License

MIT
