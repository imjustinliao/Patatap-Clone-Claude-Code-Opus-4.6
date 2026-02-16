// ─────────────────────────────────────────────
// Theme definitions for Patatap Clone
// Each theme: background, palette, scale, 30 block configs
// ─────────────────────────────────────────────

const COLS = 6;
const ROWS = 5;
const TOTAL_BLOCKS = COLS * ROWS;
const SWITCH_BLOCK = TOTAL_BLOCKS - 1; // bottom-right

// Sound types available
const S = {
  KICK: 'kick',
  SNARE: 'snare',
  HIHAT: 'hihat',
  CLAP: 'clap',
  TOM: 'tom',
  PLUCK: 'pluck',
  BELL: 'bell',
  PAD: 'pad',
  BLEEP: 'bleep',
  ZAP: 'zap',
  NOISE: 'noise',
  BASS: 'bass',
  CHIME: 'chime',
  CLICK: 'click',
  SWEEP: 'sweep',
};

// Visual effect types
const V = {
  EXPAND_CIRCLE: 'expandCircle',
  RING_PULSE: 'ringPulse',
  LINE_BURST: 'lineBurst',
  TRIANGLE_SPIN: 'triangleSpin',
  SQUARE_EXPAND: 'squareExpand',
  PARTICLES: 'particles',
  RIPPLES: 'ripples',
  CROSS: 'cross',
  DIAMOND: 'diamond',
  DOTS: 'dots',
  ARC: 'arc',
  ZIGZAG: 'zigzag',
  HEXAGON: 'hexagon',
  SPIRAL: 'spiral',
  BARS: 'bars',
};

// ─── Theme 1: Daylight ──────────────────────
// Warm, organic, C major pentatonic
const DAYLIGHT = {
  name: 'Daylight',
  background: '#F5F0EB',
  isDark: false,
  colors: ['#E84855', '#F9A03F', '#FDCA40', '#5FAD56', '#3ABEFF', '#8B5CF6', '#F472B6', '#2DD4BF'],
  blocks: [
    // Row 0: Percussion
    { sound: { type: S.KICK, freq: 55, decay: 0.5 }, visual: { type: V.EXPAND_CIRCLE, size: 160 } },
    { sound: { type: S.SNARE, freq: 180, decay: 0.18 }, visual: { type: V.PARTICLES, count: 12 } },
    { sound: { type: S.HIHAT, freq: 7000, decay: 0.08 }, visual: { type: V.DOTS, count: 8 } },
    { sound: { type: S.CLAP, freq: 1200, decay: 0.15 }, visual: { type: V.LINE_BURST, count: 8 } },
    { sound: { type: S.TOM, freq: 120, decay: 0.3 }, visual: { type: V.RING_PULSE, size: 130 } },
    { sound: { type: S.KICK, freq: 45, decay: 0.6 }, visual: { type: V.EXPAND_CIRCLE, size: 200 } },
    // Row 1: Bass & low
    { sound: { type: S.BASS, freq: 130.81, decay: 0.4 }, visual: { type: V.SQUARE_EXPAND, size: 100 } },
    { sound: { type: S.BASS, freq: 146.83, decay: 0.35 }, visual: { type: V.DIAMOND, size: 110 } },
    { sound: { type: S.PLUCK, freq: 196.00, decay: 0.3 }, visual: { type: V.TRIANGLE_SPIN, size: 80 } },
    { sound: { type: S.PLUCK, freq: 220.00, decay: 0.3 }, visual: { type: V.CROSS, size: 90 } },
    { sound: { type: S.PLUCK, freq: 261.63, decay: 0.25 }, visual: { type: V.HEXAGON, size: 85 } },
    { sound: { type: S.BASS, freq: 110.00, decay: 0.5 }, visual: { type: V.BARS, count: 5 } },
    // Row 2: Mid melodic
    { sound: { type: S.BELL, freq: 523.25, decay: 1.2 }, visual: { type: V.RIPPLES, count: 3 } },
    { sound: { type: S.BELL, freq: 587.33, decay: 1.0 }, visual: { type: V.SPIRAL, size: 100 } },
    { sound: { type: S.CHIME, freq: 659.25, decay: 0.8 }, visual: { type: V.DOTS, count: 12 } },
    { sound: { type: S.PLUCK, freq: 392.00, decay: 0.3 }, visual: { type: V.ARC, size: 100 } },
    { sound: { type: S.PLUCK, freq: 440.00, decay: 0.25 }, visual: { type: V.LINE_BURST, count: 6 } },
    { sound: { type: S.BELL, freq: 783.99, decay: 0.9 }, visual: { type: V.RING_PULSE, size: 110 } },
    // Row 3: High melodic
    { sound: { type: S.CHIME, freq: 880.00, decay: 0.6 }, visual: { type: V.PARTICLES, count: 8 } },
    { sound: { type: S.BLEEP, freq: 1046.50, decay: 0.15 }, visual: { type: V.ZIGZAG, size: 120 } },
    { sound: { type: S.CHIME, freq: 1174.66, decay: 0.5 }, visual: { type: V.EXPAND_CIRCLE, size: 90 } },
    { sound: { type: S.BLEEP, freq: 1318.51, decay: 0.12 }, visual: { type: V.TRIANGLE_SPIN, size: 60 } },
    { sound: { type: S.PAD, freq: 261.63, decay: 1.5, width: 3 }, visual: { type: V.DIAMOND, size: 140 } },
    { sound: { type: S.PAD, freq: 329.63, decay: 1.5, width: 3 }, visual: { type: V.SQUARE_EXPAND, size: 150 } },
    // Row 4: FX + switch
    { sound: { type: S.SWEEP, startFreq: 200, endFreq: 3000, decay: 0.6 }, visual: { type: V.ARC, size: 140 } },
    { sound: { type: S.ZAP, startFreq: 3000, endFreq: 100, decay: 0.2 }, visual: { type: V.SPIRAL, size: 120 } },
    { sound: { type: S.NOISE, freq: 4000, decay: 0.15 }, visual: { type: V.BARS, count: 7 } },
    { sound: { type: S.SWEEP, startFreq: 100, endFreq: 2000, decay: 0.8 }, visual: { type: V.HEXAGON, size: 100 } },
    { sound: { type: S.ZAP, startFreq: 200, endFreq: 2000, decay: 0.15 }, visual: { type: V.CROSS, size: 110 } },
    { sound: { type: S.CLICK, decay: 0.05 }, visual: { type: V.RING_PULSE, size: 60 } }, // theme switch
  ],
};

