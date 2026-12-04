// Bubu Voice Narration using browser Web Speech API (zero external audio files)
// Tuned for warm, natural, non-robotic delivery with smart neural voice selection.

import type { Subject } from '../types/lesson';

export type NarrationLang = 'id-ID' | 'en-US';

export interface SpeakOptions {
  lang?: NarrationLang;
  pitch?: number;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeSpeechToken = 0;
let pauseTimerId: number | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

// Preload voices asynchronously (Chrome & Safari populate getVoices() after voiceschanged)
if (isSpeechSupported()) {
  const loadVoices = () => {
    const list = window.speechSynthesis.getVoices();
    if (list.length > 0) {
      cachedVoices = list;
    }
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  const live = window.speechSynthesis.getVoices();
  if (live.length > 0) {
    cachedVoices = live;
  }
  return cachedVoices;
}

export function stopNarration(): void {
  activeSpeechToken += 1;
  if (pauseTimerId !== null) {
    window.clearTimeout(pauseTimerId);
    pauseTimerId = null;
  }
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancellation errors in restricted browsers
  }
}

export function getNarrationLangForSubject(subject: Subject): NarrationLang {
  return subject === 'Bahasa Inggris' ? 'en-US' : 'id-ID';
}

const ROBOTIC_VOICE_PATTERNS = [
  /espeak/i,
  /compact/i,
  /zarvox/i,
  /fred/i,
  /albert/i,
  /trinoids/i,
  /whisper/i,
  /bells/i,
  /boing/i,
];

function scoreVoice(voice: SpeechSynthesisVoice, lang: NarrationLang): number {
  const vLang = voice.lang.toLowerCase().replace('_', '-');
  const target = lang.toLowerCase();
  const prefix = target.slice(0, 2);

  if (!vLang.startsWith(prefix)) return -1000;

  let score = 0;

  // Exact locale match (e.g. id-id or en-us)
  if (vLang === target) score += 30;
  else score += 10;

  const name = voice.name;

  // Penalize legacy robotic voices
  if (ROBOTIC_VOICE_PATTERNS.some((re) => re.test(name))) {
    score -= 120;
  }

  // Strongly prefer modern Neural / Natural / Google / Microsoft Online / Apple Enhanced voices
  if (/natural|neural/i.test(name)) score += 95;
  if (/google/i.test(name)) score += 85;
  if (/online/i.test(name)) score += 70;
  if (/enhanced|premium|siri/i.test(name)) score += 65;

  // Specific friendly Indonesian & English voices
  if (lang === 'id-ID') {
    if (/gadis/i.test(name)) score += 90; // Microsoft Gadis Online (Natural)
    if (/google bahasa indonesia/i.test(name)) score += 95;
    if (/damayanti/i.test(name) && /enhanced|premium/i.test(name)) score += 60;
    else if (/damayanti/i.test(name)) score += 15;
  } else {
    if (/aria|jenny|ava|emma|samantha|google us english/i.test(name)) score += 80;
  }

  // Prefer remote/cloud neural voices over low-quality local fallback when available
  if (!voice.localService) score += 20;

  return score;
}

function pickBestVoice(lang: NarrationLang): SpeechSynthesisVoice | null {
  const voices = getAvailableVoices();
  if (!voices.length) return null;

  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    const s = scoreVoice(voice, lang);
    if (s > bestScore) {
      bestScore = s;
      best = voice;
    }
  }

  return bestScore > -500 ? best : null;
}

/**
 * Cleans emojis & converts math symbols into natural spoken words so TTS sounds warm & fluent.
 */
function prepareTextForSpeech(raw: string, lang: NarrationLang): string {
  let text = raw
    // Remove emojis & pictographs
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
    // Convert dashes/bullets into gentle commas/pauses
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*→\s*/g, lang === 'en-US' ? ' becomes ' : ' menjadi ')
    .replace(/\s*·\s*/g, ', ');

  if (lang === 'id-ID') {
    text = text
      .replace(/²/g, ' kuadrat')
      .replace(/³/g, ' pangkat tiga')
      .replace(/°/g, ' derajat')
      .replace(/×/g, ' kali ')
      .replace(/÷/g, ' dibagi ')
      .replace(/≠/g, ' tidak sama dengan ')
      .replace(/≤/g, ' kurang dari atau sama dengan ')
      .replace(/≥/g, ' lebih dari atau sama dengan ')
      .replace(/=/g, ' sama dengan ')
      .replace(/√/g, 'akar ');
  } else {
    text = text
      .replace(/²/g, ' squared')
      .replace(/³/g, ' cubed')
      .replace(/°/g, ' degrees')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/=/g, ' equals ');
  }

  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Splits long text into natural sentence chunks for gentler breath pauses & reliable Chrome playback.
 */
function splitIntoSentences(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

/**
 * Speaks text as Bubu with natural, warm intonation (avoiding metallic high-pitch distortion).
 */
export function speakAsKiki(text: string, options: SpeakOptions = {}): void {
  if (!isSpeechSupported() || !text.trim()) {
    options.onEnd?.();
    return;
  }

  stopNarration();
  const token = activeSpeechToken;

  const lang: NarrationLang = options.lang ?? 'id-ID';
  const cleaned = prepareTextForSpeech(text, lang);
  if (!cleaned) {
    options.onEnd?.();
    return;
  }

  const sentences = splitIntoSentences(cleaned);
  const preferredVoice = pickBestVoice(lang);
  const isNeuralVoice = Boolean(
    preferredVoice && /natural|neural|google|online|enhanced|premium|siri/i.test(preferredVoice.name)
  );

  // Keep pitch close to 1.0 so the voice stays warm & human instead of robotic/metallic
  const pitch = options.pitch ?? (isNeuralVoice ? 1.04 : 1.02);
  const rate = options.rate ?? (isNeuralVoice ? 0.98 : 0.96);

  let started = false;

  const speakChunk = (index: number) => {
    if (token !== activeSpeechToken) return;
    if (index >= sentences.length) {
      options.onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(sentences[index]);
    utterance.lang = preferredVoice?.lang ?? lang;
    utterance.pitch = pitch;
    utterance.rate = rate;
    utterance.volume = 1;

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      if (token !== activeSpeechToken) return;
      if (!started) {
        started = true;
        options.onStart?.();
      }
    };

    utterance.onend = () => {
      if (token !== activeSpeechToken) return;
      if (index + 1 < sentences.length) {
        // Gentle natural breath pause between sentences
        pauseTimerId = window.setTimeout(() => {
          speakChunk(index + 1);
        }, 160);
      } else {
        options.onEnd?.();
      }
    };

    utterance.onerror = () => {
      if (token !== activeSpeechToken) return;
      options.onEnd?.();
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      options.onEnd?.();
    }
  };

  speakChunk(0);
}
