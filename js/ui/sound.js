const tones = { finish: [660, 0.48], jump: [240, 0.06], coin: [830, 0.11], checkpoint: [460, 0.12], open: [550, 0.08] };
export class Sound {
  constructor() {
    this.enabled = true;
  }
  unlock() {
    if (!this.enabled) return;
    try {
      this.context ??= new AudioContext();
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    } catch {
      /* Audio is optional when unavailable on the device. */
    }
  }
  play(name) {
    if (!this.enabled || this.context?.state !== 'running') return;
    const [pitch, duration] = tones[name],
      ctx = this.context;
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = pitch;
    const now = ctx.currentTime;
    if (name === 'finish') {
      [1, 1.25, 1.5, 2].forEach((ratio, i) => {
        oscillator.frequency.setValueAtTime(pitch * ratio, now + i * 0.085);
      });
    } else if (name === 'coin') {
      oscillator.frequency.setValueAtTime(pitch * 1.5, now + duration * 0.44);
    } else oscillator.frequency.exponentialRampToValueAtTime(pitch * 1.35, now + duration);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.onended = () => {
      gain.disconnect();
      oscillator.disconnect();
    };
    oscillator.start(now);
    oscillator.stop(now + duration);
  }
}
