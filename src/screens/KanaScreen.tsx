import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Volume2, X, PenTool } from 'lucide-react';
import { HIRAGANA_BASIC, KATAKANA_BASIC, KANA_DAKUTEN_YOON } from '../data/kanaData';
import { KanaChar } from '../types/learning';
import { WritingCanvas } from '../components/WritingCanvas';
import { QuizModal, SimpleQuizQuestion } from '../components/QuizModal';
import { useProgress } from '../store/useProgress';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface KanaScreenProps {
  initialSub?: string;
}

export const KanaScreen: React.FC<KanaScreenProps> = ({ initialSub }) => {
  const { progress, markWritingPracticed, markKanaMastered, completeModule } = useProgress();
  const [sub, setSub] = useState<'hiragana' | 'katakana' | 'dakuten'>(
    initialSub === 'katakana' ? 'katakana' : initialSub === 'dakuten' ? 'dakuten' : 'hiragana'
  );
  const [selectedChar, setSelectedChar] = useState<KanaChar | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);

  const list = useMemo(() => {
    if (sub === 'hiragana') return HIRAGANA_BASIC;
    if (sub === 'katakana') return KATAKANA_BASIC;
    return KANA_DAKUTEN_YOON;
  }, [sub]);

  const masteredInTab = list.filter((k) => progress.masteredKana.includes(k.char)).length;

  const quizQuestions = useMemo<SimpleQuizQuestion[]>(() => {
    const pool = [...list].sort(() => Math.random() - 0.5).slice(0, 8);
    return pool.map((item, idx) => {
      const distractors = list
        .filter((x) => x.char !== item.char)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const isListenMode = idx % 3 === 2;
      const options = [...distractors, item].sort(() => Math.random() - 0.5);
      const correctIndex = options.findIndex((o) => o.char === item.char);
      return {
        id: `kq-${item.char}-${idx}`,
        prompt: isListenMode
          ? 'Dengarkan suara hurufnya — pilih karakter yang tepat!'
          : 'Apa bunyi Romaji huruf ini?',
        displayJp: isListenMode ? undefined : item.char,
        audioText: item.char,
        options: options.map((o) => (isListenMode ? o.char : o.romaji)),
        correctIndex,
        explanationId: `${item.char} dibaca "${item.romaji}". Ingat: ${item.mnemonicId}`,
      };
    });
  }, [list, quizOpen]);

  return (
    <div className="space-y-3.5 pb-6">
      {/* Header & Tabs */}
      <div className="card-tactile p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-extrabold text-[#1B2A4A]">Huruf Jepang (かな)</h1>
            <p className="text-xs text-[#5A6478]">Ketuk huruf untuk belajar goresan & latihan menulis!</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EAF8F1] text-[#28966A] text-xs font-extrabold">
            {masteredInTab}/{list.length}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-[#F3ECE0] p-1 rounded-2xl">
          {[
            { id: 'hiragana', label: 'Hiragana' },
            { id: 'katakana', label: 'Katakana' },
            { id: 'dakuten', label: 'Dakuten' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSub(t.id as 'hiragana' | 'katakana' | 'dakuten');
                playSfx('tap');
              }}
              className={`py-2 rounded-xl text-xs font-extrabold transition ${
                sub === t.id ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            playSfx('tap');
            setQuizOpen(true);
          }}
          className="btn-beni w-full py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2"
        >
          <HelpCircle className="w-4 h-4" />
          Mulai Kuis Menghafal {sub === 'hiragana' ? 'Hiragana' : sub === 'katakana' ? 'Katakana' : 'Dakuten & Yoon'}
        </button>
      </div>

      {/* Character Grid */}
      <div className="grid grid-cols-5 gap-2">
        {list.map((item) => {
          const mastered = progress.masteredKana.includes(item.char);
          return (
            <button
              key={item.char}
              type="button"
              onClick={() => {
                setSelectedChar(item);
                speakJapanese(item.char, { rate: 0.8 });
              }}
              className={`relative aspect-square rounded-2xl border flex flex-col items-center justify-center transition active:scale-95 ${
                mastered
                  ? 'bg-[#EAF8F1] border-[#28966A]/45 text-[#1E7150]'
                  : 'bg-white border-[#E7DFD3] text-[#1B2A4A] shadow-[0_2px_0_#DDD3C3]'
              }`}
            >
              {mastered && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#28966A] absolute top-1 right-1" />
              )}
              <span className="font-brush text-2xl font-semibold leading-none">{item.char}</span>
              <span className="text-[10px] font-bold text-[#5A6478] mt-1">{item.romaji}</span>
            </button>
          );
        })}
      </div>

      {/* Writing & Detail Modal */}
      {selectedChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/55 backdrop-blur-sm p-4">
          <div className="w-full max-w-[395px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-4 py-3 bg-white border-b border-[#E7DFD3] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PenTool className="w-4 h-4 text-[#E03E52]" />
                <span className="font-extrabold text-sm text-[#1B2A4A]">
                  Cara Menulis "{selectedChar.char}" ({selectedChar.romaji})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedChar(null)}
                className="p-1.5 rounded-xl hover:bg-[#FBF8F3]"
                aria-label="Tutup latihan menulis"
              >
                <X className="w-5 h-5 text-[#5A6478]" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3">
              {/* Mnemonic & Example */}
              <div className="card-tactile p-3 space-y-2">
                <p className="text-xs text-[#1B2A4A]">
                  <span className="font-extrabold text-[#E03E52]">Tips Hafal:</span> {selectedChar.mnemonicId}
                </p>
                <button
                  type="button"
                  onClick={() => speakJapanese(selectedChar.exampleWord.jp, { rate: 0.85 })}
                  className="w-full flex items-center justify-between bg-[#FBF8F3] border border-[#E7DFD3] rounded-xl px-3 py-2 text-xs"
                >
                  <span>
                    Contoh: <strong className="font-jp text-sm text-[#1B2A4A]">{selectedChar.exampleWord.jp}</strong>{' '}
                    ({selectedChar.exampleWord.romaji}) — {selectedChar.exampleWord.id}
                  </span>
                  <Volume2 className="w-4 h-4 text-[#E03E52] shrink-0" />
                </button>
              </div>

              {/* Writing Canvas */}
              <WritingCanvas
                char={selectedChar.char}
                romaji={selectedChar.romaji}
                strokes={selectedChar.strokes}
                strokeCount={selectedChar.strokeCount}
                size={236}
                onScored={(score) => {
                  markWritingPracticed(selectedChar.char, score);
                }}
              />

              <button
                type="button"
                onClick={() => {
                  markKanaMastered(selectedChar.char);
                  playSfx('correct');
                  setSelectedChar(null);
                }}
                className="btn-matcha w-full py-2.5 rounded-2xl text-xs font-extrabold"
              >
                Tandai Sudah Hafal (+10 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kana Quiz Modal */}
      {quizOpen && (
        <QuizModal
          title={`Kuis ${sub === 'hiragana' ? 'Hiragana' : sub === 'katakana' ? 'Katakana' : 'Dakuten & Yoon'}`}
          questions={quizQuestions}
          onClose={() => setQuizOpen(false)}
          onFinish={(pct) => {
            if (pct >= 70) {
              if (sub === 'hiragana') completeModule('m-kana-hira', 30, 5);
              if (sub === 'katakana') completeModule('m-kana-kata', 30, 5);
              if (sub === 'dakuten') completeModule('m-kana-dakuten', 25, 4);
            }
          }}
        />
      )}
    </div>
  );
};
