export type JlptLevel = 'KANA' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export type AppTab = 'roadmap' | 'kana' | 'kanji' | 'anime' | 'practice';

export const LEVEL_ORDER: JlptLevel[] = ['KANA', 'N5', 'N4', 'N3', 'N2', 'N1'];

export interface KanaChar {
  char: string;
  romaji: string;
  type: 'hiragana' | 'katakana';
  group: 'basic' | 'dakuten' | 'yoon';
  row: string;
  strokeCount: number;
  mnemonicId: string;
  exampleWord: { jp: string; romaji: string; id: string };
  strokes?: string[]; // normalized SVG paths in 0..100 viewBox
}

export interface KanjiCompound {
  word: string;
  reading: string;
  romaji: string;
  meaningId: string;
}

export interface KanjiItem {
  char: string;
  level: Exclude<JlptLevel, 'KANA'>;
  meaningId: string;
  onyomi: string[];
  kunyomi: string[];
  strokeCount: number;
  radical: string;
  mnemonicId: string;
  whenToUseId: string;
  compounds: KanjiCompound[];
  example: {
    jp: string;
    furigana: string;
    romaji: string;
    id: string;
  };
  strokes?: string[];
}

export interface VocabItem {
  id: string;
  level: Exclude<JlptLevel, 'KANA'>;
  category: string;
  jp: string;
  reading: string;
  romaji: string;
  meaningId: string;
  exampleJp: string;
  exampleId: string;
}

export interface SentenceToken {
  jp: string;
  reading: string;
  romaji: string;
  role: 'subjek' | 'objek' | 'partikel' | 'kata-kerja' | 'keterangan' | 'sifat' | 'akhiran';
}

export interface SentenceExercise {
  id: string;
  promptId: string;
  hintId: string;
  correctTokens: SentenceToken[];
  distractors: SentenceToken[];
}

export interface GrammarLesson {
  id: string;
  level: Exclude<JlptLevel, 'KANA'>;
  pattern: string;
  titleId: string;
  formula: string;
  explanationId: string;
  nuanceTip: string;
  examples: { jp: string; furigana: string; romaji: string; id: string }[];
  exercises: SentenceExercise[];
}

export type SceneType =
  | 'sekolah'
  | 'rumah'
  | 'jalan'
  | 'konbini'
  | 'stasiun'
  | 'kereta'
  | 'halte-bus'
  | 'pasar'
  | 'bandara'
  | 'restoran'
  | 'kafe'
  | 'rumah-sakit'
  | 'hotel'
  | 'kantor'
  | 'taman'
  | 'kuil'
  | 'mal'
  | 'perpustakaan'
  | 'onsen'
  | 'pantai';

export type EpisodeCategory =
  | 'Harian'
  | 'Transportasi'
  | 'Kuliner'
  | 'Belanja'
  | 'Wisata'
  | 'Sekolah'
  | 'Darurat'
  | 'Bisnis';

export interface EpisodeCharacter {
  name: string;
  roleId: string;
  hairColor: string;
  outfitColor: string;
  skinTone: string;
  accentColor: string;
  pitch: number;
  gender: 'f' | 'm';
}

export interface RoleplayChoice {
  jp: string;
  reading: string;
  romaji: string;
  id: string;
  isBest: boolean;
  feedbackId: string;
}

export interface DialogueLine {
  speakerIndex: 0 | 1;
  jp: string;
  furigana: string;
  romaji: string;
  id: string;
  emotion: 'happy' | 'curious' | 'polite' | 'excited' | 'neutral' | 'grateful';
  keyVocab: { word: string; reading: string; meaning: string }[];
  grammarNote?: string;
  roleplayChoices?: RoleplayChoice[];
}

export interface AnimeEpisode {
  id: string;
  sceneType: SceneType;
  category?: EpisodeCategory;
  level: Exclude<JlptLevel, 'KANA'>;
  titleId: string;
  titleJp: string;
  subtitleId: string;
  durationLabel: string;
  characters: [EpisodeCharacter, EpisodeCharacter];
  lines: DialogueLine[];
}

export interface PitchPair {
  id: string;
  word: string;
  reading: string;
  meaningA: string;
  meaningB: string;
  patternA: number[]; // 0 = low, 1 = high per mora
  patternB: number[];
  moras: string[];
  labelA: string;
  labelB: string;
  tipId: string;
}

export interface PronunciationItem {
  id: string;
  level: JlptLevel;
  category: string;
  jp: string;
  reading: string;
  romaji: string;
  idText: string;
  tipId: string;
}

export interface StudyModule {
  id: string;
  level: JlptLevel;
  title: string;
  subtitle: string;
  type: 'kana' | 'kanji' | 'vocab' | 'grammar' | 'anime' | 'pronunciation';
  xpReward: number;
  targetTab: AppTab;
  targetSub?: string;
  targetEpisodeId?: string;
  estimatedMin: number;
}

export interface ExamQuestion {
  id: string;
  kind: 'meaning' | 'reading' | 'usage' | 'grammar' | 'listen' | 'kana';
  prompt: string;
  displayJp?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface LevelPlan {
  level: JlptLevel;
  titleId: string;
  badgeJp: string;
  descriptionId: string;
  color: string;
  modules: StudyModule[];
  passScorePercent: number;
  examQuestions: ExamQuestion[];
}

export interface NavigationTarget {
  tab: AppTab;
  sub?: string;
  level?: JlptLevel;
  episodeId?: string;
}

export type SenseiMood =
  | 'greeting'
  | 'curious'
  | 'happy'
  | 'teaching'
  | 'praising'
  | 'strict'
  | 'angry'
  | 'understanding';

export type SenseiOutfit =
  | 'antlers-striped'
  | 'charcoal-knit'
  | 'white-shirt-antlers'
  | 'olive-crochet'
  | 'sakura-kimono'
  | 'sensei-blazer';

export interface ExcuseNote {
  reason: string;
  untilDate: string; // YYYY-MM-DD
  createdAt: string;
}

export interface SenseiSchedule {
  reminderEnabled: boolean;
  reminderMode: 'scheduled' | 'anytime';
  reminderTime: string; // "HH:MM", default "19:30"
  reminderDays: number[]; // 0=Min .. 6=Sab
  lastActiveDate: string; // YYYY-MM-DD
  simulatedMissedDays: number | null;
  excuseNote: ExcuseNote | null;
  lastGreetingCheckedDate: string | null;
  apologizedDate: string | null;
  accessory: 'antlers' | 'sakura';
  outfit: SenseiOutfit;
  autoRotateOutfit: boolean;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastStudyDate: string;
  dailyGoalMinutes: number;
  todayMinutes: number;
  unlockedLevels: JlptLevel[];
  completedModules: string[];
  passedExams: JlptLevel[];
  examScores: Partial<Record<JlptLevel, number>>;
  masteredKana: string[];
  practicedWriting: string[];
  masteredKanji: string[];
  masteredVocab: string[];
  completedEpisodes: string[];
  showFurigana: boolean;
  showRomaji: boolean;
  demoUnlockAll: boolean;
  sensei: SenseiSchedule;
}
