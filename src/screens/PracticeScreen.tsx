import React, { useMemo, useState } from 'react';
import { Volume2, ChevronDown, ChevronUp } from 'lucide-react';
import { GRAMMAR_LESSONS } from '../data/grammarData';
import { JlptLevel } from '../types/learning';
import { SentenceBuilder } from '../components/SentenceBuilder';
import { PronunciationLab } from '../components/PronunciationLab';
import { useProgress } from '../store/useProgress';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface PracticeScreenProps {
  initialSub?: string;
  initialLevel?: JlptLevel;
}

const LEVELS: Array<Exclude<JlptLevel, 'KANA'>> = ['N5', 'N4', 'N3', 'N2', 'N1'];

export const PracticeScreen: React.FC<PracticeScreenProps> = ({ initialSub, initialLevel }) => {
  const { progress, addXp } = useProgress();
  const [sub, setSub] = useState<'grammar' | 'pronunciation'>(
    initialSub === 'pronunciation' ? 'pronunciation' : 'grammar'
  );
  const [level, setLevel] = useState<Exclude<JlptLevel, 'KANA'>>(
    initialLevel && initialLevel !== 'KANA' ? initialLevel : 'N5'
  );
  const [openLessonId, setOpenLessonId] = useState<string>(GRAMMAR_LESSONS[0].id);

  const lessons = useMemo(() => GRAMMAR_LESSONS.filter((g) => g.level === level), [level]);

  return (
    <div className="space-y-3.5 pb-6">
      {/* Top Mode Switcher */}
      <div className="card-tactile p-3">
        <div className="grid grid-cols-2 gap-1.5 bg-[#F3ECE0] p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => { setSub('grammar'); playSfx('tap'); }}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              sub === 'grammar' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
            }`}
          >
            Grammar & Kalimat
          </button>
          <button
            type="button"
            onClick={() => { setSub('pronunciation'); playSfx('tap'); }}
            className={`py-2 rounded-xl text-xs font-extrabold transition ${
              sub === 'pronunciation' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
            }`}
          >
            Lab Pengucapan
          </button>
        </div>
      </div>

      {sub === 'grammar' ? (
        <div className="space-y-3">
          {/* Level pills */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setLevel(lv);
                  const first = GRAMMAR_LESSONS.find((g) => g.level === lv);
                  if (first) setOpenLessonId(first.id);
                  playSfx('tap');
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border shrink-0 transition ${
                  level === lv
                    ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                    : 'bg-white text-[#5A6478] border-[#E7DFD3]'
                }`}
              >
                JLPT {lv}
              </button>
            ))}
          </div>

          {/* Lessons */}
          <div className="space-y-3">
            {lessons.map((lesson) => {
              const isOpen = openLessonId === lesson.id;
              return (
                <div key={lesson.id} className="card-tactile overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenLessonId(isOpen ? '' : lesson.id);
                      playSfx('tap');
                    }}
                    className="w-full p-4 flex items-center justify-between text-left gap-2"
                  >
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FCE7EA] text-[#E03E52] text-[10px] font-extrabold font-jp">
                        {lesson.pattern}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#1B2A4A] mt-1">{lesson.titleId}</h3>
                    </div>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#5A6478]" /> : <ChevronDown className="w-5 h-5 text-[#5A6478]" />}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-3 border-t border-[#E7DFD3] pt-3">
                      <div className="bg-[#EEF4FC] rounded-xl px-3 py-2 text-xs font-bold text-[#1E4F8F]">
                        Rumus: {lesson.formula}
                      </div>
                      <p className="text-xs text-[#1B2A4A] leading-relaxed">{lesson.explanationId}</p>
                      <p className="text-[11px] bg-[#FFFBF0] border border-[#F2A52C]/40 rounded-xl px-3 py-2 text-[#8A5600]">
                        Catatan: {lesson.nuanceTip}
                      </p>

                      {/* Examples */}
                      <div className="space-y-1.5">
                        <p className="text-xs font-extrabold text-[#1B2A4A]">Contoh Kalimat</p>
                        {lesson.examples.map((ex, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => speakJapanese(ex.furigana, { rate: 0.88 })}
                            className="w-full btn-washi p-2.5 rounded-xl flex items-center justify-between gap-2 text-left"
                          >
                            <div className="text-xs">
                              <p className="font-jp font-extrabold text-[#1B2A4A]">{ex.jp}</p>
                              {progress.showRomaji && <p className="text-[10px] text-[#E03E52]">{ex.romaji}</p>}
                              <p className="text-[#5A6478]">{ex.id}</p>
                            </div>
                            <Volume2 className="w-4 h-4 text-[#E03E52] shrink-0" />
                          </button>
                        ))}
                      </div>

                      {/* Interactive Sentence Builders */}
                      <div className="space-y-2 pt-1">
                        <p className="text-xs font-extrabold text-[#28966A]">Latihan Menyusun Kalimat</p>
                        {lesson.exercises.map((ex) => (
                          <SentenceBuilder
                            key={ex.id}
                            exercise={ex}
                            showRomaji={progress.showRomaji}
                            onSuccess={() => addXp(15, 1)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <PronunciationLab />
      )}
    </div>
  );
};
