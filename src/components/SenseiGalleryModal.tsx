import React, { useEffect, useRef, useState } from 'react';
import { Mic, Palette, Play, RotateCcw, Shuffle, Square, Upload, Volume2, X, CheckCircle2 } from 'lucide-react';
import { SenseiMood } from '../types/learning';
import { SENSEI_EXPRESSIONS, SENSEI_OUTFITS } from '../data/senseiOutfits';
import { SenseiIndahAvatar } from './SenseiIndahAvatar';
import { useProgress } from '../store/useProgress';
import { playSfx, playSenseiAudioSequence, stopJapaneseSpeech } from '../utils/japaneseAudio';
import {
  deleteCustomSenseiVoice,
  listCustomSenseiVoiceSlots,
  saveCustomSenseiVoice,
  SENSEI_VOICE_SLOTS,
  SenseiVoiceSlot,
} from '../utils/customSenseiVoice';

interface SenseiGalleryModalProps {
  onClose: () => void;
}

const EXPR_MP3: Record<SenseiMood, string> = {
  greeting: '/audio/sensei/expr_greeting.mp3',
  curious: '/audio/sensei/expr_curious.mp3',
  happy: '/audio/sensei/expr_happy.mp3',
  teaching: '/audio/sensei/expr_teaching.mp3',
  praising: '/audio/sensei/expr_praising.mp3',
  strict: '/audio/sensei/expr_strict.mp3',
  angry: '/audio/sensei/expr_angry.mp3',
  understanding: '/audio/sensei/expr_understanding.mp3',
};

