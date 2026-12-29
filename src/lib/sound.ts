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
  return audioCtx;
}

export function unlockAudio() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

export function playTone(
  type: "hover" | "click" | "open" | "success" | "konami",
  enabled: boolean
) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const emit = () => {
    const now = ctx.currentTime + 0.005;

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
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    };

    switch (type) {
      case "hover":
        scheduleBeep(660, now, 0.055, 0.055, "sine");
        break;
      case "click":
        scheduleBeep(360, now, 0.075, 0.11, "triangle");
        scheduleBeep(540, now + 0.015, 0.05, 0.05, "sine");
        break;
      case "open":
        scheduleBeep(440, now, 0.1, 0.09, "sine");
        scheduleBeep(659.25, now + 0.055, 0.14, 0.08, "sine");
        break;
      case "success":
        scheduleBeep(523.25, now, 0.15, 0.11, "sine");
        scheduleBeep(659.25, now + 0.075, 0.18, 0.1, "sine");
        scheduleBeep(783.99, now + 0.15, 0.3, 0.09, "sine");
        break;
      case "konami":
        [392, 493.88, 587.33, 783.99, 987.77].forEach((freq, i) => {
          scheduleBeep(freq, now + i * 0.065, 0.28, 0.11, "triangle");
        });
        break;
    }
  };

  if (ctx.state === "suspended") {
    ctx
      .resume()
      .then(emit)
      .catch(() => {});
  } else {
    emit();
  }
}
