import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { AnimeEpisode, EpisodeCharacter } from '../types/learning';
import { SceneBackdrop } from './SceneBackdrop';
import { playAnimeLineAudio, playSfx, speakJapanese, stopJapaneseSpeech } from '../utils/japaneseAudio';
import { useProgress } from '../store/useProgress';

interface AnimeAvatarProps {
  char: EpisodeCharacter;
  isSpeaking: boolean;
  emotion?: string;
  flip?: boolean;
}

const AnimeAvatar: React.FC<AnimeAvatarProps> = ({ char, isSpeaking, emotion, flip }) => {
  const emojiMap: Record<string, string> = {
    happy: '😊',
    curious: '❓',
    polite: '🙇',
    excited: '✨',
    grateful: '💖',
    neutral: '',
  };

  return (
    <div
      className={`relative flex flex-col items-center transition-all duration-300 ${
        isSpeaking ? 'scale-105 opacity-100 z-10' : 'scale-95 opacity-75'
      }`}
    >
      {/* Emotion bubble */}
      {isSpeaking && emotion && emojiMap[emotion] && (
        <div className="absolute -top-6 bg-white border border-[#E7DFD3] shadow-sm rounded-full px-2 py-0.5 text-sm animate-bounce">
          {emojiMap[emotion]}
        </div>
      )}

      <svg
        width="88"
        height="112"
        viewBox="0 0 90 116"
        className={`drop-shadow-md ${isSpeaking ? 'animate-char-bob' : ''}`}
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        {/* Shoulders / outfit */}
        <path d="M16 116 Q18 82 45 78 Q72 82 74 116 Z" fill={char.outfitColor} stroke="#1B2A4A" strokeWidth="2.4" />
        {/* Collar accent */}
        <path d="M35 80 L45 96 L55 80" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.8" />
        <path d="M45 86 L49 95 L45 104 L41 95 Z" fill={char.accentColor} />
        {/* Neck */}
        <rect x="40" y="68" width="10" height="14" fill={char.skinTone} />
        {/* Back hair */}
        {char.gender === 'f' ? (
          <path d="M18 42 Q12 72 22 86 L68 86 Q78 72 72 42 Z" fill={char.hairColor} stroke="#1B2A4A" strokeWidth="2" />
        ) : null}
        {/* Head */}
        <ellipse cx="45" cy="46" rx="23" ry="25" fill={char.skinTone} stroke="#1B2A4A" strokeWidth="2.3" />
        {/* Blush */}
        <ellipse cx="30" cy="54" rx="4.5" ry="2.2" fill="#F296A4" opacity="0.55" />
        <ellipse cx="60" cy="54" rx="4.5" ry="2.2" fill="#F296A4" opacity="0.55" />
        {/* Eyes */}
        <ellipse cx="35" cy="48" rx="3.4" ry="4.1" fill="#1B2A4A" />
        <ellipse cx="55" cy="48" rx="3.4" ry="4.1" fill="#1B2A4A" />
        <circle cx="36.2" cy="46.4" r="1.4" fill="#FFFFFF" />
        <circle cx="56.2" cy="46.4" r="1.4" fill="#FFFFFF" />
        {/* Mouth (lip-sync when speaking) */}
        {isSpeaking ? (
          <ellipse cx="45" cy="60" rx="5.2" ry="4.2" fill="#C94A5A" stroke="#1B2A4A" strokeWidth="1.5" className="animate-mouth" />
        ) : (
          <path d="M40 59 Q45 63 50 59" fill="none" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" />
        )}
        {/* Hair bangs */}
        <path
          d="M20 44 Q22 18 45 16 Q68 18 70 44 Q62 32 52 38 Q45 28 38 38 Q28 30 20 44 Z"
          fill={char.hairColor}
          stroke="#1B2A4A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Name pill */}
      <span
        className={`mt-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
          isSpeaking
            ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
            : 'bg-white/90 text-[#1B2A4A] border-[#E7DFD3]'
        }`}
      >
        {char.name}
      </span>
    </div>
  );
};

