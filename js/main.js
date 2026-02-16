// ─────────────────────────────────────────────
// Patatap Clone — Main Controller
// Wires audio, visuals, and themes together
// ─────────────────────────────────────────────

import AudioEngine from './audio.js';
import VisualEngine from './visuals.js';
import { THEMES, COLS, ROWS, TOTAL_BLOCKS, SWITCH_BLOCK, getBlockConfig } from './themes.js';

// ─── State ────────────────────────────────────

let currentTheme = 0;
let started = false;
let mouseDown = false;
let mouseLastBlock = -1;
const activeTouches = new Map(); // touch.identifier → last triggered block

// ─── Setup ────────────────────────────────────

const canvas = document.getElementById('canvas');
const audio = new AudioEngine();
const visuals = new VisualEngine(canvas);
const hint = document.getElementById('hint');
const themeDots = document.getElementById('theme-dots');

// Create theme indicator dots
THEMES.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'theme-dot' + (i === 0 ? ' active' : '');
  themeDots.appendChild(dot);
});

// ─── Grid Calculation ─────────────────────────

function getBlockFromPosition(clientX, clientY) {
  const col = Math.floor((clientX / window.innerWidth) * COLS);
  const row = Math.floor((clientY / window.innerHeight) * ROWS);
  const clampedCol = Math.max(0, Math.min(COLS - 1, col));
  const clampedRow = Math.max(0, Math.min(ROWS - 1, row));
  return clampedRow * COLS + clampedCol;
}

function getBlockBounds(blockIndex) {
  const col = blockIndex % COLS;
  const row = Math.floor(blockIndex / COLS);
  const w = window.innerWidth / COLS;
  const h = window.innerHeight / ROWS;
  return { x: col * w, y: row * h, w, h };
}

// ─── Theme Switching ──────────────────────────

function switchTheme() {
  currentTheme = (currentTheme + 1) % THEMES.length;
  const theme = THEMES[currentTheme];

  // Update background
  visuals.setBackground(theme.background);
  document.body.style.backgroundColor = theme.background;

  // Update dark/light class for UI elements
  if (theme.isDark) {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }

  // Update dots
  const dots = themeDots.querySelectorAll('.theme-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentTheme);
  });

  // Theme transition visual
  visuals.triggerThemeTransition(theme.colors[0]);
}

// ─── Input Handling ───────────────────────────

function handleInteraction(clientX, clientY) {
  if (!started) {
    started = true;
    hint.classList.add('hidden');
  }

  const blockIndex = getBlockFromPosition(clientX, clientY);

  // Theme switch block
  if (blockIndex === SWITCH_BLOCK) {
    // Play the switch click sound
    const config = getBlockConfig(currentTheme, SWITCH_BLOCK);
    audio.play(config.sound);

    // Small visual on the switch block
    const bounds = getBlockBounds(SWITCH_BLOCK);
    visuals.triggerBlockFlash(bounds.x, bounds.y, bounds.w, bounds.h, config.color);
    visuals.trigger(config.visual.type, clientX, clientY, config.color, config.visual);

    switchTheme();
    return;
  }

  // Normal block
  const config = getBlockConfig(currentTheme, blockIndex);
  const bounds = getBlockBounds(blockIndex);

  // Play sound
  audio.play(config.sound);

  // Trigger visual at click position
  visuals.trigger(config.visual.type, clientX, clientY, config.color, config.visual);

  // Subtle block flash
  visuals.triggerBlockFlash(bounds.x, bounds.y, bounds.w, bounds.h, config.color);
}

// Mouse
canvas.addEventListener('mousedown', (e) => {
  e.preventDefault();
  mouseDown = true;
  handleInteraction(e.clientX, e.clientY);
  mouseLastBlock = getBlockFromPosition(e.clientX, e.clientY);
});

canvas.addEventListener('mousemove', (e) => {
  if (!mouseDown) return;
  const block = getBlockFromPosition(e.clientX, e.clientY);
  if (block !== mouseLastBlock) {
    mouseLastBlock = block;
    handleInteraction(e.clientX, e.clientY);
  }
});

canvas.addEventListener('mouseup', () => {
  mouseDown = false;
  mouseLastBlock = -1;
});

canvas.addEventListener('mouseleave', () => {
  mouseDown = false;
  mouseLastBlock = -1;
});

// Touch — each finger tracked independently via touch.identifier
canvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  for (const touch of e.changedTouches) {
    const block = getBlockFromPosition(touch.clientX, touch.clientY);
    activeTouches.set(touch.identifier, block);
    handleInteraction(touch.clientX, touch.clientY);
  }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  for (const touch of e.changedTouches) {
    const block = getBlockFromPosition(touch.clientX, touch.clientY);
    const lastBlock = activeTouches.get(touch.identifier);
    if (block !== lastBlock) {
      activeTouches.set(touch.identifier, block);
      handleInteraction(touch.clientX, touch.clientY);
    }
  }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
  for (const touch of e.changedTouches) {
    activeTouches.delete(touch.identifier);
  }
});

canvas.addEventListener('touchcancel', (e) => {
  for (const touch of e.changedTouches) {
    activeTouches.delete(touch.identifier);
  }
});

// ─── Keyboard Support ─────────────────────────
// A-Z maps to blocks 0-25, keys [, ], \, ; map to 26-29

const KEY_MAP = 'abcdefghijklmnopqrstuvwxyz[;]\\';

document.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const key = e.key.toLowerCase();
  const index = KEY_MAP.indexOf(key);
  if (index === -1) return;

  if (!started) {
    started = true;
    hint.classList.add('hidden');
  }

  if (index === SWITCH_BLOCK) {
    const config = getBlockConfig(currentTheme, SWITCH_BLOCK);
    audio.play(config.sound);
    const bounds = getBlockBounds(SWITCH_BLOCK);
    visuals.trigger(config.visual.type, bounds.x + bounds.w / 2, bounds.y + bounds.h / 2, config.color, config.visual);
    switchTheme();
    return;
  }

  if (index < TOTAL_BLOCKS) {
    const config = getBlockConfig(currentTheme, index);
    const bounds = getBlockBounds(index);
    const cx = bounds.x + bounds.w / 2;
    const cy = bounds.y + bounds.h / 2;

    audio.play(config.sound);
    visuals.trigger(config.visual.type, cx, cy, config.color, config.visual);
    visuals.triggerBlockFlash(bounds.x, bounds.y, bounds.w, bounds.h, config.color);
  }
});

// ─── Resize ───────────────────────────────────

window.addEventListener('resize', () => {
  visuals.resize();
});

// ─── Animation Loop ───────────────────────────

let lastTime = 0;

function loop(timestamp) {
  const dt = lastTime ? timestamp - lastTime : 16;
  lastTime = timestamp;

  visuals.update(dt);
  visuals.draw();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
