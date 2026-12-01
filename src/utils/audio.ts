/**
 * Web Audio API synthesizer for comic sound effects and background tune.
 * Plays the electronic synthesizer melody of "Bye Bye (Altare Remix)".
 */

class SoundController {
  private ctx: AudioContext | null = null;
  private isBgmPlaying: boolean = false;
  private bgmTimer: number | null = null;
  private isMuted: boolean = false;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Web shooter "THWIP" sound effect
  public playThwip(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      // Noise-like sweep
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.12);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.14);
    } catch {
      // AudioContext could be restricted before user gesture
    }
  }

  // Comic punch / pop click
  public playComicPop(): void {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {}
  }

  // Toggle "Bye Bye (Altare Remix)" synthesizer melody loop
  public toggleBgm(onStateChange?: (playing: boolean) => void): boolean {
    const ctx = this.getContext();
    if (!ctx) return false;

    if (this.isBgmPlaying) {
      this.stopBgm();
      onStateChange?.(false);
      return false;
    } else {
      this.startBgm();
      onStateChange?.(true);
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isBgmPlaying;
  }

  public getTrackName(): string {
    return "Bye Bye (Altare Remix)";
  }

  private startBgm(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.isBgmPlaying = true;

    // "Bye Bye" Altare Remix electronic motif & synth lead pattern
    // Energetic synthwave / electronic progression in D minor / F / C / Bb
    const melody = [
      // Phrase 1: "Bye Bye" hook
      { note: 440.00, dur: 0.22, bass: 146.83 }, // A4, D3 bass
      { note: 440.00, dur: 0.22, bass: 146.83 }, // A4
      { note: 523.25, dur: 0.26, bass: 146.83 }, // C5
      { note: 440.00, dur: 0.22, bass: 146.83 }, // A4
      { note: 392.00, dur: 0.26, bass: 146.83 }, // G4
      { note: 349.23, dur: 0.35, bass: 146.83 }, // F4
      // Phrase 2: Driving Altare electronic synth response
      { note: 392.00, dur: 0.22, bass: 174.61 }, // G4, F3 bass
      { note: 440.00, dur: 0.22, bass: 174.61 }, // A4
      { note: 392.00, dur: 0.26, bass: 174.61 }, // G4
      { note: 349.23, dur: 0.22, bass: 174.61 }, // F4
      { note: 329.63, dur: 0.26, bass: 130.81 }, // E4, C3 bass
      { note: 293.66, dur: 0.38, bass: 116.54 }, // D4, Bb2 bass
      // Phrase 3: Rising arpeggio
      { note: 293.66, dur: 0.20, bass: 146.83 }, // D4
      { note: 349.23, dur: 0.20, bass: 146.83 }, // F4
      { note: 440.00, dur: 0.22, bass: 146.83 }, // A4
      { note: 523.25, dur: 0.24, bass: 146.83 }, // C5
      { note: 587.33, dur: 0.32, bass: 146.83 }, // D5
      { note: 523.25, dur: 0.26, bass: 174.61 }, // C5
      { note: 440.00, dur: 0.45, bass: 146.83 }, // A4
    ];

    let step = 0;
    const playNext = () => {
      if (!this.isBgmPlaying) return;
      const current = melody[step % melody.length];
      const now = ctx.currentTime;

      // 1. Lead electronic synthesizer (Sawtooth + lowpass filter for Altare EDM sound)
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(current.note, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.Q.setValueAtTime(4, now);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + current.dur * 0.95);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + current.dur);

      // 2. Punchy synth bassline
      if (current.bass) {
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(current.bass, now);

        bassGain.gain.setValueAtTime(0.12, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + current.dur * 0.9);

        bassOsc.connect(bassGain);
        bassGain.connect(ctx.destination);

        bassOsc.start(now);
        bassOsc.stop(now + current.dur);
      }

      step++;
      this.bgmTimer = window.setTimeout(playNext, current.dur * 1000);
    };

    playNext();
  }

  public stopBgm(): void {
    this.isBgmPlaying = false;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const soundFx = new SoundController();
