import React, { useEffect, useRef, useState } from 'react';
import {
  Map,
  Languages,
  BookOpen,
  Film,
  Mic,
  Flame,
  Sparkles,
  Download,
  Settings,
  Smartphone,
  Maximize2,
  Bell,
} from 'lucide-react';
import { AppTab, JlptLevel, LevelPlan, NavigationTarget } from './types/learning';
import { getTodayKey, ProgressProvider, useProgress } from './store/useProgress';
import { RoadmapScreen } from './screens/RoadmapScreen';
import { KanaScreen } from './screens/KanaScreen';
import { KanjiVocabScreen } from './screens/KanjiVocabScreen';
import { AnimeScreen } from './screens/AnimeScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { ExamModal } from './components/ExamModal';
import { InstallPwaModal } from './components/InstallPwaModal';
import { SettingsModal } from './components/SettingsModal';
import { SenseiClassModal } from './components/SenseiClassModal';
import { ClassReminderModal } from './components/ClassReminderModal';
import { SenseiGalleryModal } from './components/SenseiGalleryModal';
import { playSfx } from './utils/japaneseAudio';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

const NAV_ITEMS: { id: AppTab; label: string; jp: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'roadmap', label: 'Jalur', jp: '計画', icon: Map },
  { id: 'kana', label: 'Huruf', jp: '仮名', icon: Languages },
  { id: 'kanji', label: 'Kanji', jp: '漢字', icon: BookOpen },
  { id: 'anime', label: 'Anime', jp: '会話', icon: Film },
  { id: 'practice', label: 'Latihan', jp: '発音', icon: Mic },
];

