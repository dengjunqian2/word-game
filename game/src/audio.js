// Every sound is synthesised with the Web Audio API: no audio files.
// Audio starts only after the player's first key press or click.
export function makeAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, when = 0, slideTo = 0) {
    if (muted) return;
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + when;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo > 0) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    unlock() { ensure(); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
    click() { tone(660, 0.06, 'triangle', 0.12); },
    tile() { tone(520, 0.05, 'square', 0.07); },
    back() { tone(330, 0.05, 'triangle', 0.08); },
    // Forge chime: a rising arpeggio, higher for longer words.
    forge(len) {
      const base = 440 + Math.min(len, 8) * 30;
      tone(base, 0.12, 'sine', 0.2);
      tone(base * 1.25, 0.12, 'sine', 0.18, 0.07);
      tone(base * 1.5, 0.2, 'sine', 0.2, 0.14);
    },
    // Error buzz: a low dull thud.
    error() { tone(140, 0.18, 'sawtooth', 0.14, 0, 90); },
    // Molten fanfare: a bright rising run.
    molten() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'triangle', 0.18, i * 0.08));
    },
    // Level complete: a warm four-note fanfare.
    win() {
      [392, 523, 659, 784].forEach((f, i) => tone(f, 0.22, 'sine', 0.2, i * 0.11));
    },
    // Round over: a short falling pair.
    over() { tone(392, 0.2, 'sine', 0.16); tone(262, 0.35, 'sine', 0.16, 0.16); },
    // Tick under 10 seconds.
    tick() { tone(880, 0.05, 'square', 0.06); },
    // Theme word: a bright two-note ping.
    theme() { tone(988, 0.1, 'sine', 0.16); tone(1319, 0.16, 'sine', 0.16, 0.08); },
  };
}