// ─── Theme 2: Neon ──────────────────────────
// Electric, edgy, A minor
const NEON = {
  name: 'Neon',
  background: '#0A0E1A',
  isDark: true,
  colors: ['#00F5FF', '#FF006E', '#FB5607', '#8338EC', '#FFBE0B', '#3A86FF', '#06D6A0', '#FF69B4'],
  blocks: [
    // Row 0: Hard percussion
    { sound: { type: S.KICK, freq: 50, decay: 0.45 }, visual: { type: V.EXPAND_CIRCLE, size: 180 } },
    { sound: { type: S.SNARE, freq: 250, decay: 0.2 }, visual: { type: V.LINE_BURST, count: 16 } },
    { sound: { type: S.HIHAT, freq: 9000, decay: 0.06 }, visual: { type: V.DOTS, count: 6 } },
    { sound: { type: S.CLAP, freq: 1500, decay: 0.2 }, visual: { type: V.PARTICLES, count: 16 } },
    { sound: { type: S.SNARE, freq: 300, decay: 0.15 }, visual: { type: V.CROSS, size: 100 } },
    { sound: { type: S.KICK, freq: 40, decay: 0.55 }, visual: { type: V.RING_PULSE, size: 200 } },
    // Row 1: Synth bass
    { sound: { type: S.BASS, freq: 110.00, decay: 0.3 }, visual: { type: V.SQUARE_EXPAND, size: 120 } },
    { sound: { type: S.BASS, freq: 130.81, decay: 0.35 }, visual: { type: V.BARS, count: 6 } },
    { sound: { type: S.PLUCK, freq: 220.00, decay: 0.2 }, visual: { type: V.ZIGZAG, size: 100 } },
    { sound: { type: S.PLUCK, freq: 246.94, decay: 0.2 }, visual: { type: V.TRIANGLE_SPIN, size: 90 } },
    { sound: { type: S.BASS, freq: 164.81, decay: 0.4 }, visual: { type: V.DIAMOND, size: 100 } },
    { sound: { type: S.PLUCK, freq: 196.00, decay: 0.25 }, visual: { type: V.HEXAGON, size: 95 } },
    // Row 2: Lead synths
    { sound: { type: S.BLEEP, freq: 440.00, decay: 0.2 }, visual: { type: V.ARC, size: 110 } },
    { sound: { type: S.BLEEP, freq: 523.25, decay: 0.18 }, visual: { type: V.SPIRAL, size: 90 } },
    { sound: { type: S.PLUCK, freq: 329.63, decay: 0.25 }, visual: { type: V.RIPPLES, count: 4 } },
    { sound: { type: S.BLEEP, freq: 659.25, decay: 0.15 }, visual: { type: V.LINE_BURST, count: 10 } },
    { sound: { type: S.PLUCK, freq: 392.00, decay: 0.2 }, visual: { type: V.EXPAND_CIRCLE, size: 100 } },
    { sound: { type: S.BLEEP, freq: 880.00, decay: 0.12 }, visual: { type: V.PARTICLES, count: 10 } },
    // Row 3: Pads & atmosphere
    { sound: { type: S.PAD, freq: 220.00, decay: 2.0, width: 5 }, visual: { type: V.RING_PULSE, size: 160 } },
    { sound: { type: S.PAD, freq: 261.63, decay: 2.0, width: 5 }, visual: { type: V.EXPAND_CIRCLE, size: 180 } },
    { sound: { type: S.BELL, freq: 1174.66, decay: 1.5 }, visual: { type: V.DOTS, count: 16 } },
    { sound: { type: S.CHIME, freq: 1567.98, decay: 0.8 }, visual: { type: V.TRIANGLE_SPIN, size: 70 } },
    { sound: { type: S.BELL, freq: 987.77, decay: 1.2 }, visual: { type: V.DIAMOND, size: 120 } },
    { sound: { type: S.CHIME, freq: 1318.51, decay: 0.7 }, visual: { type: V.SQUARE_EXPAND, size: 110 } },
    // Row 4: FX + switch
    { sound: { type: S.ZAP, startFreq: 5000, endFreq: 50, decay: 0.25 }, visual: { type: V.ZIGZAG, size: 140 } },
    { sound: { type: S.SWEEP, startFreq: 100, endFreq: 5000, decay: 0.7 }, visual: { type: V.SPIRAL, size: 130 } },
    { sound: { type: S.NOISE, freq: 6000, decay: 0.12 }, visual: { type: V.CROSS, size: 120 } },
    { sound: { type: S.ZAP, startFreq: 100, endFreq: 4000, decay: 0.18 }, visual: { type: V.ARC, size: 120 } },
    { sound: { type: S.SWEEP, startFreq: 3000, endFreq: 80, decay: 0.5 }, visual: { type: V.BARS, count: 8 } },
    { sound: { type: S.CLICK, decay: 0.05 }, visual: { type: V.RING_PULSE, size: 60 } },
  ],
};

