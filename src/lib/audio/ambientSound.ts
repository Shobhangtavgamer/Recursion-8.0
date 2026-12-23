/**
 * Original Web Audio API atmospheric wind & multi-register modal drone engine.
 * - Strictly opt-in: initializes & unlocks synchronously inside user click gestures.
 * - Uses audible mid-range harmonic registers (146.83 Hz D3 – 587.33 Hz D5) + bandpass wind
 *   so toggling Sound On is unmistakably audible on laptop speakers.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;

  private init(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 18;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.18;
    compressor.connect(ctx.destination);

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(compressor);

    // 1. Filtered highland wind texture (audible 340-780 Hz band)
    const bufferSize = Math.floor(ctx.sampleRate * 3);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.994 * b0 + white * 0.038;
      b1 = 0.96 * b1 + white * 0.045;
      data[i] = (b0 + b1) * 1.45;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 460;
    windFilter.Q.value = 0.9;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.36;

    noiseSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    noiseSource.start();

    // 2. Audible multi-register modal drone (146.83 Hz D3, 220 Hz A3, 293.66 Hz D4, 329.63 Hz E4, 440 Hz A4)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 1120;
    padFilter.Q.value = 0.7;
    padFilter.connect(masterGain);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start();

    const voices: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 146.83, type: 'triangle', gain: 0.2, detune: -3 },
      { freq: 220.0, type: 'triangle', gain: 0.18, detune: 3 },
      { freq: 293.66, type: 'sine', gain: 0.16, detune: -2 },
      { freq: 329.63, type: 'sine', gain: 0.12, detune: 4 },
      { freq: 440.0, type: 'sine', gain: 0.1, detune: -4 },
    ];

    voices.forEach((voice) => {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;
      osc.detune.value = voice.detune;

      const oscGain = ctx.createGain();
      oscGain.gain.value = voice.gain;

      osc.connect(oscGain);
      oscGain.connect(padFilter);
      osc.start();
    });

    this.ctx = ctx;
    this.masterGain = masterGain;
    return ctx;
  }

  /**
   * Synchronously initializes & unlocks AudioContext inside a user click gesture
   * and plays a subtle crystalline activation chord (293.66 -> 440 -> 587.33 Hz).
   */
  public unlockFromGesture(targetVolume = 0.72): void {
    const ctx = this.init();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const clamped = Math.max(0.0001, Math.min(0.92, targetVolume));
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(clamped, now + 0.35);
    this.isPlaying = targetVolume > 0.001;

    // Tactile activation chord so enabling sound is immediately noticeable
    const chord = [293.66, 440.0, 587.33];
    chord.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(0.24, start + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);
      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  }

  public setTargetVolume(targetVolume: number): void {
    const ctx = this.init();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended' && targetVolume > 0) {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const clamped = Math.max(0.0001, Math.min(0.92, targetVolume));
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(clamped, now + 0.45);
    this.isPlaying = targetVolume > 0.001;
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    this.isPlaying = false;
  }

  public get active(): boolean {
    return this.isPlaying;
  }
}

export const ambientSound = new AmbientSoundEngine();
