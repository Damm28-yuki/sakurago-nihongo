import React, { useState } from 'react';
import { CheckCircle2, Volume2, X, XCircle, Trophy } from 'lucide-react';
import { KikoMascot } from './KikoMascot';
import { HankoStamp } from './HankoStamp';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

export interface SimpleQuizQuestion {
  id: string;
  prompt: string;
  displayJp?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

interface QuizModalProps {
  title: string;
  questions: SimpleQuizQuestion[];
  onClose: () => void;
  onFinish?: (scorePercent: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ title, questions, onClose, onFinish }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const progressPct = Math.round(((idx + (picked !== null ? 1 : 0)) / questions.length) * 100);

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const isRight = optIdx === q.correctIndex;
    if (isRight) {
      setCorrectCount((c) => c + 1);
      playSfx('correct');
    } else {
      playSfx('wrong');
    }
  };

  const handleNext = () => {
    if (idx < questions.length - 1) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      const pct = Math.round((correctCount / questions.length) * 100);
      setDone(true);
      playSfx(pct >= 70 ? 'stamp' : 'tap');
      onFinish?.(pct);
    }
  };

  const finalPct = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/55 backdrop-blur-sm p-4">
      <div className="w-full max-w-[400px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top bar */}
        <div className="px-4 py-3 bg-white border-b border-[#E7DFD3] flex items-center gap-3">
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-[#FBF8F3]" aria-label="Tutup kuis">
            <X className="w-5 h-5 text-[#5A6478]" />
          </button>
          <div className="flex-1">
            <p className="text-xs font-extrabold text-[#1B2A4A]">{title}</p>
            <div className="h-2 bg-[#EFE7DA] rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-[#28966A] transition-all duration-300" style={{ width: `${done ? 100 : progressPct}%` }} />
            </div>
          </div>
          <span className="text-xs font-extrabold text-[#5A6478]">{idx + 1}/{questions.length}</span>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {!done ? (
            <>
              <div className="flex items-center gap-3">
                <KikoMascot
                  mood={picked === null ? 'thinking' : picked === q.correctIndex ? 'cheering' : 'encouraging'}
                  size={56}
                />
                <p className="text-sm font-bold text-[#1B2A4A] leading-snug flex-1">{q.prompt}</p>
              </div>

              {(q.displayJp || q.audioText) && (
                <div className="card-tactile py-5 px-4 text-center space-y-2">
                  {q.displayJp && (
                    <div className="text-5xl font-brush font-semibold text-[#1B2A4A]">{q.displayJp}</div>
                  )}
                  {(q.audioText || q.displayJp) && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(q.audioText || q.displayJp || '', { rate: 0.85 })}
                      className="btn-washi px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4 text-[#E03E52]" />
                      Dengarkan Audio
                    </button>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                {q.options.map((opt, i) => {
                  let cls = 'btn-washi';
                  if (picked !== null) {
                    if (i === q.correctIndex) cls = 'bg-[#EAF8F1] border-2 border-[#28966A] text-[#1E7150]';
                    else if (i === picked) cls = 'bg-[#FCE7EA] border-2 border-[#E03E52] text-[#B62A3C]';
                    else cls = 'bg-white border border-[#E7DFD3] opacity-55';
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handlePick(i)}
                      className={`${cls} rounded-2xl py-3.5 px-3 font-jp font-bold text-base text-center transition`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div
                  className={`rounded-2xl p-3 text-xs flex items-start gap-2 ${
                    picked === q.correctIndex
                      ? 'bg-[#EAF8F1] text-[#1E7150]'
                      : 'bg-[#FCE7EA] text-[#B62A3C]'
                  }`}
                >
                  {picked === q.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold">
                      {picked === q.correctIndex ? 'Benar! 正解!' : 'Kurang tepat!'}
                    </p>
                    <p className="mt-0.5">{q.explanationId}</p>
                  </div>
                </div>
              )}

              {picked !== null && (
                <button type="button" onClick={handleNext} className="btn-beni w-full py-3 rounded-2xl text-sm font-extrabold">
                  {idx < questions.length - 1 ? 'Pertanyaan Berikutnya' : 'Lihat Hasil'}
                </button>
              )}
            </>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="flex justify-center">
                <HankoStamp text={finalPct >= 70 ? '合格' : '頑張れ'} size={96} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#1B2A4A] flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5 text-[#F2A52C]" />
                  Skor Akhir: {finalPct}%
                </h3>
                <p className="text-xs text-[#5A6478] mt-1">
                  Kamu menjawab benar {correctCount} dari {questions.length} pertanyaan.
                </p>
              </div>
              <button type="button" onClick={onClose} className="btn-beni w-full py-3 rounded-2xl text-sm font-extrabold">
                Selesai & Lanjut Belajar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
