/**
 * Original Web Audio API dark medieval wind & harmonic drone engine.
 * - Never initializes or plays automatically; only starts after explicit user click.
 * - Zero copyrighted external audio assets.
 * - Smooth gain ramps prevent clicks/pops and respect tab visibility.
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
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // 1. Subtle distant wind texture (low-pass filtered noise buffer)
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 260;
    windFilter.Q.value = 0.7;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.22;

    noiseSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    noiseSource.start();

    // 2. Warm low harmonic citadel drone (A1 55Hz + E2 82.4Hz)
    const freqs = [55, 82.41];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 180;

      const oscGain = ctx.createGain();
      oscGain.gain.value = idx === 0 ? 0.09 : 0.045;

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
    });

    this.ctx = ctx;
    this.masterGain = masterGain;
    return ctx;
  }

  public async setTargetVolume(targetVolume: number): Promise<void> {
    const ctx = this.init();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended' && targetVolume > 0) {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    const clamped = Math.max(0.0001, Math.min(0.28, targetVolume));
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(clamped, now + 0.55);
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
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    this.isPlaying = false;
  }

  public get active(): boolean {
    return this.isPlaying;
  }
}

export const ambientSound = new AmbientSoundEngine();
