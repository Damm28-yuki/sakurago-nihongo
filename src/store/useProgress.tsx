import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { JlptLevel, LEVEL_ORDER, SenseiOutfit, SenseiSchedule, UserProgress } from '../types/learning';
import { SENSEI_OUTFITS } from '../data/senseiOutfits';

const STORAGE_KEY = 'sakurago_progress_v1';

export const getTodayKey = () => new Date().toISOString().slice(0, 10);

export function addDaysToDateKey(base: string, days: number): string {
  const d = new Date(`${base}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function diffDays(fromKey: string, toKey: string): number {
  const a = new Date(`${fromKey}T00:00:00`).getTime();
  const b = new Date(`${toKey}T00:00:00`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.floor((b - a) / 86400000));
}

const defaultSensei = (): SenseiSchedule => ({
  reminderEnabled: true,
  reminderMode: 'scheduled',
  reminderTime: '19:30',
  reminderDays: [1, 2, 3, 4, 5],
  lastActiveDate: getTodayKey(),
  simulatedMissedDays: null,
  excuseNote: null,
  lastGreetingCheckedDate: null,
  apologizedDate: null,
  accessory: 'antlers',
  outfit: 'antlers-striped',
  autoRotateOutfit: true,
});

const defaultProgress = (): UserProgress => ({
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
  sensei: defaultSensei(),
});

function loadProgress(): UserProgress {
  const fresh = defaultProgress();
  if (typeof window === 'undefined') return fresh;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayKey();
    const isSameDay = parsed.lastStudyDate === today;
    return {
      ...fresh,
      ...parsed,
      lastStudyDate: today,
      todayMinutes: isSameDay ? (parsed.todayMinutes ?? 0) : 0,
      unlockedLevels: parsed.unlockedLevels?.length ? parsed.unlockedLevels : ['KANA'],
      sensei: {
        ...defaultSensei(),
        ...(parsed.sensei ?? {}),
        lastActiveDate: parsed.sensei?.lastActiveDate ?? parsed.lastStudyDate ?? today,
      },
    };
  } catch {
    return fresh;
  }
}

export interface AbsenceInfo {
  missedDays: number;
  hasValidExcuse: boolean;
  status: 'normal' | 'strict' | 'angry' | 'excused';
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
  updateSensei: (patch: Partial<SenseiSchedule>) => void;
  rotateOutfit: () => SenseiOutfit;
  submitExcuse: (reason: string, days: number) => void;
  clearExcuse: () => void;
  markGreetingPassed: () => void;
  markApologized: () => void;
  getAbsenceInfo: () => AbsenceInfo;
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

  const touchActive = (sensei: SenseiSchedule): SenseiSchedule => ({
    ...sensei,
    lastActiveDate: getTodayKey(),
  });

  const addXp = useCallback((amount: number, minutesAdd = 1) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      todayMinutes: Math.min(180, prev.todayMinutes + minutesAdd),
      lastStudyDate: getTodayKey(),
      sensei: touchActive(prev.sensei),
    }));
  }, []);

  const markKanaMastered = useCallback((char: string) => {
    setProgress((prev) => {
      if (prev.masteredKana.includes(char)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredKana: [...prev.masteredKana, char],
        sensei: touchActive(prev.sensei),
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
        sensei: touchActive(prev.sensei),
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
        sensei: touchActive(prev.sensei),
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
        sensei: touchActive(prev.sensei),
      };
    });
  }, []);

  const markEpisodeCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      if (prev.completedEpisodes.includes(id)) {
        return { ...prev, xp: prev.xp + 15, sensei: touchActive(prev.sensei) };
      }
      return {
        ...prev,
        xp: prev.xp + 40,
        todayMinutes: Math.min(180, prev.todayMinutes + 3),
        completedEpisodes: [...prev.completedEpisodes, id],
        sensei: touchActive(prev.sensei),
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
        sensei: touchActive(prev.sensei),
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
        sensei: touchActive(prev.sensei),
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

  const updateSensei = useCallback((patch: Partial<SenseiSchedule>) => {
    setProgress((prev) => ({
      ...prev,
      sensei: { ...prev.sensei, ...patch },
    }));
  }, []);

  const rotateOutfit = useCallback((): SenseiOutfit => {
    let picked: SenseiOutfit = 'charcoal-knit';
    setProgress((prev) => {
      const idx = SENSEI_OUTFITS.findIndex((o) => o.id === prev.sensei.outfit);
      const next = SENSEI_OUTFITS[(idx + 1) % SENSEI_OUTFITS.length];
      picked = next.id;
      return {
        ...prev,
        sensei: { ...prev.sensei, outfit: next.id },
      };
    });
    return picked;
  }, []);

  const submitExcuse = useCallback((reason: string, days: number) => {
    const today = getTodayKey();
    const untilDate = addDaysToDateKey(today, Math.max(1, days));
    setProgress((prev) => ({
      ...prev,
      sensei: {
        ...prev.sensei,
        excuseNote: { reason: reason.trim() || 'Ada keperluan mendesak', untilDate, createdAt: today },
      },
    }));
  }, []);

  const clearExcuse = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      sensei: { ...prev.sensei, excuseNote: null },
    }));
  }, []);

  const markGreetingPassed = useCallback(() => {
    const today = getTodayKey();
    setProgress((prev) => {
      const alreadyToday = prev.sensei.lastGreetingCheckedDate === today;
      return {
        ...prev,
        xp: alreadyToday ? prev.xp : prev.xp + 15,
        todayMinutes: alreadyToday ? prev.todayMinutes : Math.min(180, prev.todayMinutes + 1),
        sensei: {
          ...prev.sensei,
          lastGreetingCheckedDate: today,
          lastActiveDate: today,
        },
      };
    });
  }, []);

  const markApologized = useCallback(() => {
    const today = getTodayKey();
    setProgress((prev) => ({
      ...prev,
      sensei: {
        ...prev.sensei,
        apologizedDate: today,
        lastActiveDate: today,
        simulatedMissedDays: 0,
      },
    }));
  }, []);

  const getAbsenceInfo = useCallback((): AbsenceInfo => {
    const today = getTodayKey();
    const missedDays =
      progress.sensei.simulatedMissedDays !== null
        ? progress.sensei.simulatedMissedDays
        : diffDays(progress.sensei.lastActiveDate, today);
    const hasValidExcuse = Boolean(
      progress.sensei.excuseNote && progress.sensei.excuseNote.untilDate >= today
    );

    if (missedDays >= 3 && hasValidExcuse) {
      return { missedDays, hasValidExcuse: true, status: 'excused' };
    }
    if (missedDays >= 4) {
      return { missedDays, hasValidExcuse: false, status: 'angry' };
    }
    if (missedDays >= 3) {
      return { missedDays, hasValidExcuse: false, status: 'strict' };
    }
    return { missedDays, hasValidExcuse, status: 'normal' };
  }, [progress.sensei]);

  const resetProgress = useCallback(() => {
    const fresh = defaultProgress();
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
        updateSensei,
        rotateOutfit,
        submitExcuse,
        clearExcuse,
        markGreetingPassed,
        markApologized,
        getAbsenceInfo,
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
