import React from 'react';
import { Download, Share, Smartphone, X, PlusSquare } from 'lucide-react';

interface InstallPwaModalProps {
  deferredPrompt: { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> } | null;
  onClose: () => void;
}

export const InstallPwaModal: React.FC<InstallPwaModalProps> = ({ deferredPrompt, onClose }) => {
  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/55 backdrop-blur-sm p-4">
      <div className="w-full max-w-[390px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden">
        <div className="px-4 py-3 bg-[#E03E52] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <Smartphone className="w-4 h-4" />
            Pasang SakuraGo di HP Kamu
          </div>
          <button type="button" onClick={onClose} className="p-1 rounded-lg bg-white/15">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 text-xs">
          <p className="text-[#5A6478]">
            SakuraGo adalah aplikasi web progresif (PWA) — bisa dipasang langsung di layar utama <strong>Android</strong> maupun <strong>iPhone</strong> tanpa perlu unduh dari Play Store/App Store, dan mendukung mode offline!
          </p>

          {deferredPrompt && (
            <button
              type="button"
              onClick={handleInstallAndroid}
              className="btn-matcha w-full py-3 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Pasang Sekarang (1 Klik)
            </button>
          )}

          <div className="card-tactile p-3 space-y-1.5">
            <p className="font-extrabold text-[#1B2A4A] text-xs">Untuk Android (Google Chrome)</p>
            <ol className="list-decimal list-inside text-[#5A6478] space-y-1">
              <li>Buka link aplikasi ini di Chrome.</li>
              <li>Ketuk ikon menu <strong>⋮</strong> di pojok kanan atas.</li>
              <li>Pilih <strong>"Instal aplikasi"</strong> atau <strong>"Tambahkan ke layar utama"</strong>.</li>
            </ol>
          </div>

          <div className="card-tactile p-3 space-y-1.5">
            <p className="font-extrabold text-[#1B2A4A] text-xs">Untuk iPhone / iPad (Safari)</p>
            <ol className="list-decimal list-inside text-[#5A6478] space-y-1">
              <li>Buka link aplikasi ini di <strong>Safari</strong>.</li>
              <li className="flex items-center gap-1 flex-wrap">
                Ketuk tombol Bagikan <Share className="w-3.5 h-3.5 inline text-[#2E6FBF]" /> di bawah layar.
              </li>
              <li className="flex items-center gap-1 flex-wrap">
                Pilih <strong>"Tambah ke Layar Utama"</strong> <PlusSquare className="w-3.5 h-3.5 inline text-[#1B2A4A]" /> lalu <strong>Tambah</strong>.
              </li>
            </ol>
          </div>

          <button type="button" onClick={onClose} className="btn-washi w-full py-2.5 rounded-xl font-bold">
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