// ─── Theme 3: Forest ────────────────────────
// Peaceful, organic, D Dorian
const FOREST = {
  name: 'Forest',
  background: '#1A2F1A',
  isDark: true,
  colors: ['#A7C957', '#6A994E', '#BC4749', '#F2CC8F', '#81B29A', '#E07A5F', '#3D405B', '#F4F1DE'],
  blocks: [
    // Row 0: Organic percussion
    { sound: { type: S.KICK, freq: 65, decay: 0.4 }, visual: { type: V.EXPAND_CIRCLE, size: 140 } },
    { sound: { type: S.CLICK, decay: 0.03 }, visual: { type: V.DOTS, count: 5 } },
    { sound: { type: S.NOISE, freq: 3000, decay: 0.05 }, visual: { type: V.PARTICLES, count: 6 } },
    { sound: { type: S.TOM, freq: 180, decay: 0.25 }, visual: { type: V.RING_PULSE, size: 100 } },
    { sound: { type: S.TOM, freq: 130, decay: 0.3 }, visual: { type: V.HEXAGON, size: 80 } },
    { sound: { type: S.CLICK, decay: 0.04 }, visual: { type: V.LINE_BURST, count: 4 } },
    // Row 1: Deep tones
    { sound: { type: S.BASS, freq: 146.83, decay: 0.5 }, visual: { type: V.SQUARE_EXPAND, size: 90 } },
    { sound: { type: S.BASS, freq: 164.81, decay: 0.45 }, visual: { type: V.DIAMOND, size: 100 } },
    { sound: { type: S.PLUCK, freq: 196.00, decay: 0.4 }, visual: { type: V.TRIANGLE_SPIN, size: 75 } },
    { sound: { type: S.PLUCK, freq: 220.00, decay: 0.35 }, visual: { type: V.BARS, count: 4 } },
    { sound: { type: S.BASS, freq: 174.61, decay: 0.5 }, visual: { type: V.ARC, size: 90 } },
    { sound: { type: S.PLUCK, freq: 246.94, decay: 0.3 }, visual: { type: V.CROSS, size: 80 } },
    // Row 2: Woodsy melodic
    { sound: { type: S.BELL, freq: 293.66, decay: 1.5 }, visual: { type: V.RIPPLES, count: 3 } },
    { sound: { type: S.CHIME, freq: 349.23, decay: 1.0 }, visual: { type: V.SPIRAL, size: 90 } },
    { sound: { type: S.BELL, freq: 392.00, decay: 1.3 }, visual: { type: V.DOTS, count: 10 } },
    { sound: { type: S.CHIME, freq: 440.00, decay: 0.9 }, visual: { type: V.EXPAND_CIRCLE, size: 100 } },
    { sound: { type: S.BELL, freq: 523.25, decay: 1.1 }, visual: { type: V.RING_PULSE, size: 120 } },
    { sound: { type: S.CHIME, freq: 587.33, decay: 0.8 }, visual: { type: V.PARTICLES, count: 8 } },
    // Row 3: Gentle highs
    { sound: { type: S.CHIME, freq: 659.25, decay: 0.7 }, visual: { type: V.TRIANGLE_SPIN, size: 50 } },
    { sound: { type: S.CHIME, freq: 783.99, decay: 0.6 }, visual: { type: V.ZIGZAG, size: 80 } },
    { sound: { type: S.PAD, freq: 293.66, decay: 2.0, width: 2 }, visual: { type: V.EXPAND_CIRCLE, size: 160 } },
    { sound: { type: S.PAD, freq: 196.00, decay: 2.5, width: 2 }, visual: { type: V.DIAMOND, size: 150 } },
    { sound: { type: S.BELL, freq: 880.00, decay: 1.0 }, visual: { type: V.HEXAGON, size: 70 } },
    { sound: { type: S.CHIME, freq: 1046.50, decay: 0.5 }, visual: { type: V.SQUARE_EXPAND, size: 60 } },
    // Row 4: Nature FX + switch
    { sound: { type: S.SWEEP, startFreq: 300, endFreq: 1500, decay: 1.0 }, visual: { type: V.ARC, size: 130 } },
    { sound: { type: S.NOISE, freq: 2000, decay: 0.3 }, visual: { type: V.BARS, count: 5 } },
    { sound: { type: S.SWEEP, startFreq: 1000, endFreq: 200, decay: 0.8 }, visual: { type: V.SPIRAL, size: 110 } },
    { sound: { type: S.NOISE, freq: 800, decay: 0.5 }, visual: { type: V.LINE_BURST, count: 5 } },
    { sound: { type: S.ZAP, startFreq: 500, endFreq: 1500, decay: 0.3 }, visual: { type: V.CROSS, size: 100 } },
    { sound: { type: S.CLICK, decay: 0.05 }, visual: { type: V.RING_PULSE, size: 60 } },
  ],
};

