// Audio utilities for SakuraGo:
// 1. Custom real recorded/uploaded voice clips of Sensei Indah (IndexedDB priority #1)
// 2. Studio-quality bundled neural female MP3 clips (id-ID-GadisNeural & ja-JP-NanamiNeural, 100% offline!)
// 3. Strict female-only Web Speech API fallback (blocks male voices like Andika/Ardi/Ichiro/Keita!)
// 4. Web Audio Japanese pentatonic & school chime SFX

import { getCustomSenseiVoice, SenseiVoiceSlot } from './customSenseiVoice';
import { JP_AUDIO_MAP } from '../data/jpAudioMap';

export function lookupJpAudioUrl(text: string): string | null {
  const clean = (text || '').replace(/\(.*?\)|（.*?）/g, '').trim();
  if (!clean) return null;
  const hit = JP_AUDIO_MAP[clean] || JP_AUDIO_MAP[clean.replace(/\s+/g, '')];
  return hit ? `/audio/jp/${hit}` : null;
}

let audioCtx: AudioContext | null = null;
let activeTimer: number | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

// Pre-warm speech synthesis voices list so browsers don't return empty []
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    try {
      cachedVoices = window.speechSynthesis.getVoices();
    } catch {
      cachedVoices = [];
    }
  };
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

const MALE_VOICE_RE =
  /\b(andika|ardi|ichiro|keita|otoya|takumi|hattori|naoki|daichi|male|man|boy|david|mark|guy|daniel|george|james|paul|stefan|pablo|ravi|hemant|richard)\b/i;

const FEMALE_JP_RE = /nanami|haruka|kyoko|mayu|ayumi|shiori|o-ren|aoi|hikari|google 日本語|female/i;
const FEMALE_ID_RE = /gadis|damayanti|google bahasa indonesia|female/i;

function getVoicesSafe(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length) cachedVoices = list;
  return cachedVoices;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function stopJapaneseSpeech(): void {
  if (activeTimer !== null) {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.src = '';
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (activeObjectUrl) {
    try {
      URL.revokeObjectURL(activeObjectUrl);
    } catch {
      // ignore
    }
    activeObjectUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  preferFemale?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
}

/**
 * Plays a pre-generated character-matched Japanese anime dialogue MP3 (100% offline).
 * Falls back to Web Speech API only if the MP3 fails to load or play.
 */
export function playAnimeLineAudio(mp3Url: string, fallbackText: string, options: SpeakOptions = {}): void {
  const { rate = 1.0, onStart, onEnd } = options;
  stopJapaneseSpeech();

  let settled = false;
  const finishWithBreath = () => {
    if (settled || activeAudioEl !== audio) return;
    settled = true;
    activeAudioEl = null;
    activeTimer = window.setTimeout(() => {
      activeTimer = null;
      onEnd?.();
    }, 150);
  };

  const fallbackToSpeech = () => {
    if (settled || activeAudioEl !== audio) return;
    settled = true;
    activeAudioEl = null;
    speakJapanese(fallbackText, { ...options, onStart: undefined });
  };

  onStart?.();

  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    onEnd?.();
    return;
  }

  let audio: HTMLAudioElement;
  try {
    audio = new Audio(mp3Url);
    audio.preload = 'auto';
    audio.playbackRate = rate;
    activeAudioEl = audio;

    audio.onended = finishWithBreath;
    audio.onerror = fallbackToSpeech;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        fallbackToSpeech();
      });
    }
  } catch {
    settled = true;
    activeAudioEl = null;
    speakJapanese(fallbackText, { ...options, onStart: undefined });
  }
}

export function pickJapaneseVoice(preferFemale = true): SpeechSynthesisVoice | null {
  const voices = getVoicesSafe();
  if (!voices.length) return null;
  const jp = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (!jp.length) return null;
  if (preferFemale) {
    const female = jp.find((v) => FEMALE_JP_RE.test(v.name) && !MALE_VOICE_RE.test(v.name));
    if (female) return female;
    const nonMale = jp.find((v) => !MALE_VOICE_RE.test(v.name));
    if (nonMale) return nonMale;
  }
  return jp[0];
}

export function pickIndonesianVoice(): SpeechSynthesisVoice | null {
  const voices = getVoicesSafe();
  if (!voices.length) return null;
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (!idVoices.length) return null;
  const female = idVoices.find((v) => FEMALE_ID_RE.test(v.name) && !MALE_VOICE_RE.test(v.name));
  if (female) return female;
  const nonMale = idVoices.find((v) => !MALE_VOICE_RE.test(v.name));
  return nonMale || null; // Strictly avoid known male Indonesian voices like Andika/Ardi!
}

