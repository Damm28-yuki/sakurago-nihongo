import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Lock, Volume2, X, PenTool, RotateCw } from 'lucide-react';
import { KANJI_LIST } from '../data/kanjiData';
import { VOCAB_LIST } from '../data/vocabData';
import { JlptLevel, KanjiItem } from '../types/learning';
import { WritingCanvas } from '../components/WritingCanvas';
import { QuizModal, SimpleQuizQuestion } from '../components/QuizModal';
import { useProgress } from '../store/useProgress';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface KanjiVocabScreenProps {
  initialSub?: string;
  initialLevel?: JlptLevel;
}

const JLPT_LEVELS: Array<Exclude<JlptLevel, 'KANA'>> = ['N5', 'N4', 'N3', 'N2', 'N1'];

export const KanjiVocabScreen: React.FC<KanjiVocabScreenProps> = ({ initialSub, initialLevel }) => {
  const { progress, isLevelUnlocked, markKanjiMastered, markVocabMastered, markWritingPracticed } = useProgress();
  const [sub, setSub] = useState<'kanji' | 'vocab'>(initialSub === 'vocab' ? 'vocab' : 'kanji');
  const [level, setLevel] = useState<Exclude<JlptLevel, 'KANA'>>(
    initialLevel && initialLevel !== 'KANA' ? initialLevel : 'N5'
  );
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const kanjiFiltered = useMemo(() => KANJI_LIST.filter((k) => k.level === level), [level]);
  const vocabFiltered = useMemo(() => VOCAB_LIST.filter((v) => v.level === level), [level]);

  const activeVocab = vocabFiltered[cardIdx % Math.max(1, vocabFiltered.length)];

  const quizQuestions = useMemo<SimpleQuizQuestion[]>(() => {
    if (sub === 'kanji') {
      const pool = [...kanjiFiltered].sort(() => Math.random() - 0.5).slice(0, Math.min(8, kanjiFiltered.length));
      return pool.map((k, idx) => {
        const opts = [...kanjiFiltered.filter((x) => x.char !== k.char).sort(() => Math.random() - 0.5).slice(0, 3), k].sort(() => Math.random() - 0.5);
        return {
          id: `kj-${k.char}-${idx}`,
          prompt: idx % 2 === 0 ? `Apa arti Kanji "${k.char}"?` : `Pilih bacaan yang sesuai untuk Kanji "${k.char}":`,
          displayJp: k.char,
          audioText: k.kunyomi[0]?.replace('-', '') || k.onyomi[0] || k.char,
          options: opts.map((o) =>
            idx % 2 === 0
              ? o.meaningId
              : `${o.kunyomi[0] || o.onyomi[0]}`
          ),
          correctIndex: opts.findIndex((o) => o.char === k.char),
          explanationId: `${k.char} (${k.meaningId}) — ${k.whenToUseId}`,
        };
      });
    } else {
      const pool = [...vocabFiltered].sort(() => Math.random() - 0.5).slice(0, Math.min(8, vocabFiltered.length));
      return pool.map((v, idx) => {
        const opts = [...vocabFiltered.filter((x) => x.id !== v.id).sort(() => Math.random() - 0.5).slice(0, 3), v].sort(() => Math.random() - 0.5);
        return {
          id: `vq-${v.id}-${idx}`,
          prompt: 'Apa arti kata bahasa Jepang ini?',
          displayJp: v.jp,
          audioText: v.reading,
          options: opts.map((o) => o.meaningId),
          correctIndex: opts.findIndex((o) => o.id === v.id),
          explanationId: `${v.jp} (${v.reading} / ${v.romaji}) artinya "${v.meaningId}".`,
        };
      });
    }
  }, [sub, kanjiFiltered, vocabFiltered, quizOpen]);

  return (
    <div className="space-y-3.5 pb-6">
      {/* Sub-tabs & Level filter */}
      <div className="card-tactile p-4 space-y-3">
        <div className="grid grid-cols-2 gap-1.5 bg-[#F3ECE0] p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => { setSub('kanji'); playSfx('tap'); }}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              sub === 'kanji' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
            }`}
          >
            Kanji (漢字)
          </button>
          <button
            type="button"
            onClick={() => { setSub('vocab'); playSfx('tap'); }}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              sub === 'vocab' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
            }`}
          >
            Kosakata (単語)
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {JLPT_LEVELS.map((lv) => {
            const unlocked = isLevelUnlocked(lv);
            return (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setLevel(lv);
                  setCardIdx(0);
                  setFlipped(false);
                  playSfx('tap');
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1 shrink-0 border transition ${
                  level === lv
                    ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                    : unlocked
                    ? 'bg-white text-[#1B2A4A] border-[#E7DFD3]'
                    : 'bg-[#F3F1ED] text-[#8D95A5] border-[#E7DFD3]'
                }`}
              >
                {!unlocked && <Lock className="w-3 h-3" />}
                {lv}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => { playSfx('tap'); setQuizOpen(true); }}
          className="btn-beni w-full py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2"
        >
          <HelpCircle className="w-4 h-4" />
          Mulai Kuis {sub === 'kanji' ? 'Kanji' : 'Kosakata'} {level}
        </button>
      </div>

      {/* KANJI VIEW */}
      {sub === 'kanji' && (
        <div className="grid grid-cols-3 gap-2.5">
          {kanjiFiltered.map((k) => {
            const mastered = progress.masteredKanji.includes(k.char);
            return (
              <button
                key={k.char}
                type="button"
                onClick={() => {
                  setSelectedKanji(k);
                  speakJapanese(k.kunyomi[0]?.replace('-', '') || k.onyomi[0] || k.char, { rate: 0.85 });
                }}
                className={`relative rounded-2xl border p-3 flex flex-col items-center text-center transition active:scale-95 ${
                  mastered
                    ? 'bg-[#EAF8F1] border-[#28966A]/45'
                    : 'bg-white border-[#E7DFD3] shadow-[0_2px_0_#DDD3C3]'
                }`}
              >
                {mastered && <CheckCircle2 className="w-3.5 h-3.5 text-[#28966A] absolute top-2 right-2" />}
                <span className="font-brush text-4xl font-semibold text-[#1B2A4A] leading-none">{k.char}</span>
                <span className="text-[11px] font-extrabold text-[#1B2A4A] mt-2 line-clamp-1">{k.meaningId}</span>
                <span className="text-[10px] text-[#5A6478] line-clamp-1">{k.kunyomi[0] || k.onyomi[0]}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* VOCAB VIEW */}
      {sub === 'vocab' && activeVocab && (
        <div className="space-y-3">
          {/* Interactive 3D Flashcard */}
          <div className="perspective-1000">
            <div
              onClick={() => {
                setFlipped((f) => !f);
                playSfx('tap');
              }}
              className={`relative w-full h-48 cursor-pointer transform-style-3d flip-inner ${flipped ? 'rotate-y-180' : ''}`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden card-tactile flex flex-col items-center justify-center p-4 text-center space-y-2 bg-white">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7EA] text-[#E03E52] text-[10px] font-bold">
                  {activeVocab.category} · {activeVocab.level}
                </span>
                <p className="text-3xl font-jp font-extrabold text-[#1B2A4A]">{activeVocab.jp}</p>
                {progress.showFurigana && <p className="text-xs text-[#5A6478]">{activeVocab.reading}</p>}
                <span className="text-[10px] text-[#8D95A5] flex items-center gap-1 mt-1">
                  <RotateCw className="w-3 h-3" /> Ketuk kartu untuk melihat arti
                </span>
              </div>
              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 card-tactile flex flex-col items-center justify-center p-4 text-center space-y-1.5 bg-[#FFFBF0] border-[#F2A52C]">
                <p className="text-lg font-extrabold text-[#1B2A4A]">{activeVocab.meaningId}</p>
                <p className="text-xs font-bold text-[#E03E52]">{activeVocab.romaji}</p>
                <div className="pt-2 text-xs text-[#5A6478] space-y-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakJapanese(activeVocab.exampleJp, { rate: 0.88 });
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-[#F2A52C]/40 hover:bg-[#FFF6E5] transition"
                    title="Dengar contoh kalimat"
                  >
                    <span className="font-jp font-bold text-[#1B2A4A]">{activeVocab.exampleJp}</span>
                    <Volume2 className="w-3.5 h-3.5 text-[#E03E52] shrink-0" />
                  </button>
                  <p>{activeVocab.exampleId}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Flashcard Controls */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i - 1 + vocabFiltered.length) % vocabFiltered.length);
                setFlipped(false);
              }}
              className="btn-washi py-2.5 rounded-xl text-xs font-bold"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => speakJapanese(activeVocab.reading, { rate: 0.88 })}
              className="btn-washi py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
            >
              <Volume2 className="w-4 h-4 text-[#E03E52]" />
              Dengar
            </button>
            <button
              type="button"
              onClick={() => {
                markVocabMastered(activeVocab.id);
                setCardIdx((i) => (i + 1) % vocabFiltered.length);
                setFlipped(false);
                playSfx('correct');
              }}
              className="btn-matcha py-2.5 rounded-xl text-xs font-bold"
            >
              Hafal! →
            </button>
          </div>

          {/* Word list */}
          <div className="space-y-2 pt-1">
            {vocabFiltered.map((v, i) => {
              const mastered = progress.masteredVocab.includes(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setCardIdx(i);
                    setFlipped(false);
                    speakJapanese(v.reading, { rate: 0.88 });
                  }}
                  className="w-full card-tactile px-3.5 py-2.5 flex items-center justify-between gap-2 text-left"
                >
                  <div className="min-w-0">
                    <p className="font-jp font-extrabold text-sm text-[#1B2A4A]">{v.jp} <span className="text-[11px] font-normal text-[#5A6478]">({v.reading})</span></p>
                    <p className="text-xs text-[#5A6478] truncate">{v.meaningId}</p>
                  </div>
                  {mastered ? (
                    <CheckCircle2 className="w-4 h-4 text-[#28966A] shrink-0" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#E03E52] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Kanji Detail + Writing Modal */}
      {selectedKanji && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/55 backdrop-blur-sm p-4">
          <div className="w-full max-w-[400px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-4 py-3 bg-white border-b border-[#E7DFD3] flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-sm text-[#1B2A4A]">
                <PenTool className="w-4 h-4 text-[#E03E52]" />
                Kanji {selectedKanji.char} · {selectedKanji.level}
              </div>
              <button type="button" onClick={() => setSelectedKanji(null)} className="p-1.5 rounded-xl hover:bg-[#FBF8F3]">
                <X className="w-5 h-5 text-[#5A6478]" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3">
              {/* Meaning & Readings */}
              <div className="card-tactile p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#1B2A4A]">{selectedKanji.meaningId}</h3>
                    <p className="text-[11px] text-[#5A6478]">Radikal: {selectedKanji.radical} · {selectedKanji.strokeCount} goresan</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(selectedKanji.kunyomi[0]?.replace('-', '') || selectedKanji.onyomi[0] || selectedKanji.char)}
                    className="btn-washi p-2 rounded-xl"
                  >
                    <Volume2 className="w-4 h-4 text-[#E03E52]" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#EEF4FC] rounded-xl p-2">
                    <p className="font-bold text-[#1E4F8F]">Onyomi (音読み)</p>
                    <p className="font-jp font-extrabold text-[#1B2A4A]">{selectedKanji.onyomi.join('・') || '-'}</p>
                  </div>
                  <div className="bg-[#FCE7EA] rounded-xl p-2">
                    <p className="font-bold text-[#B62A3C]">Kunyomi (訓読み)</p>
                    <p className="font-jp font-extrabold text-[#1B2A4A]">{selectedKanji.kunyomi.join('・') || '-'}</p>
                  </div>
                </div>
              </div>

              {/* When to use */}
              <div className="rounded-2xl bg-[#FFFBF0] border border-[#F2A52C]/50 p-3 space-y-1">
                <p className="text-xs font-extrabold text-[#8A5600]">Kapan Kanji Ini Digunakan?</p>
                <p className="text-xs text-[#1B2A4A] leading-relaxed">{selectedKanji.whenToUseId}</p>
                <p className="text-[11px] text-[#5A6478] pt-1">
                  <strong>Ingat:</strong> {selectedKanji.mnemonicId}
                </p>
              </div>

              {/* Writing Canvas */}
              <div className="card-tactile p-3">
                <p className="text-xs font-extrabold text-[#1B2A4A] text-center mb-2">Latihan Menulis Kanji {selectedKanji.char}</p>
                <WritingCanvas
                  char={selectedKanji.char}
                  audioText={selectedKanji.kunyomi[0]?.replace('-', '') || selectedKanji.onyomi[0] || selectedKanji.char}
                  strokes={selectedKanji.strokes}
                  strokeCount={selectedKanji.strokeCount}
                  size={215}
                  onScored={(score) => markWritingPracticed(selectedKanji.char, score)}
                />
              </div>

              {/* Compounds */}
              <div className="space-y-1.5">
                <p className="text-xs font-extrabold text-[#1B2A4A]">Contoh Kosakata Sehari-hari</p>
                {selectedKanji.compounds.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => speakJapanese(c.reading, { rate: 0.85 })}
                    className="w-full btn-washi px-3 py-2 rounded-xl flex items-center justify-between text-left text-xs"
                  >
                    <span>
                      <strong className="font-jp text-sm text-[#1B2A4A]">{c.word}</strong> ({c.reading}) — {c.meaningId}
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-[#E03E52] shrink-0" />
                  </button>
                ))}
              </div>

              {/* Example sentence */}
              <button
                type="button"
                onClick={() => speakJapanese(selectedKanji.example.furigana, { rate: 0.88 })}
                className="w-full text-left rounded-2xl bg-white border border-[#E7DFD3] p-3 text-xs flex items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <p className="font-jp font-extrabold text-[#1B2A4A]">{selectedKanji.example.jp}</p>
                  <p className="text-[#E03E52] text-[11px]">{selectedKanji.example.romaji}</p>
                  <p className="text-[#5A6478]">{selectedKanji.example.id}</p>
                </div>
                <Volume2 className="w-4 h-4 text-[#E03E52] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  markKanjiMastered(selectedKanji.char);
                  playSfx('correct');
                  setSelectedKanji(null);
                }}
                className="btn-matcha w-full py-2.5 rounded-2xl text-xs font-extrabold"
              >
                Tandai Kanji Dikuasai (+20 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {quizOpen && (
        <QuizModal
          title={`Kuis ${sub === 'kanji' ? 'Kanji' : 'Kosakata'} ${level}`}
          questions={quizQuestions}
          onClose={() => setQuizOpen(false)}
        />
      )}
    </div>
  );
};
