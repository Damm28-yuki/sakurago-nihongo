// IndexedDB helper for storing real recorded or uploaded voice clips of Sensei Indah

export type SenseiVoiceSlot =
  | 'greeting_pagi'
  | 'greeting_siang'
  | 'greeting_malam'
  | 'praise'
  | 'briefing'
  | 'angry'
  | 'excused';

export interface VoiceSlotMeta {
  slot: SenseiVoiceSlot;
  label: string;
  hint: string;
  defaultMp3: string;
}

export const SENSEI_VOICE_SLOTS: VoiceSlotMeta[] = [
  { slot: 'greeting_pagi', label: 'Sapaan Pagi', hint: 'Contoh: "Ohayou gozaimasu! Selamat pagi..."', defaultMp3: '/audio/sensei/greet_morning_id.mp3' },
  { slot: 'greeting_siang', label: 'Sapaan Siang', hint: 'Contoh: "Konnichiwa! Selamat siang..."', defaultMp3: '/audio/sensei/greet_afternoon_id.mp3' },
  { slot: 'greeting_malam', label: 'Sapaan Malam', hint: 'Contoh: "Konbanwa! Selamat malam..."', defaultMp3: '/audio/sensei/greet_evening_id.mp3' },
  { slot: 'praise', label: 'Saat Memuji', hint: 'Contoh: "Hebat banget! Jawabanmu benar!"', defaultMp3: '/audio/sensei/praise_id.mp3' },
  { slot: 'briefing', label: 'Briefing & Mengajar', hint: 'Contoh: "Perhatikan topik dan PR hari ini ya!"', defaultMp3: '/audio/sensei/briefing_id.mp3' },
  { slot: 'angry', label: 'Saat Marah (Bolos)', hint: 'Contoh: "Sudah 5 hari nggak belajar nih!"', defaultMp3: '/audio/sensei/angry_id.mp3' },
  { slot: 'excused', label: 'Saat Izin Diterima', hint: 'Contoh: "Izin diterima, jaga kesehatan ya!"', defaultMp3: '/audio/sensei/excused_id.mp3' },
];

const DB_NAME = 'sakurago_sensei_voices_db';
const STORE_NAME = 'voices';
const DB_VERSION = 1;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveCustomSenseiVoice(slot: SenseiVoiceSlot, blob: Blob): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, slot);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getCustomSenseiVoice(slot: SenseiVoiceSlot): Promise<Blob | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(slot);
      req.onsuccess = () => resolve((req.result as Blob) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function deleteCustomSenseiVoice(slot: SenseiVoiceSlot): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(slot);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listCustomSenseiVoiceSlots(): Promise<SenseiVoiceSlot[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => resolve((req.result as SenseiVoiceSlot[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}
