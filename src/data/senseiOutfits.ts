import { SenseiMood, SenseiOutfit } from '../types/learning';

export interface OutfitMeta {
  id: SenseiOutfit;
  label: string;
  sourceTag: string;
  desc: string;
  swatch: string;
  accent: string;
}

export const SENSEI_OUTFITS: OutfitMeta[] = [
  {
    id: 'antlers-striped',
    label: 'Kemeja & Bando Rusa',
    sourceTag: 'Foto 1',
    desc: 'Kemeja putih terbuka, kaus garis, earphone & bando tanduk rusa hati permen.',
    swatch: '#1F2430',
    accent: '#E03E52',
  },
  {
    id: 'charcoal-knit',
    label: 'Sweater Rajut Abu',
    sourceTag: 'Foto 2',
    desc: 'Sweater rajut abu-ungu gelap santai dengan rambut belah samping jatuh lembut.',
    swatch: '#4B4752',
    accent: '#B5A8C4',
  },
  {
    id: 'white-shirt-antlers',
    label: 'Kemeja Putih & Rusa',
    sourceTag: 'Foto 3',
    desc: 'Kemeja putih berkancing rapi berkerah dengan bando tanduk rusa imut.',
    swatch: '#FFFFFF',
    accent: '#A8652B',
  },
  {
    id: 'olive-crochet',
    label: 'Rajut Olive & HP Pink',
    sourceTag: 'Foto 4',
    desc: 'Sweater rajut lubang hijau olive lembut, rambut sebahu & HP pink cerah.',
    swatch: '#6E6C52',
    accent: '#F53D96',
  },
  {
    id: 'sakura-kimono',
    label: 'Yukata Sakura',
    sourceTag: 'Bonus JP',
    desc: 'Yukata merah muda bermotif bunga sakura dengan obi emas yuzu & jepit sakura.',
    swatch: '#F9C6D0',
    accent: '#F2A52C',
  },
  {
    id: 'sensei-blazer',
    label: 'Blazer Guru Jepang',
    sourceTag: 'Bonus JP',
    desc: 'Blazer indigo formal khas Sensei dengan pita merah & jepit bunga sakura.',
    swatch: '#1B2A4A',
    accent: '#E03E52',
  },
];

export interface ExpressionMeta {
  mood: SenseiMood;
  labelId: string;
  labelJp: string;
  emoji: string;
  sampleJp: string;
  sampleId: string;
}

export const SENSEI_EXPRESSIONS: ExpressionMeta[] = [
  {
    mood: 'greeting',
    labelId: 'Menyapa',
    labelJp: 'あいさつ',
    emoji: '👋',
    sampleJp: 'こんにちは！',
    sampleId: 'Halo! Senang sekali kamu membuka kelas hari ini bersama Sensei Indah!',
  },
  {
    mood: 'curious',
    labelId: 'Bertanya',
    labelJp: 'しつもん',
    emoji: '❓',
    sampleJp: 'これは なんですか？',
    sampleId: 'Hmm, coba tebak — bagaimana cara membaca huruf ini dalam bahasa Jepang?',
  },
  {
    mood: 'happy',
    labelId: 'Bahagia',
    labelJp: 'うれしい',
    emoji: '✨',
    sampleJp: 'わあ、たのしいね！',
    sampleId: 'Wah, Sensei senang sekali melihat semangat belajarmu hari ini!',
  },
  {
    mood: 'teaching',
    labelId: 'Membimbing',
    labelJp: 'おしえる',
    emoji: '📖',
    sampleJp: 'ここを みてね！',
    sampleId: 'Perhatikan urutan goresannya baik-baik ya, ikuti panduan Sensei!',
  },
  {
    mood: 'praising',
    labelId: 'Memuji',
    labelJp: 'ほめる',
    emoji: '🌸',
    sampleJp: 'じょうず！せいかい！',
    sampleId: 'Pintar sekali! Jawaban dan tulisanmu sudah sangat rapi!',
  },
  {
    mood: 'strict',
    labelId: 'Kesal / Tegas',
    labelJp: 'きびしい',
    emoji: '💦',
    sampleJp: 'ちょっと！わすれないでね！',
    sampleId: 'Hmph! Jangan lupa kerjakan PR harianmu ya sebelum istirahat!',
  },
  {
    mood: 'angry',
    labelId: 'Marah',
    labelJp: 'おこる',
    emoji: '💢',
    sampleJp: 'もう！どうして やすんだの？',
    sampleId: 'Sudah 5 hari tidak belajar tanpa kabar! Sensei marah nih, ayo minta maaf dulu!',
  },
  {
    mood: 'understanding',
    labelId: 'Pengertian',
    labelJp: 'やさしい',
    emoji: '💖',
    sampleJp: 'むりしないでね。',
    sampleId: 'Tidak apa-apa kalau kamu lagi sibuk. Yang penting kabari Sensei ya!',
  },
];
