# Patatap Clone

An interactive sound + visual experience inspired by [Patatap](https://patatap.com/), built entirely with Claude Code (Opus 4.6) — zero dependencies, zero audio files, pure synthesis.

## The Prompt (verbatim)

This is the same as https://github.com/imjustinliao/Patatap-Clone-Codex-5.3-High.

## How It Works

The screen is an invisible 6x5 grid (30 blocks). Click or tap any block to trigger a unique sound paired with a geometric animation. Click-drag or swipe across blocks to play multiple in sequence. The bottom-right block cycles through 5 themes.

## Features

- **30 sound+visual blocks** — each block has a unique synthesized sound and canvas animation
- **5 themes** that cycle on bottom-right click, each with its own background color, color palette, musical scale, and sonic character:
  - **Daylight** — warm white, C major pentatonic, organic
  - **Neon** — dark navy, A minor, electric
  - **Forest** — deep green, D Dorian, peaceful
  - **Sunset** — indigo, F# minor, dreamy
  - **Ocean** — dark teal, Bb major, deep/flowing
- **150 unique combinations** (30 blocks x 5 themes)
- **15 sound types** — kick, snare, hihat, clap, tom, pluck, bell, pad, bleep, zap, noise, bass, chime, click, sweep
- **15 visual effects** — expanding circles, ring pulses, line bursts, spinning triangles, particles, ripples, diamonds, spirals, and more
- **Click-drag support** — hold mouse and drag across blocks to trigger each one
- **Multi-touch** — each finger tracked independently, drag multiple fingers simultaneously
- **Keyboard** — A-Z maps to blocks 0-25
- **Responsive** — works on any screen size, retina-aware canvas

## Tech Stack

- Vanilla HTML / CSS / JavaScript (ES modules)
- Web Audio API — all sounds synthesized in real-time, no audio files
- Canvas 2D — all visual effects rendered per-frame with eased timing
- Zero dependencies, zero build step

## Run

```
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.

Or simply open `index.html` with any static file server — ES modules require a server (not `file://`).

## Project Structure

```
index.html          Entry point
style.css           Fullscreen layout, theme transitions
js/
  main.js           Controller — input handling, grid, animation loop
  audio.js          Web Audio synthesis engine (15 methods)
  visuals.js        Canvas 2D effects engine (15 animation types)
  themes.js         5 theme definitions (colors, sounds, visuals)
```

## Notes

- Audio starts on first user interaction (browser autoplay policy)
- Background color transitions smoothly between themes (600ms eased)
- A compressor on the audio master chain prevents clipping during rapid play
- Active animations are capped at 60 to maintain performance

## License

MIT. See `LICENSE`.
