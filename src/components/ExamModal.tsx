import React, { useState } from 'react';
import { Award, CheckCircle2, Volume2, X, XCircle } from 'lucide-react';
import { JlptLevel, LevelPlan } from '../types/learning';
import { HankoStamp } from './HankoStamp';
import { KikoMascot } from './KikoMascot';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface ExamModalProps {
  plan: LevelPlan;
  onClose: () => void;
  onPass: (level: JlptLevel, scorePercent: number) => JlptLevel | null;
}

export const ExamModal: React.FC<ExamModalProps> = ({ plan, onClose, onPass }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  const [unlockedNext, setUnlockedNext] = useState<JlptLevel | null>(null);

  const q = plan.examQuestions[idx];
  const total = plan.examQuestions.length;
  const finalPct = Math.round((correctCount / total) * 100);
  const passed = finalPct >= plan.passScorePercent;

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.correctIndex) {
      setCorrectCount((c) => c + 1);
      playSfx('correct');
    } else {
      playSfx('wrong');
    }
  };

  const handleNext = () => {
    if (idx < total - 1) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      const pct = Math.round((correctCount / total) * 100);
      setDone(true);
      if (pct >= plan.passScorePercent) {
        const nxt = onPass(plan.level, pct);
        setUnlockedNext(nxt);
        playSfx('fanfare');
      } else {
        playSfx('wrong');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/65 backdrop-blur-sm p-4">
      <div className="w-full max-w-[400px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-4 py-3 text-white flex items-center gap-3" style={{ backgroundColor: plan.color }}>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25" aria-label="Tutup ujian">
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <p className="text-xs font-extrabold flex items-center gap-1">
              <Award className="w-4 h-4" />
              Ujian Akhir Level {plan.level}
            </p>
            <p className="text-[10px] opacity-90">Minimal lulus: {plan.passScorePercent}%</p>
          </div>
          <span className="text-xs font-extrabold bg-white/20 px-2.5 py-1 rounded-full">{idx + 1}/{total}</span>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {!done ? (
            <>
              <p className="text-sm font-extrabold text-[#1B2A4A]">{q.prompt}</p>
              {(q.displayJp || q.audioText) && (
                <div className="card-tactile py-5 px-4 text-center space-y-2">
                  {q.displayJp && <div className="text-4xl font-jp font-extrabold text-[#1B2A4A]">{q.displayJp}</div>}
                  {q.audioText && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(q.audioText!, { rate: 0.85 })}
                      className="btn-washi px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4 text-[#E03E52]" />
                      Putar Audio Soal
                    </button>
                  )}
                </div>
              )}

              <div className="space-y-2">
                {q.options.map((opt, i) => {
                  let cls = 'btn-washi';
                  if (picked !== null) {
                    if (i === q.correctIndex) cls = 'bg-[#EAF8F1] border-2 border-[#28966A] text-[#1E7150]';
                    else if (i === picked) cls = 'bg-[#FCE7EA] border-2 border-[#E03E52] text-[#B62A3C]';
                    else cls = 'bg-white border border-[#E7DFD3] opacity-50';
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handlePick(i)}
                      className={`${cls} w-full text-left py-3 px-4 rounded-2xl text-sm font-bold font-jp`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <>
                  <div
                    className={`rounded-2xl p-3 text-xs flex items-start gap-2 ${
                      picked === q.correctIndex ? 'bg-[#EAF8F1] text-[#1E7150]' : 'bg-[#FCE7EA] text-[#B62A3C]'
                    }`}
                  >
                    {picked === q.correctIndex ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                    <p>{q.explanationId}</p>
                  </div>
                  <button type="button" onClick={handleNext} className="btn-beni w-full py-3 rounded-2xl text-sm font-extrabold">
                    {idx < total - 1 ? 'Lanjut Soal Berikutnya' : 'Selesaikan Ujian'}
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="flex items-center justify-center gap-3">
                <KikoMascot mood={passed ? 'proud' : 'encouraging'} size={72} />
                <HankoStamp text={passed ? '合格' : '再挑戦'} size={94} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#1B2A4A]">
                  {passed ? `Selamat! Kamu Lulus ${plan.level}!` : `Hampir Berhasil! (${finalPct}%)`}
                </h3>
                <p className="text-xs text-[#5A6478] mt-1">
                  Skor: {correctCount}/{total} benar ({finalPct}%).
                  {passed && unlockedNext
                    ? ` Level ${unlockedNext} sekarang resmi terbuka! 🎉`
                    : passed
                    ? ' Kamu telah menaklukkan seluruh jenjang JLPT N5–N1!'
                    : ` Butuh minimal ${plan.passScorePercent}% untuk membuka level selanjutnya.`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={passed ? 'btn-matcha w-full py-3 rounded-2xl text-sm font-extrabold' : 'btn-beni w-full py-3 rounded-2xl text-sm font-extrabold'}
              >
                {passed ? 'Kembali ke Jalur Belajar' : 'Tutup & Latihan Lagi'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
