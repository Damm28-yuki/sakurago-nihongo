import { LEVEL_PLANS } from './curriculumData';
import { JlptLevel, LevelPlan, NavigationTarget, UserProgress } from '../types/learning';
import { SenseiSpeechSegment } from '../utils/japaneseAudio';

export interface GreetingOption {
  jp: string;
  romaji: string;
  id: string;
}

export interface GreetingChallenge {
  periodLabel: string;
  senseiLineId: string;
  senseiLineJp: string;
  promptId: string;
  correctOption: GreetingOption;
  options: GreetingOption[];
  successFeedbackId: string;
}

export function getGreetingChallenge(now: Date = new Date()): GreetingChallenge {
  const hour = now.getHours();

  if (hour >= 4 && hour < 11) {
    const correct: GreetingOption = { jp: 'おはようございます', romaji: 'Ohayou gozaimasu', id: 'Selamat pagi (sopan)' };
    return {
      periodLabel: 'Pagi',
      senseiLineId: 'Selamat pagi! Semangat belajar hari ini bersama Sensei Indah ya. Sebelum mulai, ayo jawab sapaan pagi ke Sensei dalam bahasa Jepang!',
      senseiLineJp: 'おはようございます！',
      promptId: 'Ucapan sopan saat bertemu Sensei di PAGI hari adalah:',
      correctOption: correct,
      options: [
        correct,
        { jp: 'こんばんは', romaji: 'Konbanwa', id: 'Selamat malam' },
        { jp: 'おやすみなさい', romaji: 'Oyasuminasai', id: 'Selamat tidur' },
        { jp: 'さようなら', romaji: 'Sayounara', id: 'Selamat tinggal' },
      ],
      successFeedbackId: 'Hebat! おはようございます itu sopan banget untuk menyapa Sensei dan orang yang lebih tua di pagi hari!',
    };
  }

  if (hour >= 11 && hour < 18) {
    const correct: GreetingOption = { jp: 'こんにちは', romaji: 'Konnichiwa', id: 'Halo / Selamat siang' };
    return {
      periodLabel: 'Siang',
      senseiLineId: 'Selamat siang! Yuk rehat sebentar sambil latihan bahasa Jepang bareng Sensei Indah. Coba jawab sapaan siang dulu ya!',
      senseiLineJp: 'こんにちは！',
      promptId: 'Saat bertemu Sensei atau teman di SIANG hari, kamu mengucapkan:',
      correctOption: correct,
      options: [
        { jp: 'おはようございます', romaji: 'Ohayou gozaimasu', id: 'Selamat pagi' },
        correct,
        { jp: 'いただきます', romaji: 'Itadakimasu', id: 'Selamat makan' },
        { jp: 'ただいま', romaji: 'Tadaima', id: 'Saya pulang' },
      ],
      successFeedbackId: 'Mantap! こんにちは adalah sapaan paling pas untuk siang hingga sore hari!',
    };
  }

  const correct: GreetingOption = { jp: 'こんばんは', romaji: 'Konbanwa', id: 'Selamat malam' };
  return {
    periodLabel: 'Malam',
    senseiLineId: 'Selamat malam! Wah kamu rajin sekali menyempatkan belajar malam ini. Sebelum mulai, bagaimana menyapa Sensei saat bertemu di malam hari?',
    senseiLineJp: 'こんばんは！',
    promptId: 'Sapaan bahasa Jepang saat bertemu di MALAM hari adalah:',
    correctOption: correct,
    options: [
      { jp: 'おはよう', romaji: 'Ohayou', id: 'Pagi (santai)' },
      { jp: 'こんにちは', romaji: 'Konnichiwa', id: 'Selamat siang' },
      correct,
      { jp: 'いってきます', romaji: 'Ittekimasu', id: 'Saya berangkat' },
    ],
    successFeedbackId: 'Keren banget! こんばんは dipakai saat bertemu malam hari. (Kalau sebelum tidur baru おやすみなさい ya!)',
  };
}

export const MEETING_GREETING_OPTIONS: { correct: GreetingOption; options: GreetingOption[] } = {
  correct: { jp: 'よろしくお願いします', romaji: 'Yoroshiku onegai shimasu', id: 'Mohon bimbingannya / Salam kenal' },
  options: [
    { jp: 'よろしくお願いします', romaji: 'Yoroshiku onegai shimasu', id: 'Mohon bimbingannya' },
    { jp: 'ごちそうさまでした', romaji: 'Gochisousama deshita', id: 'Terima kasih atas makanannya' },
    { jp: 'おじゃまします', romaji: 'Ojama shimasu', id: 'Permisi masuk rumah' },
    { jp: 'おかえりなさい', romaji: 'Okaerinasai', id: 'Selamat datang kembali' },
  ],
};

