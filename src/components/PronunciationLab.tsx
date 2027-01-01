import React, { useRef, useState } from 'react';
import { Mic, Play, Square, Volume2, Radio, CheckCircle2 } from 'lucide-react';
import { PITCH_PAIRS, PRONUNCIATION_DRILLS, PRONUNCIATION_RULES } from '../data/pronunciationData';
import { playSfx, scoreJapaneseSimilarity, speakJapanese } from '../utils/japaneseAudio';
import { useProgress } from '../store/useProgress';

interface PitchCurveProps {
  moras: string[];
  pattern: number[];
  color: string;
}

const PitchCurve: React.FC<PitchCurveProps> = ({ moras, pattern, color }) => {
  const stepW = 46;
  const width = moras.length * stepW + 16;
  const pts = pattern.map((h, i) => ({ x: 8 + i * stepW + stepW / 2, y: h ? 16 : 40 }));
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  return (
    <svg width="100%" viewBox={`0 0 ${width} 68`} className="max-w-[160px]">
      <line x1="8" y1="16" x2={width - 8} y2="16" stroke="#E7DFD3" strokeDasharray="2 3" />
      <line x1="8" y1="40" x2={width - 8} y2="40" stroke="#E7DFD3" strokeDasharray="2 3" />
      <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="5.5" fill={color} stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={p.x} y="60" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1B2A4A">
            {moras[i]}
          </text>
        </g>
      ))}
    </svg>
  );
};

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export const PronunciationLab: React.FC = () => {
  const { addXp, progress } = useProgress();
  const [selectedDrillIdx, setSelectedDrillIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const drill = PRONUNCIATION_DRILLS[selectedDrillIdx];

  const handleListenNative = (rate: number) => {
    playSfx('tap');
    speakJapanese(drill.reading || drill.jp, { rate });
  };

  const handleSpeechCheck = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setMicNote('Browser ini tidak mendukung cek suara otomatis. Gunakan tombol "Rekam Suara" untuk membandingkan sendiri!');
      return;
    }

    try {
      setMicNote(null);
      setTranscript('');
      setScore(null);
      const rec = new Rec();
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);

      rec.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript ?? '';
        setTranscript(spoken);
        const s = Math.max(
          scoreJapaneseSimilarity(spoken, drill.jp),
          scoreJapaneseSimilarity(spoken, drill.reading)
        );
        setScore(s);
        if (s >= 65) {
          playSfx('correct');
          addXp(15, 1);
        } else {
          playSfx('wrong');
        }
      };
      rec.onerror = () => {
        setListening(false);
        setMicNote('Mikrofon tidak terdeteksi atau izin ditolak. Kamu tetap bisa berlatih mendengarkan audio asli.');
      };
      rec.onend = () => {
        setListening(false);
      };
      rec.start();
    } catch {
      setListening(false);
      setMicNote('Tidak dapat membuka mikrofon di perangkat ini.');
    }
  };

  const toggleRecordSelf = async () => {
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicNote('Fitur rekam tidak tersedia di browser ini.');
      return;
    }
    try {
      setMicNote(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setRecording(true);
    } catch {
      setMicNote('Izin mikrofon ditolak. Aktifkan mikrofon untuk merekam suaramu.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Interactive Shadowing Studio */}
      <div className="card-tactile p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-[#1B2A4A] text-base">Studio Pengucapan & Shadowing</h3>
            <p className="text-xs text-[#5A6478]">Dengarkan penutur asli, lalu tirukan langsung!</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#FCE7EA] text-[#E03E52] text-[11px] font-bold">
            {drill.level}
          </span>
        </div>

        {/* Phrase selector pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {PRONUNCIATION_DRILLS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedDrillIdx(idx);
                setTranscript('');
                setScore(null);
                setRecordedUrl(null);
                playSfx('tap');
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 border transition ${
                idx === selectedDrillIdx
                  ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                  : 'bg-white text-[#5A6478] border-[#E7DFD3]'
              }`}
            >
              {idx + 1}. {item.category}
            </button>
          ))}
        </div>

        {/* Active Drill Card */}
        <div className="rounded-2xl bg-[#FBF8F3] border border-[#E7DFD3] p-4 text-center space-y-1.5">
          <p className="text-xl font-jp font-extrabold text-[#1B2A4A] leading-snug">{drill.reading}</p>
          {progress.showRomaji && <p className="text-xs font-semibold text-[#E03E52]">{drill.romaji}</p>}
          <p className="text-xs text-[#5A6478]">{drill.idText}</p>
          <p className="text-[11px] bg-white border border-[#E7DFD3] rounded-xl px-2.5 py-1.5 mt-2 text-[#1B2A4A]">
            Tips: {drill.tipId}
          </p>
        </div>

        {/* Audio playback buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleListenNative(0.68)}
            className="btn-washi py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Volume2 className="w-4 h-4 text-[#2E6FBF]" />
            Pelan (0.7x)
          </button>
          <button
            type="button"
            onClick={() => handleListenNative(1.0)}
            className="btn-washi py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Volume2 className="w-4 h-4 text-[#E03E52]" />
            Normal (1.0x)
          </button>
        </div>

        {/* Mic actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleSpeechCheck}
            className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
              listening ? 'bg-[#E03E52] text-white animate-pulse' : 'btn-beni'
            }`}
          >
            <Mic className="w-4 h-4" />
            {listening ? 'Mendengarkan...' : 'Cek Ucapan'}
          </button>
          <button
            type="button"
            onClick={toggleRecordSelf}
            className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
              recording ? 'bg-[#1B2A4A] text-white' : 'btn-matcha'
            }`}
          >
            {recording ? <Square className="w-3.5 h-3.5" /> : <Radio className="w-4 h-4" />}
            {recording ? 'Stop Rekam' : 'Rekam Suara'}
          </button>
        </div>

        {/* Waveform while listening */}
        {(listening || recording) && (
          <div className="flex items-end justify-center gap-1 h-7 py-1">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="w-1.5 bg-[#E03E52] rounded-full h-full animate-wave-bar"
                style={{ animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
        )}

        {/* Replay self recording */}
        {recordedUrl && (
          <div className="flex items-center justify-between gap-2 bg-[#EEF4FC] border border-[#2E6FBF]/30 rounded-xl px-3 py-2">
            <span className="text-xs font-bold text-[#1E4F8F]">Rekaman suaramu siap diputar:</span>
            <button
              type="button"
              onClick={() => new Audio(recordedUrl).play().catch(() => {})}
              className="bg-white px-2.5 py-1 rounded-lg text-xs font-bold text-[#2E6FBF] flex items-center gap-1 border border-[#2E6FBF]/30"
            >
              <Play className="w-3.5 h-3.5" />
              Putar
            </button>
          </div>
        )}

        {/* Speech Check Result */}
        {score !== null && (
          <div
            className={`rounded-xl p-3 border text-xs ${
              score >= 65
                ? 'bg-[#EAF8F1] border-[#28966A]/40 text-[#1E7150]'
                : 'bg-[#FFF6E5] border-[#F2A52C]/45 text-[#8A5600]'
            }`}
          >
            <div className="flex items-center gap-1.5 font-extrabold text-sm">
              {score >= 65 && <CheckCircle2 className="w-4 h-4" />}
              <span>Akurasi Ucapan: {score}%</span>
            </div>
            {transcript && <p className="mt-1">Terdeteksi: <span className="font-jp font-bold">{transcript}</span></p>}
          </div>
        )}

        {micNote && <p className="text-xs text-[#8A5600] bg-[#FFF6E5] rounded-xl p-2.5">{micNote}</p>}
      </div>

      {/* Pitch Accent Visual Trainer */}
      <div className="card-tactile p-4 space-y-3">
        <div>
          <h3 className="font-extrabold text-[#1B2A4A] text-base">Latihan Pitch Accent (Tinggi-Rendah Nada)</h3>
          <p className="text-xs text-[#5A6478]">Dalam bahasa Jepang, naik-turun nada bisa membedakan arti kata!</p>
        </div>

        <div className="space-y-3">
          {PITCH_PAIRS.map((pair) => (
            <div key={pair.id} className="rounded-2xl bg-[#FBF8F3] border border-[#E7DFD3] p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-jp font-extrabold text-base text-[#1B2A4A]">
                  {pair.word} <span className="text-xs font-normal text-[#5A6478]">({pair.reading})</span>
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(pair.word + 'が', { rate: 0.8 })}
                  className="btn-washi px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3 text-[#E03E52]" />
                  Dengar
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white rounded-xl p-2 border border-[#E7DFD3]">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[11px] font-extrabold text-[#E03E52]">{pair.labelA}</p>
                    <button
                      type="button"
                      onClick={() => speakJapanese(`${pair.labelA.split(' ')[0]}が`, { rate: 0.82 })}
                      className="p-1 rounded-lg bg-[#FCE7EA] text-[#E03E52] shrink-0"
                      aria-label={`Dengar ${pair.labelA}`}
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                  <PitchCurve moras={pair.moras} pattern={pair.patternA} color="#E03E52" />
                  <p className="text-[10px] text-[#5A6478] mt-1">{pair.meaningA}</p>
                </div>
                <div className="bg-white rounded-xl p-2 border border-[#E7DFD3]">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-[11px] font-extrabold text-[#2E6FBF]">{pair.labelB}</p>
                    <button
                      type="button"
                      onClick={() => speakJapanese(`${pair.labelB.split(' ')[0]}が`, { rate: 0.82 })}
                      className="p-1 rounded-lg bg-[#EEF4FC] text-[#2E6FBF] shrink-0"
                      aria-label={`Dengar ${pair.labelB}`}
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                  </div>
                  <PitchCurve moras={pair.moras} pattern={pair.patternB} color="#2E6FBF" />
                  <p className="text-[10px] text-[#5A6478] mt-1">{pair.meaningB}</p>
                </div>
              </div>
              <p className="text-[11px] text-[#5A6478]">{pair.tipId}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pronunciation Fundamentals */}
      <div className="card-tactile p-4 space-y-2.5">
        <h3 className="font-extrabold text-[#1B2A4A] text-base">4 Aturan Emas Pengucapan Jepang</h3>
        {PRONUNCIATION_RULES.map((rule) => (
          <div key={rule.id} className="rounded-xl bg-[#FBF8F3] border border-[#E7DFD3] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-bold text-sm text-[#1B2A4A]">{rule.title}</p>
              <button
                type="button"
                onClick={() => speakJapanese(rule.jp.replace(/\s*(vs|\/)\s*/g, '、').trim(), { rate: 0.82 })}
                className="text-[#E03E52] p-1"
                aria-label="Putar contoh"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="font-jp font-bold text-xs text-[#E03E52] mt-0.5">{rule.jp}</p>
            <p className="text-xs text-[#5A6478] mt-1">{rule.desc}</p>
            <p className="text-[11px] font-semibold text-[#1B2A4A] mt-1">Contoh: {rule.example}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
