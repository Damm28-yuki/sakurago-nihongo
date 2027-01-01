// Audio utilities for Japanese TTS with guaranteed completion fallback + Web Audio pentatonic chimes

let audioCtx: AudioContext | null = null;
let activeTimer: number | null = null;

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
  onStart?: () => void;
  onEnd?: () => void;
}

export function pickJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const jp = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (!jp.length) return null;
  const preferred = jp.find((v) => /kyoko|otoya|haruka|ayumi|nanami|keita|google/i.test(v.name));
  return preferred || jp[0];
}

export function speakJapanese(text: string, options: SpeakOptions = {}): void {
  const { rate = 0.9, pitch = 1.0, onStart, onEnd } = options;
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

  onStart?.();
  activeTimer = window.setTimeout(finishOnce, fallbackMs);

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !clean) {
    return;
  }

  try {
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'ja-JP';
    utter.rate = rate;
    utter.pitch = pitch;
    const voice = pickJapaneseVoice();
    if (voice) {
      utter.voice = voice;
    }
    utter.onend = () => {
      // small natural breath pause
      window.setTimeout(finishOnce, 120);
    };
    utter.onerror = () => {
      window.setTimeout(finishOnce, 200);
    };
    window.speechSynthesis.speak(utter);
  } catch {
    // fallback timer handles onEnd
  }
}

export function pickIndonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (!idVoices.length) return null;
  const preferred = idVoices.find((v) => /google|gadis|damayanti|female/i.test(v.name));
  return preferred || idVoices[0];
}

export function speakIndonesian(text: string, options: SpeakOptions = {}): void {
  const { rate = 1.0, pitch = 1.08, onStart, onEnd } = options;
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
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'id-ID';
    utter.rate = rate;
    utter.pitch = pitch;
    const voice = pickIndonesianVoice();
    if (voice) utter.voice = voice;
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

export function speakSenseiSegments(
  segments: SenseiSpeechSegment[],
  callbacks: { onStart?: () => void; onEnd?: () => void } = {}
): () => void {
  let cancelled = false;
  stopJapaneseSpeech();
  callbacks.onStart?.();

  const run = (idx: number) => {
    if (cancelled) return;
    if (idx >= segments.length) {
      callbacks.onEnd?.();
      return;
    }
    const seg = segments[idx];
    if (seg.lang === 'ja') {
      speakJapanese(seg.text, {
        rate: seg.rate ?? 0.9,
        pitch: seg.pitch ?? 1.12,
        onEnd: () => {
          if (!cancelled) run(idx + 1);
        },
      });
    } else {
      speakIndonesian(seg.text, {
        rate: seg.rate ?? 1.02,
        pitch: seg.pitch ?? 1.08,
        onEnd: () => {
          if (!cancelled) run(idx + 1);
        },
      });
    }
  };

  run(0);

  return () => {
    cancelled = true;
    stopJapaneseSpeech();
  };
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
    // soft Japanese woodblock tick
    tone(660, 0, 0.055, 0.045, 'triangle');
  } else if (type === 'correct') {
    // bright Japanese pentatonic chime (Yo scale: G5 -> B5 -> D6)
    tone(783.99, 0, 0.14, 0.08, 'sine');
    tone(1046.5, 0.085, 0.24, 0.09, 'sine');
  } else if (type === 'wrong') {
    tone(290, 0, 0.13, 0.06, 'sawtooth');
    tone(235, 0.1, 0.18, 0.05, 'triangle');
  } else if (type === 'stamp') {
    // satisfying hanko thump
    tone(130, 0, 0.12, 0.16, 'sine');
    tone(210, 0.01, 0.07, 0.08, 'triangle');
    tone(523.25, 0.06, 0.22, 0.06, 'sine');
  } else if (type === 'fanfare') {
    // celebratory ascending pentatonic chord
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      tone(n, i * 0.08, 0.36, 0.075, 'triangle');
    });
  } else if (type === 'bell') {
    // Classic Japanese school chime (Kin-Kon-Kan-Kon: F4 - A4 - G4 - C4)
    tone(698.46, 0, 0.55, 0.09, 'triangle');
    tone(880.0, 0.42, 0.55, 0.09, 'triangle');
    tone(783.99, 0.84, 0.55, 0.09, 'triangle');
    tone(523.25, 1.26, 0.9, 0.1, 'triangle');
  } else if (type === 'angry') {
    // Stern comedic taiko warning thump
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
  // Levenshtein distance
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