interface AnimeConversationPlayerProps {
  episode: AnimeEpisode;
  onBack: () => void;
  onCompleteEpisode?: () => void;
  onNextEpisode?: () => void;
}

export const AnimeConversationPlayer: React.FC<AnimeConversationPlayerProps> = ({
  episode,
  onBack,
  onCompleteEpisode,
  onNextEpisode,
}) => {
  const { markEpisodeCompleted, progress } = useProgress();
  const [lineIdx, setLineIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [rate, setRate] = useState<0.75 | 1.0>(1.0);
  const [showJp, setShowJp] = useState(true);
  const [showRomaji, setShowRomaji] = useState(progress.showRomaji);
  const [showId, setShowId] = useState(true);
  const [roleplayFeedback, setRoleplayFeedback] = useState<{ text: string; isBest: boolean } | null>(null);
  const [finished, setFinished] = useState(false);
  const playingRef = useRef(false);

  playingRef.current = isPlaying;

  const line = episode.lines[lineIdx];
  const speaker = episode.characters[line.speakerIndex];

  const playLine = useCallback(
    (idx: number, autoAdvance: boolean) => {
      const targetLine = episode.lines[idx];
      if (!targetLine) return;
      const char = episode.characters[targetLine.speakerIndex];
      playAnimeLineAudio(
        `/audio/anime/${episode.id}_L${idx}.mp3`,
        targetLine.furigana || targetLine.jp,
        {
          rate,
          pitch: char.pitch,
          preferFemale: char.gender === 'f',
          onStart: () => setIsSpeaking(true),
          onEnd: () => {
            setIsSpeaking(false);
            if (autoAdvance && playingRef.current) {
              if (targetLine.roleplayChoices?.length) {
                // Pause at roleplay turn so user can participate
                setIsPlaying(false);
                return;
              }
              if (idx < episode.lines.length - 1) {
                window.setTimeout(() => {
                  if (playingRef.current) {
                    setLineIdx(idx + 1);
                  }
                }, 350);
              } else {
                setIsPlaying(false);
                setFinished(true);
                markEpisodeCompleted(episode.id);
                onCompleteEpisode?.();
                playSfx('fanfare');
              }
            }
          },
        }
      );
    },
    [episode, rate, markEpisodeCompleted, onCompleteEpisode]
  );

  // Trigger speech when line changes while playing
  useEffect(() => {
    if (isPlaying) {
      playLine(lineIdx, true);
    }
    return () => {
      // cleanup handled by stopJapaneseSpeech on unmount
    };
  }, [lineIdx, isPlaying, playLine]);

  useEffect(() => {
    setLineIdx(0);
    setIsPlaying(false);
    setFinished(false);
    setRoleplayFeedback(null);
    return () => {
      stopJapaneseSpeech();
    };
  }, [episode.id]);

  const handleTogglePlay = () => {
    playSfx('tap');
    if (isPlaying) {
      setIsPlaying(false);
      stopJapaneseSpeech();
      setIsSpeaking(false);
    } else {
      setFinished(false);
      setIsPlaying(true);
    }
  };

  const handleStep = (delta: number) => {
    stopJapaneseSpeech();
    setIsSpeaking(false);
    setIsPlaying(false);
    setRoleplayFeedback(null);
    const next = Math.min(episode.lines.length - 1, Math.max(0, lineIdx + delta));
    setLineIdx(next);
    playLine(next, false);
    if (next === episode.lines.length - 1 && delta > 0) {
      setFinished(true);
      markEpisodeCompleted(episode.id);
      onCompleteEpisode?.();
    }
  };

  const handleReplayLine = () => {
    setIsPlaying(false);
    playLine(lineIdx, false);
  };

  return (
    <div className="space-y-3">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => { stopJapaneseSpeech(); onBack(); }} className="btn-washi px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" />
          Semua Episode
        </button>
        <div className="text-right">
          <p className="text-xs font-extrabold text-[#1B2A4A]">{episode.titleId}</p>
          <p className="text-[10px] font-jp text-[#E03E52] font-bold">{episode.titleJp} · {episode.level}</p>
        </div>
      </div>

      {/* Animated Anime Stage */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-[#1B2A4A]/15 shadow-md bg-[#1B2A4A]">
        <div className="relative aspect-[16/10] w-full">
          <SceneBackdrop sceneType={episode.sceneType} />

          {/* Dark subtle vignette for subtitle legibility */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1B2A4A]/70 via-[#1B2A4A]/20 to-transparent pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full bg-[#1B2A4A]/80 backdrop-blur text-white text-[11px] font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F2A52C]" />
              {episode.titleId}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/90 text-[#1B2A4A] text-[10px] font-extrabold">
              {lineIdx + 1} / {episode.lines.length}
            </span>
          </div>

          {/* Animated Cast */}
          <div className="absolute inset-x-4 bottom-2 flex items-end justify-between pointer-events-none">
            <AnimeAvatar
              char={episode.characters[0]}
              isSpeaking={line.speakerIndex === 0 && (isSpeaking || !isPlaying)}
              emotion={line.speakerIndex === 0 ? line.emotion : undefined}
            />
            <AnimeAvatar
              char={episode.characters[1]}
              isSpeaking={line.speakerIndex === 1 && (isSpeaking || !isPlaying)}
              emotion={line.speakerIndex === 1 ? line.emotion : undefined}
              flip
            />
          </div>
        </div>

        {/* Subtitle Box */}
        <div className="bg-[#1B2A4A] text-white px-4 py-3 space-y-1 min-h-[96px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] font-extrabold text-[#F2A52C] truncate">
                {speaker.name} ({speaker.roleId})
              </span>
              {isSpeaking && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#28966A]/25 border border-[#4BD39C]/50 text-[#8CF0C4] text-[10px] font-bold shrink-0">
                  <span className="inline-flex items-end gap-[2px] h-2.5" aria-hidden="true">
                    <span className="w-[2px] h-1.5 bg-[#8CF0C4] rounded-full animate-pulse" />
                    <span className="w-[2px] h-2.5 bg-[#8CF0C4] rounded-full animate-bounce" />
                    <span className="w-[2px] h-1 bg-[#8CF0C4] rounded-full animate-pulse" />
                  </span>
                  Berbicara...
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleReplayLine}
              className="text-white/90 hover:text-white bg-white/15 px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1 shrink-0"
            >
              <Volume2 className="w-3 h-3" />
              Ulang
            </button>
          </div>
          {showJp && <p className="text-base font-jp font-bold leading-snug">{line.jp}</p>}
          {showRomaji && <p className="text-[11px] text-[#FFD98A] font-medium">{line.romaji}</p>}
          {showId && <p className="text-xs text-white/90">{line.id}</p>}
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="flex gap-1 px-1">
        {episode.lines.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              stopJapaneseSpeech();
              setIsPlaying(false);
              setRoleplayFeedback(null);
              setLineIdx(i);
              playLine(i, false);
            }}
            className={`h-2 flex-1 rounded-full transition-all ${
              i === lineIdx ? 'bg-[#E03E52]' : i < lineIdx ? 'bg-[#28966A]' : 'bg-[#E7DFD3]'
            }`}
            aria-label={`Lompat ke baris ${i + 1}`}
          />
        ))}
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => handleStep(-1)} disabled={lineIdx === 0} className="btn-washi p-2.5 rounded-xl disabled:opacity-40">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleTogglePlay}
          className="btn-beni flex-1 py-2.5 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? 'Jeda Percakapan' : finished ? 'Putar Lagi' : 'Putar Animasi'}
        </button>
        <button
          type="button"
          onClick={() => handleStep(1)}
          disabled={lineIdx === episode.lines.length - 1}
          className="btn-washi p-2.5 rounded-xl disabled:opacity-40"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Subtitle & Speed toggles */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setRate((r) => (r === 1.0 ? 0.75 : 1.0))}
          className="px-2.5 py-1 rounded-full text-[11px] font-bold border border-[#E7DFD3] bg-white text-[#1B2A4A]"
        >
          Kecepatan: {rate}x
        </button>
        {[
          { label: '日本語', active: showJp, toggle: () => setShowJp((v) => !v) },
          { label: 'Romaji', active: showRomaji, toggle: () => setShowRomaji((v) => !v) },
          { label: 'Indonesia', active: showId, toggle: () => setShowId((v) => !v) },
        ].map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={t.toggle}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
              t.active ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]' : 'bg-white text-[#5A6478] border-[#E7DFD3]'
            }`}
          >
            {t.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            stopJapaneseSpeech();
            setLineIdx(0);
            setFinished(false);
            setRoleplayFeedback(null);
            setIsPlaying(false);
          }}
          className="p-1.5 rounded-full border border-[#E7DFD3] bg-white text-[#5A6478]"
          title="Ulang dari awal"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Roleplay Choice Point */}
      {line.roleplayChoices && line.roleplayChoices.length > 0 && (
        <div className="card-tactile p-3.5 space-y-2 border-[#F2A52C] bg-[#FFFBF0]">
          <p className="text-xs font-extrabold text-[#8A5600] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#F2A52C]" />
            Giliranmu! Pilih balasan yang tepat:
          </p>
          <div className="space-y-2">
            {line.roleplayChoices.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  speakJapanese(ch.reading || ch.jp, { rate: 0.92 });
                  setRoleplayFeedback({ text: ch.feedbackId, isBest: ch.isBest });
                  playSfx(ch.isBest ? 'correct' : 'wrong');
                }}
                className="w-full text-left btn-washi p-2.5 rounded-xl"
              >
                <p className="font-jp font-bold text-sm text-[#1B2A4A]">{ch.jp}</p>
                <p className="text-[11px] text-[#5A6478]">{ch.romaji} — {ch.id}</p>
              </button>
            ))}
          </div>
          {roleplayFeedback && (
            <div
              className={`rounded-xl p-2.5 text-xs font-bold ${
                roleplayFeedback.isBest
                  ? 'bg-[#EAF8F1] text-[#1E7150]'
                  : 'bg-[#FCE7EA] text-[#B62A3C]'
              }`}
            >
              {roleplayFeedback.text}
            </div>
          )}
        </div>
      )}

      {/* Key Vocabulary Glossary */}
      <div className="card-tactile p-3.5 space-y-2">
        <p className="text-xs font-extrabold text-[#1B2A4A] flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#28966A]" />
          Kosakata Penting di Kalimat Ini (ketuk untuk mendengar)
        </p>
        <div className="flex flex-wrap gap-2">
          {line.keyVocab.map((kv, i) => (
            <button
              key={i}
              type="button"
              onClick={() => speakJapanese(kv.word, { rate: 0.85 })}
              className="btn-washi px-3 py-1.5 rounded-xl text-left"
            >
              <span className="font-jp font-extrabold text-sm text-[#1B2A4A]">{kv.word}</span>
              <span className="text-[11px] text-[#5A6478] block">{kv.reading} — {kv.meaning}</span>
            </button>
          ))}
        </div>
        {line.grammarNote && (
          <p className="text-[11px] bg-[#EEF4FC] text-[#1E4F8F] rounded-xl px-3 py-2 font-medium">
            Catatan tata bahasa: {line.grammarNote}
          </p>
        )}
      </div>

      {/* Completion Banner */}
      {finished && (
        <div className="card-tactile p-4 bg-[#EAF8F1] border-[#28966A] space-y-2.5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-[#28966A] shrink-0" />
            <div>
              <p className="font-extrabold text-sm text-[#1E7150]">Episode Selesai! +40 XP</p>
              <p className="text-xs text-[#1E7150]/85">Kamu telah menyelesaikan percakapan di {episode.titleId}.</p>
            </div>
          </div>
          {onNextEpisode && (
            <button
              type="button"
              onClick={onNextEpisode}
              className="btn-matcha w-full py-2.5 rounded-xl text-xs font-extrabold"
            >
              Lanjut Episode Berikutnya →
            </button>
          )}
        </div>
      )}
    </div>
  );
};
