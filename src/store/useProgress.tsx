import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { JlptLevel, LEVEL_ORDER, UserProgress } from '../types/learning';

const STORAGE_KEY = 'sakurago_progress_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const defaultProgress: UserProgress = {
  xp: 0,
  streak: 1,
  lastStudyDate: getTodayKey(),
  dailyGoalMinutes: 15,
  todayMinutes: 0,
  unlockedLevels: ['KANA'],
  completedModules: [],
  passedExams: [],
  examScores: {},
  masteredKana: [],
  practicedWriting: [],
  masteredKanji: [],
  masteredVocab: [],
  completedEpisodes: [],
  showFurigana: true,
  showRomaji: true,
  demoUnlockAll: false,
};

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayKey();
    const isSameDay = parsed.lastStudyDate === today;
    return {
      ...defaultProgress,
      ...parsed,
      lastStudyDate: today,
      todayMinutes: isSameDay ? (parsed.todayMinutes ?? 0) : 0,
      unlockedLevels: parsed.unlockedLevels?.length ? parsed.unlockedLevels : ['KANA'],
    };
  } catch {
    return defaultProgress;
  }
}

interface ProgressContextValue {
  progress: UserProgress;
  addXp: (amount: number, minutesAdd?: number) => void;
  markKanaMastered: (char: string) => void;
  markWritingPracticed: (char: string, score: number) => void;
  markKanjiMastered: (char: string) => void;
  markVocabMastered: (id: string) => void;
  markEpisodeCompleted: (id: string) => void;
  completeModule: (moduleId: string, xpReward: number, estimatedMin?: number) => void;
  passLevelExam: (level: JlptLevel, scorePercent: number) => JlptLevel | null;
  isLevelUnlocked: (level: JlptLevel) => boolean;
  isModuleUnlocked: (level: JlptLevel, moduleIndex: number, allLevelModuleIds: string[]) => boolean;
  isExamUnlocked: (level: JlptLevel, allLevelModuleIds: string[]) => boolean;
  updateSettings: (patch: Partial<Pick<UserProgress, 'dailyGoalMinutes' | 'showFurigana' | 'showRomaji' | 'demoUnlockAll'>>) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  const addXp = useCallback((amount: number, minutesAdd = 1) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      todayMinutes: Math.min(180, prev.todayMinutes + minutesAdd),
      lastStudyDate: getTodayKey(),
    }));
  }, []);

  const markKanaMastered = useCallback((char: string) => {
    setProgress((prev) => {
      if (prev.masteredKana.includes(char)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredKana: [...prev.masteredKana, char],
      };
    });
  }, []);

  const markWritingPracticed = useCallback((char: string, score: number) => {
    setProgress((prev) => {
      const already = prev.practicedWriting.includes(char);
      const passed = score >= 55;
      return {
        ...prev,
        xp: prev.xp + (passed ? (already ? 5 : 15) : 3),
        todayMinutes: Math.min(180, prev.todayMinutes + 1),
        practicedWriting: passed && !already ? [...prev.practicedWriting, char] : prev.practicedWriting,
        masteredKana:
          passed && char.length === 1 && /[\u3040-\u30ff]/.test(char) && !prev.masteredKana.includes(char)
            ? [...prev.masteredKana, char]
            : prev.masteredKana,
      };
    });
  }, []);

  const markKanjiMastered = useCallback((char: string) => {
    setProgress((prev) => {
      if (prev.masteredKanji.includes(char)) return prev;
      return {
        ...prev,
        xp: prev.xp + 20,
        todayMinutes: Math.min(180, prev.todayMinutes + 1),
        masteredKanji: [...prev.masteredKanji, char],
      };
    });
  }, []);

  const markVocabMastered = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.masteredVocab.includes(id)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredVocab: [...prev.masteredVocab, id],
      };
    });
  }, []);

  const markEpisodeCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.completedEpisodes.includes(id)) return { ...prev, xp: prev.xp + 15 };
      return {
        ...prev,
        xp: prev.xp + 40,
        todayMinutes: Math.min(180, prev.todayMinutes + 3),
        completedEpisodes: [...prev.completedEpisodes, id],
      };
    });
  }, []);

  const completeModule = useCallback((moduleId: string, xpReward: number, estimatedMin = 3) => {
    setProgress((prev) => {
      if (prev.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        todayMinutes: Math.min(180, prev.todayMinutes + estimatedMin),
        completedModules: [...prev.completedModules, moduleId],
      };
    });
  }, []);

  const passLevelExam = useCallback((level: JlptLevel, scorePercent: number): JlptLevel | null => {
    const idx = LEVEL_ORDER.indexOf(level);
    const nextLevel = idx >= 0 && idx < LEVEL_ORDER.length - 1 ? LEVEL_ORDER[idx + 1] : null;
    setProgress((prev) => {
      const unlocked = new Set<JlptLevel>(prev.unlockedLevels);
      unlocked.add(level);
      if (nextLevel) unlocked.add(nextLevel);
      const passed = new Set<JlptLevel>(prev.passedExams);
      passed.add(level);
      const prevBest = prev.examScores[level] ?? 0;
      return {
        ...prev,
        xp: prev.xp + 120,
        todayMinutes: Math.min(180, prev.todayMinutes + 5),
        unlockedLevels: Array.from(unlocked),
        passedExams: Array.from(passed),
        examScores: { ...prev.examScores, [level]: Math.max(prevBest, scorePercent) },
      };
    });
    return nextLevel;
  }, []);

  const isLevelUnlocked = useCallback(
    (level: JlptLevel) => {
      if (progress.demoUnlockAll) return true;
      return progress.unlockedLevels.includes(level);
    },
    [progress.demoUnlockAll, progress.unlockedLevels]
  );

  const isModuleUnlocked = useCallback(
    (level: JlptLevel, moduleIndex: number, allLevelModuleIds: string[]) => {
      if (progress.demoUnlockAll) return true;
      if (!progress.unlockedLevels.includes(level)) return false;
      if (moduleIndex === 0) return true;
      const prevId = allLevelModuleIds[moduleIndex - 1];
      return progress.completedModules.includes(prevId);
    },
    [progress.demoUnlockAll, progress.unlockedLevels, progress.completedModules]
  );

  const isExamUnlocked = useCallback(
    (level: JlptLevel, allLevelModuleIds: string[]) => {
      if (progress.demoUnlockAll) return true;
      if (!progress.unlockedLevels.includes(level)) return false;
      return allLevelModuleIds.every((id) => progress.completedModules.includes(id));
    },
    [progress.demoUnlockAll, progress.unlockedLevels, progress.completedModules]
  );

  const updateSettings = useCallback(
    (patch: Partial<Pick<UserProgress, 'dailyGoalMinutes' | 'showFurigana' | 'showRomaji' | 'demoUnlockAll'>>) => {
      setProgress((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh = { ...defaultProgress, lastStudyDate: getTodayKey() };
    setProgress(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        addXp,
        markKanaMastered,
        markWritingPracticed,
        markKanjiMastered,
        markVocabMastered,
        markEpisodeCompleted,
        completeModule,
        passLevelExam,
        isLevelUnlocked,
        isModuleUnlocked,
        isExamUnlocked,
        updateSettings,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
