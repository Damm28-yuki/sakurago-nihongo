import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Play, Film, Search, X } from 'lucide-react';
import { ANIME_EPISODES } from '../data/animeEpisodes';
import { EpisodeCategory, JlptLevel } from '../types/learning';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { AnimeConversationPlayer } from '../components/AnimeConversationPlayer';
import { useProgress } from '../store/useProgress';
import { playSfx } from '../utils/japaneseAudio';

interface AnimeScreenProps {
  initialEpisodeId?: string;
}

const CATEGORIES: Array<'Semua' | EpisodeCategory> = [
  'Semua',
  'Harian',
  'Transportasi',
  'Kuliner',
  'Belanja',
  'Wisata',
  'Sekolah',
  'Darurat',
  'Bisnis',
];

const LEVELS: Array<'Semua' | Exclude<JlptLevel, 'KANA'>> = ['Semua', 'N5', 'N4', 'N3', 'N2', 'N1'];

export const AnimeScreen: React.FC<AnimeScreenProps> = ({ initialEpisodeId }) => {
  const { progress } = useProgress();
  const [activeId, setActiveId] = useState<string | null>(initialEpisodeId ?? null);
  const [category, setCategory] = useState<'Semua' | EpisodeCategory>('Semua');
  const [levelFilter, setLevelFilter] = useState<'Semua' | Exclude<JlptLevel, 'KANA'>>('Semua');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialEpisodeId) {
      setActiveId(initialEpisodeId);
    }
  }, [initialEpisodeId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANIME_EPISODES.filter((ep) => {
      if (category !== 'Semua' && ep.category !== category) return false;
      if (levelFilter !== 'Semua' && ep.level !== levelFilter) return false;
      if (!q) return true;
      return (
        ep.titleId.toLowerCase().includes(q) ||
        ep.titleJp.toLowerCase().includes(q) ||
        ep.subtitleId.toLowerCase().includes(q) ||
        ep.sceneType.toLowerCase().includes(q) ||
        (ep.category ?? '').toLowerCase().includes(q)
      );
    });
  }, [category, levelFilter, query]);

  const activeIdx = ANIME_EPISODES.findIndex((e) => e.id === activeId);
  const activeEpisode = activeIdx >= 0 ? ANIME_EPISODES[activeIdx] : undefined;
  const nextEpisode = activeIdx >= 0 && activeIdx < ANIME_EPISODES.length - 1 ? ANIME_EPISODES[activeIdx + 1] : undefined;

  if (activeEpisode) {
    return (
      <div className="pb-6">
        <AnimeConversationPlayer
          episode={activeEpisode}
          onBack={() => setActiveId(null)}
          onNextEpisode={nextEpisode ? () => setActiveId(nextEpisode.id) : undefined}
        />
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-6">
      {/* Header & Search */}
      <div className="card-tactile p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-extrabold text-[#1B2A4A] flex items-center gap-1.5">
              <Film className="w-4 h-4 text-[#E03E52]" />
              Video Animasi Percakapan
            </h1>
            <p className="text-[11px] text-[#5A6478] mt-0.5">
              {ANIME_EPISODES.length} topik & animasi situasi nyata di Jepang (N5–N1)!
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EAF8F1] text-[#28966A] text-xs font-extrabold shrink-0">
            {progress.completedEpisodes.length}/{ANIME_EPISODES.length}
          </span>
        </div>

        {/* Search box */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#8D95A5] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik: onsen, kafe, shinkansen, bisnis..."
            className="w-full pl-8 pr-8 py-2 rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] text-xs font-medium text-[#1B2A4A] focus:outline-none focus:border-[#E03E52]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8D95A5]"
              aria-label="Hapus pencarian"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                playSfx('tap');
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 border transition ${
                category === cat
                  ? 'bg-[#E03E52] text-white border-[#E03E52]'
                  : 'bg-white text-[#5A6478] border-[#E7DFD3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Level Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setLevelFilter(lv);
                playSfx('tap');
              }}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 border transition ${
                levelFilter === lv
                  ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                  : 'bg-[#FBF8F3] text-[#5A6478] border-[#E7DFD3]'
              }`}
            >
              {lv}
            </button>
          ))}
          <span className="text-[10px] font-bold text-[#8D95A5] ml-auto pl-2 shrink-0">
            {filtered.length} episode
          </span>
        </div>
      </div>

      {/* Episode Cards Grid */}
      {filtered.length === 0 ? (
        <div className="card-tactile p-6 text-center space-y-2">
          <p className="text-sm font-extrabold text-[#1B2A4A]">Tidak ada episode yang cocok</p>
          <p className="text-xs text-[#5A6478]">Coba kata kunci atau pilih kategori lain.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('Semua'); setLevelFilter('Semua'); }}
            className="btn-washi px-4 py-1.5 rounded-xl text-xs font-bold"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((ep) => {
            const epNumber = ANIME_EPISODES.findIndex((x) => x.id === ep.id) + 1;
            const done = progress.completedEpisodes.includes(ep.id);
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => {
                  playSfx('tap');
                  setActiveId(ep.id);
                }}
                className="card-tactile overflow-hidden text-left flex flex-col transition active:scale-[0.98]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SceneBackdrop sceneType={ep.sceneType} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A4A]/65 via-transparent to-transparent" />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-[#1B2A4A]/85 text-white text-[9px] font-extrabold">
                    #{epNumber} · {ep.level}
                  </span>
                  {done ? (
                    <span className="absolute top-1.5 right-1.5 bg-[#28966A] text-white rounded-full p-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-[#E03E52] text-white flex items-center justify-center shadow">
                      <Play className="w-3 h-3 ml-0.5" />
                    </span>
                  )}
                </div>
                <div className="p-2.5 space-y-0.5 flex-1">
                  <p className="font-extrabold text-[11px] text-[#1B2A4A] leading-tight line-clamp-2">{ep.titleId}</p>
                  <p className="text-[10px] font-jp text-[#E03E52] font-bold truncate">{ep.titleJp}</p>
                  <p className="text-[9.5px] text-[#5A6478] line-clamp-2 pt-0.5">{ep.subtitleId}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