export const SenseiGalleryModal: React.FC<SenseiGalleryModalProps> = ({ onClose }) => {
  const { progress, updateSensei, rotateOutfit } = useProgress();
  const [previewMood, setPreviewMood] = useState<SenseiMood>('greeting');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [customSlots, setCustomSlots] = useState<SenseiVoiceSlot[]>([]);
  const [recordingSlot, setRecordingSlot] = useState<SenseiVoiceSlot | null>(null);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  const mrRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    listCustomSenseiVoiceSlots().then(setCustomSlots).catch(() => {});
  }, []);

  const activeOutfit = SENSEI_OUTFITS.find((o) => o.id === progress.sensei.outfit) ?? SENSEI_OUTFITS[0];
  const activeExpr = SENSEI_EXPRESSIONS.find((e) => e.mood === previewMood) ?? SENSEI_EXPRESSIONS[0];

  const speakPreview = (mood: SenseiMood) => {
    const expr = SENSEI_EXPRESSIONS.find((e) => e.mood === mood) ?? SENSEI_EXPRESSIONS[0];
    cancelRef.current?.();
    const customSlot: SenseiVoiceSlot | undefined =
      mood === 'angry'
        ? 'angry'
        : mood === 'praising'
        ? 'praise'
        : mood === 'teaching'
        ? 'briefing'
        : mood === 'understanding'
        ? 'excused'
        : undefined;

    cancelRef.current = playSenseiAudioSequence(
      [{ customSlot, mp3Url: EXPR_MP3[mood], fallbackText: expr.sampleId, fallbackLang: 'id' }],
      {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      }
    );
  };

  const toggleRecordSlot = async (slot: SenseiVoiceSlot) => {
    if (recordingSlot === slot && mrRef.current) {
      mrRef.current.stop();
      setRecordingSlot(null);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setVoiceNote('Browser ini tidak mendukung perekaman mikrofon. Gunakan tombol Upload audio!');
      return;
    }
    try {
      setVoiceNote(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        await saveCustomSenseiVoice(slot, blob);
        const list = await listCustomSenseiVoiceSlots();
        setCustomSlots(list);
        setVoiceNote('Suara asli Sensei Indah berhasil direkam & disimpan!');
        playSfx('correct');
        stream.getTracks().forEach((t) => t.stop());
      };
      mrRef.current = mr;
      mr.start();
      setRecordingSlot(slot);
    } catch {
      setVoiceNote('Izin mikrofon ditolak. Kamu tetap bisa unggah file rekaman MP3/M4A/WhatsApp!');
    }
  };

  const handleUploadSlot = async (slot: SenseiVoiceSlot, file: File | null) => {
    if (!file) return;
    try {
      await saveCustomSenseiVoice(slot, file);
      const list = await listCustomSenseiVoiceSlots();
      setCustomSlots(list);
      setVoiceNote(`File "${file.name}" terpasang sebagai suara asli Sensei Indah!`);
      playSfx('correct');
    } catch {
      setVoiceNote('Gagal menyimpan file audio. Coba file MP3 / WAV / M4A yang lebih kecil.');
    }
  };

  const handleResetSlot = async (slot: SenseiVoiceSlot) => {
    await deleteCustomSenseiVoice(slot);
    const list = await listCustomSenseiVoiceSlots();
    setCustomSlots(list);
    setVoiceNote('Dikembalikan ke suara wanita natural default (Gadis & Nanami).');
    playSfx('tap');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/65 backdrop-blur-sm p-3.5">
      <div className="w-full max-w-[420px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 bg-[#1B2A4A] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <Palette className="w-4 h-4 text-[#F2A52C]" />
            Kostum, Ekspresi & Suara Sensei Indah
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
                Tes Suara Cewek & Lip-Sync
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
                      active ? 'bg-[#FCE7EA] border-2 border-[#E03E52]' : 'bg-white border-[#E7DFD3]'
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
                      active ? 'bg-[#EAF8F1] border-2 border-[#28966A]' : 'bg-white border-[#E7DFD3]'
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

          {/* Studio Suara Asli Sensei Indah (Natural Female + Record/Upload Real Voice!) */}
          <div className="card-tactile p-3.5 space-y-2.5 bg-white">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-extrabold text-[#1B2A4A] text-sm">Suara Asli Sensei Indah</p>
                <p className="text-[10.5px] text-[#5A6478]">
                  Default sudah memakai <strong>suara wanita natural (Gadis &amp; Nanami)</strong> offline. Kamu juga bisa rekam atau upload rekaman suara asli Sensei Indah (MP3 / M4A / Voice Note WA)!
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#EAF8F1] text-[#1E7150] text-[9.5px] font-extrabold shrink-0">
                {customSlots.length > 0 ? `${customSlots.length} Asli` : 'Wanita HQ'}
              </span>
            </div>

            {voiceNote && (
              <p className="text-[11px] font-bold text-[#1E4F8F] bg-[#EEF4FC] rounded-xl px-2.5 py-1.5">
                {voiceNote}
              </p>
            )}

            <div className="space-y-1.5">
              {SENSEI_VOICE_SLOTS.map((vs) => {
                const hasCustom = customSlots.includes(vs.slot);
                const isRec = recordingSlot === vs.slot;
                return (
                  <div
                    key={vs.slot}
                    className={`rounded-xl border p-2 flex items-center justify-between gap-2 ${
                      hasCustom ? 'bg-[#EAF8F1]/60 border-[#28966A]/40' : 'bg-[#FBF8F3] border-[#E7DFD3]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-extrabold text-[11px] text-[#1B2A4A] flex items-center gap-1">
                        {hasCustom && <CheckCircle2 className="w-3.5 h-3.5 text-[#28966A] shrink-0" />}
                        {vs.label}
                      </p>
                      <p className="text-[9.5px] text-[#5A6478] truncate">
                        {hasCustom ? 'Suara asli terpasang' : 'Default: Wanita natural'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          cancelRef.current?.();
                          cancelRef.current = playSenseiAudioSequence(
                            [{ customSlot: vs.slot, mp3Url: vs.defaultMp3 }],
                            {
                              onStart: () => setIsSpeaking(true),
                              onEnd: () => setIsSpeaking(false),
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg bg-white border border-[#E7DFD3] text-[#1B2A4A]"
                        title="Putar suara"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleRecordSlot(vs.slot)}
                        className={`p-1.5 rounded-lg border ${
                          isRec
                            ? 'bg-[#E03E52] border-[#E03E52] text-white animate-pulse'
                            : 'bg-white border-[#E7DFD3] text-[#E03E52]'
                        }`}
                        title={isRec ? 'Stop rekam' : 'Rekam suara asli'}
                      >
                        {isRec ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      </button>
                      <label
                        className="p-1.5 rounded-lg bg-white border border-[#E7DFD3] text-[#2E6FBF] cursor-pointer"
                        title="Upload file MP3/M4A/WAV"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="audio/*"
                          className="hidden"
                          onChange={(e) => {
                            handleUploadSlot(vs.slot, e.target.files?.[0] ?? null);
                            e.currentTarget.value = '';
                          }}
                        />
                      </label>
                      {hasCustom && (
                        <button
                          type="button"
                          onClick={() => handleResetSlot(vs.slot)}
                          className="p-1.5 rounded-lg bg-white border border-[#E7DFD3] text-[#5A6478]"
                          title="Reset ke suara wanita default"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
