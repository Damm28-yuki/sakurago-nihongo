import React, { useState } from 'react';
import { Bell, Calendar, CalendarClock, CheckCircle2, FileText, FlaskConical, X, Download } from 'lucide-react';
import { useProgress } from '../store/useProgress';
import { playSfx } from '../utils/japaneseAudio';

interface ClassReminderModalProps {
  onClose: () => void;
  onOpenSenseiClass: () => void;
}

const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const PRESET_TIMES = [
  { label: 'Pagi', time: '07:00' },
  { label: 'Siang', time: '13:00' },
  { label: 'Malam', time: '19:30' },
  { label: 'Santai', time: '21:00' },
];

const QUICK_REASONS = ['Sakit', 'Sibuk Kerja / Kuliah', 'Sedang Perjalanan', 'Ujian Sekolah'];

export const ClassReminderModal: React.FC<ClassReminderModalProps> = ({ onClose, onOpenSenseiClass }) => {
  const { progress, updateSensei, submitExcuse, clearExcuse, getAbsenceInfo } = useProgress();
  const s = progress.sensei;
  const absence = getAbsenceInfo();

  const [reason, setReason] = useState(s.excuseNote?.reason ?? '');
  const [excuseDays, setExcuseDays] = useState(3);
  const [notifStatus, setNotifStatus] = useState<string | null>(null);
  const [bellTested, setBellTested] = useState(false);

  const toggleDay = (dayIdx: number) => {
    const exists = s.reminderDays.includes(dayIdx);
    const next = exists
      ? s.reminderDays.filter((d) => d !== dayIdx)
      : [...s.reminderDays, dayIdx].sort();
    updateSensei({ reminderDays: next.length ? next : [dayIdx] });
    playSfx('tap');
  };

  const handleTestBell = async () => {
    playSfx('bell');
    setBellTested(true);
    if ('Notification' in window) {
      try {
        const perm =
          Notification.permission === 'granted'
            ? 'granted'
            : await Notification.requestPermission();
        if (perm === 'granted') {
          new Notification('Bel Kelas SakuraGo — Sensei Indah', {
            body: 'Waktunya belajar bahasa Jepang! Jangan sampai bolos ya 😊',
            icon: '/icon-192.png',
          });
          setNotifStatus('Notifikasi browser & bel sekolah aktif!');
          return;
        }
        setNotifStatus('Bel sekolah berbunyi! (Izinkan notifikasi browser agar muncul popup saat HP standby).');
      } catch {
        setNotifStatus('Bel sekolah berbunyi! Pengingat aktif di dalam aplikasi.');
      }
    } else {
      setNotifStatus('Bel sekolah berbunyi! Gunakan file kalender (.ics) di bawah untuk alarm HP.');
    }
  };

  const handleDownloadIcs = () => {
    const [hh, mm] = (s.reminderTime || '19:30').split(':');
    const now = new Date();
    const y = now.getFullYear();
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const byDay = s.reminderDays
      .map((idx) => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][idx])
      .join(',');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SakuraGo//Sensei Indah Class//ID',
      'BEGIN:VEVENT',
      `DTSTART:${y}${mo}${d}T${hh}${mm}00`,
      `DTEND:${y}${mo}${d}T${hh}${String(Math.min(59, Number(mm) + 20)).padStart(2, '0')}00`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byDay || 'MO,TU,WE,TH,FR'}`,
      'SUMMARY:Kelas Bahasa Jepang — Sensei Indah (SakuraGo)',
      'DESCRIPTION:Waktunya menyapa Sensei Indah, kerjakan PR & kuis harian di https://sakurago-nihongo.vercel.app',
      'BEGIN:VALARM',
      'TRIGGER:-PT5M',
      'ACTION:DISPLAY',
      'DESCRIPTION:5 menit lagi kelas Sensei Indah dimulai!',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jadwal-kelas-sensei-indah.ics';
    a.click();
    URL.revokeObjectURL(url);
    playSfx('correct');
    setNotifStatus('File kalender .ics berhasil diunduh! Buka untuk memasang alarm di Android/iPhone.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2A4A]/60 backdrop-blur-sm p-3.5">
      <div className="w-full max-w-[405px] bg-[#FBF8F3] rounded-3xl border-2 border-[#E7DFD3] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-4 py-3 bg-[#1B2A4A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <CalendarClock className="w-4 h-4 text-[#F2A52C]" />
            Jadwal Kelas & Izin Sensei Indah
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 text-xs flex-1">
          {/* 1. Reminder Schedule */}
          <div className="card-tactile p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-extrabold text-[#1B2A4A] flex items-center gap-1.5 text-sm">
                <Bell className="w-4 h-4 text-[#E03E52]" />
                Atur Jadwal Kelas
              </p>
              <label className="flex items-center gap-1.5 font-bold text-[#1B2A4A] cursor-pointer">
                <span>Aktif</span>
                <input
                  type="checkbox"
                  checked={s.reminderEnabled}
                  onChange={(e) => updateSensei({ reminderEnabled: e.target.checked })}
                  className="w-4 h-4 accent-[#E03E52]"
                />
              </label>
            </div>

            {/* Mode Toggle: Scheduled vs Anytime */}
            <div className="grid grid-cols-2 gap-1.5 bg-[#F3ECE0] p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => updateSensei({ reminderMode: 'scheduled' })}
                className={`py-2 rounded-xl font-extrabold transition ${
                  s.reminderMode === 'scheduled' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
                }`}
              >
                Jam Tetap
              </button>
              <button
                type="button"
                onClick={() => updateSensei({ reminderMode: 'anytime' })}
                className={`py-2 rounded-xl font-extrabold transition ${
                  s.reminderMode === 'anytime' ? 'bg-white text-[#1B2A4A] shadow-sm' : 'text-[#5A6478]'
                }`}
              >
                Kapan Saja
              </button>
            </div>

            {s.reminderMode === 'scheduled' ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#5A6478]">Pilih jam kelas hari ini:</span>
                  <input
                    type="time"
                    value={s.reminderTime}
                    onChange={(e) => updateSensei({ reminderTime: e.target.value })}
                    className="px-3 py-1.5 rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] font-extrabold text-sm text-[#1B2A4A]"
                  />
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {PRESET_TIMES.map((p) => (
                    <button
                      key={p.time}
                      type="button"
                      onClick={() => updateSensei({ reminderTime: p.time })}
                      className={`py-1.5 rounded-xl font-bold border text-[11px] ${
                        s.reminderTime === p.time
                          ? 'bg-[#E03E52] text-white border-[#E03E52]'
                          : 'bg-white text-[#1B2A4A] border-[#E7DFD3]'
                      }`}
                    >
                      {p.label} {p.time}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1 justify-between pt-0.5">
                  {DAY_LABELS.map((lbl, idx) => {
                    const active = s.reminderDays.includes(idx);
                    return (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => toggleDay(idx)}
                        className={`flex-1 py-1.5 rounded-xl text-[10px] font-extrabold border ${
                          active
                            ? 'bg-[#1B2A4A] text-white border-[#1B2A4A]'
                            : 'bg-white text-[#8D95A5] border-[#E7DFD3]'
                        }`}
                      >
                        {lbl}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="text-[11px] bg-[#EAF8F1] text-[#1E7150] rounded-xl p-2.5 font-medium">
                Mode fleksibel aktif! Kamu bebas belajar kapan saja. Sensei Indah tetap akan memantau agar kamu tidak absen 3–5 hari berturut-turut tanpa kabar.
              </p>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleTestBell}
                className="btn-yuzu py-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1"
              >
                <Bell className="w-3.5 h-3.5" />
                {bellTested ? 'Bunyikan Lagi' : 'Tes Bel & Notif'}
              </button>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="btn-washi py-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1"
              >
                <Download className="w-3.5 h-3.5 text-[#2E6FBF]" />
                Kalender HP (.ics)
              </button>
            </div>
            {notifStatus && (
              <p className="text-[11px] text-[#1E4F8F] bg-[#EEF4FC] rounded-xl px-2.5 py-1.5 font-medium">
                {notifStatus}
              </p>
            )}
          </div>

          {/* 2. Excuse / Izin Form */}
          <div className="card-tactile p-3.5 space-y-2.5">
            <p className="font-extrabold text-[#1B2A4A] flex items-center gap-1.5 text-sm">
              <FileText className="w-4 h-4 text-[#2E6FBF]" />
              Kirim Izin / Keterangan Tidak Masuk
            </p>
            <p className="text-[11px] text-[#5A6478]">
              Jika tidak bisa belajar 3–5 hari, kirim keterangan di sini supaya <strong>Sensei Indah tidak marah</strong>!
            </p>

            {s.excuseNote && absence.hasValidExcuse && (
              <div className="rounded-xl bg-[#EEF4FC] border border-[#2E6FBF]/30 p-2.5 flex items-center justify-between gap-2">
                <div className="text-[11px] text-[#1E4F8F]">
                  <p className="font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Izin Aktif s.d. {s.excuseNote.untilDate}
                  </p>
                  <p>Alasan: {s.excuseNote.reason}</p>
                </div>
                <button
                  type="button"
                  onClick={clearExcuse}
                  className="text-[10px] font-bold text-[#E03E52] bg-white px-2 py-1 rounded-lg border border-[#E03E52]/30"
                >
                  Hapus
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {QUICK_REASONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setReason(r)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    reason === r
                      ? 'bg-[#2E6FBF] text-white border-[#2E6FBF]'
                      : 'bg-[#FBF8F3] text-[#1B2A4A] border-[#E7DFD3]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tulis alasan izinmu..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] text-xs"
              />
              <select
                value={excuseDays}
                onChange={(e) => setExcuseDays(Number(e.target.value))}
                className="px-2 py-2 rounded-xl border border-[#E7DFD3] bg-[#FBF8F3] font-bold text-xs"
              >
                <option value={1}>1 hari</option>
                <option value={3}>3 hari</option>
                <option value={5}>5 hari</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                submitExcuse(reason || 'Ada keperluan mendesak', excuseDays);
                playSfx('correct');
                setNotifStatus(`Izin terkirim ke Sensei Indah selama ${excuseDays} hari!`);
              }}
              className="btn-matcha w-full py-2.5 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              Kirim Keterangan Izin ke Sensei
            </button>
          </div>

          {/* 3. Simulation Panel to preview Sensei Indah's moods */}
          <div className="card-tactile p-3.5 space-y-2.5 bg-[#FFFBF0] border-[#F2A52C]/55">
            <p className="font-extrabold text-[#8A5600] flex items-center gap-1.5 text-xs">
              <FlaskConical className="w-4 h-4" />
              Simulasi Kehadiran (Uji Reaksi Sensei Indah)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  updateSensei({ simulatedMissedDays: 0 });
                  playSfx('tap');
                }}
                className="btn-washi py-2 px-2 rounded-xl text-[11px] font-bold text-[#28966A]"
              >
                Hadir Normal
              </button>
              <button
                type="button"
                onClick={() => {
                  clearExcuse();
                  updateSensei({ simulatedMissedDays: 3 });
                  playSfx('wrong');
                }}
                className="btn-washi py-2 px-2 rounded-xl text-[11px] font-bold text-[#D97706]"
              >
                Bolos 3 Hari (Kesal)
              </button>
              <button
                type="button"
                onClick={() => {
                  clearExcuse();
                  updateSensei({ simulatedMissedDays: 5 });
                  playSfx('angry');
                }}
                className="btn-washi py-2 px-2 rounded-xl text-[11px] font-bold text-[#E03E52]"
              >
                Bolos 5 Hari (Marah!)
              </button>
              <button
                type="button"
                onClick={() => {
                  submitExcuse(reason || 'Sedang sibuk ujian', 4);
                  updateSensei({ simulatedMissedDays: 4 });
                  playSfx('correct');
                }}
                className="btn-washi py-2 px-2 rounded-xl text-[11px] font-bold text-[#2E6FBF]"
              >
                Izin 4 Hari (Aman)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSenseiClass();
              }}
              className="btn-beni w-full py-2.5 rounded-xl font-extrabold text-xs"
            >
              Buka Sapaan & Kelas Sensei Indah Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