export function speakJapanese(text: string, options: SpeakOptions = {}): void {
  const { rate = 0.9, pitch = 1.08, preferFemale = true, onStart, onEnd } = options;
  stopJapaneseSpeech();

  const clean = text.replace(/\(.*?\)|（.*?）/g, '').trim();
  const fallbackMs = Math.max(2200, Math.round((clean.length * 185) / Math.max(0.5, rate)));

  let finished = false;
  const finishOnce = () => {
    if (finished) return;
    finished = true;
    if (activeTimer !== null) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
    onEnd?.();
  };

  const speakViaWebSpeech = () => {
    if (finished) return;
    activeTimer = window.setTimeout(finishOnce, fallbackMs);

    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !clean) {
      return;
    }

    try {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'ja-JP';
      utter.rate = rate;
      const voice = pickJapaneseVoice(preferFemale);
      if (voice) {
        utter.voice = voice;
        utter.pitch = MALE_VOICE_RE.test(voice.name) && preferFemale ? Math.min(1.45, pitch + 0.25) : pitch;
      } else {
        utter.pitch = pitch;
      }
      utter.onend = () => window.setTimeout(finishOnce, 120);
      utter.onerror = () => window.setTimeout(finishOnce, 180);
      window.speechSynthesis.speak(utter);
    } catch {
      // fallback timer handles onEnd
    }
  };

  onStart?.();

  // 1. Prefer bundled 100% offline neural Japanese MP3 (ja-JP-NanamiNeural)
  const mp3Url = lookupJpAudioUrl(text);
  if (mp3Url && typeof window !== 'undefined' && typeof Audio !== 'undefined') {
    let audio: HTMLAudioElement | null = null;
    let settled = false;
    try {
      audio = new Audio(mp3Url);
      audio.preload = 'auto';
      audio.playbackRate = rate;
      activeAudioEl = audio;

      const captured = audio;
      audio.onended = () => {
        if (settled || activeAudioEl !== captured) return;
        settled = true;
        activeAudioEl = null;
        activeTimer = window.setTimeout(() => {
          activeTimer = null;
          finishOnce();
        }, 120);
      };
      audio.onerror = () => {
        if (settled || activeAudioEl !== captured) return;
        settled = true;
        activeAudioEl = null;
        speakViaWebSpeech();
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (settled || activeAudioEl !== captured) return;
          settled = true;
          activeAudioEl = null;
          speakViaWebSpeech();
        });
      }
      return;
    } catch {
      if (audio && activeAudioEl === audio) activeAudioEl = null;
      // fall through to Web Speech API
    }
  }

  // 2. Fallback to Web Speech API
  speakViaWebSpeech();
}

export function speakIndonesian(text: string, options: SpeakOptions = {}): void {
  const { rate = 1.0, pitch = 1.18, onStart, onEnd } = options;
  stopJapaneseSpeech();

  const clean = text.replace(/\s+/g, ' ').trim();
  const fallbackMs = Math.max(2400, Math.round((clean.length * 95) / Math.max(0.6, rate)));

  let finished = false;
  const finishOnce = () => {
    if (finished) return;
    finished = true;
    if (activeTimer !== null) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
    onEnd?.();
  };

  onStart?.();
  activeTimer = window.setTimeout(finishOnce, fallbackMs);

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !clean) {
    return;
  }

  try {
    const voice = pickIndonesianVoice();
    if (!voice) {
      // If only male OS voice exists (e.g. Microsoft Andika), don't force a male voice for Sensei Indah
      // Just let the fallback timer run lip-sync silently until bundled MP3 plays
      return;
    }
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'id-ID';
    utter.voice = voice;
    utter.rate = rate;
    utter.pitch = pitch;
    utter.onend = () => window.setTimeout(finishOnce, 120);
    utter.onerror = () => window.setTimeout(finishOnce, 180);
    window.speechSynthesis.speak(utter);
  } catch {
    // fallback timer handles onEnd
  }
}

export interface SenseiSpeechSegment {
  text: string;
  lang: 'id' | 'ja';
  rate?: number;
  pitch?: number;
}

export interface SenseiAudioItem {
  customSlot?: SenseiVoiceSlot;
  mp3Url?: string;
  fallbackText?: string;
  fallbackLang?: 'id' | 'ja';
}

/**
 * Plays a sequence of Sensei Indah audio clips in priority order:
 *   1. User's real recorded/uploaded Sensei Indah voice clip (IndexedDB customSlot)
 *   2. Studio-quality bundled neural female MP3 (id-ID-GadisNeural / ja-JP-NanamiNeural)
 *   3. Strict female-only Web Speech fallback
 */
