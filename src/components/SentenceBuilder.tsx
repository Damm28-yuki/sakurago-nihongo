import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { SentenceExercise, SentenceToken } from '../types/learning';
import { playSfx, speakJapanese } from '../utils/japaneseAudio';

interface SentenceBuilderProps {
  exercise: SentenceExercise;
  showRomaji?: boolean;
  onSuccess?: () => void;
}

const ROLE_COLORS: Record<SentenceToken['role'], string> = {
  subjek: 'bg-[#EEF4FC] border-[#2E6FBF]/30 text-[#1E4F8F]',
  objek: 'bg-[#FFF6E5] border-[#F2A52C]/40 text-[#8A5600]',
  partikel: 'bg-[#FCE7EA] border-[#E03E52]/35 text-[#B62A3C]',
  'kata-kerja': 'bg-[#EAF8F1] border-[#28966A]/35 text-[#1E7150]',
  keterangan: 'bg-[#F4F1FA] border-[#7C4DFF]/30 text-[#532EB3]',
  sifat: 'bg-[#E9F7F7] border-[#0E9A9A]/30 text-[#0B6B6B]',
  akhiran: 'bg-[#F2EFEA] border-[#1B2A4A]/20 text-[#1B2A4A]',
};

interface BankTile extends SentenceToken {
  uid: string;
}

export const SentenceBuilder: React.FC<SentenceBuilderProps> = ({ exercise, showRomaji = true, onSuccess }) => {
  const initialPool = useMemo<BankTile[]>(() => {
    const combined = [...exercise.correctTokens, ...exercise.distractors].map((t, i) => ({
      ...t,
      uid: `${exercise.id}-${i}-${t.jp}`,
    }));
    // deterministic-ish shuffle based on id length + index
    return combined.sort((a, b) => {
      const ha = (a.uid.charCodeAt(a.uid.length - 1) * 31 + a.jp.charCodeAt(0)) % 97;
      const hb = (b.uid.charCodeAt(b.uid.length - 1) * 31 + b.jp.charCodeAt(0)) % 97;
      return ha - hb;
    });
  }, [exercise]);

  const [selected, setSelected] = useState<BankTile[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const available = initialPool.filter((tile) => !selected.some((s) => s.uid === tile.uid));

  const handlePick = (tile: BankTile) => {
    setSelected((prev) => [...prev, tile]);
    setStatus('idle');
    playSfx('tap');
    speakJapanese(tile.reading || tile.jp, { rate: 1.0 });
  };

  const handleRemove = (uid: string) => {
    setSelected((prev) => prev.filter((s) => s.uid !== uid));
    setStatus('idle');
    playSfx('tap');
  };

  const handleCheck = () => {
    const built = selected.map((s) => s.jp).join('');
    const target = exercise.correctTokens.map((t) => t.jp).join('');
    if (built === target) {
      setStatus('correct');
      playSfx('correct');
      speakJapanese(target, { rate: 0.9 });
      onSuccess?.();
    } else {
      setStatus('wrong');
      playSfx('wrong');
    }
  };

  const handleReset = () => {
    setSelected([]);
    setStatus('idle');
    playSfx('tap');
  };

  return (
    <div className="rounded-2xl bg-[#FBF8F3] border border-[#E7DFD3] p-3.5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold text-[#1B2A4A]">{exercise.promptId}</p>
          <p className="text-xs text-[#5A6478] mt-0.5">{exercise.hintId}</p>
        </div>
        <button
          type="button"
          onClick={() => speakJapanese(exercise.correctTokens.map((t) => t.reading || t.jp).join(''), { rate: 0.88 })}
          className="btn-washi p-2 rounded-xl shrink-0"
          title="Dengar kalimat benar"
        >
          <Volume2 className="w-4 h-4 text-[#E03E52]" />
        </button>
      </div>

      {/* Assembly drop area */}
      <div className="min-h-[60px] rounded-xl bg-white border-2 border-dashed border-[#D9CDBE] p-2 flex flex-wrap gap-1.5 items-center">
        {selected.length === 0 ? (
          <span className="text-xs text-[#8D95A5] px-1">Ketuk potongan kata di bawah untuk menyusun kalimat...</span>
        ) : (
          selected.map((tile) => (
            <button
              key={tile.uid}
              type="button"
              onClick={() => handleRemove(tile.uid)}
              className={`px-2.5 py-1.5 rounded-xl border font-jp font-bold text-sm transition active:scale-95 ${ROLE_COLORS[tile.role]}`}
            >
              <div>{tile.jp}</div>
              {showRomaji && <div className="text-[10px] font-normal opacity-80 leading-tight">{tile.romaji}</div>}
            </button>
          ))
        )}
      </div>

      {/* Word bank */}
      <div className="flex flex-wrap gap-1.5">
        {available.map((tile) => (
          <button
            key={tile.uid}
            type="button"
            onClick={() => handlePick(tile)}
            className="btn-washi px-2.5 py-1.5 rounded-xl text-sm font-jp font-bold"
          >
            <div>{tile.jp}</div>
            {showRomaji && <div className="text-[10px] font-normal text-[#5A6478] leading-tight">{tile.romaji}</div>}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleCheck}
          disabled={selected.length === 0}
          className="btn-matcha flex-1 py-2 rounded-xl text-xs font-extrabold disabled:opacity-45"
        >
          Periksa Kalimat
        </button>
        <button type="button" onClick={handleReset} className="btn-washi px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
          <RotateCcw className="w-3.5 h-3.5" />
          Ulang
        </button>
      </div>

      {status === 'correct' && (
        <div className="flex items-center gap-2 rounded-xl bg-[#EAF8F1] border border-[#28966A]/40 p-2.5 text-xs font-bold text-[#1E7150]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Benar! すごい！(Sugoi!) Urutan kalimatmu tepat (+15 XP).</span>
        </div>
      )}
      {status === 'wrong' && (
        <div className="flex items-start gap-2 rounded-xl bg-[#FCE7EA] border border-[#E03E52]/35 p-2.5 text-xs text-[#B62A3C]">
          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Belum tepat, coba cek partikel dan urutan kata kerjanya di akhir!</p>
            <p className="opacity-90 mt-0.5 font-jp">
              Jawaban: {exercise.correctTokens.map((t) => t.jp).join('')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
