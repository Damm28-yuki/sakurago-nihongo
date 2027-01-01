import React, { useState } from 'react';
import { Settings, RotateCcw, Unlock, X } from 'lucide-react';
import { useProgress } from '../store/useProgress';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { progress, updateSettings, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/55 backdrop-blur-sm p-4">
      <div className="w-full max-w-[380px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden">
        <div className="px-4 py-3 bg-white border-b border-[#E7DFD3] flex items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold text-sm text-[#1B2A4A]">
            <Settings className="w-4 h-4 text-[#E03E52]" />
            Pengaturan Belajar
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl hover:bg-[#FBF8F3]">
            <X className="w-4 h-4 text-[#5A6478]" />
          </button>
        </div>

        <div className="p-4 space-y-4 text-xs">
          {/* Daily Goal */}
          <div className="space-y-2">
            <p className="font-extrabold text-[#1B2A4A]">Target Belajar Harian</p>
            <div className="grid grid-cols-3 gap-2">
              {[10, 15, 30].map((min) => (
                <button
                  key={min}
                  type="button"
                  onClick={() => updateSettings({ dailyGoalMinutes: min })}
                  className={`py-2 rounded-xl font-bold border ${
                    progress.dailyGoalMinutes === min
                      ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                      : 'bg-white text-[#5A6478] border-[#E7DFD3]'
                  }`}
                >
                  {min} menit
                </button>
              ))}
            </div>
          </div>

          {/* Display Toggles */}
          <div className="space-y-2">
            <label className="card-tactile p-3 flex items-center justify-between cursor-pointer">
              <span className="font-bold text-[#1B2A4A]">Tampilkan Furigana (Hiragana di Kanji)</span>
              <input
                type="checkbox"
                checked={progress.showFurigana}
                onChange={(e) => updateSettings({ showFurigana: e.target.checked })}
                className="w-4 h-4 accent-[#E03E52]"
              />
            </label>
            <label className="card-tactile p-3 flex items-center justify-between cursor-pointer">
              <span className="font-bold text-[#1B2A4A]">Tampilkan Romaji (Huruf Latin)</span>
              <input
                type="checkbox"
                checked={progress.showRomaji}
                onChange={(e) => updateSettings({ showRomaji: e.target.checked })}
                className="w-4 h-4 accent-[#E03E52]"
              />
            </label>
            <label className="card-tactile p-3 flex items-center justify-between cursor-pointer border-[#F2A52C]/60 bg-[#FFFBF0]">
              <div className="pr-3">
                <p className="font-bold text-[#8A5600] flex items-center gap-1">
                  <Unlock className="w-3.5 h-3.5" />
                  Mode Demo: Buka Semua Level (N5–N1)
                </p>
                <p className="text-[10px] text-[#8A5600]/80 mt-0.5">
                  Matikan agar level terbuka bertahap lewat ujian akhir.
                </p>
              </div>
              <input
                type="checkbox"
                checked={progress.demoUnlockAll}
                onChange={(e) => updateSettings({ demoUnlockAll: e.target.checked })}
                className="w-4 h-4 accent-[#F2A52C]"
              />
            </label>
          </div>

          {/* Reset */}
          <div className="pt-2 border-t border-[#E7DFD3]">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="w-full py-2.5 rounded-xl border border-[#E03E52]/35 text-[#E03E52] font-bold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Semua Progres
              </button>
            ) : (
              <div className="bg-[#FCE7EA] rounded-2xl p-3 space-y-2 text-center">
                <p className="font-bold text-[#B62A3C]">Yakin ingin menghapus semua XP & progres?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setConfirmReset(false)} className="btn-washi py-2 rounded-xl font-bold">
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="btn-beni py-2 rounded-xl font-bold"
                  >
                    Ya, Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