// ─── Theme 4: Sunset ────────────────────────
// Dreamy, warm, F# minor pentatonic
const SUNSET = {
  name: 'Sunset',
  background: '#1A1A2E',
  isDark: true,
  colors: ['#FF6F61', '#FFB347', '#FF85A1', '#C9B1FF', '#FFC0CB', '#E8A87C', '#D4A5A5', '#95E1D3'],
  blocks: [
    // Row 0: Soft percussion
    { sound: { type: S.KICK, freq: 50, decay: 0.55 }, visual: { type: V.EXPAND_CIRCLE, size: 170 } },
    { sound: { type: S.SNARE, freq: 160, decay: 0.22 }, visual: { type: V.PARTICLES, count: 10 } },
    { sound: { type: S.HIHAT, freq: 6000, decay: 0.1 }, visual: { type: V.DOTS, count: 7 } },
    { sound: { type: S.TOM, freq: 100, decay: 0.35 }, visual: { type: V.RING_PULSE, size: 120 } },
    { sound: { type: S.CLAP, freq: 900, decay: 0.18 }, visual: { type: V.LINE_BURST, count: 7 } },
    { sound: { type: S.TOM, freq: 80, decay: 0.4 }, visual: { type: V.HEXAGON, size: 110 } },
    // Row 1: Warm bass
    { sound: { type: S.BASS, freq: 92.50, decay: 0.5 }, visual: { type: V.SQUARE_EXPAND, size: 110 } },
    { sound: { type: S.BASS, freq: 110.00, decay: 0.45 }, visual: { type: V.DIAMOND, size: 120 } },
    { sound: { type: S.PLUCK, freq: 185.00, decay: 0.35 }, visual: { type: V.TRIANGLE_SPIN, size: 85 } },
    { sound: { type: S.PLUCK, freq: 220.00, decay: 0.3 }, visual: { type: V.ARC, size: 95 } },
    { sound: { type: S.BASS, freq: 123.47, decay: 0.5 }, visual: { type: V.BARS, count: 5 } },
    { sound: { type: S.PLUCK, freq: 246.94, decay: 0.3 }, visual: { type: V.CROSS, size: 85 } },
    // Row 2: Dreamy melodic
    { sound: { type: S.BELL, freq: 369.99, decay: 1.4 }, visual: { type: V.RIPPLES, count: 4 } },
    { sound: { type: S.BELL, freq: 440.00, decay: 1.2 }, visual: { type: V.SPIRAL, size: 100 } },
    { sound: { type: S.CHIME, freq: 493.88, decay: 0.9 }, visual: { type: V.EXPAND_CIRCLE, size: 110 } },
    { sound: { type: S.BELL, freq: 554.37, decay: 1.3 }, visual: { type: V.DOTS, count: 14 } },
    { sound: { type: S.CHIME, freq: 659.25, decay: 0.8 }, visual: { type: V.RING_PULSE, size: 100 } },
    { sound: { type: S.BELL, freq: 739.99, decay: 1.1 }, visual: { type: V.PARTICLES, count: 9 } },
    // Row 3: Ethereal
    { sound: { type: S.PAD, freq: 185.00, decay: 2.5, width: 4 }, visual: { type: V.EXPAND_CIRCLE, size: 200 } },
    { sound: { type: S.PAD, freq: 220.00, decay: 2.5, width: 4 }, visual: { type: V.RING_PULSE, size: 180 } },
    { sound: { type: S.CHIME, freq: 880.00, decay: 0.6 }, visual: { type: V.TRIANGLE_SPIN, size: 55 } },
    { sound: { type: S.CHIME, freq: 1108.73, decay: 0.5 }, visual: { type: V.ZIGZAG, size: 90 } },
    { sound: { type: S.BLEEP, freq: 1479.98, decay: 0.1 }, visual: { type: V.DIAMOND, size: 70 } },
    { sound: { type: S.BELL, freq: 1318.51, decay: 0.9 }, visual: { type: V.SQUARE_EXPAND, size: 80 } },
    // Row 4: Warm FX + switch
    { sound: { type: S.SWEEP, startFreq: 150, endFreq: 2500, decay: 0.9 }, visual: { type: V.SPIRAL, size: 140 } },
    { sound: { type: S.ZAP, startFreq: 2000, endFreq: 80, decay: 0.3 }, visual: { type: V.ARC, size: 130 } },
    { sound: { type: S.NOISE, freq: 3000, decay: 0.2 }, visual: { type: V.HEXAGON, size: 90 } },
    { sound: { type: S.SWEEP, startFreq: 2000, endFreq: 300, decay: 0.7 }, visual: { type: V.BARS, count: 6 } },
    { sound: { type: S.ZAP, startFreq: 300, endFreq: 3000, decay: 0.2 }, visual: { type: V.LINE_BURST, count: 9 } },
    { sound: { type: S.CLICK, decay: 0.05 }, visual: { type: V.RING_PULSE, size: 60 } },
  ],
};

