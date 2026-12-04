// Synthesized Fun Pop SFX using Web Audio API (zero external MP3 files)

const SFX_MUTE_KEY = 'kelas_kita_sfx_muted';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function isSfxMuted(): boolean {
  try {
    return sessionStorage.getItem(SFX_MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSfxMuted(muted: boolean): void {
  try {
    sessionStorage.setItem(SFX_MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function toggleSfxMuted(): boolean {
  const next = !isSfxMuted();
  setSfxMuted(next);
  return next;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.14
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/** Soft bubble pop sound for 3D button taps & scene transitions */
export function playPop(): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(380, now);
  osc.frequency.exponentialRampToValueAtTime(680, now + 0.075);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.11);
}

/** Cheerful rising arpeggio melody for correct answers & teacher answer reveal */
export function playSuccess(): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // C5, E5, G5, C6
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, now + idx * 0.085, 0.24, 'triangle', 0.14);
  });
}

/** Gentle, friendly soft tone when an answer needs another try (non-startling) */
export function playTryAgain(): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Soft warm descending interval: E4 -> D4
  playTone(ctx, 329.63, now, 0.16, 'sine', 0.1);
  playTone(ctx, 293.66, now + 0.14, 0.22, 'sine', 0.09);
}

/** Short celebratory fanfare for Completion / ResultPage */
export function playFanfare(): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const sequence: Array<{ freq: number; offset: number; dur: number; type: OscillatorType }> = [
    { freq: 523.25, offset: 0.0, dur: 0.14, type: 'triangle' }, // C5
    { freq: 659.25, offset: 0.11, dur: 0.14, type: 'triangle' }, // E5
    { freq: 783.99, offset: 0.22, dur: 0.14, type: 'triangle' }, // G5
    { freq: 1046.5, offset: 0.34, dur: 0.24, type: 'triangle' }, // C6
    { freq: 783.99, offset: 0.52, dur: 0.13, type: 'sine' }, // G5
    { freq: 1046.5, offset: 0.64, dur: 0.48, type: 'triangle' }, // C6 final
    { freq: 1318.5, offset: 0.64, dur: 0.48, type: 'sine' }, // E6 shimmer
  ];

  sequence.forEach((note) => {
    playTone(ctx, note.freq, now + note.offset, note.dur, note.type, 0.13);
  });
}
