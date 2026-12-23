/**
 * RECURSION 8.0: THE FIVE KINGDOMS — Pure Web Audio API Atmospheric & Interactive Sound Engine
 * - Strictly opt-in: initializes & unlocks AudioContext synchronously inside user click gestures.
 * - Multi-register modal pad (146.83 Hz D3, 220.00 Hz A3, 293.66 Hz D4, 329.63 Hz E4, 440.00 Hz A4)
 *   clearly audible on laptop speakers (never sub-bass-only) + filtered highland wind.
 * - Debounced procedural footsteps, unique 5-Kingdom entrance chords, E/UI cues, T sky-shift shimmer,
 *   and crystalline 3-note relic discovery chimes.
 */

const MODAL_PAD_VOICES = [
  { freq: 146.83, type: 'triangle', gain: 0.16, detune: -4 }, // D3
  { freq: 220.0, type: 'triangle', gain: 0.15, detune: 3 },   // A3
  { freq: 293.66, type: 'sine', gain: 0.14, detune: -2 },     // D4
  { freq: 329.63, type: 'sine', gain: 0.1, detune: 5 },       // E4
  { freq: 440.0, type: 'sine', gain: 0.09, detune: -3 },      // A4
];

const KINGDOM_CHORDS = [
  [293.66, 329.63, 440.0, 659.25],   // 01: Agentic AI (Dadd9 crystalline)
  [196.0, 293.66, 369.99, 493.88],   // 02: Smart Mumbai (Gmaj7 emerald coastal)
  [246.94, 293.66, 369.99, 587.33],  // 03: FinTech Citadel (Bm7 vault brass-pad)
  [174.61, 261.63, 329.63, 523.25],  // 04: HealthTech Sanctuary (Fmaj7 alpine)
  [220.0, 293.66, 329.63, 659.25],   // 05: Open Innovation (Asus4 arcane spire)
];

const SKY_SHIMMER_NOTES = {
  STARLIGHT: [329.63, 440.0, 659.25],
  DAYLIGHT: [293.66, 369.99, 587.33],
  CRIMSON_DUSK: [246.94, 329.63, 493.88],
};