export function playSenseiAudioSequence(
  items: SenseiAudioItem[],
  callbacks: { onStart?: () => void; onEnd?: () => void } = {}
): () => void {
  let cancelled = false;
  stopJapaneseSpeech();
  callbacks.onStart?.();

  const playUrl = (url: string, isObjectUrl: boolean, onDone: () => void, onFail: () => void) => {
    if (cancelled) return;
    try {
      const audio = new Audio(url);
      audio.preload = 'auto';
      activeAudioEl = audio;
      if (isObjectUrl) activeObjectUrl = url;

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (isObjectUrl && activeObjectUrl === url) {
          try { URL.revokeObjectURL(url); } catch { /* ignore */ }
          activeObjectUrl = null;
        }
        if (activeAudioEl === audio) activeAudioEl = null;
        onDone();
      };

      audio.onended = done;
      audio.onerror = () => {
        if (settled) return;
        settled = true;
        if (isObjectUrl && activeObjectUrl === url) {
          try { URL.revokeObjectURL(url); } catch { /* ignore */ }
          activeObjectUrl = null;
        }
        if (activeAudioEl === audio) activeAudioEl = null;
        onFail();
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Autoplay blocked or file failed — gracefully continue without crashing
          onFail();
        });
      }
    } catch {
      onFail();
    }
  };

  const run = async (idx: number) => {
    if (cancelled) return;
    if (idx >= items.length) {
      callbacks.onEnd?.();
      return;
    }
    const item = items[idx];

    // 1. Check user's real recorded/uploaded Sensei Indah voice clip
    if (item.customSlot) {
      const customBlob = await getCustomSenseiVoice(item.customSlot);
      if (cancelled) return;
      if (customBlob) {
        const objUrl = URL.createObjectURL(customBlob);
        playUrl(objUrl, true, () => run(idx + 1), () => {
          // If custom clip fails, fall through to bundled MP3
          if (item.mp3Url) {
            playUrl(item.mp3Url, false, () => run(idx + 1), () => run(idx + 1));
          } else {
            run(idx + 1);
          }
        });
        return;
      }
    }

    // 2. Play bundled neural female MP3 (GadisNeural / NanamiNeural)
    if (item.mp3Url) {
      playUrl(item.mp3Url, false, () => run(idx + 1), () => {
        // 3. Fallback to strict female-only Web Speech API
        if (item.fallbackText) {
          if (item.fallbackLang === 'ja') {
            speakJapanese(item.fallbackText, { rate: 0.9, pitch: 1.15, preferFemale: true, onEnd: () => run(idx + 1) });
          } else {
            speakIndonesian(item.fallbackText, { rate: 1.0, pitch: 1.18, onEnd: () => run(idx + 1) });
          }
        } else {
          run(idx + 1);
        }
      });
      return;
    }

    if (item.fallbackText) {
      if (item.fallbackLang === 'ja') {
        speakJapanese(item.fallbackText, { rate: 0.9, pitch: 1.15, preferFemale: true, onEnd: () => run(idx + 1) });
      } else {
        speakIndonesian(item.fallbackText, { rate: 1.0, pitch: 1.18, onEnd: () => run(idx + 1) });
      }
      return;
    }

    run(idx + 1);
  };

  run(0);

  return () => {
    cancelled = true;
    stopJapaneseSpeech();
  };
}

export function speakSenseiSegments(
  segments: SenseiSpeechSegment[],
  callbacks: { onStart?: () => void; onEnd?: () => void } = {}
): () => void {
  return playSenseiAudioSequence(
    segments.map((s) => ({ fallbackText: s.text, fallbackLang: s.lang })),
    callbacks
  );
}

export type SfxType = 'tap' | 'correct' | 'wrong' | 'stamp' | 'fanfare' | 'bell' | 'angry';

export function playSfx(type: SfxType): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (freq: number, startOffset: number, duration: number, gainPeak = 0.08, wave: OscillatorType = 'sine') => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    } catch {
      // ignore
    }
  };

  if (type === 'tap') {
    tone(660, 0, 0.055, 0.045, 'triangle');
  } else if (type === 'correct') {
    tone(783.99, 0, 0.14, 0.08, 'sine');
    tone(1046.5, 0.085, 0.24, 0.09, 'sine');
  } else if (type === 'wrong') {
    tone(290, 0, 0.13, 0.06, 'sawtooth');
    tone(235, 0.1, 0.18, 0.05, 'triangle');
  } else if (type === 'stamp') {
    tone(130, 0, 0.12, 0.16, 'sine');
    tone(210, 0.01, 0.07, 0.08, 'triangle');
    tone(523.25, 0.06, 0.22, 0.06, 'sine');
  } else if (type === 'fanfare') {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      tone(n, i * 0.08, 0.36, 0.075, 'triangle');
    });
  } else if (type === 'bell') {
    tone(698.46, 0, 0.55, 0.09, 'triangle');
    tone(880.0, 0.42, 0.55, 0.09, 'triangle');
    tone(783.99, 0.84, 0.55, 0.09, 'triangle');
    tone(523.25, 1.26, 0.9, 0.1, 'triangle');
  } else if (type === 'angry') {
    tone(160, 0, 0.18, 0.16, 'triangle');
    tone(110, 0.16, 0.26, 0.18, 'sawtooth');
    tone(92, 0.34, 0.32, 0.14, 'triangle');
  }
}

export function normalizeJapanese(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\s。、！？!?.,・「」『』（）()〜~ー\-]/g, '')
    .trim();
}

export function scoreJapaneseSimilarity(spoken: string, target: string): number {
  const a = normalizeJapanese(spoken);
  const b = normalizeJapanese(target);
  if (!a || !b) return 0;
  if (a === b) return 100;
  if (a.includes(b) || b.includes(a)) {
    const ratio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
    return Math.round(70 + ratio * 30);
  }
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  const dist = dp[m][n];
  const maxLen = Math.max(m, n);
  return Math.max(0, Math.round((1 - dist / maxLen) * 100));
}
