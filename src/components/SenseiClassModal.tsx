import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Mic,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  ChevronRight,
  Award,
  AlertTriangle,
  Palette,
} from 'lucide-react';
import { LevelPlan, NavigationTarget, SenseiMood } from '../types/learning';
import { SenseiIndahAvatar } from './SenseiIndahAvatar';
import { buildTodayLessonBrief, getAbsenceDialogue, getGreetingChallenge } from '../data/senseiData';
import { useProgress } from '../store/useProgress';
import { playSfx, playSenseiAudioSequence, SenseiAudioItem, scoreJapaneseSimilarity, stopJapaneseSpeech } from '../utils/japaneseAudio';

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

interface SenseiClassModalProps {
  onClose: () => void;
  onNavigate: (target: NavigationTarget) => void;
  onStartExam: (plan: LevelPlan) => void;
  onOpenReminder: () => void;
  onOpenGallery: () => void;
}

type Stage = 'absence' | 'greeting' | 'briefing';

export const SenseiClassModal: React.FC<SenseiClassModalProps> = ({
  onClose,
  onNavigate,
  onStartExam,
  onOpenReminder,
  onOpenGallery,
}) => {
  const { progress, getAbsenceInfo, markGreetingPassed, markApologized } = useProgress();
  const absence = getAbsenceInfo();
  const challenge = useMemo(() => getGreetingChallenge(new Date()), []);
  const brief = useMemo(() => buildTodayLessonBrief(progress), [progress]);

  const initialStage: Stage =
    absence.status === 'angry' || absence.status === 'strict'
      ? 'absence'
      : 'greeting';

  const [stage, setStage] = useState<Stage>(initialStage);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mood, setMood] = useState<SenseiMood>(
    absence.status === 'angry'
      ? 'angry'
      : absence.status === 'strict'
      ? 'strict'
      : absence.status === 'excused'
      ? 'understanding'
      : 'greeting'
  );
  const [greetingResult, setGreetingResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [listening, setListening] = useState(false);
  const [micMsg, setMicMsg] = useState<string | null>(null);
  const cancelSpeechRef = useRef<(() => void) | null>(null);

  const playSequence = (items: SenseiAudioItem[]) => {
    cancelSpeechRef.current?.();
    if (muted) {
      setIsSpeaking(false);
      return;
    }
    cancelSpeechRef.current = playSenseiAudioSequence(items, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const getGreetingAudioItems = (): SenseiAudioItem[] => {
    const p = challenge.periodLabel;
    if (p === 'Pagi') {
      return [
        { mp3Url: '/audio/sensei/greet_morning_jp.mp3', fallbackText: challenge.senseiLineJp, fallbackLang: 'ja' },
        { customSlot: 'greeting_pagi', mp3Url: '/audio/sensei/greet_morning_id.mp3', fallbackText: challenge.senseiLineId, fallbackLang: 'id' },
      ];
    }
    if (p === 'Siang') {
      return [
        { mp3Url: '/audio/sensei/greet_afternoon_jp.mp3', fallbackText: challenge.senseiLineJp, fallbackLang: 'ja' },
        { customSlot: 'greeting_siang', mp3Url: '/audio/sensei/greet_afternoon_id.mp3', fallbackText: challenge.senseiLineId, fallbackLang: 'id' },
      ];
    }
    return [
      { mp3Url: '/audio/sensei/greet_evening_jp.mp3', fallbackText: challenge.senseiLineJp, fallbackLang: 'ja' },
      { customSlot: 'greeting_malam', mp3Url: '/audio/sensei/greet_evening_id.mp3', fallbackText: challenge.senseiLineId, fallbackLang: 'id' },
    ];
  };

  // Auto-speak when stage changes using natural female voice clips (or custom real recordings!)
  useEffect(() => {
    if (stage === 'absence' && (absence.status === 'angry' || absence.status === 'strict')) {
      setMood(absence.status);
      playSfx(absence.status === 'angry' ? 'angry' : 'wrong');
      if (absence.status === 'angry') {
        playSequence([
          { mp3Url: '/audio/sensei/angry_jp.mp3', fallbackText: 'もう！どうして やすんだの？', fallbackLang: 'ja' },
          { customSlot: 'angry', mp3Url: '/audio/sensei/angry_id.mp3', fallbackText: 'Sudah 5 hari kamu tidak belajar tanpa keterangan!', fallbackLang: 'id' },
        ]);
      } else {
        playSequence([
          { mp3Url: '/audio/sensei/strict_jp.mp3', fallbackText: 'ちょっと！まいにち べんきょうしてね！', fallbackLang: 'ja' },
          { customSlot: 'angry', mp3Url: '/audio/sensei/strict_id.mp3', fallbackText: 'Kamu sudah 3 hari tidak masuk kelas tanpa kabar!', fallbackLang: 'id' },
        ]);
      }
    } else if (stage === 'greeting') {
      if (absence.status === 'excused') {
        setMood('understanding');
        playSequence([
          { mp3Url: '/audio/sensei/excused_jp.mp3', fallbackText: 'おかえりなさい！むりしないでね。', fallbackLang: 'ja' },
          { customSlot: 'excused', mp3Url: '/audio/sensei/excused_id.mp3', fallbackText: 'Sensei sudah terima keterangan izinmu.', fallbackLang: 'id' },
        ]);
      } else {
        setMood('curious');
        playSequence(getGreetingAudioItems());
      }
    } else if (stage === 'briefing') {
      setMood('teaching');
      playSequence([
        { customSlot: 'briefing', mp3Url: '/audio/sensei/briefing_id.mp3', fallbackText: 'Perhatikan topik, PR, dan tes hari ini ya!', fallbackLang: 'id' },
        { mp3Url: '/audio/sensei/briefing_jp.mp3', fallbackText: 'いっしょに がんばりましょう！', fallbackLang: 'ja' },
      ]);
    }

    return () => {
      cancelSpeechRef.current?.();
      stopJapaneseSpeech();
    };
  }, [stage]);

  const handleClose = () => {
    cancelSpeechRef.current?.();
    stopJapaneseSpeech();
    onClose();
  };

  const handleApologize = () => {
    playSfx('correct');
    markApologized();
    setMood('understanding');
    playSequence([
      { mp3Url: '/audio/sensei/apology_id.mp3', fallbackText: 'Baik, kali ini Sensei maafkan ya!', fallbackLang: 'id' },
      { mp3Url: '/audio/sensei/apology_jp.mp3', fallbackText: 'だいじょうぶ。また がんばろう！', fallbackLang: 'ja' },
    ]);
    window.setTimeout(() => setStage('greeting'), 1400);
  };

  const handleAnswerGreeting = (jp: string) => {
    if (jp === challenge.correctOption.jp) {
      playSfx('fanfare');
      setMood('praising');
      setGreetingResult({ ok: true, msg: challenge.successFeedbackId });
      markGreetingPassed();
      playSequence([
        { mp3Url: '/audio/sensei/praise_jp.mp3', fallbackText: 'じょうず！せいかい！', fallbackLang: 'ja' },
        { customSlot: 'praise', mp3Url: '/audio/sensei/praise_id.mp3', fallbackText: challenge.successFeedbackId, fallbackLang: 'id' },
      ]);
      window.setTimeout(() => setStage('briefing'), 2200);
    } else {
      playSfx('wrong');
      setMood('strict');
      setGreetingResult({
        ok: false,
        msg: `Hampir benar! Untuk waktu ${challenge.periodLabel.toLowerCase()}, sapaan yang tepat adalah "${challenge.correctOption.jp}" (${challenge.correctOption.romaji}).`,
      });
      playSequence([
        { mp3Url: '/audio/sensei/wrong_greeting.mp3', fallbackText: 'Hampir benar nih! Coba pilih sapaan yang tepat ya!', fallbackLang: 'id' },
      ]);
    }
  };

  const handleVoiceGreeting = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setMicMsg('Browser ini tidak mendukung cek suara otomatis. Ketuk pilihan jawaban di atas ya!');
      return;
    }
    try {
      setMicMsg(null);
      const rec = new Rec();
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);
      rec.onresult = (e) => {
        const spoken = e.results?.[0]?.[0]?.transcript ?? '';
        const sim = scoreJapaneseSimilarity(spoken, challenge.correctOption.jp);
        if (sim >= 55) {
          handleAnswerGreeting(challenge.correctOption.jp);
        } else {
          setMicMsg(`Sensei mendengar "${spoken}". Coba ucapkan "${challenge.correctOption.jp}" atau ketuk tombol jawabannya!`);
          playSfx('wrong');
        }
      };
      rec.onerror = () => {
        setListening(false);
        setMicMsg('Mikrofon belum diizinkan. Kamu bisa mengetuk jawaban secara langsung.');
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
      setMicMsg('Tidak dapat membuka mikrofon di perangkat ini.');
    }
  };

  const absenceDlg =
    stage === 'absence' && (absence.status === 'angry' || absence.status === 'strict')
      ? getAbsenceDialogue(absence.status, absence.missedDays, progress.sensei.excuseNote?.reason)
      : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/65 backdrop-blur-sm p-3.5">
      <div className="w-full max-w-[405px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Bar */}
        <div
          className="px-4 py-2.5 text-white flex items-center justify-between gap-2 transition-colors"
          style={{
            backgroundColor:
              mood === 'angry'
                ? '#C81E37'
                : mood === 'strict'
                ? '#D97706'
                : mood === 'praising'
                ? '#28966A'
                : '#E03E52',
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 shrink-0" />
            <div className="leading-tight truncate">
              <p className="text-xs font-extrabold">Kelas Sensei Indah (インダ先生)</p>
              <p className="text-[10px] opacity-90">
                {stage === 'absence'
                  ? 'Peringatan Kehadiran!'
                  : stage === 'greeting'
                  ? `Tes Sapaan ${challenge.periodLabel}`
                  : `Briefing Kelas Level ${brief.activeLevel}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                handleClose();
                onOpenGallery();
              }}
              className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[10px] font-bold flex items-center gap-1"
              title="Buka Galeri Kostum & Ekspresi Sensei Indah"
            >
              <Palette className="w-3.5 h-3.5" />
              Kostum
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                if (next) {
                  cancelSpeechRef.current?.();
                  stopJapaneseSpeech();
                  setIsSpeaking(false);
                }
              }}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25"
              aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25"
              aria-label="Tutup kelas"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
          {/* Fluid Animated Sensei Indah Hero */}
          <div className="flex flex-col items-center">
            <SenseiIndahAvatar
              mood={mood}
              outfit={progress.sensei.outfit}
              isSpeaking={isSpeaking}
              size={158}
            />
            {isSpeaking && (
              <div className="flex items-end gap-1 h-4 mt-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-1 bg-[#E03E52] rounded-full h-full animate-wave-bar"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
                <span className="text-[10px] font-bold text-[#E03E52] ml-1">Sensei sedang berbicara...</span>
              </div>
            )}
          </div>

          {/* STAGE 0: ANGRY / STRICT ABSENCE WARNING */}
          {stage === 'absence' && absenceDlg && (
            <div className="space-y-3">
              <div
                className={`card-tactile p-3.5 space-y-1.5 border-2 ${
                  absence.status === 'angry'
                    ? 'bg-[#FFF1F2] border-[#E03E52]'
                    : 'bg-[#FFFBEB] border-[#F2A52C]'
                }`}
              >
                <p
                  className={`text-xs font-extrabold flex items-center gap-1.5 ${
                    absence.status === 'angry' ? 'text-[#B62A3C]' : 'text-[#92400E]'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {absenceDlg.headline}
                </p>
                <p className="font-jp font-extrabold text-sm text-[#1B2A4A]">{absenceDlg.jpLine}</p>
                <p className="text-xs text-[#1B2A4A] leading-relaxed">{absenceDlg.messageId}</p>
              </div>

              <button
                type="button"
                onClick={handleApologize}
                className="btn-beni w-full py-3 rounded-2xl text-xs font-extrabold"
              >
                すみません、先生！ (Maaf Sensei, aku akan rajin lagi!)
              </button>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onOpenReminder();
                }}
                className="btn-washi w-full py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <CalendarClock className="w-4 h-4 text-[#2E6FBF]" />
                Kirim Alasan / Keterangan Izin
              </button>
            </div>
          )}

          {/* STAGE 1: INTERACTIVE GREETING TEST */}
          {stage === 'greeting' && (
            <div className="space-y-3">
              <div className="card-tactile p-3.5 space-y-1.5 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#E03E52]">
                    {absence.status === 'excused' ? 'Izin Diterima' : `Sapaan ${challenge.periodLabel}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => playSequence(getGreetingAudioItems())}
                    className="text-[11px] font-bold text-[#2E6FBF] flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Ulang Suara
                  </button>
                </div>
                <p className="font-jp font-extrabold text-sm text-[#1B2A4A]">{challenge.senseiLineJp}</p>
                <p className="text-xs text-[#5A6478]">{challenge.senseiLineId}</p>
                <p className="text-xs font-bold text-[#1B2A4A] pt-1">{challenge.promptId}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {challenge.options.map((opt) => (
                  <button
                    key={opt.jp}
                    type="button"
                    onClick={() => handleAnswerGreeting(opt.jp)}
                    className="btn-washi p-2.5 rounded-2xl text-left"
                  >
                    <p className="font-jp font-extrabold text-sm text-[#1B2A4A]">{opt.jp}</p>
                    <p className="text-[10px] font-semibold text-[#E03E52]">{opt.romaji}</p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleVoiceGreeting}
                className={`w-full py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 ${
                  listening ? 'bg-[#E03E52] text-white animate-pulse' : 'btn-matcha'
                }`}
              >
                <Mic className="w-4 h-4" />
                {listening ? 'Mendengarkan suaramu...' : 'Jawab Langsung dengan Suara (Mikrofon)'}
              </button>

              {micMsg && <p className="text-[11px] text-[#8A5600] bg-[#FFF6E5] rounded-xl p-2">{micMsg}</p>}

              {greetingResult && (
                <div
                  className={`rounded-2xl p-3 text-xs font-bold ${
                    greetingResult.ok
                      ? 'bg-[#EAF8F1] text-[#1E7150] border border-[#28966A]/40'
                      : 'bg-[#FCE7EA] text-[#B62A3C] border border-[#E03E52]/35'
                  }`}
                >
                  {greetingResult.msg}
                </div>
              )}

              <button
                type="button"
                onClick={() => setStage('briefing')}
                className="w-full text-center text-[11px] font-bold text-[#5A6478] hover:text-[#1B2A4A] pt-0.5"
              >
                Lewati sapaan → lihat tugas hari ini
              </button>
            </div>
          )}

          {/* STAGE 2: DAILY TOPIC, PR & TEST BRIEFING */}
          {stage === 'briefing' && (
            <div className="space-y-3">
              <div className="card-tactile p-3.5 bg-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#28966A] flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    Topik Hari Ini (Level {brief.activeLevel})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      playSequence([
                        { customSlot: 'briefing', mp3Url: '/audio/sensei/briefing_id.mp3', fallbackText: 'Perhatikan topik, PR, dan tes hari ini ya!', fallbackLang: 'id' },
                        { mp3Url: '/audio/sensei/briefing_jp.mp3', fallbackText: 'いっしょに がんばりましょう！', fallbackLang: 'ja' },
                      ])
                    }
                    className="text-[11px] font-bold text-[#2E6FBF] flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Bacakan
                  </button>
                </div>
                <p className="font-extrabold text-sm text-[#1B2A4A]">{brief.todayTopic.title}</p>
                <p className="text-xs text-[#5A6478]">{brief.todayTopic.subtitle}</p>
              </div>

              {/* Homework / PR List */}
              <div className="card-tactile p-3.5 space-y-2">
                <p className="text-xs font-extrabold text-[#1B2A4A] flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-[#E03E52]" />
                  PR yang Harus Dikerjakan:
                </p>
                <div className="space-y-1.5">
                  {brief.homeworkList.map((hw) => (
                    <button
                      key={hw.id}
                      type="button"
                      onClick={() => {
                        handleClose();
                        onNavigate(hw.target);
                      }}
                      className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left transition ${
                        hw.done
                          ? 'bg-[#EAF8F1] border-[#28966A]/35 text-[#1E7150]'
                          : 'bg-[#FBF8F3] border-[#E7DFD3] text-[#1B2A4A]'
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${hw.done ? 'text-[#28966A]' : 'text-[#B5B9C4]'}`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold leading-tight">{hw.label}</p>
                          <p className="text-[10px] opacity-80 truncate">{hw.detail}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Today's Test */}
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  if (brief.todayTest.isExam && brief.todayTest.examPlan) {
                    onStartExam(brief.todayTest.examPlan);
                  } else {
                    onNavigate(brief.todayTest.target);
                  }
                }}
                className="w-full rounded-2xl bg-[#FFF6E5] border-2 border-[#F2A52C] p-3 flex items-center justify-between gap-2 text-left"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <Award className="w-5 h-5 text-[#C88116] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#8A5600]">Tes Hari Ini: {brief.todayTest.title}</p>
                    <p className="text-[10px] text-[#8A5600]/85">{brief.todayTest.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#C88116] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onNavigate(brief.todayTopic.target);
                }}
                className="btn-beni w-full py-3 rounded-2xl text-sm font-extrabold"
              >
                Mulai Belajar Sekarang!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
