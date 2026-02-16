// ─────────────────────────────────────────────
// Canvas 2D Visual Effects Engine
// 15 unique animation types, eased timing, retina-aware
// ─────────────────────────────────────────────

// ─── Easing Functions ─────────────────────────

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

// ─── Animation Classes ────────────────────────

class ExpandCircle {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.maxRadius = params.size || 140;
    this.duration = 700;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const radius = this.maxRadius * easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.7;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(radius, 0.1), 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

class RingPulse {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.maxRadius = params.size || 120;
    this.duration = 650;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const radius = this.maxRadius * easeOutCubic(t);
    const lineWidth = Math.max(3 * (1 - t), 0.5);
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(radius, 0.1), 0, Math.PI * 2);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  }
}

class LineBurst {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.count = params.count || 8;
    this.length = params.size || 100;
    this.duration = 550;
    this.elapsed = 0;
    this.done = false;
    this.angleOffset = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const progress = easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);
    const innerR = this.length * 0.2 * progress;
    const outerR = this.length * progress;

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5 * (1 - t * 0.5);
    ctx.lineCap = 'round';

    for (let i = 0; i < this.count; i++) {
      const angle = this.angleOffset + (i / this.count) * Math.PI * 2;
      const x1 = this.x + Math.cos(angle) * innerR;
      const y1 = this.y + Math.sin(angle) * innerR;
      const x2 = this.x + Math.cos(angle) * outerR;
      const y2 = this.y + Math.sin(angle) * outerR;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

class TriangleSpin {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 70;
    this.duration = 700;
    this.elapsed = 0;
    this.done = false;
    this.startAngle = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const scale = easeOutCubic(t);
    const rotation = this.startAngle + t * Math.PI * 1.5;
    const alpha = 1 - easeOutQuart(t);
    const r = this.size * scale;

    ctx.save();
    ctx.globalAlpha = alpha * 0.75;
    ctx.translate(this.x, this.y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2 - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }
}

class SquareExpand {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 100;
    this.duration = 600;
    this.elapsed = 0;
    this.done = false;
    this.rotation = Math.random() * 0.3;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const scale = easeOutCubic(t);
    const s = this.size * scale;
    const alpha = 1 - easeOutQuart(t);
    const rotation = this.rotation + t * 0.5;

    ctx.save();
    ctx.globalAlpha = alpha * 0.65;
    ctx.translate(this.x, this.y);
    ctx.rotate(rotation);
    ctx.fillStyle = this.color;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }
}

class Particles {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.count = params.count || 10;
    this.duration = 750;
    this.elapsed = 0;
    this.done = false;