const AppShell: React.FC = () => {
  const { progress, passLevelExam, getAbsenceInfo, rotateOutfit } = useProgress();
  const [tab, setTab] = useState<AppTab>('roadmap');
  const [navTarget, setNavTarget] = useState<NavigationTarget | null>(null);
  const [activeExam, setActiveExam] = useState<LevelPlan | null>(null);
  const [showInstall, setShowInstall] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSenseiClass, setShowSenseiClass] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [showSenseiGallery, setShowSenseiGallery] = useState(false);
  const [classBellBanner, setClassBellBanner] = useState(false);
  const [phoneFrame, setPhoneFrame] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const didAutoOpenRef = useRef(false);
  const lastRungMinuteRef = useRef<string>('');

  const absence = getAbsenceInfo();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Auto-rotate Sensei Indah's costume once per app session (close & reopen = new outfit!)
  useEffect(() => {
    if (progress.sensei.autoRotateOutfit) {
      try {
        if (!window.sessionStorage.getItem('sakurago_outfit_rotated')) {
          window.sessionStorage.setItem('sakurago_outfit_rotated', '1');
          rotateOutfit();
        }
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  // Auto-open Sensei Indah greeting / absence modal once per app launch if not checked today or angry
  useEffect(() => {
    if (didAutoOpenRef.current) return;
    didAutoOpenRef.current = true;
    const today = getTodayKey();
    const shouldGreet =
      progress.sensei.lastGreetingCheckedDate !== today ||
      absence.status === 'angry' ||
      absence.status === 'strict';
    if (shouldGreet) {
      const t = window.setTimeout(() => setShowSenseiClass(true), 450);
      return () => window.clearTimeout(t);
    }
  }, [progress.sensei.lastGreetingCheckedDate, absence.status]);

  // Live class reminder bell checker (every 30s while app is open)
  useEffect(() => {
    const id = window.setInterval(() => {
      const s = progress.sensei;
      if (!s.reminderEnabled || s.reminderMode !== 'scheduled') return;
      const now = new Date();
      const day = now.getDay();
      if (!s.reminderDays.includes(day)) return;
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (hhmm === s.reminderTime && lastRungMinuteRef.current !== `${getTodayKey()}-${hhmm}`) {
        lastRungMinuteRef.current = `${getTodayKey()}-${hhmm}`;
        playSfx('bell');
        setClassBellBanner(true);
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification('Bel Kelas SakuraGo — Sensei Indah', {
              body: 'Waktunya belajar bahasa Jepang! Jangan sampai bolos ya.',
              icon: '/icon-192.png',
            });
          } catch {
            // ignore
          }
        }
      }
    }, 30000);
    return () => window.clearInterval(id);
  }, [progress.sensei]);

  const handleNavigate = (target: NavigationTarget) => {
    setNavTarget(target);
    setTab(target.tab);
  };

  const highestUnlocked: JlptLevel =
    progress.unlockedLevels[progress.unlockedLevels.length - 1] ?? 'KANA';

  return (
    <div className="min-h-screen w-full desk-backdrop flex flex-col items-center justify-center sm:py-5 sm:px-4">
      {/* Desktop Preview Toolbar */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[440px] mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-[#E03E52] text-white font-jp font-extrabold text-sm flex items-center justify-center shadow-sm">
            あ
          </span>
          <span className="text-xs font-extrabold text-[#1B2A4A]">SakuraGo Mobile Preview</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowInstall(true)}
            className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DFD3] text-[11px] font-bold text-[#28966A] flex items-center gap-1 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Instal HP
          </button>
          <button
            type="button"
            onClick={() => setPhoneFrame((v) => !v)}
            className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E7DFD3] text-[11px] font-bold text-[#1B2A4A] flex items-center gap-1 shadow-sm"
          >
            {phoneFrame ? <Maximize2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            {phoneFrame ? 'Penuh' : 'Mode HP'}
          </button>
        </div>
      </div>

      {/* App Container (Native full-screen on mobile, optional sleek phone frame on desktop) */}
      <div
        className={`relative w-full washi-pattern flex flex-col overflow-hidden ${
          phoneFrame
            ? 'h-screen sm:h-[812px] sm:max-w-[430px] sm:rounded-[38px] sm:border-[10px] sm:border-[#1B2A4A] sm:shadow-[0_24px_64px_rgba(27,42,74,0.28)]'
            : 'h-screen max-w-[680px] sm:rounded-3xl sm:border sm:border-[#E7DFD3] sm:shadow-xl'
        }`}
      >
        {/* Top Notch accent in desktop phone frame */}
        {phoneFrame && (
          <div className="hidden sm:flex justify-center pt-1.5 pb-0.5 bg-[#FFFDF8]">
            <div className="w-24 h-4 rounded-full bg-[#1B2A4A]" />
          </div>
        )}

        {/* Sticky Top Status Bar */}
        <header className="safe-top bg-[#FFFDF8]/95 backdrop-blur border-b border-[#E7DFD3] px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#E03E52] text-white font-brush font-semibold text-lg flex items-center justify-center shadow-[0_2px_0_#B62A3C] shrink-0">
              あ
            </div>
            <div className="leading-none">
              <span className="font-extrabold text-sm text-[#1B2A4A] block">SakuraGo</span>
              <span className="text-[10px] font-bold text-[#28966A]">Level {highestUnlocked}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="px-2 py-1 rounded-full bg-[#FFF3E0] text-[#C86D00] text-[11px] font-extrabold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 fill-[#F2A52C] text-[#F2A52C]" />
              {progress.streak}
            </span>
            <span className="px-2 py-1 rounded-full bg-[#FCE7EA] text-[#E03E52] text-[11px] font-extrabold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {progress.xp} XP
            </span>
            <button
              type="button"
              onClick={() => setShowReminder(true)}
              className="relative p-1.5 rounded-xl bg-white border border-[#E7DFD3] text-[#1B2A4A]"
              aria-label="Jadwal dan Pengingat Kelas"
              title="Jadwal Kelas & Izin"
            >
              <Bell className="w-4 h-4" />
              {(absence.status === 'angry' || absence.status === 'strict' || classBellBanner) && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#E03E52] border border-white absolute -top-0.5 -right-0.5 animate-pulse" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowInstall(true)}
              className="sm:hidden p-1.5 rounded-xl bg-white border border-[#E7DFD3] text-[#28966A]"
              aria-label="Instal aplikasi"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="p-1.5 rounded-xl bg-white border border-[#E7DFD3] text-[#1B2A4A]"
              aria-label="Pengaturan"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Live Class Bell Banner */}
        {classBellBanner && (
          <div className="bg-[#E03E52] text-white px-3.5 py-2 flex items-center justify-between gap-2 text-xs font-bold shrink-0">
            <span>Bel kelas berbunyi! Sensei Indah sudah menunggu.</span>
            <button
              type="button"
              onClick={() => {
                setClassBellBanner(false);
                setShowSenseiClass(true);
              }}
              className="bg-white text-[#E03E52] px-2.5 py-1 rounded-lg text-[11px] font-extrabold shrink-0"
            >
              Masuk
            </button>
          </div>
        )}

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-3.5 pt-3.5">
          {tab === 'roadmap' && (
            <RoadmapScreen
              onNavigate={handleNavigate}
              onStartExam={(plan) => setActiveExam(plan)}
              onOpenSenseiClass={() => setShowSenseiClass(true)}
              onOpenReminder={() => setShowReminder(true)}
              onOpenGallery={() => setShowSenseiGallery(true)}
            />
          )}
          {tab === 'kana' && <KanaScreen key={navTarget?.sub ?? 'hira'} initialSub={navTarget?.sub} />}
          {tab === 'kanji' && (
            <KanjiVocabScreen
              key={`${navTarget?.sub ?? 'k'}-${navTarget?.level ?? 'N5'}`}
              initialSub={navTarget?.sub}
              initialLevel={navTarget?.level}
            />
          )}
          {tab === 'anime' && <AnimeScreen initialEpisodeId={navTarget?.episodeId} />}
          {tab === 'practice' && (
            <PracticeScreen
              key={`${navTarget?.sub ?? 'g'}-${navTarget?.level ?? 'N5'}`}
              initialSub={navTarget?.sub}
              initialLevel={navTarget?.level}
            />
          )}
        </main>

        {/* Bottom 5-Tab Navigation Bar */}
        <nav className="safe-bottom bg-[#FFFDF8]/95 backdrop-blur border-t border-[#E7DFD3] px-1.5 pt-1.5 pb-2 shrink-0 z-20">
          <div className="grid grid-cols-5 gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playSfx('tap');
                    setTab(item.id);
                  }}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition ${
                    active ? 'bg-[#FCE7EA] text-[#E03E52]' : 'text-[#5A6478] hover:bg-[#F3ECE0]/60'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'scale-105' : ''}`} />
                  <span className="text-[10px] font-extrabold mt-0.5 leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Modals */}
        {showSenseiClass && (
          <SenseiClassModal
            onClose={() => setShowSenseiClass(false)}
            onNavigate={handleNavigate}
            onStartExam={(plan) => setActiveExam(plan)}
            onOpenReminder={() => setShowReminder(true)}
            onOpenGallery={() => setShowSenseiGallery(true)}
          />
        )}
        {showSenseiGallery && (
          <SenseiGalleryModal onClose={() => setShowSenseiGallery(false)} />
        )}
        {showReminder && (
          <ClassReminderModal
            onClose={() => setShowReminder(false)}
            onOpenSenseiClass={() => setShowSenseiClass(true)}
          />
        )}
        {activeExam && (
          <ExamModal
            plan={activeExam}
            onClose={() => setActiveExam(null)}
            onPass={passLevelExam}
          />
        )}
        {showInstall && (
          <InstallPwaModal deferredPrompt={deferredPrompt} onClose={() => setShowInstall(false)} />
        )}
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