export interface HomeworkItem {
  id: string;
  label: string;
  detail: string;
  done: boolean;
  target: NavigationTarget;
}

export interface TodayLessonBrief {
  activeLevel: JlptLevel;
  todayTopic: {
    title: string;
    subtitle: string;
    target: NavigationTarget;
  };
  homeworkList: HomeworkItem[];
  todayTest: {
    title: string;
    subtitle: string;
    isExam: boolean;
    examPlan?: LevelPlan;
    target: NavigationTarget;
  };
  spokenSegments: SenseiSpeechSegment[];
}

export function buildTodayLessonBrief(progress: UserProgress): TodayLessonBrief {
  // Determine active level & next module
  let activePlan: LevelPlan = LEVEL_PLANS[0];
  for (const plan of LEVEL_PLANS) {
    if (progress.unlockedLevels.includes(plan.level) || progress.demoUnlockAll) {
      const hasIncomplete = plan.modules.some((m) => !progress.completedModules.includes(m.id));
      activePlan = plan;
      if (hasIncomplete) break;
    }
  }

  const nextMod =
    activePlan.modules.find((m) => !progress.completedModules.includes(m.id)) ?? activePlan.modules[0];

  const allModsDone = activePlan.modules.every((m) => progress.completedModules.includes(m.id));

  const homeworkList: HomeworkItem[] = [
    {
      id: 'hw-write',
      label: 'PR 1: Latihan menulis di kanvas',
      detail: progress.practicedWriting.length >= 2
        ? `Sudah menulis ${progress.practicedWriting.length} huruf — keren!`
        : 'Tulis minimal 2 huruf Hiragana/Kanji & cek skornya.',
      done: progress.practicedWriting.length >= 2,
      target: activePlan.level === 'KANA'
        ? { tab: 'kana', sub: 'hiragana' }
        : { tab: 'kanji', sub: 'kanji', level: activePlan.level },
    },
    {
      id: 'hw-master',
      label: activePlan.level === 'KANA' ? 'PR 2: Hafalkan 3 huruf Kana' : `PR 2: Hafalkan Kanji/Kosakata ${activePlan.level}`,
      detail: activePlan.level === 'KANA'
        ? `Progres saat ini: ${progress.masteredKana.length}/3 huruf.`
        : `Kanji dikuasai: ${progress.masteredKanji.length}, Kosakata: ${progress.masteredVocab.length}.`,
      done: activePlan.level === 'KANA'
        ? progress.masteredKana.length >= 3
        : progress.masteredKanji.length >= 2 || progress.masteredVocab.length >= 3,
      target: activePlan.level === 'KANA'
        ? { tab: 'kana', sub: 'hiragana' }
        : { tab: 'kanji', sub: 'vocab', level: activePlan.level },
    },
    {
      id: 'hw-anime',
      label: 'PR 3: Tonton 1 Video Animasi Percakapan',
      detail: progress.completedEpisodes.length >= 1
        ? `Selesai ${progress.completedEpisodes.length}/10 episode anime!`
        : 'Tonton episode Di Sekolah atau Di Konbini sampai selesai.',
      done: progress.completedEpisodes.length >= 1,
      target: { tab: 'anime', episodeId: progress.completedEpisodes.length === 0 ? 'ep-sekolah' : 'ep-konbini' },
    },
  ];

  const pendingPr = homeworkList.filter((h) => !h.done).length;

  const todayTest = allModsDone
    ? {
        title: `Ujian Akhir Level ${activePlan.level}`,
        subtitle: `Semua modul ${activePlan.level} selesai! Lulus ≥ ${activePlan.passScorePercent}% untuk membuka level berikutnya.`,
        isExam: true,
        examPlan: activePlan,
        target: { tab: 'roadmap' as const },
      }
    : {
        title: activePlan.level === 'KANA' ? 'Kuis Menghafal Huruf' : `Kuis & Susun Kalimat ${activePlan.level}`,
        subtitle: activePlan.level === 'KANA'
          ? 'Uji hafalan Hiragana & Katakana langsung di tab Huruf.'
          : 'Kerjakan kuis Kanji/Kosakata dan susun kalimat di tab Latihan.',
        isExam: false,
        target: activePlan.level === 'KANA'
          ? { tab: 'kana' as const, sub: 'hiragana' }
          : { tab: 'practice' as const, sub: 'grammar', level: activePlan.level },
      };

  const spokenSegments: SenseiSpeechSegment[] = [
    {
      lang: 'id',
      text: `Hari ini kamu berada di level ${activePlan.level}. Topik utama yang harus kamu pelajari adalah ${nextMod.title}.`,
    },
    {
      lang: 'id',
      text: pendingPr > 0
        ? `Ada ${pendingPr} PR yang masih menunggu, mulai dari ${homeworkList.find((h) => !h.done)?.label ?? homeworkList[0].label}. Setelah itu jangan lupa kerjakan ${todayTest.title} ya!`
        : `Hebat, semua PR hari ini sudah beres! Lanjutkan langsung ke ${todayTest.title}.`,
    },
    {
      lang: 'ja',
      text: 'いっしょに がんばりましょう！',
      rate: 0.9,
      pitch: 1.15,
    },
  ];

  return {
    activeLevel: activePlan.level,
    todayTopic: {
      title: nextMod.title,
      subtitle: nextMod.subtitle,
      target: {
        tab: nextMod.targetTab,
        sub: nextMod.targetSub,
        level: activePlan.level,
        episodeId: nextMod.targetEpisodeId,
      },
    },
    homeworkList,
    todayTest,
    spokenSegments,
  };
}

