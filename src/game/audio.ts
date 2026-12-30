// Procedural Dark Fantasy Web Audio synthesizer (works 100% offline in APK)
let ctx: AudioContext | null = null;
let enabled = true;

function getCtx(): AudioContext | null {
  if (!enabled) return null;
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function setSoundEnabled(val: boolean) {
  enabled = val;
}

export function unlockAudio() {
  getCtx();
}

function tone(
  freq: number,
  dur: number,
  type: OscillatorType = 'triangle',
  vol = 0.08,
  endFreq?: number,
  delay = 0
) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + dur + 0.03);
}

export const sfx = {
  click() {
    tone(520, 0.07, 'sine', 0.06, 740);
  },
  upgrade() {
    tone(440, 0.14, 'triangle', 0.09, 660, 0);
    tone(660, 0.18, 'triangle', 0.09, 880, 0.08);
    tone(880, 0.28, 'sine', 0.07, 1320, 0.16);
  },
  hit(crit = false) {
    if (crit) {
      tone(220, 0.16, 'sawtooth', 0.09, 75);
      tone(780, 0.12, 'triangle', 0.07, 360);
    } else {
      tone(180, 0.1, 'triangle', 0.06, 85);
    }
  },
  heal() {
    tone(523.25, 0.22, 'sine', 0.07, 659.25, 0);
    tone(659.25, 0.28, 'sine', 0.06, 1046.5, 0.09);
  },
  shield() {
    tone(320, 0.22, 'triangle', 0.08, 480, 0);
    tone(640, 0.25, 'sine', 0.05, 520, 0.04);
  },
  ultimate() {
    tone(196, 0.35, 'sawtooth', 0.08, 98, 0);
    tone(587.33, 0.25, 'triangle', 0.09, 880, 0.04);
    tone(880, 0.38, 'sine', 0.08, 1174.66, 0.1);
  },
  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => tone(n, 0.35, 'triangle', 0.09, n * 1.01, i * 0.11));
  },
  defeat() {
    tone(293.66, 0.32, 'sawtooth', 0.07, 246.94, 0);
    tone(220, 0.45, 'sawtooth', 0.07, 146.83, 0.18);
  },
};
