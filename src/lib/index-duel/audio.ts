let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function context() {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: "interactive" });
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
  }
  return ctx;
}

export function unlockAudio() {
  const ac = context();
  if (ac.state === "suspended") void ac.resume();
}

export function resumeAudio() {
  if (ctx && ctx.state === "suspended") void ctx.resume();
}

type Cue = "tick" | "go" | "lock" | "good" | "bad" | "win";

export function playCue(kind: Cue) {
  try {
    const ac = context();
    if (ac.state !== "running" || !master) return;
    const now = ac.currentTime;
    if (kind === "tick") tone(ac, now, 640, 0.07, "sine", 0.05);
    else if (kind === "lock") tone(ac, now, 420, 0.06, "triangle", 0.04);
    else if (kind === "go") {
      tone(ac, now, 523, 0.1, "sine", 0.06);
      tone(ac, now + 0.09, 784, 0.14, "sine", 0.06);
    } else if (kind === "good") {
      tone(ac, now, 196, 0.12, "sine", 0.05);
      tone(ac, now + 0.02, 660, 0.1, "triangle", 0.05);
      tone(ac, now + 0.1, 880, 0.14, "sine", 0.05);
    } else if (kind === "bad") {
      tone(ac, now, 220, 0.16, "sawtooth", 0.03);
      tone(ac, now + 0.05, 140, 0.18, "sine", 0.04);
    } else if (kind === "win") {
      [523, 659, 784, 1046].forEach((f, i) => tone(ac, now + i * 0.09, f, 0.16, "triangle", 0.05));
    }
  } catch {
    /* autoplay or unsupported */
  }
}

function tone(
  ac: AudioContext,
  when: number,
  freq: number,
  dur: number,
  type: OscillatorType,
  volume: number,
) {
  if (!master) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(when);
  osc.stop(when + dur + 0.02);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
}