    this.particles = [];
    for (let i = 0; i < this.count; i++) {
      const angle = (i / this.count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 80 + Math.random() * 120;
      const size = 2 + Math.random() * 3;
      this.particles.push({ angle, speed, size });
    }
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const progress = easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = this.color;

    for (const p of this.particles) {
      const dist = p.speed * progress;
      const px = this.x + Math.cos(p.angle) * dist;
      const py = this.y + Math.sin(p.angle) * dist;
      const size = p.size * (1 - t * 0.5);

      ctx.beginPath();
      ctx.arc(px, py, Math.max(size, 0.1), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

class Ripples {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.count = params.count || 3;
    this.maxRadius = params.size || 120;
    this.duration = 900;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);

    ctx.save();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;

    for (let i = 0; i < this.count; i++) {
      const delay = i * 0.15;
      const localT = Math.max(0, Math.min((t - delay) / (1 - delay), 1));
      if (localT <= 0) continue;

      const radius = this.maxRadius * easeOutCubic(localT);
      const alpha = (1 - easeOutQuart(localT)) * 0.7;

      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(radius, 0.1), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

class Cross {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 100;
    this.duration = 550;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const len = this.size * easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);
    const thickness = 3 * (1 - t * 0.5);

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(this.x - len, this.y);
    ctx.lineTo(this.x + len, this.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(this.x, this.y - len);
    ctx.lineTo(this.x, this.y + len);
    ctx.stroke();

    ctx.restore();
  }
}

class Diamond {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 100;
    this.duration = 650;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const scale = easeOutCubic(t);
    const s = this.size * scale;
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.7;
    ctx.translate(this.x, this.y);
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.6, 0);
    ctx.lineTo(0, s);
    ctx.lineTo(-s * 0.6, 0);
    ctx.closePath();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }
}

class Dots {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.count = params.count || 8;
    this.radius = params.size || 60;
    this.duration = 600;
    this.elapsed = 0;
    this.done = false;
    this.offset = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const spread = this.radius * easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);
    const dotSize = 3.5 * (1 - t * 0.4);

    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = this.color;

    for (let i = 0; i < this.count; i++) {
      const angle = this.offset + (i / this.count) * Math.PI * 2;
      const px = this.x + Math.cos(angle) * spread;
      const py = this.y + Math.sin(angle) * spread;

      ctx.beginPath();
      ctx.arc(px, py, Math.max(dotSize, 0.1), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

class Arc {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = params.size || 100;
    this.duration = 700;
    this.elapsed = 0;
    this.done = false;
    this.startAngle = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const sweep = Math.PI * 1.5 * easeOutCubic(t);
    const r = this.radius * easeOutCubic(Math.min(t * 2, 1));
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(r, 0.1), this.startAngle, this.startAngle + sweep);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 4 * (1 - t * 0.6);
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }
}

class Zigzag {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 100;
    this.duration = 600;
    this.elapsed = 0;
    this.done = false;
    this.angle = Math.random() * Math.PI * 2;
    this.segments = 6;
    this.amplitude = 15 + Math.random() * 10;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const progress = easeOutCubic(t);
    const alpha = 1 - easeOutQuart(t);
    const len = this.size * progress;

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);

    for (let i = 1; i <= this.segments; i++) {
      const px = -len / 2 + (i / this.segments) * len;
      const py = (i % 2 === 0 ? -1 : 1) * this.amplitude;
      ctx.lineTo(px, py);
    }

    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5 * (1 - t * 0.4);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }
}

class Hexagon {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 80;
    this.duration = 700;
    this.elapsed = 0;
    this.done = false;
    this.startRotation = Math.random() * Math.PI;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const scale = easeOutCubic(t);
    const r = this.size * scale;
    const rotation = this.startRotation + t * Math.PI * 0.8;
    const alpha = 1 - easeOutQuart(t);

    ctx.save();
    ctx.globalAlpha = alpha * 0.75;
    ctx.translate(this.x, this.y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }
}

class Spiral {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = params.size || 100;
    this.duration = 800;
    this.elapsed = 0;
    this.done = false;
    this.direction = Math.random() > 0.5 ? 1 : -1;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const alpha = 1 - easeOutQuart(t);
    const maxAngle = Math.PI * 4 * easeOutCubic(t);
    const totalDots = 20;

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.fillStyle = this.color;

    for (let i = 0; i < totalDots; i++) {
      const dotT = i / totalDots;
      const angle = maxAngle * dotT * this.direction;
      const dist = this.size * dotT * easeOutCubic(t);
      const px = this.x + Math.cos(angle) * dist;
      const py = this.y + Math.sin(angle) * dist;
      const dotSize = 2.5 * (1 - dotT * 0.5) * (1 - t * 0.3);

      ctx.beginPath();
      ctx.arc(px, py, Math.max(dotSize, 0.1), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

class Bars {
  constructor(x, y, color, params) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.count = params.count || 5;
    this.duration = 600;
    this.elapsed = 0;
    this.done = false;
    this.barWidth = 3;
    this.spacing = 8;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const alpha = 1 - easeOutQuart(t);
    const totalWidth = (this.count - 1) * this.spacing;

    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.fillStyle = this.color;

    for (let i = 0; i < this.count; i++) {
      const delay = i * 0.06;
      const localT = Math.max(0, Math.min((t - delay) / (1 - delay), 1));
      const height = 60 * easeOutCubic(localT) * (1 - localT * 0.3);

      const px = this.x - totalWidth / 2 + i * this.spacing;

      ctx.fillRect(
        px - this.barWidth / 2,
        this.y - height / 2,
        this.barWidth,
        height
      );
    }
    ctx.restore();
  }
}

// ─── Block Flash Effect ───────────────────────

class BlockFlash {
  constructor(x, y, w, h, color) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.color = color;
    this.duration = 300;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const alpha = (1 - easeOutQuart(t)) * 0.12;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.restore();
  }
}

// ─── Theme Transition Effect ──────────────────

class ThemeTransition {
  constructor(width, height, color) {
    this.width = width;
    this.height = height;
    this.color = color;
    this.duration = 600;
    this.elapsed = 0;
    this.done = false;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) this.done = true;
  }