export function createAudioEngine() {
  let ctx = null;
  let masterGain = null;
  let windFilter = null;
  let noiseBuffer = null;
  let enabled = false;

  let lastFootstepAt = 0;
  let lastUiCueAt = 0;
  let lastSkyCueAt = 0;
  let lastDiscoveryAt = 0;
  let lastKingdomChimeAt = 0;

  function ensureGraph() {
    if (typeof window === 'undefined') return null;
    if (ctx) return ctx;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.18;
    compressor.connect(ctx.destination);

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(compressor);

    // 1. Filtered Highland Wind Buffer (Pink-ish shaped noise in audible 280-950 Hz band)
    const length = Math.floor(ctx.sampleRate * 3.5);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      channel[i] = (b0 + b1 + b2 + white * 0.018) * 1.35;
    }

    const windSource = ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;

    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 440;
    windFilter.Q.value = 0.85;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.34;

    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    windSource.start();

    // 2. Multi-Register Medieval-Futuristic Modal Pad (146.8 Hz – 440 Hz)
    const padBus = ctx.createBiquadFilter();
    padBus.type = 'lowpass';
    padBus.frequency.value = 1150;
    padBus.Q.value = 0.7;
    padBus.connect(masterGain);

    // Subtle slow LFO breathing on the pad filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(padBus.frequency);
    lfo.start();

    MODAL_PAD_VOICES.forEach((voice) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;
      osc.detune.value = voice.detune;
      vGain.gain.value = voice.gain;
      osc.connect(vGain);
      vGain.connect(padBus);
      osc.start();
    });

    return ctx;
  }

  function playTone(freq, { delay = 0, duration = 0.55, gain = 0.075, type = 'triangle' } = {}) {
    if (!ctx || !masterGain || !enabled) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(env);
    env.connect(masterGain);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  }

  /**
   * Must be invoked synchronously inside a user click/tap handler!
   */
  function unlockAndEnable() {
    const audioCtx = ensureGraph();
    if (!audioCtx || !masterGain) return false;

    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }

    enabled = true;
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.72, now + 0.35);

    // Audible activation chord so user gets immediate tactile confirmation
    playTone(293.66, { delay: 0.01, duration: 0.65, gain: 0.2, type: 'triangle' });
    playTone(440.0, { delay: 0.07, duration: 0.72, gain: 0.18, type: 'sine' });
    playTone(587.33, { delay: 0.13, duration: 0.85, gain: 0.16, type: 'sine' });
    return true;
  }

  function disable() {
    enabled = false;
    if (!ctx || !masterGain) return false;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    return false;
  }

  function toggle() {
    if (enabled) {
      return disable();
    }
    return unlockAndEnable();
  }

  function playFootstep(isSprinting = false) {
    if (!enabled || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const minGap = isSprinting ? 0.27 : 0.41;
    if (now - lastFootstepAt < minGap) return;
    lastFootstepAt = now;

    // Grounded stone thud (155 Hz -> 72 Hz pitch drop)
    const osc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    const jitter = 0.94 + Math.random() * 0.12;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(152 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(68 * jitter, now + 0.09);

    const amp = isSprinting ? 0.075 : 0.052;
    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.linearRampToValueAtTime(amp, now + 0.01);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(thudGain);
    thudGain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.13);

    // Subtle stone grit transient
    if (noiseBuffer) {
      const grit = ctx.createBufferSource();
      const gritFilter = ctx.createBiquadFilter();
      const gritGain = ctx.createGain();
      grit.buffer = noiseBuffer;
      gritFilter.type = 'bandpass';
      gritFilter.frequency.value = 920 * jitter;
      gritFilter.Q.value = 1.6;

      gritGain.gain.setValueAtTime(0.0001, now);
      gritGain.gain.linearRampToValueAtTime(amp * 0.42, now + 0.008);
      gritGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

      grit.connect(gritFilter);
      gritFilter.connect(gritGain);
      gritGain.connect(masterGain);
      grit.start(now, Math.random() * 1.5, 0.09);
    }
  }

  function resolveChordIndex(kingdomKey) {
    if (typeof kingdomKey === 'number' && Number.isFinite(kingdomKey)) {
      return Math.max(0, Math.min(4, Math.floor(kingdomKey) - 1));
    }
    const raw = String(kingdomKey || '').toLowerCase();
    if (raw.includes('2') || raw.includes('mumbai') || raw.includes('green')) return 1;
    if (raw.includes('3') || raw.includes('fintech') || raw.includes('value') || raw.includes('citadel')) return 2;
    if (raw.includes('4') || raw.includes('health') || raw.includes('sanctuary') || raw.includes('life')) return 3;
    if (raw.includes('5') || raw.includes('open') || raw.includes('frontier') || raw.includes('idea')) return 4;
    return 0;
  }

  function playKingdomChime(kingdomKey) {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    if (now - lastKingdomChimeAt < 2.2) return;
    lastKingdomChimeAt = now;

    const chord = KINGDOM_CHORDS[resolveChordIndex(kingdomKey)] || KINGDOM_CHORDS[0];
    chord.forEach((freq, idx) => {
      playTone(freq, {
        delay: idx * 0.08,
        duration: 1.35,
        gain: 0.062 - idx * 0.008,
        type: idx === 0 ? 'triangle' : 'sine',
      });
    });
  }

  function playUiCue(kind = 'open') {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    if (now - lastUiCueAt < 0.09) return;
    lastUiCueAt = now;

    if (kind === 'close') {
      playTone(392.0, { delay: 0, duration: 0.18, gain: 0.055, type: 'sine' });
      playTone(293.66, { delay: 0.05, duration: 0.22, gain: 0.05, type: 'triangle' });
    } else if (kind === 'teleport') {
      playTone(220.0, { delay: 0, duration: 0.28, gain: 0.065, type: 'triangle' });
      playTone(329.63, { delay: 0.06, duration: 0.34, gain: 0.065, type: 'sine' });
      playTone(587.33, { delay: 0.12, duration: 0.48, gain: 0.06, type: 'sine' });
    } else {
      playTone(329.63, { delay: 0, duration: 0.18, gain: 0.055, type: 'triangle' });
      playTone(440.0, { delay: 0.055, duration: 0.26, gain: 0.06, type: 'sine' });
    }
  }

  function playSkyShift(preset = 'STARLIGHT') {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    if (now - lastSkyCueAt < 0.18) return;
    lastSkyCueAt = now;

    const notes = SKY_SHIMMER_NOTES[preset] || SKY_SHIMMER_NOTES.STARLIGHT;
    notes.forEach((freq, idx) => {
      playTone(freq, {
        delay: idx * 0.065,
        duration: 0.62,
        gain: 0.058,
        type: 'sine',
      });
    });
  }

  function playDiscoveryChime() {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    if (now - lastDiscoveryAt < 0.45) return;
    lastDiscoveryAt = now;

    // Crystalline 3-note discovery chime (A4 -> D5 -> A5)
    playTone(440.0, { delay: 0.0, duration: 0.65, gain: 0.085, type: 'triangle' });
    playTone(587.33, { delay: 0.11, duration: 0.78, gain: 0.085, type: 'sine' });
    playTone(880.0, { delay: 0.22, duration: 1.15, gain: 0.078, type: 'sine' });
  }

  function update(_dt, playerState) {
    if (!enabled || !ctx || !windFilter) return;
    const speed = Number.isFinite(playerState?.speed) ? playerState.speed : 0;
    const targetCutoff = Math.min(960, 420 + speed * 22);
    windFilter.frequency.setTargetAtTime(targetCutoff, ctx.currentTime, 0.15);

    if (playerState?.isMoving && playerState?.isGrounded) {
      playFootstep(Boolean(playerState.isSprinting));
    }
  }

  function dispose() {
    enabled = false;
    if (ctx) {
      void ctx.close().catch(() => {});
      ctx = null;
      masterGain = null;
      windFilter = null;
    }
  }

  return {
    unlockAndEnable,
    disable,
    toggle,
    isEnabled: () => enabled,
    playFootstep,
    playKingdomChime,
    playUiCue,
    playSkyShift,
    playDiscoveryChime,
    update,
    dispose,
  };
}