// ─── Theme 5: Ocean ─────────────────────────
// Deep, flowing, Bb major
const OCEAN = {
  name: 'Ocean',
  background: '#0D1B2A',
  isDark: true,
  colors: ['#48CAE4', '#0077B6', '#90E0EF', '#ADE8F4', '#CAF0F8', '#023E8A', '#00B4D8', '#E0FBFC'],
  blocks: [
    // Row 0: Deep percussion
    { sound: { type: S.KICK, freq: 42, decay: 0.6 }, visual: { type: V.EXPAND_CIRCLE, size: 190 } },
    { sound: { type: S.SNARE, freq: 150, decay: 0.25 }, visual: { type: V.PARTICLES, count: 14 } },
    { sound: { type: S.HIHAT, freq: 5000, decay: 0.12 }, visual: { type: V.DOTS, count: 9 } },
    { sound: { type: S.TOM, freq: 90, decay: 0.4 }, visual: { type: V.RING_PULSE, size: 140 } },
    { sound: { type: S.CLICK, decay: 0.04 }, visual: { type: V.LINE_BURST, count: 5 } },
    { sound: { type: S.KICK, freq: 35, decay: 0.7 }, visual: { type: V.RIPPLES, count: 4 } },
    // Row 1: Deep bass
    { sound: { type: S.BASS, freq: 58.27, decay: 0.6 }, visual: { type: V.SQUARE_EXPAND, size: 130 } },
    { sound: { type: S.BASS, freq: 65.41, decay: 0.55 }, visual: { type: V.DIAMOND, size: 130 } },
    { sound: { type: S.PLUCK, freq: 116.54, decay: 0.4 }, visual: { type: V.TRIANGLE_SPIN, size: 90 } },
    { sound: { type: S.PLUCK, freq: 130.81, decay: 0.35 }, visual: { type: V.ARC, size: 100 } },
    { sound: { type: S.BASS, freq: 73.42, decay: 0.5 }, visual: { type: V.HEXAGON, size: 100 } },
    { sound: { type: S.PLUCK, freq: 146.83, decay: 0.3 }, visual: { type: V.BARS, count: 5 } },
    // Row 2: Flowing melodic
    { sound: { type: S.BELL, freq: 233.08, decay: 1.8 }, visual: { type: V.RIPPLES, count: 5 } },
    { sound: { type: S.BELL, freq: 261.63, decay: 1.5 }, visual: { type: V.SPIRAL, size: 110 } },
    { sound: { type: S.CHIME, freq: 293.66, decay: 1.0 }, visual: { type: V.EXPAND_CIRCLE, size: 120 } },
    { sound: { type: S.BELL, freq: 349.23, decay: 1.4 }, visual: { type: V.CROSS, size: 100 } },
    { sound: { type: S.CHIME, freq: 392.00, decay: 0.9 }, visual: { type: V.RING_PULSE, size: 130 } },
    { sound: { type: S.BELL, freq: 440.00, decay: 1.3 }, visual: { type: V.DOTS, count: 12 } },
    // Row 3: Shimmering
    { sound: { type: S.PAD, freq: 116.54, decay: 3.0, width: 3 }, visual: { type: V.EXPAND_CIRCLE, size: 220 } },
    { sound: { type: S.PAD, freq: 146.83, decay: 3.0, width: 3 }, visual: { type: V.RING_PULSE, size: 200 } },
    { sound: { type: S.CHIME, freq: 523.25, decay: 0.7 }, visual: { type: V.ZIGZAG, size: 100 } },
    { sound: { type: S.CHIME, freq: 587.33, decay: 0.6 }, visual: { type: V.TRIANGLE_SPIN, size: 60 } },
    { sound: { type: S.BELL, freq: 698.46, decay: 1.2 }, visual: { type: V.DIAMOND, size: 100 } },
    { sound: { type: S.CHIME, freq: 783.99, decay: 0.5 }, visual: { type: V.PARTICLES, count: 10 } },
    // Row 4: Ocean FX + switch
    { sound: { type: S.SWEEP, startFreq: 80, endFreq: 2000, decay: 1.2 }, visual: { type: V.SPIRAL, size: 150 } },
    { sound: { type: S.NOISE, freq: 1500, decay: 0.4 }, visual: { type: V.ARC, size: 140 } },
    { sound: { type: S.SWEEP, startFreq: 2000, endFreq: 100, decay: 1.0 }, visual: { type: V.SQUARE_EXPAND, size: 120 } },
    { sound: { type: S.NOISE, freq: 600, decay: 0.6 }, visual: { type: V.HEXAGON, size: 110 } },
    { sound: { type: S.ZAP, startFreq: 150, endFreq: 1200, decay: 0.4 }, visual: { type: V.BARS, count: 7 } },
    { sound: { type: S.CLICK, decay: 0.05 }, visual: { type: V.RING_PULSE, size: 60 } },
  ],
};

export const THEMES = [DAYLIGHT, NEON, FOREST, SUNSET, OCEAN];
export { COLS, ROWS, TOTAL_BLOCKS, SWITCH_BLOCK };

export function getBlockConfig(themeIndex, blockIndex) {
  const theme = THEMES[themeIndex];
  const block = theme.blocks[blockIndex];
  const color = theme.colors[blockIndex % theme.colors.length];
  return { ...block, color };
}