export function getAbsenceDialogue(
  status: 'strict' | 'angry' | 'excused',
  missedDays: number,
  excuseReason?: string
): { headline: string; messageId: string; jpLine: string; segments: SenseiSpeechSegment[] } {
  if (status === 'excused') {
    const reasonText = excuseReason || 'keperluan penting';
    return {
      headline: `Welcome back! (${missedDays} hari izin)`,
      messageId: `Sensei Indah sudah terima keterangan izinmu soal "${reasonText}". Tidak apa-apa kok, sekarang kita lanjutkan belajar pelan-pelan ya!`,
      jpLine: 'おかえりなさい！むりしないでね。',
      segments: [
        { lang: 'id', text: `Sensei Indah sudah terima keterangan izinmu soal ${reasonText}. Tidak apa-apa, sekarang kita lanjut belajar pelan-pelan ya!` },
        { lang: 'ja', text: 'おかえりなさい！むりしないでね。', rate: 0.92, pitch: 1.12 },
      ],
    };
  }

  if (status === 'angry') {
    return {
      headline: `Sensei Indah Marah! (${missedDays} Hari Bolos!)`,
      messageId: `Heh! Sudah ${missedDays} hari kamu tidak masuk kelas tanpa kabar sama sekali! Sensei sampai menunggu terus lho! Lain kali wajib kirim izin kalau berhalangan. Sekarang minta maaf dulu ke Sensei sebelum masuk kelas!`,
      jpLine: 'もう！どうして やすんだの？',
      segments: [
        { lang: 'ja', text: 'もう！どうして やすんだの？', rate: 0.96, pitch: 1.2 },
        { lang: 'id', text: `Sudah ${missedDays} hari kamu tidak belajar tanpa keterangan sama sekali! Sensei Indah marah nih! Lain kali wajib isi izin kalau sibuk. Ayo minta maaf dulu dalam bahasa Jepang!` },
      ],
    };
  }

  return {
    headline: `Sensei Indah Kesal (${missedDays} Hari Tanpa Kabar)`,
    messageId: `Kamu sudah ${missedDays} hari tidak membuka kelas dan belum kirim keterangan izin. Jangan sampai hafalan Kana dan Kanji-mu lupa ya! Ayo berjanji rajin belajar lagi.`,
    jpLine: 'ちょっと！まいにち べんきょうしてね！',
    segments: [
      { lang: 'ja', text: 'ちょっと！まいにち べんきょうしてね！', rate: 0.94, pitch: 1.15 },
      { lang: 'id', text: `Kamu sudah ${missedDays} hari tidak belajar tanpa keterangan. Jangan sampai hafalanmu lupa ya! Ucapkan maaf dulu lalu kita lanjut kelas.` },
    ],
  };
}
