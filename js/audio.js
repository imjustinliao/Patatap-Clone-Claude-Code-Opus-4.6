// ─────────────────────────────────────────────
// Web Audio API Synthesis Engine
// Zero-dependency, zero-latency sound synthesis
// ─────────────────────────────────────────────

export default class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
  }

  init() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();

    // Compressor prevents clipping when multiple sounds overlap
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -18;
    this.compressor.knee.value = 12;
    this.compressor.ratio.value = 8;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.15;

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.75;

    this.compressor.connect(this.master);
    this.master.connect(this.ctx.destination);
  }

  ensureContext() {
    if (!this.ctx) this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  play(config) {
    this.ensureContext();
    const method = this['_' + config.type];
    if (method) method.call(this, config);
  }

  // ─── Utility ────────────────────────────────

  _createNoiseBuffer(duration) {
    const length = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // ─── Synthesis Methods ──────────────────────

  _kick({ freq = 55, decay = 0.5 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 6, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    // Sub-harmonic layer for weight
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq * 2, now);
    sub.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.08);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.6, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.8);

    osc.connect(gain);
    sub.connect(subGain);
    gain.connect(this.compressor);
    subGain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay);
    sub.start(now);
    sub.stop(now + decay);
  }

  _snare({ freq = 200, decay = 0.2 }) {
    const now = this.ctx.currentTime;

    // Noise body
    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(decay);

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.value = freq * 2;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.55, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.compressor);

    // Tonal snap
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(0.35, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.4);

    osc.connect(oscGain);
    oscGain.connect(this.compressor);

    noise.start(now);
    osc.start(now);
    osc.stop(now + decay);
  }

  _hihat({ freq = 7000, decay = 0.08 }) {
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(decay);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = freq;
    filter.Q.value = 1.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    noise.start(now);
  }

  _clap({ freq = 1200, decay = 0.15 }) {
    const now = this.ctx.currentTime;

    // Multiple short noise bursts for "clap" texture
    for (let i = 0; i < 3; i++) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this._createNoiseBuffer(decay);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = 2;

      const gain = this.ctx.createGain();
      const offset = i * 0.012;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(0.4, now + offset + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + decay);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);

      noise.start(now + offset);
    }
  }

  _tom({ freq = 120, decay = 0.3 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.8, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.05);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay);
  }

  _pluck({ freq = 440, decay = 0.3 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;

    // Filter envelope for plucky character
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 8, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.5, now + decay * 0.5);
    filter.Q.value = 2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  _bell({ freq = 523, decay = 1.2 }) {
    const now = this.ctx.currentTime;

    // Fundamental + inharmonic partials for bell timbre
    const ratios = [1, 2.0, 3.0, 4.2, 5.4];
    const amps = [0.35, 0.2, 0.12, 0.08, 0.05];

    ratios.forEach((ratio, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(amps[i], now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + decay / (1 + i * 0.3));

      osc.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + decay);
    });
  }

  _pad({ freq = 261, decay = 1.5, width = 3 }) {
    const now = this.ctx.currentTime;
    const attack = 0.15;

    // Detuned oscillator pair for width
    for (let i = 0; i < 2; i++) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq + (i === 0 ? -width : width);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + attack);
      gain.gain.setValueAtTime(0.2, now + decay * 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = freq * 3;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);

      osc.start(now);
      osc.stop(now + decay + 0.01);
    }
  }

  _bleep({ freq = 1000, decay = 0.15 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.value = freq;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = freq * 3;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  _zap({ startFreq = 3000, endFreq = 100, decay = 0.2 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), now + decay);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = Math.max(startFreq, endFreq) * 1.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  _noise({ freq = 4000, decay = 0.15 }) {
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(decay);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = 3;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    noise.start(now);
  }

  _bass({ freq = 110, decay = 0.4 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;

    // Subtle saturation via waveshaper
    const shaper = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 128) - 1;
      curve[i] = Math.tanh(x * 1.5);
    }
    shaper.curve = curve;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 5, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 2, now + decay * 0.5);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(shaper);
    shaper.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  _chime({ freq = 800, decay = 0.8 }) {
    const now = this.ctx.currentTime;

    // Clean sine with gentle attack
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;

    // Second harmonic
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = freq * 2.01; // Slightly detuned

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    const gain2 = this.ctx.createGain();
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.1, now + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.6);

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(this.compressor);
    gain2.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
    osc2.start(now);
    osc2.stop(now + decay + 0.01);
  }

  _click({ decay = 0.05 }) {
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + decay);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    osc.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + decay + 0.01);
  }

  _sweep({ startFreq = 200, endFreq = 3000, decay = 0.6 }) {
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(decay);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), now + decay * 0.8);
    filter.Q.value = 5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.setValueAtTime(0.3, now + decay * 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    noise.start(now);
  }
}
