"use client";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  type: "hover" | "click" | "open" | "success" | "konami",
  enabled: boolean
) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const scheduleBeep = (
    freq: number,
    start: number,
    duration: number,
    gainPeak: number,
    wave: OscillatorType = "sine"
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  switch (type) {
    case "hover":
      scheduleBeep(620, now, 0.045, 0.014, "sine");
      break;
    case "click":
      scheduleBeep(320, now, 0.06, 0.03, "triangle");
      break;
    case "open":
      scheduleBeep(440, now, 0.08, 0.022, "sine");
      scheduleBeep(660, now + 0.05, 0.12, 0.018, "sine");
      break;
    case "success":
      scheduleBeep(523.25, now, 0.14, 0.028, "sine");
      scheduleBeep(659.25, now + 0.07, 0.16, 0.024, "sine");
      scheduleBeep(783.99, now + 0.14, 0.28, 0.022, "sine");
      break;
    case "konami":
      [392, 493.88, 587.33, 783.99, 987.77].forEach((freq, i) => {
        scheduleBeep(freq, now + i * 0.065, 0.26, 0.026, "triangle");
      });
      break;
  }
}
