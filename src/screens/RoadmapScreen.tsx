import React from 'react';
import { Award, CheckCircle2, ChevronRight, Lock, Play, Sparkles, Clock } from 'lucide-react';
import { LEVEL_PLANS } from '../data/curriculumData';
import { LevelPlan, NavigationTarget } from '../types/learning';
import { useProgress } from '../store/useProgress';
import { KikoMascot } from '../components/KikoMascot';
import { HankoStamp } from '../components/HankoStamp';
import { playSfx } from '../utils/japaneseAudio';

interface RoadmapScreenProps {
  onNavigate: (target: NavigationTarget) => void;
  onStartExam: (plan: LevelPlan) => void;
}

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({ onNavigate, onStartExam }) => {
  const { progress, completeModule, isLevelUnlocked, isModuleUnlocked, isExamUnlocked } = useProgress();

  const dailyPct = Math.min(100, Math.round((progress.todayMinutes / progress.dailyGoalMinutes) * 100));

  // Find next recommended module
  const nextRec = (() => {
    for (const plan of LEVEL_PLANS) {
      if (!isLevelUnlocked(plan.level)) continue;
      for (const mod of plan.modules) {
        if (!progress.completedModules.includes(mod.id)) {
          return { plan, mod };
        }
      }
    }
    return { plan: LEVEL_PLANS[0], mod: LEVEL_PLANS[0].modules[0] };
  })();

  return (
    <div className="space-y-4 pb-6">
      {/* Welcome & Study Plan Card */}
      <div className="card-tactile p-4 bg-gradient-to-br from-[#FFFFFF] to-[#FFF5F6] border-[#F4CCD2]">
        <div className="flex items-center gap-3">
          <KikoMascot mood="happy" size={64} />
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-extrabold text-[#1B2A4A] leading-tight">
              こんにちは！<span className="text-[#E03E52]">SakuraGo</span>
            </h1>
            <p className="text-xs text-[#5A6478] mt-0.5">
              Rencana belajarmu dari nol (Hiragana/Katakana) hingga JLPT N1!
            </p>
          </div>
        </div>

        {/* Daily goal progress */}
        <div className="mt-3.5 bg-white rounded-2xl border border-[#E7DFD3] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-[#1B2A4A]">
              <Clock className="w-3.5 h-3.5 text-[#E03E52]" />
              Target Harian: {progress.todayMinutes}/{progress.dailyGoalMinutes} menit
            </span>
            <span className="text-[#28966A]">{dailyPct}%</span>
          </div>
          <div className="h-2.5 bg-[#EFE7DA] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#E03E52] to-[#F2A52C] rounded-full transition-all duration-500"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              playSfx('tap');
              onNavigate({
                tab: nextRec.mod.targetTab,
                sub: nextRec.mod.targetSub,
                level: nextRec.plan.level,
                episodeId: nextRec.mod.targetEpisodeId,
              });
            }}
            className="btn-beni w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 mt-1"
          >
            <Play className="w-3.5 h-3.5" />
            Lanjutkan: {nextRec.mod.title} ({nextRec.plan.level})
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mt-3 text-center">
          <div className="bg-white rounded-xl border border-[#E7DFD3] py-2 px-1">
            <p className="text-sm font-extrabold text-[#E03E52]">{progress.masteredKana.length}</p>
            <p className="text-[10px] font-bold text-[#5A6478]">Huruf Dikuasai</p>
          </div>
          <div className="bg-white rounded-xl border border-[#E7DFD3] py-2 px-1">
            <p className="text-sm font-extrabold text-[#28966A]">{progress.masteredKanji.length}</p>
            <p className="text-[10px] font-bold text-[#5A6478]">Kanji Selesai</p>
          </div>
          <div className="bg-white rounded-xl border border-[#E7DFD3] py-2 px-1">
            <p className="text-sm font-extrabold text-[#2E6FBF]">{progress.completedEpisodes.length}/10</p>
            <p className="text-[10px] font-bold text-[#5A6478]">Episode Anime</p>
          </div>
        </div>
      </div>

      {/* Progression Info Banner */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#EEF4FC] border border-[#2E6FBF]/20 text-[11px] text-[#1E4F8F] font-semibold">
        <Sparkles className="w-4 h-4 shrink-0 text-[#2E6FBF]" />
        <span>
          Selesaikan tiap modul lalu lulus <strong>Ujian Akhir Level</strong> untuk membuka jenjang berikutnya (Kana → N5 → N4 → N3 → N2 → N1).
        </span>
      </div>

      {/* Level Path */}
      <div className="space-y-4">
        {LEVEL_PLANS.map((plan) => {
          const unlocked = isLevelUnlocked(plan.level);
          const passed = progress.passedExams.includes(plan.level);
          const moduleIds = plan.modules.map((m) => m.id);
          const doneCount = plan.modules.filter((m) => progress.completedModules.includes(m.id)).length;
          const examReady = isExamUnlocked(plan.level, moduleIds);

          return (
            <div
              key={plan.level}
              className={`card-tactile overflow-hidden transition-all ${unlocked ? '' : 'opacity-75'}`}
            >
              {/* Level Header */}
              <div
                className="px-4 py-3 text-white flex items-center justify-between gap-2"
                style={{ backgroundColor: unlocked ? plan.color : '#8D95A5' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 flex flex-col items-center justify-center leading-none shrink-0 font-jp font-extrabold">
                    <span className="text-xs">{plan.level}</span>
                    <span className="text-[9px] opacity-90">{plan.badgeJp}</span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-extrabold text-sm truncate">{plan.titleId}</h2>
                    <p className="text-[11px] opacity-90 line-clamp-1">{doneCount}/{plan.modules.length} modul selesai</p>
                  </div>
                </div>
                {passed ? (
                  <HankoStamp text="合格" size={44} animate={false} className="bg-white/95 shrink-0" />
                ) : !unlocked ? (
                  <span className="flex items-center gap-1 bg-black/25 px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0">
                    <Lock className="w-3 h-3" />
                    Terkunci
                  </span>
                ) : null}
              </div>

              {/* Modules List */}
              <div className="p-3.5 space-y-2">
                <p className="text-xs text-[#5A6478]">{plan.descriptionId}</p>

                <div className="space-y-1.5 pt-1">
                  {plan.modules.map((mod, mIdx) => {
                    const modUnlocked = isModuleUnlocked(plan.level, mIdx, moduleIds);
                    const modDone = progress.completedModules.includes(mod.id);
                    return (
                      <div
                        key={mod.id}
                        className={`flex items-center gap-2.5 p-2.5 rounded-2xl border transition ${
                          modDone
                            ? 'bg-[#EAF8F1]/70 border-[#28966A]/35'
                            : modUnlocked
                            ? 'bg-[#FBF8F3] border-[#E7DFD3]'
                            : 'bg-[#F3F1ED] border-[#E7DFD3] opacity-65'
                        }`}
                      >
                        <button
                          type="button"
                          disabled={!modUnlocked}
                          onClick={() => {
                            playSfx('tap');
                            onNavigate({
                              tab: mod.targetTab,
                              sub: mod.targetSub,
                              level: plan.level,
                              episodeId: mod.targetEpisodeId,
                            });
                          }}
                          className="flex items-center gap-2.5 flex-1 min-w-0 text-left"
                        >
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                              modDone
                                ? 'bg-[#28966A] text-white'
                                : modUnlocked
                                ? 'bg-white border border-[#E7DFD3] text-[#1B2A4A]'
                                : 'bg-[#E7DFD3] text-[#8D95A5]'
                            }`}
                          >
                            {modDone ? <CheckCircle2 className="w-4 h-4" /> : modUnlocked ? <ChevronRight className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-extrabold text-[#1B2A4A] truncate">{mod.title}</p>
                            <p className="text-[10px] text-[#5A6478] truncate">{mod.subtitle} · +{mod.xpReward} XP</p>
                          </div>
                        </button>

                        {modUnlocked && !modDone && (
                          <button
                            type="button"
                            onClick={() => {
                              completeModule(mod.id, mod.xpReward, mod.estimatedMin);
                              playSfx('correct');
                            }}
                            className="shrink-0 px-2 py-1 rounded-lg bg-white border border-[#28966A]/40 text-[#28966A] text-[10px] font-bold hover:bg-[#EAF8F1]"
                            title="Tandai modul selesai"
                          >
                            Selesai
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Final Exam Button */}
                <button
                  type="button"
                  disabled={!examReady}
                  onClick={() => {
                    playSfx('tap');
                    onStartExam(plan);
                  }}
                  className={`w-full mt-2 py-2.5 px-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                    passed
                      ? 'bg-[#FFF6E5] border border-[#F2A52C] text-[#8A5600]'
                      : examReady
                      ? 'btn-yuzu'
                      : 'bg-[#ECE7DE] text-[#8D95A5] cursor-not-allowed'
                  }`}
                >
                  {examReady ? <Award className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                  {passed
                    ? `Ulangi Ujian Akhir ${plan.level} (Terbaik: ${progress.examScores[plan.level] ?? 100}%)`
                    : examReady
                    ? `Ikuti Ujian Akhir Level ${plan.level} (Lulus ≥ ${plan.passScorePercent}%)`
                    : `Ujian Akhir ${plan.level} — Selesaikan semua modul dulu`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
