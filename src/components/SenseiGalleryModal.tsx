import React, { useRef, useState } from 'react';
import { Palette, Shuffle, Volume2, X } from 'lucide-react';
import { SenseiMood } from '../types/learning';
import { SENSEI_EXPRESSIONS, SENSEI_OUTFITS } from '../data/senseiOutfits';
import { SenseiIndahAvatar } from './SenseiIndahAvatar';
import { useProgress } from '../store/useProgress';
import { playSfx, speakSenseiSegments, stopJapaneseSpeech } from '../utils/japaneseAudio';

interface SenseiGalleryModalProps {
  onClose: () => void;
}

export const SenseiGalleryModal: React.FC<SenseiGalleryModalProps> = ({ onClose }) => {
  const { progress, updateSensei, rotateOutfit } = useProgress();
  const [previewMood, setPreviewMood] = useState<SenseiMood>('greeting');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  const activeOutfit = SENSEI_OUTFITS.find((o) => o.id === progress.sensei.outfit) ?? SENSEI_OUTFITS[0];
  const activeExpr = SENSEI_EXPRESSIONS.find((e) => e.mood === previewMood) ?? SENSEI_EXPRESSIONS[0];

  const speakPreview = (mood: SenseiMood) => {
    const expr = SENSEI_EXPRESSIONS.find((e) => e.mood === mood) ?? SENSEI_EXPRESSIONS[0];
    cancelRef.current?.();
    cancelRef.current = speakSenseiSegments(
      [
        { lang: 'ja', text: expr.sampleJp, rate: 0.92, pitch: mood === 'angry' ? 1.2 : 1.12 },
        { lang: 'id', text: expr.sampleId },
      ],
      {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/65 backdrop-blur-sm p-3.5">
      <div className="w-full max-w-[420px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 bg-[#1B2A4A] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <Palette className="w-4 h-4 text-[#F2A52C]" />
            Kostum & Ekspresi Sensei Indah
          </div>
          <button
            type="button"
            onClick={() => {
              cancelRef.current?.();
              stopJapaneseSpeech();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25"
            aria-label="Tutup galeri"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs">
          {/* Live Stage Preview */}
          <div className="card-tactile p-3.5 flex flex-col items-center text-center gap-2 bg-white">
            <SenseiIndahAvatar
              outfit={progress.sensei.outfit}
              mood={previewMood}
              isSpeaking={isSpeaking}
              size={156}
            />
            <div>
              <p className="font-extrabold text-sm text-[#1B2A4A]">
                {activeOutfit.label} · {activeExpr.emoji} {activeExpr.labelId}
              </p>
              <p className="font-jp font-bold text-xs text-[#E03E52] mt-0.5">{activeExpr.sampleJp}</p>
              <p className="text-[11px] text-[#5A6478] mt-0.5">{activeExpr.sampleId}</p>
            </div>
            <div className="flex items-center gap-2 w-full pt-1">
              <button
                type="button"
                onClick={() => speakPreview(previewMood)}
                className="btn-beni flex-1 py-2 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Tes Suara & Lip-Sync
              </button>
              <button
                type="button"
                onClick={() => {
                  rotateOutfit();
                  playSfx('tap');
                }}
                className="btn-washi px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1"
              >
                <Shuffle className="w-3.5 h-3.5 text-[#2E6FBF]" />
                Acak
              </button>
            </div>
          </div>

          {/* Auto-rotate Toggle */}
          <label className="card-tactile p-3 flex items-center justify-between gap-3 cursor-pointer bg-[#FFFBF0] border-[#F2A52C]/55">
            <div>
              <p className="font-extrabold text-[#8A5600]">Ganti Kostum Otomatis Setiap Buka Aplikasi</p>
              <p className="text-[10px] text-[#8A5600]/80">Saat aplikasi ditutup lalu dibuka lagi, pakaian Sensei Indah otomatis berganti!</p>
            </div>
            <input
              type="checkbox"
              checked={progress.sensei.autoRotateOutfit}
              onChange={(e) => updateSensei({ autoRotateOutfit: e.target.checked })}
              className="w-4 h-4 accent-[#E03E52] shrink-0"
            />
          </label>

          {/* 6 Costumes Selector */}
          <div className="space-y-2">
            <p className="font-extrabold text-[#1B2A4A] text-sm">6 Kostum & Gaya Sensei Indah</p>
            <div className="grid grid-cols-2 gap-2">
              {SENSEI_OUTFITS.map((o) => {
                const active = progress.sensei.outfit === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      updateSensei({ outfit: o.id });
                      playSfx('tap');
                    }}
                    className={`rounded-2xl border p-2 text-left flex items-center gap-2 transition ${
                      active
                        ? 'bg-[#FCE7EA] border-2 border-[#E03E52]'
                        : 'bg-white border-[#E7DFD3]'
                    }`}
                  >
                    <SenseiIndahAvatar outfit={o.id} mood="greeting" size={46} className="shrink-0" />
                    <div className="min-w-0">
                      <span className="inline-block px-1.5 py-0.5 rounded bg-[#1B2A4A] text-white text-[8.5px] font-bold">
                        {o.sourceTag}
                      </span>
                      <p className="font-extrabold text-[11px] text-[#1B2A4A] leading-tight mt-0.5">{o.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8-Expression Live Showcase Grid */}
          <div className="space-y-2">
            <p className="font-extrabold text-[#1B2A4A] text-sm">Preview 8 Ekspresi Animasi (ketuk untuk mencoba)</p>
            <div className="grid grid-cols-4 gap-2">
              {SENSEI_EXPRESSIONS.map((expr) => {
                const active = previewMood === expr.mood;
                return (
                  <button
                    key={expr.mood}
                    type="button"
                    onClick={() => {
                      setPreviewMood(expr.mood);
                      playSfx(expr.mood === 'angry' ? 'angry' : expr.mood === 'praising' ? 'correct' : 'tap');
                      speakPreview(expr.mood);
                    }}
                    className={`rounded-2xl border p-1.5 flex flex-col items-center text-center transition ${
                      active
                        ? 'bg-[#EAF8F1] border-2 border-[#28966A]'
                        : 'bg-white border-[#E7DFD3]'
                    }`}
                  >
                    <SenseiIndahAvatar outfit={progress.sensei.outfit} mood={expr.mood} size={58} />
                    <p className="font-extrabold text-[10px] text-[#1B2A4A] leading-tight mt-1">
                      {expr.emoji} {expr.labelId}
                    </p>
                    <p className="font-jp text-[9px] text-[#5A6478]">{expr.labelJp}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
