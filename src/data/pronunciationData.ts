import { PitchPair, PronunciationItem } from '../types/learning';

export const PRONUNCIATION_RULES = [
  {
    id: 'r-vowel',
    title: '5 Vokal Jelas & Pendek',
    jp: 'あ い う え お',
    desc: 'Ucapkan a, i, u, e, o secara singkat dan rata. Untuk "u" (う), bibir tidak perlu dimonyongkan seperti bahasa Indonesia.',
    example: 'うみ (umi — laut)',
  },
  {
    id: 'r-long',
    title: 'Bunyi Panjang (Chōon)',
    jp: 'おばさん vs おばあさん',
    desc: 'Memanjangkan vokal mengubah arti kata! "obasan" = bibi, "obaasan" = nenek. Beri 2 ketukan penuh untuk bunyi panjang.',
    example: 'おじさん (paman) vs おじいさん (kakek)',
  },
  {
    id: 'r-sokuon',
    title: 'Jeda Konsonan (Sokuon っ)',
    jp: 'きて vs きって',
    desc: 'Huruf っ kecil bukan dibaca, melainkan menahan udara selama 1 ketukan penuh sebelum konsonan berikutnya.',
    example: 'きて (datanglah) vs きって (perangko)',
  },
  {
    id: 'r-n',
    title: 'Mora Hidung (ん)',
    jp: 'にほん / こんびに',
    desc: 'Satu huruf ん dihitung sebagai 1 ketukan (mora) utuh. Jangan digabung cepat ke huruf sebelumnya.',
    example: 'パン (pa-n = 2 ketukan)',
  },
];

export const PITCH_PAIRS: PitchPair[] = [
  {
    id: 'p-hashi',
    word: 'はし',
    reading: 'hashi',
    moras: ['は', 'し', '(が)'],
    patternA: [1, 0, 0],
    labelA: '箸 (Sumpit)',
    meaningA: 'Nada TINGGI di awal lalu turun: HA-shi',
    patternB: [0, 1, 0],
    labelB: '橋 (Jembatan)',
    meaningB: 'Nada RENDAH di awal lalu naik: ha-SHI',
    tipId: 'Dengarkan perbedaan nada saat diikuti partikel が (ga).',
  },
  {
    id: 'p-ame',
    word: 'あめ',
    reading: 'ame',
    moras: ['あ', 'め', '(が)'],
    patternA: [1, 0, 0],
    labelA: '雨 (Hujan)',
    meaningA: 'Nada TINGGI di awal lalu turun: A-me',
    patternB: [0, 1, 1],
    labelB: '飴 (Permen)',
    meaningB: 'Nada RENDAH lalu naik dan datar: a-ME-ga',
    tipId: 'Pada "permen" (飴), partikel が tetap tinggi.',
  },
  {
    id: 'p-kaki',
    word: 'かき',
    reading: 'kaki',
    moras: ['か', 'き', '(が)'],
    patternA: [1, 0, 0],
    labelA: '牡蠣 (Tiram)',
    meaningA: 'Turun setelah suku kata pertama: KA-ki',
    patternB: [0, 1, 1],
    labelB: '柿 (Buah kesemek)',
    meaningB: 'Datar tinggi setelah mora pertama: ka-KI-ga',
    tipId: 'Coba tirukan sambil menaik-turunkan telapak tanganmu.',
  },
];

export const PRONUNCIATION_DRILLS: PronunciationItem[] = [
  { id: 'pr1', level: 'KANA', category: 'Salam', jp: 'おはようございます', reading: 'おはようございます', romaji: 'ohayou gozaimasu', idText: 'Selamat pagi (sopan)', tipId: 'Panjangkan "yo-u" selama 2 ketukan lembut.' },
  { id: 'pr2', level: 'KANA', category: 'Salam', jp: 'ありがとうございます', reading: 'ありがとうございます', romaji: 'arigatou gozaimasu', idText: 'Terima kasih banyak', tipId: 'Nada memuncak pada "ga", lalu turun perlahan.' },
  { id: 'pr3', level: 'N5', category: 'Konbini', jp: 'あたためてください', reading: 'あたためてください', romaji: 'atatamete kudasai', idText: 'Tolong dihangatkan', tipId: 'Ucapkan tiap mora "a-ta-ta-me-te" dengan ritme stabil.' },
  { id: 'pr4', level: 'N5', category: 'Sekolah', jp: 'よろしくおねがいします', reading: 'よろしくおねがいします', romaji: 'yoroshiku onegai shimasu', idText: 'Mohon bimbingannya / Salam kenal', tipId: 'Huruf "u" pada "yoroshiku" dan "shimasu" cenderung lirih (devoiced).' },
  { id: 'pr5', level: 'N5', category: 'Jalan', jp: 'すみませんえきはどこですか', reading: 'すみません、えきはどこですか', romaji: 'sumimasen, eki wa doko desu ka', idText: 'Permisi, stasiun di mana?', tipId: 'Naikkan sedikit intonasi di ujung "ka".' },
  { id: 'pr6', level: 'N5', category: 'Rumah', jp: 'いただきます', reading: 'いただきます', romaji: 'itadakimasu', idText: 'Selamat makan', tipId: 'Ucapkan dengan nada ringan dan bersyukur.' },
  { id: 'pr7', level: 'N4', category: 'Stasiun', jp: 'つぎのえきでおります', reading: 'つぎのえきでおります', romaji: 'tsugi no eki de orimasu', idText: 'Saya turun di stasiun berikutnya', tipId: 'Jaga artikulasi "tsu" yang tajam tapi tanpa letupan berlebihan.' },
  { id: 'pr8', level: 'N4', category: 'Pasar', jp: 'これはいくらですか', reading: 'これはいくらですか', romaji: 'kore wa ikura desu ka', idText: 'Berapa harga ini?', tipId: 'Ingat: partikel は selalu dibaca "wa".' },
  { id: 'pr9', level: 'N3', category: 'Bandara', jp: 'まどがわのせきをおねがいします', reading: 'まどがわのせきをおねがいします', romaji: 'madogawa no seki wo onegai shimasu', idText: 'Tolong kursi dekat jendela', tipId: 'Berikan jeda napas tipis setelah "せきを".' },
  { id: 'pr10', level: 'N3', category: 'Restoran', jp: 'おかいけいをおねがいします', reading: 'おかいけいをおねがいします', romaji: 'okaikei wo onegai shimasu', idText: 'Minta tagihan/bill-nya', tipId: '"kei" dilafalkan panjang seperti "kee".' },
  { id: 'pr11', level: 'N2', category: 'Bisnis', jp: 'かくにんいたします', reading: 'かくにんいたします', romaji: 'kakunin itashimasu', idText: 'Akan segera saya periksa', tipId: 'Gaya sopan (Keigo) diucapkan tenang dan berwibawa.' },
  { id: 'pr12', level: 'N1', category: 'Formal', jp: 'ごりょうかいいただきありがとうございます', reading: 'ごりょうかいいただきありがとうございます', romaji: 'goryoukai itadaki arigatou gozaimasu', idText: 'Terima kasih atas pengertian Anda', tipId: 'Panjangkan "ryou" lalu turunkan nada dengan mantap.' },
];
