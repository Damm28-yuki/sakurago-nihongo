import React, { useState, useEffect } from 'react';
import { CheckCircle2, Play, Film } from 'lucide-react';
import { ANIME_EPISODES } from '../data/animeEpisodes';
import { SceneBackdrop } from '../components/SceneBackdrop';
import { AnimeConversationPlayer } from '../components/AnimeConversationPlayer';
import { useProgress } from '../store/useProgress';
import { playSfx } from '../utils/japaneseAudio';

interface AnimeScreenProps {
  initialEpisodeId?: string;
}

export const AnimeScreen: React.FC<AnimeScreenProps> = ({ initialEpisodeId }) => {
  const { progress } = useProgress();
  const [activeId, setActiveId] = useState<string | null>(initialEpisodeId ?? null);

  useEffect(() => {
    if (initialEpisodeId) {
      setActiveId(initialEpisodeId);
    }
  }, [initialEpisodeId]);

  const activeEpisode = ANIME_EPISODES.find((e) => e.id === activeId);

  if (activeEpisode) {
    return (
      <div className="pb-6">
        <AnimeConversationPlayer episode={activeEpisode} onBack={() => setActiveId(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-3.5 pb-6">
      <div className="card-tactile p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-extrabold text-[#1B2A4A] flex items-center gap-1.5">
              <Film className="w-4 h-4 text-[#E03E52]" />
              Video Animasi Percakapan
            </h1>
            <p className="text-xs text-[#5A6478] mt-0.5">
              10 situasi nyata di Jepang lengkap dengan suara, lip-sync & roleplay!
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#EAF8F1] text-[#28966A] text-xs font-extrabold">
            {progress.completedEpisodes.length}/10
          </span>
        </div>
      </div>

      {/* Episode Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        {ANIME_EPISODES.map((ep) => {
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A4A]/60 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#1B2A4A]/85 text-white text-[10px] font-extrabold">
                  {ep.level}
                </span>
                {done ? (
                  <span className="absolute top-2 right-2 bg-[#28966A] text-white rounded-full p-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#E03E52] text-white flex items-center justify-center shadow">
                    <Play className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                )}
              </div>
              <div className="p-2.5 space-y-0.5 flex-1">
                <p className="font-extrabold text-xs text-[#1B2A4A] leading-tight">{ep.titleId}</p>
                <p className="text-[10px] font-jp text-[#E03E52] font-bold">{ep.titleJp}</p>
                <p className="text-[10px] text-[#5A6478] line-clamp-2 pt-0.5">{ep.subtitleId}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