  draw(ctx) {
    const t = Math.min(this.elapsed / this.duration, 1);
    const alpha = Math.sin(t * Math.PI) * 0.15;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.restore();
  }
}

// ─── Effect Registry ──────────────────────────

const EFFECT_MAP = {
  expandCircle: ExpandCircle,
  ringPulse: RingPulse,
  lineBurst: LineBurst,
  triangleSpin: TriangleSpin,
  squareExpand: SquareExpand,
  particles: Particles,
  ripples: Ripples,
  cross: Cross,
  diamond: Diamond,
  dots: Dots,
  arc: Arc,
  zigzag: Zigzag,
  hexagon: Hexagon,
  spiral: Spiral,
  bars: Bars,
};

// ─── Visual Engine ────────────────────────────

const MAX_ANIMATIONS = 60;

export default class VisualEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.animations = [];
    this.backgroundColor = '#F5F0EB';
    this.targetBackground = '#F5F0EB';
    this.bgTransition = 0;
    this.bgTransitionDuration = 600;
    this.bgFrom = '#F5F0EB';
    this.dpr = window.devicePixelRatio || 1;

    this.resize();
  }

  resize() {
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * this.dpr;
    this.canvas.height = window.innerHeight * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setBackground(color) {
    if (color === this.targetBackground) return;
    this.bgFrom = this.backgroundColor;
    this.targetBackground = color;
    this.bgTransition = 0;
  }

  trigger(type, x, y, color, params = {}) {
    const EffectClass = EFFECT_MAP[type];
    if (!EffectClass) return;

    // Cap active animations
    if (this.animations.length >= MAX_ANIMATIONS) {
      this.animations.splice(0, this.animations.length - MAX_ANIMATIONS + 5);
    }

    this.animations.push(new EffectClass(x, y, color, params));
  }

  triggerBlockFlash(x, y, w, h, color) {
    this.animations.push(new BlockFlash(x, y, w, h, color));
  }

  triggerThemeTransition(color) {
    this.animations.push(
      new ThemeTransition(window.innerWidth, window.innerHeight, color)
    );
  }

  update(dt) {
    // Update background transition
    if (this.backgroundColor !== this.targetBackground) {
      this.bgTransition += dt;
      const t = Math.min(this.bgTransition / this.bgTransitionDuration, 1);
      this.backgroundColor = lerpColor(this.bgFrom, this.targetBackground, easeInOutSine(t));
      if (t >= 1) this.backgroundColor = this.targetBackground;
    }

    // Update animations
    for (const anim of this.animations) {
      anim.update(dt);
    }
    this.animations = this.animations.filter(a => !a.done);
  }

  draw() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Clear with background
    this.ctx.fillStyle = this.backgroundColor;
    this.ctx.fillRect(0, 0, w, h);

    // Draw all animations
    for (const anim of this.animations) {
      anim.draw(this.ctx);
    }
  }
}

// ─── Color Utilities ──────────────────────────

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b]
    .map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'))
    .join('');
}

function lerpColor(from, to, t) {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  return rgbToHex(
    a.r + (b.r - a.r) * t,
    a.g + (b.g - a.g) * t,
    a.b + (b.b - a.b) * t
  );
}
