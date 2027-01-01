import { KanaChar } from '../types/learning';

export const HIRAGANA_BASIC: KanaChar[] = [
  // Row A
  {
    char: 'あ', romaji: 'a', type: 'hiragana', group: 'basic', row: 'A', strokeCount: 3,
    mnemonicId: 'Mirip huruf "A" dengan topi dan pita melengkung seperti apel manis.',
    exampleWord: { jp: 'あさ', romaji: 'asa', id: 'Pagi' },
    strokes: ['M22 29 Q50 24 78 24', 'M50 13 Q46 48 53 84', 'M68 41 Q45 78 28 76 Q17 69 31 53 Q51 35 76 47 Q86 64 62 84'],
  },
  {
    char: 'い', romaji: 'i', type: 'hiragana', group: 'basic', row: 'A', strokeCount: 2,
    mnemonicId: 'Dua garis melengkung seperti dua orang berdiri saling berhadapan ("i" = 2).',
    exampleWord: { jp: 'いぬ', romaji: 'inu', id: 'Anjing' },
    strokes: ['M28 24 Q25 58 38 78 Q45 75 49 62', 'M70 30 Q79 48 77 72'],
  },
  {
    char: 'う', romaji: 'u', type: 'hiragana', group: 'basic', row: 'A', strokeCount: 2,
    mnemonicId: 'Topi di atas dan punggung bungkuk seperti orang menunduk berkata "uuh".',
    exampleWord: { jp: 'うみ', romaji: 'umi', id: 'Laut' },
    strokes: ['M40 16 Q52 21 63 26', 'M32 45 Q55 31 68 42 Q76 62 42 86'],
  },
  {
    char: 'え', romaji: 'e', type: 'hiragana', group: 'basic', row: 'A', strokeCount: 2,
    mnemonicId: 'Mirip burung elang eksotis yang sedang mengepakkan sayap di udara.',
    exampleWord: { jp: 'えき', romaji: 'eki', id: 'Stasiun' },
    strokes: ['M38 18 Q52 22 64 25', 'M24 44 Q48 39 70 38 Q48 60 24 80 Q50 58 64 64 Q64 78 76 79 Q85 78 88 73'],
  },
  {
    char: 'お', romaji: 'o', type: 'hiragana', group: 'basic', row: 'A', strokeCount: 3,
    mnemonicId: 'Orang bermain golf melempar bola kecil ("o") ke kanan atas.',
    exampleWord: { jp: 'おちゃ', romaji: 'ocha', id: 'Teh' },
    strokes: ['M22 33 Q40 31 58 29', 'M41 16 L41 78 Q41 85 28 79 Q18 68 38 56 Q62 44 76 58 Q81 74 62 84', 'M70 23 Q77 27 83 34'],
  },

  // Row KA
  {
    char: 'か', romaji: 'ka', type: 'hiragana', group: 'basic', row: 'KA', strokeCount: 3,
    mnemonicId: 'Seperti pisau "KA-tana" dengan tetes tinta kecil di sebelah kanan.',
    exampleWord: { jp: 'かさ', romaji: 'kasa', id: 'Payung' },
    strokes: ['M20 42 Q44 35 55 43 Q58 68 45 81', 'M43 18 Q36 52 21 79', 'M70 26 Q81 40 85 57'],
  },
  {
    char: 'き', romaji: 'ki', type: 'hiragana', group: 'basic', row: 'KA', strokeCount: 4,
    mnemonicId: 'Bentuknya mirip kunci ("key" / ki) klasik dengan dua gerigi di atas.',
    exampleWord: { jp: 'きって', romaji: 'kitte', id: 'Perangko' },
    strokes: ['M25 32 Q50 28 72 25', 'M22 50 Q52 46 76 41', 'M45 14 Q52 40 60 63', 'M30 68 Q40 84 68 83'],
  },
  {
    char: 'く', romaji: 'ku', type: 'hiragana', group: 'basic', row: 'KA', strokeCount: 1,
    mnemonicId: 'Mirip paruh burung "ku-kukuruyuk" yang menghadap ke kiri.',
    exampleWord: { jp: 'くつ', romaji: 'kutsu', id: 'Sepatu' },
    strokes: ['M64 18 Q44 36 28 50 Q48 68 68 86'],
  },
  {
    char: 'け', romaji: 'ke', type: 'hiragana', group: 'basic', row: 'KA', strokeCount: 3,
    mnemonicId: 'Mirip tiang gerbang kayu atau tong "ke-g" tradisional.',
    exampleWord: { jp: 'けさ', romaji: 'kesa', id: 'Pagi ini' },
    strokes: ['M26 20 Q21 52 27 80', 'M42 38 Q62 35 80 32', 'M65 16 Q67 56 46 84'],
  },
  {
    char: 'こ', romaji: 'ko', type: 'hiragana', group: 'basic', row: 'KA', strokeCount: 2,
    mnemonicId: 'Dua ikan "ko-i" berenang sejajar di kolam: satu di atas, satu di bawah.',
    exampleWord: { jp: 'こえ', romaji: 'koe', id: 'Suara' },
    strokes: ['M28 28 Q52 24 72 29 Q66 36 58 40', 'M25 60 Q26 78 52 79 Q72 78 80 71'],
  },

  // Row SA
  {
    char: 'さ', romaji: 'sa', type: 'hiragana', group: 'basic', row: 'SA', strokeCount: 3,
    mnemonicId: 'Seperti wajah tersenyum "sa-ngat" ramah (kebalikan dari き yang punya 2 garis).',
    exampleWord: { jp: 'さくら', romaji: 'sakura', id: 'Bunga sakura' },
    strokes: ['M22 36 Q52 33 78 27', 'M44 15 Q52 40 62 61', 'M29 67 Q42 84 72 82'],
  },
  {
    char: 'し', romaji: 'shi', type: 'hiragana', group: 'basic', row: 'SA', strokeCount: 1,
    mnemonicId: 'Seperti mata kail pancing ("shi-shing hook") melengkung ke kanan atas.',
    exampleWord: { jp: 'しろ', romaji: 'shiro', id: 'Putih' },
    strokes: ['M35 16 L34 62 Q36 86 60 80 Q76 74 82 55'],
  },
  {
    char: 'す', romaji: 'su', type: 'hiragana', group: 'basic', row: 'SA', strokeCount: 2,
    mnemonicId: 'Seperti gulungan mi "su-shi" atau benang melingkar ke bawah.',
    exampleWord: { jp: 'すし', romaji: 'sushi', id: 'Sushi' },
    strokes: ['M20 32 Q50 28 82 26', 'M56 13 L56 54 Q52 70 40 66 Q30 58 38 45 Q52 38 58 56 Q60 74 44 88'],
  },
  {
    char: 'せ', romaji: 'se', type: 'hiragana', group: 'basic', row: 'SA', strokeCount: 3,
    mnemonicId: 'Mirip mulut berkata "se-lamat" dengan garis panjang melintang.',
    exampleWord: { jp: 'せんせい', romaji: 'sensei', id: 'Guru' },
    strokes: ['M18 44 Q52 38 82 34', 'M68 18 L66 56 Q63 62 56 58', 'M34 22 L34 66 Q36 82 56 80 L76 77'],
  },
  {
    char: 'そ', romaji: 'so', type: 'hiragana', group: 'basic', row: 'SA', strokeCount: 1,
    mnemonicId: 'Seperti huruf Z lalu C seperti pita atau benang "so-k" yang dijahit.',
    exampleWord: { jp: 'そら', romaji: 'sora', id: 'Langit' },
    strokes: ['M32 22 L66 19 L28 48 L74 44 Q42 60 44 76 Q52 86 72 80'],
  },

  // Row TA
  {
    char: 'た', romaji: 'ta', type: 'hiragana', group: 'basic', row: 'TA', strokeCount: 4,
    mnemonicId: 'Terlihat jelas seperti huruf "t" dan "a" kecil: "ta".',
    exampleWord: { jp: 'たべる', romaji: 'taberu', id: 'Makan' },
    strokes: ['M20 34 Q38 32 54 29', 'M41 14 Q33 52 22 83', 'M56 46 Q68 42 80 43', 'M54 68 Q62 81 80 80'],
  },
  {
    char: 'ち', romaji: 'chi', type: 'hiragana', group: 'basic', row: 'TA', strokeCount: 2,
    mnemonicId: 'Mirip angka 5 yang gendut seperti wajah "chi-erleader" bersorak.',
    exampleWord: { jp: 'ちず', romaji: 'chizu', id: 'Peta' },
    strokes: ['M24 30 Q48 28 70 23', 'M45 14 Q41 36 33 56 Q58 41 74 52 Q80 71 48 86'],
  },
  {
    char: 'つ', romaji: 'tsu', type: 'hiragana', group: 'basic', row: 'TA', strokeCount: 1,
    mnemonicId: 'Bentuknya seperti ombak "tsu-nami" yang menggulung ke kanan.',
    exampleWord: { jp: 'つき', romaji: 'tsuki', id: 'Bulan' },
    strokes: ['M18 44 Q54 18 78 38 Q84 62 56 80 Q44 84 38 82'],
  },
  {
    char: 'て', romaji: 'te', type: 'hiragana', group: 'basic', row: 'TA', strokeCount: 1,
    mnemonicId: 'Seperti huruf T miring yang melengkung lembut membentuk telapak "te-ngan".',
    exampleWord: { jp: 'てがみ', romaji: 'tegami', id: 'Surat' },
    strokes: ['M20 26 Q52 22 78 20 Q46 38 40 60 Q40 80 68 82'],
  },
  {
    char: 'と', romaji: 'to', type: 'hiragana', group: 'basic', row: 'TA', strokeCount: 2,
    mnemonicId: 'Mirip jari kaki dengan duri kecil ("to-e" / to).',
    exampleWord: { jp: 'とけい', romaji: 'tokei', id: 'Jam' },
    strokes: ['M36 16 Q42 36 48 48', 'M72 30 Q30 50 28 69 Q32 84 62 82 L80 79'],
  },

  // Row NA
  {
    char: 'な', romaji: 'na', type: 'hiragana', group: 'basic', row: 'NA', strokeCount: 4,
    mnemonicId: 'Orang berdoa dengan salib kecil di kiri dan simpul "na-di" di kanan bawah.',
    exampleWord: { jp: 'なつ', romaji: 'natsu', id: 'Musim panas' },
    strokes: ['M18 32 Q36 29 52 26', 'M38 14 Q32 42 20 68', 'M68 24 Q77 32 84 39', 'M66 44 L66 72 Q60 85 47 78 Q42 66 56 64 Q72 64 84 74'],
  },
  {
    char: 'に', romaji: 'ni', type: 'hiragana', group: 'basic', row: 'NA', strokeCount: 3,
    mnemonicId: 'Satu garis lurus di kiri + dua garis di kanan, seperti lutut "ni-e" (knee).',
    exampleWord: { jp: 'にほん', romaji: 'nihon', id: 'Jepang' },
    strokes: ['M25 18 Q20 50 26 82', 'M48 32 Q64 28 78 30', 'M48 64 Q56 78 80 76'],
  },
  {
    char: 'ぬ', romaji: 'nu', type: 'hiragana', group: 'basic', row: 'NA', strokeCount: 2,
    mnemonicId: 'Seperti mi ("nu-dles") yang diangkat dengan sumpit dan melingkar di ujung.',
    exampleWord: { jp: 'ぬの', romaji: 'nuno', id: 'Kain' },
    strokes: ['M28 24 Q30 52 44 74', 'M54 18 Q44 54 25 74 Q22 50 48 36 Q78 26 80 56 Q78 78 58 79 Q48 73 56 64 Q68 62 82 76'],
  },
  {
    char: 'ね', romaji: 'ne', type: 'hiragana', group: 'basic', row: 'NA', strokeCount: 2,
    mnemonicId: 'Seperti kucing ("ne-ko") melingkarkan ekornya di sebelah kanan.',
    exampleWord: { jp: 'ねこ', romaji: 'neko', id: 'Kucing' },
    strokes: ['M30 14 L30 85', 'M18 35 Q40 28 45 30 Q30 50 18 68 Q48 34 70 36 L70 72 Q66 84 52 78 Q46 66 60 65 Q76 66 86 76'],
  },
  {
    char: 'の', romaji: 'no', type: 'hiragana', group: 'basic', row: 'NA', strokeCount: 1,
    mnemonicId: 'Mirip tanda larangan "NO" melingkar rapi dengan satu tarikan!',
    exampleWord: { jp: 'のり', romaji: 'nori', id: 'Rumput laut' },
    strokes: ['M52 24 Q48 60 30 73 Q16 66 22 44 Q32 22 56 22 Q82 26 80 54 Q76 76 54 84'],
  },

  // Row HA
  { char: 'は', romaji: 'ha', type: 'hiragana', group: 'basic', row: 'HA', strokeCount: 3, mnemonicId: 'Huruf "H" di kiri + huruf "a" melingkar di kanan: "ha".', exampleWord: { jp: 'はな', romaji: 'hana', id: 'Bunga' } },
  { char: 'ひ', romaji: 'hi', type: 'hiragana', group: 'basic', row: 'HA', strokeCount: 1, mnemonicId: 'Seperti senyuman lebar orang tertawa "hi-hi-hi!".', exampleWord: { jp: 'ひと', romaji: 'hito', id: 'Orang' } },
  { char: 'ふ', romaji: 'fu', type: 'hiragana', group: 'basic', row: 'HA', strokeCount: 4, mnemonicId: 'Siluet Gunung "Fu-ji" dengan awan kecil di puncak dan lerengnya.', exampleWord: { jp: 'ふゆ', romaji: 'fuyu', id: 'Musim dingin' } },
  { char: 'へ', romaji: 'he', type: 'hiragana', group: 'basic', row: 'HA', strokeCount: 1, mnemonicId: 'Mirip puncak bukit lancip yang mengarah ke atas.', exampleWord: { jp: 'へや', romaji: 'heya', id: 'Kamar' } },
  { char: 'ほ', romaji: 'ho', type: 'hiragana', group: 'basic', row: 'HA', strokeCount: 4, mnemonicId: 'Mirip は tapi memakai topi tambahan di atasnya: "ho!".', exampleWord: { jp: 'ほん', romaji: 'hon', id: 'Buku' } },

  // Row MA
  { char: 'ま', romaji: 'ma', type: 'hiragana', group: 'basic', row: 'MA', strokeCount: 3, mnemonicId: 'Dua garis tiang layar dengan ikatan simpul "ma-ma" di bawah.', exampleWord: { jp: 'まち', romaji: 'machi', id: 'Kota' } },
  { char: 'み', romaji: 'mi', type: 'hiragana', group: 'basic', row: 'MA', strokeCount: 2, mnemonicId: 'Mirip angka 21 — "umur 21 tahun, itulah mi (me)".', exampleWord: { jp: 'みず', romaji: 'mizu', id: 'Air' } },
  { char: 'む', romaji: 'mu', type: 'hiragana', group: 'basic', row: 'MA', strokeCount: 3, mnemonicId: 'Seperti sapi sedang melenguh "muu!" dengan ekor melengkung ke atas.', exampleWord: { jp: 'むし', romaji: 'mushi', id: 'Serangga' } },
  { char: 'め', romaji: 'me', type: 'hiragana', group: 'basic', row: 'MA', strokeCount: 2, mnemonicId: 'Seperti mi tanpa simpul akhir — mirip bentuk mata ("me").', exampleWord: { jp: 'め', romaji: 'me', id: 'Mata' } },
  { char: 'も', romaji: 'mo', type: 'hiragana', group: 'basic', row: 'MA', strokeCount: 3, mnemonicId: 'Mata kail pancing dengan dua umpan untuk menangkap "mo-re" ikan.', exampleWord: { jp: 'もり', romaji: 'mori', id: 'Hutan' } },

  // Row YA
  { char: 'や', romaji: 'ya', type: 'hiragana', group: 'basic', row: 'YA', strokeCount: 3, mnemonicId: 'Mirip kepala yak berjambul dengan tanduk kecil.', exampleWord: { jp: 'やま', romaji: 'yama', id: 'Gunung' } },
  { char: 'ゆ', romaji: 'yu', type: 'hiragana', group: 'basic', row: 'YA', strokeCount: 2, mnemonicId: 'Seperti ikan berenang di pemandian air panas ("yu").', exampleWord: { jp: 'ゆき', romaji: 'yuki', id: 'Salju' } },
  { char: 'よ', romaji: 'yo', type: 'hiragana', group: 'basic', row: 'YA', strokeCount: 2, mnemonicId: 'Seperti pemain "yo-yo" mengayun lingkaran kecil di bawah.', exampleWord: { jp: 'よる', romaji: 'yoru', id: 'Malam' } },

  // Row RA
  { char: 'ら', romaji: 'ra', type: 'hiragana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Mirip angka 5 terbuka seperti kelinci ("ra-bbit") bertelinga miring.', exampleWord: { jp: 'らーめん', romaji: 'raamen', id: 'Ramen' } },
  { char: 'り', romaji: 'ri', type: 'hiragana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Dua batang alang-alang ("ri-eds") sejajar di tepi sungai.', exampleWord: { jp: 'りんご', romaji: 'ringo', id: 'Apel' } },
  { char: 'る', romaji: 'ru', type: 'hiragana', group: 'basic', row: 'RA', strokeCount: 1, mnemonicId: 'Angka 3 dengan lingkaran kecil di ujung ekor seperti "ru-bi".', exampleWord: { jp: 'るす', romaji: 'rusu', id: 'Tidak di rumah' } },
  { char: 'れ', romaji: 're', type: 'hiragana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Mirip ね tapi ekornya menjulur lepas keluar ke kanan.', exampleWord: { jp: 'れい', romaji: 'rei', id: 'Nol / salam' } },
  { char: 'ろ', romaji: 'ro', type: 'hiragana', group: 'basic', row: 'RA', strokeCount: 1, mnemonicId: 'Angka 3 polos tanpa lingkaran di ekornya (saudara kembar る).', exampleWord: { jp: 'ろく', romaji: 'roku', id: 'Enam' } },

  // Row WA & N
  { char: 'わ', romaji: 'wa', type: 'hiragana', group: 'basic', row: 'WA', strokeCount: 2, mnemonicId: 'Seperti lebah atau tawon ("wa-sp") dengan perut bulat besar.', exampleWord: { jp: 'わたし', romaji: 'watashi', id: 'Saya' } },
  { char: 'を', romaji: 'wo', type: 'hiragana', group: 'basic', row: 'WA', strokeCount: 3, mnemonicId: 'Dipakai khusus sebagai partikel objek (dibaca "o").', exampleWord: { jp: 'みずをのむ', romaji: 'mizu wo nomu', id: 'Minum air' } },
  { char: 'ん', romaji: 'n', type: 'hiragana', group: 'basic', row: 'WA', strokeCount: 1, mnemonicId: 'Sangat mirip huruf "n" kecil tulisan tangan!', exampleWord: { jp: 'ぱん', romaji: 'pan', id: 'Roti' } },
];

export const KATAKANA_BASIC: KanaChar[] = [
  // Row A
  {
    char: 'ア', romaji: 'a', type: 'katakana', group: 'basic', row: 'A', strokeCount: 2,
    mnemonicId: 'Tegas dan bersudut seperti kapak ("a-xe") menghadap ke kiri.',
    exampleWord: { jp: 'アイス', romaji: 'aisu', id: 'Es krim' },
    strokes: ['M20 26 L78 22 Q70 38 56 49', 'M48 42 Q47 68 24 85'],
  },
  {
    char: 'イ', romaji: 'i', type: 'katakana', group: 'basic', row: 'A', strokeCount: 2,
    mnemonicId: 'Mirip penyangga lukisan (easel) "i-sel".',
    exampleWord: { jp: 'インドネシア', romaji: 'indoneshia', id: 'Indonesia' },
    strokes: ['M72 18 Q50 38 22 54', 'M54 40 L54 86'],
  },
  {
    char: 'ウ', romaji: 'u', type: 'katakana', group: 'basic', row: 'A', strokeCount: 3,
    mnemonicId: 'Versi kotak dan tegas dari Hiragana う!',
    exampleWord: { jp: 'ウサギ', romaji: 'usagi', id: 'Kelinci' },
    strokes: ['M50 14 L50 28', 'M22 30 L22 48', 'M22 32 L78 29 Q72 68 38 86'],
  },
  {
    char: 'エ', romaji: 'e', type: 'katakana', group: 'basic', row: 'A', strokeCount: 3,
    mnemonicId: 'Persis balok baja huruf "I" atau tangga lift ("e-levator").',
    exampleWord: { jp: 'エアコン', romaji: 'eakon', id: 'AC' },
    strokes: ['M24 26 L76 26', 'M50 26 L50 76', 'M18 76 L82 76'],
  },
  {
    char: 'オ', romaji: 'o', type: 'katakana', group: 'basic', row: 'A', strokeCount: 3,
    mnemonicId: 'Seperti orang berlari mengejar bola atau penyanyi "o-pera".',
    exampleWord: { jp: 'オレンジ', romaji: 'orenji', id: 'Jeruk' },
    strokes: ['M18 36 L82 36', 'M58 14 L58 84 Q56 88 44 79', 'M56 38 Q40 62 20 76'],
  },
  // Row KA
  { char: 'カ', romaji: 'ka', type: 'katakana', group: 'basic', row: 'KA', strokeCount: 2, mnemonicId: 'Versi tegas dari か tanpa titik tinta di kanan.', exampleWord: { jp: 'カメラ', romaji: 'kamera', id: 'Kamera' } },
  { char: 'キ', romaji: 'ki', type: 'katakana', group: 'basic', row: 'KA', strokeCount: 3, mnemonicId: 'Sama seperti bagian atas Hiragana き — bentuk kunci!', exampleWord: { jp: 'キップ', romaji: 'kippu', id: 'Tiket' } },
  { char: 'ク', romaji: 'ku', type: 'katakana', group: 'basic', row: 'KA', strokeCount: 2, mnemonicId: 'Seperti topi koki ("ku-k") atau angka 7 melengkung.', exampleWord: { jp: 'クラス', romaji: 'kurasu', id: 'Kelas' } },
  { char: 'ケ', romaji: 'ke', type: 'katakana', group: 'basic', row: 'KA', strokeCount: 3, mnemonicId: 'Mirip huruf K besar yang miring ke kanan.', exampleWord: { jp: 'ケーキ', romaji: 'keeki', id: 'Kue' } },
  { char: 'コ', romaji: 'ko', type: 'katakana', group: 'basic', row: 'KA', strokeCount: 2, mnemonicId: 'Dua sudut kanan membentuk kotak terbuka ("ko-rner").', exampleWord: { jp: 'コーヒー', romaji: 'koohii', id: 'Kopi' } },
  // Row SA
  { char: 'サ', romaji: 'sa', type: 'katakana', group: 'basic', row: 'SA', strokeCount: 3, mnemonicId: 'Mirip tiang pelana atau huruf "H" di bawah garis atap.', exampleWord: { jp: 'サラダ', romaji: 'sarada', id: 'Salad' } },
  { char: 'シ', romaji: 'shi', type: 'katakana', group: 'basic', row: 'SA', strokeCount: 3, mnemonicId: 'Wajah tersenyum miring ke KANAN ATAS (bedakan dengan ツ!).', exampleWord: { jp: 'シャツ', romaji: 'shatsu', id: 'Kemeja' } },
  { char: 'ス', romaji: 'su', type: 'katakana', group: 'basic', row: 'SA', strokeCount: 2, mnemonicId: 'Seperti pemain ski yang meluncur cepat: "su-ss!".', exampleWord: { jp: 'スーパー', romaji: 'suupaa', id: 'Supermarket' } },
  { char: 'セ', romaji: 'se', type: 'katakana', group: 'basic', row: 'SA', strokeCount: 2, mnemonicId: 'Versi kotak dan cepat dari Hiragana せ.', exampleWord: { jp: 'セーター', romaji: 'seetaa', id: 'Sweter' } },
  { char: 'ソ', romaji: 'so', type: 'katakana', group: 'basic', row: 'SA', strokeCount: 2, mnemonicId: 'Satu titik + satu garis turun miring (bedakan dengan ン!).', exampleWord: { jp: 'ソファ', romaji: 'sofa', id: 'Sofa' } },
  // Row TA
  { char: 'タ', romaji: 'ta', type: 'katakana', group: 'basic', row: 'TA', strokeCount: 3, mnemonicId: 'Seperti lipatan "ta-co" atau huruf F terbalik.', exampleWord: { jp: 'タクシー', romaji: 'takushii', id: 'Taksi' } },
  { char: 'チ', romaji: 'chi', type: 'katakana', group: 'basic', row: 'TA', strokeCount: 3, mnemonicId: 'Seperti penari "chi-erleader" mengangkat tangan.', exampleWord: { jp: 'チーズ', romaji: 'chiizu', id: 'Keju' } },
  { char: 'ツ', romaji: 'tsu', type: 'katakana', group: 'basic', row: 'TA', strokeCount: 3, mnemonicId: 'Dua titik berdiri tegak + garis menyapu dari atas ke BAWAH.', exampleWord: { jp: 'ツアー', romaji: 'tsuaa', id: 'Tur' } },
  { char: 'テ', romaji: 'te', type: 'katakana', group: 'basic', row: 'TA', strokeCount: 3, mnemonicId: 'Seperti tiang antena "te-lepon" klasik.', exampleWord: { jp: 'テレビ', romaji: 'terebi', id: 'TV' } },
  { char: 'ト', romaji: 'to', type: 'katakana', group: 'basic', row: 'TA', strokeCount: 2, mnemonicId: 'Seperti tiang totem ("to-tem") menghadap ke kanan.', exampleWord: { jp: 'トイレ', romaji: 'toire', id: 'Toilet' } },
  // Row NA
  { char: 'ナ', romaji: 'na', type: 'katakana', group: 'basic', row: 'NA', strokeCount: 2, mnemonicId: 'Seperti pisau lipat atau tanda tambah miring.', exampleWord: { jp: 'ナイフ', romaji: 'naifu', id: 'Pisau' } },
  { char: 'ニ', romaji: 'ni', type: 'katakana', group: 'basic', row: 'NA', strokeCount: 2, mnemonicId: 'Persis Kanji angka dua 二 ("ni").', exampleWord: { jp: 'ニュース', romaji: 'nyuusu', id: 'Berita' } },
  { char: 'ヌ', romaji: 'nu', type: 'katakana', group: 'basic', row: 'NA', strokeCount: 2, mnemonicId: 'Seperti sumpit menyilang di atas mangkuk.', exampleWord: { jp: 'ヌードル', romaji: 'nuudoru', id: 'Mi' } },
  { char: 'ネ', romaji: 'ne', type: 'katakana', group: 'basic', row: 'NA', strokeCount: 4, mnemonicId: 'Mirip jaring atau burung bersarang ("ne-st").', exampleWord: { jp: 'ネクタイ', romaji: 'nekutai', id: 'Dasi' } },
  { char: 'ノ', romaji: 'no', type: 'katakana', group: 'basic', row: 'NA', strokeCount: 1, mnemonicId: 'Satu garis miring sederhana seperti tanda larangan "no".', exampleWord: { jp: 'ノート', romaji: 'nooto', id: 'Buku catatan' } },
  // Row HA
  { char: 'ハ', romaji: 'ha', type: 'katakana', group: 'basic', row: 'HA', strokeCount: 2, mnemonicId: 'Dua garis terbuka ke bawah seperti atap atau tawa "HA!".', exampleWord: { jp: 'ハンカチ', romaji: 'hankachi', id: 'Sapu tangan' } },
  { char: 'ヒ', romaji: 'hi', type: 'katakana', group: 'basic', row: 'HA', strokeCount: 2, mnemonicId: 'Seperti sepatu hak tinggi atau orang tertawa menyamping.', exampleWord: { jp: 'ヒーター', romaji: 'hiitaa', id: 'Pemanas' } },
  { char: 'フ', romaji: 'fu', type: 'katakana', group: 'basic', row: 'HA', strokeCount: 1, mnemonicId: 'Satu sudut melengkung seperti paruh burung hantu.', exampleWord: { jp: 'フォーク', romaji: 'fooku', id: 'Garpu' } },
  { char: 'ヘ', romaji: 'he', type: 'katakana', group: 'basic', row: 'HA', strokeCount: 1, mnemonicId: 'Sama persis dengan Hiragana へ, hanya lebih tajam!', exampleWord: { jp: 'ヘルメット', romaji: 'herumetto', id: 'Helm' } },
  { char: 'ホ', romaji: 'ho', type: 'katakana', group: 'basic', row: 'HA', strokeCount: 4, mnemonicId: 'Seperti salib dengan dua kaki — mirip lonceng "ho-ly".', exampleWord: { jp: 'ホテル', romaji: 'hoteru', id: 'Hotel' } },
  // Row MA
  { char: 'マ', romaji: 'ma', type: 'katakana', group: 'basic', row: 'MA', strokeCount: 2, mnemonicId: 'Seperti bendera atau segitiga terbuka.', exampleWord: { jp: 'マスク', romaji: 'masuku', id: 'Masker' } },
  { char: 'ミ', romaji: 'mi', type: 'katakana', group: 'basic', row: 'MA', strokeCount: 3, mnemonicId: 'Tiga garis miring sejajar seperti kumis kucing ("mi-au").', exampleWord: { jp: 'ミルク', romaji: 'miruku', id: 'Susu' } },
  { char: 'ム', romaji: 'mu', type: 'katakana', group: 'basic', row: 'MA', strokeCount: 2, mnemonicId: 'Seperti moncong sapi berkata "muu".', exampleWord: { jp: 'ムービー', romaji: 'muubii', id: 'Film' } },
  { char: 'メ', romaji: 'me', type: 'katakana', group: 'basic', row: 'MA', strokeCount: 2, mnemonicId: 'Tanda silang X seperti garis di atas mata ("me").', exampleWord: { jp: 'メニュー', romaji: 'menyuu', id: 'Menu' } },
  { char: 'モ', romaji: 'mo', type: 'katakana', group: 'basic', row: 'MA', strokeCount: 3, mnemonicId: 'Versi lurus dan rapi dari Hiragana も.', exampleWord: { jp: 'モール', romaji: 'mooru', id: 'Mal' } },
  // Row YA
  { char: 'ヤ', romaji: 'ya', type: 'katakana', group: 'basic', row: 'YA', strokeCount: 2, mnemonicId: 'Versi bersudut tajam dari Hiragana や.', exampleWord: { jp: 'ヤクルト', romaji: 'yakuruto', id: 'Yakult' } },
  { char: 'ユ', romaji: 'yu', type: 'katakana', group: 'basic', row: 'YA', strokeCount: 2, mnemonicId: 'Seperti periskop kapal selam menghadap ke kanan.', exampleWord: { jp: 'ユニフォーム', romaji: 'yunifoomu', id: 'Seragam' } },
  { char: 'ヨ', romaji: 'yo', type: 'katakana', group: 'basic', row: 'YA', strokeCount: 3, mnemonicId: 'Persis huruf "E" terbalik — gampang diingat!', exampleWord: { jp: 'ヨーグルト', romaji: 'yooguruto', id: 'Yogurt' } },
  // Row RA
  { char: 'ラ', romaji: 'ra', type: 'katakana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Seperti kursi santai atau kursi goyang.', exampleWord: { jp: 'ラーメン', romaji: 'raamen', id: 'Ramen' } },
  { char: 'リ', romaji: 'ri', type: 'katakana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Mirip sekali dengan Hiragana り yang tegak.', exampleWord: { jp: 'リスト', romaji: 'risuto', id: 'Daftar' } },
  { char: 'ル', romaji: 'ru', type: 'katakana', group: 'basic', row: 'RA', strokeCount: 2, mnemonicId: 'Dua garis kaki seperti akar pohon ("ru-ts" / roots).', exampleWord: { jp: 'ルール', romaji: 'ruuru', id: 'Aturan' } },
  { char: 'レ', romaji: 're', type: 'katakana', group: 'basic', row: 'RA', strokeCount: 1, mnemonicId: 'Seperti sudut tajam belokan ke kanan atas (tanda centang).', exampleWord: { jp: 'レストラン', romaji: 'resutoran', id: 'Restoran' } },
  { char: 'ロ', romaji: 'ro', type: 'katakana', group: 'basic', row: 'RA', strokeCount: 3, mnemonicId: 'Kotak tertutup sempurna seperti wajah "ro-bot".', exampleWord: { jp: 'ロボット', romaji: 'robotto', id: 'Robot' } },
  // Row WA & N
  { char: 'ワ', romaji: 'wa', type: 'katakana', group: 'basic', row: 'WA', strokeCount: 2, mnemonicId: 'Seperti gelas anggur terbuka ke bawah.', exampleWord: { jp: 'ワイン', romaji: 'wain', id: 'Anggur' } },
  { char: 'ヲ', romaji: 'wo', type: 'katakana', group: 'basic', row: 'WA', strokeCount: 3, mnemonicId: 'Bentuk Katakana jarang dari partikel objek を.', exampleWord: { jp: 'ヲ', romaji: 'wo', id: 'Partikel o' } },
  { char: 'ン', romaji: 'n', type: 'katakana', group: 'basic', row: 'WA', strokeCount: 2, mnemonicId: 'Satu titik mendatar + sapuan NAIK ke kanan (bedakan dengan ソ!).', exampleWord: { jp: 'コンビニ', romaji: 'konbini', id: 'Minimarket' } },
];

export const KANA_DAKUTEN_YOON: KanaChar[] = [
  // Hiragana Dakuten / Handakuten
  { char: 'が', romaji: 'ga', type: 'hiragana', group: 'dakuten', row: 'GA', strokeCount: 5, mnemonicId: 'か + tenten (゛) mengubah bunyi K menjadi G.', exampleWord: { jp: 'がっこう', romaji: 'gakkou', id: 'Sekolah' } },
  { char: 'ぎ', romaji: 'gi', type: 'hiragana', group: 'dakuten', row: 'GA', strokeCount: 6, mnemonicId: 'き + tenten (゛) dibaca "gi".', exampleWord: { jp: 'ぎんこう', romaji: 'ginkou', id: 'Bank' } },
  { char: 'ぐ', romaji: 'gu', type: 'hiragana', group: 'dakuten', row: 'GA', strokeCount: 3, mnemonicId: 'く + tenten (゛) dibaca "gu".', exampleWord: { jp: 'かぐ', romaji: 'kagu', id: 'Perabot' } },
  { char: 'げ', romaji: 'ge', type: 'hiragana', group: 'dakuten', row: 'GA', strokeCount: 5, mnemonicId: 'け + tenten (゛) dibaca "ge".', exampleWord: { jp: 'げんき', romaji: 'genki', id: 'Sehat / semangat' } },
  { char: 'ご', romaji: 'go', type: 'hiragana', group: 'dakuten', row: 'GA', strokeCount: 4, mnemonicId: 'こ + tenten (゛) dibaca "go".', exampleWord: { jp: 'ごはん', romaji: 'gohan', id: 'Nasi / makan' } },
  { char: 'ざ', romaji: 'za', type: 'hiragana', group: 'dakuten', row: 'ZA', strokeCount: 5, mnemonicId: 'さ + tenten (゛) mengubah S menjadi Z.', exampleWord: { jp: 'ざっし', romaji: 'zasshi', id: 'Majalah' } },
  { char: 'じ', romaji: 'ji', type: 'hiragana', group: 'dakuten', row: 'ZA', strokeCount: 3, mnemonicId: 'し + tenten (゛) dibaca "ji".', exampleWord: { jp: 'じかん', romaji: 'jikan', id: 'Waktu / jam' } },
  { char: 'ず', romaji: 'zu', type: 'hiragana', group: 'dakuten', row: 'ZA', strokeCount: 4, mnemonicId: 'す + tenten (゛) dibaca "zu".', exampleWord: { jp: 'みず', romaji: 'mizu', id: 'Air' } },
  { char: 'ぜ', romaji: 'ze', type: 'hiragana', group: 'dakuten', row: 'ZA', strokeCount: 5, mnemonicId: 'せ + tenten (゛) dibaca "ze".', exampleWord: { jp: 'かぜ', romaji: 'kaze', id: 'Angin / flu' } },
  { char: 'ぞ', romaji: 'zo', type: 'hiragana', group: 'dakuten', row: 'ZA', strokeCount: 3, mnemonicId: 'そ + tenten (゛) dibaca "zo".', exampleWord: { jp: 'どうぞ', romaji: 'douzo', id: 'Silakan' } },
  { char: 'だ', romaji: 'da', type: 'hiragana', group: 'dakuten', row: 'DA', strokeCount: 6, mnemonicId: 'た + tenten (゛) mengubah T menjadi D.', exampleWord: { jp: 'だいがく', romaji: 'daigaku', id: 'Universitas' } },
  { char: 'で', romaji: 'de', type: 'hiragana', group: 'dakuten', row: 'DA', strokeCount: 3, mnemonicId: 'て + tenten (゛) dibaca "de".', exampleWord: { jp: 'でんしゃ', romaji: 'densha', id: 'Kereta' } },
  { char: 'ど', romaji: 'do', type: 'hiragana', group: 'dakuten', row: 'DA', strokeCount: 4, mnemonicId: 'と + tenten (゛) dibaca "do".', exampleWord: { jp: 'まど', romaji: 'mado', id: 'Jendela' } },
  { char: 'ば', romaji: 'ba', type: 'hiragana', group: 'dakuten', row: 'BA', strokeCount: 5, mnemonicId: 'は + tenten (゛) mengubah H menjadi B.', exampleWord: { jp: 'かばん', romaji: 'kaban', id: 'Tas' } },
  { char: 'び', romaji: 'bi', type: 'hiragana', group: 'dakuten', row: 'BA', strokeCount: 3, mnemonicId: 'ひ + tenten (゛) dibaca "bi".', exampleWord: { jp: 'びょういん', romaji: 'byouin', id: 'Rumah sakit' } },
  { char: 'ぶ', romaji: 'bu', type: 'hiragana', group: 'dakuten', row: 'BA', strokeCount: 6, mnemonicId: 'ふ + tenten (゛) dibaca "bu".', exampleWord: { jp: 'ぶた', romaji: 'buta', id: 'Babi' } },
  { char: 'べ', romaji: 'be', type: 'hiragana', group: 'dakuten', row: 'BA', strokeCount: 3, mnemonicId: 'へ + tenten (゛) dibaca "be".', exampleWord: { jp: 'べんきょう', romaji: 'benkyou', id: 'Belajar' } },
  { char: 'ぼ', romaji: 'bo', type: 'hiragana', group: 'dakuten', row: 'BA', strokeCount: 6, mnemonicId: 'ほ + tenten (゛) dibaca "bo".', exampleWord: { jp: 'ぼうし', romaji: 'boushi', id: 'Topi' } },
  { char: 'ぱ', romaji: 'pa', type: 'hiragana', group: 'dakuten', row: 'PA', strokeCount: 4, mnemonicId: 'は + maru (゜) mengubah H menjadi P.', exampleWord: { jp: 'ぱん', romaji: 'pan', id: 'Roti' } },
  { char: 'ぴ', romaji: 'pi', type: 'hiragana', group: 'dakuten', row: 'PA', strokeCount: 2, mnemonicId: 'ひ + maru (゜) dibaca "pi".', exampleWord: { jp: 'えんぴつ', romaji: 'enpitsu', id: 'Pensil' } },
  { char: 'ぷ', romaji: 'pu', type: 'hiragana', group: 'dakuten', row: 'PA', strokeCount: 5, mnemonicId: 'ふ + maru (゜) dibaca "pu".', exampleWord: { jp: 'きっぷ', romaji: 'kippu', id: 'Tiket' } },
  { char: 'ぺ', romaji: 'pe', type: 'hiragana', group: 'dakuten', row: 'PA', strokeCount: 2, mnemonicId: 'へ + maru (゜) dibaca "pe".', exampleWord: { jp: 'ぺん', romaji: 'pen', id: 'Pena' } },
  { char: 'ぽ', romaji: 'po', type: 'hiragana', group: 'dakuten', row: 'PA', strokeCount: 5, mnemonicId: 'ほ + maru (゜) dibaca "po".', exampleWord: { jp: 'さんぽ', romaji: 'sanpo', id: 'Jalan-jalan' } },
  // Yoon combos
  { char: 'きゃ', romaji: 'kya', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 7, mnemonicId: 'き + や kecil dibaca satu ketukan "kya".', exampleWord: { jp: 'きゃく', romaji: 'kyaku', id: 'Tamu / pelanggan' } },
  { char: 'きゅ', romaji: 'kyu', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 6, mnemonicId: 'き + ゆ kecil dibaca "kyu".', exampleWord: { jp: 'きゅうり', romaji: 'kyuuri', id: 'Mentimun' } },
  { char: 'きょ', romaji: 'kyo', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 6, mnemonicId: 'き + よ kecil dibaca "kyo".', exampleWord: { jp: 'きょう', romaji: 'kyou', id: 'Hari ini' } },
  { char: 'しゃ', romaji: 'sha', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 4, mnemonicId: 'し + や kecil dibaca "sha".', exampleWord: { jp: 'しゃしん', romaji: 'shashin', id: 'Foto' } },
  { char: 'しゅ', romaji: 'shu', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 3, mnemonicId: 'し + ゆ kecil dibaca "shu".', exampleWord: { jp: 'しゅくだい', romaji: 'shukudai', id: 'PR' } },
  { char: 'しょ', romaji: 'sho', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 3, mnemonicId: 'し + よ kecil dibaca "sho".', exampleWord: { jp: 'しょうゆ', romaji: 'shouyu', id: 'Kecap asin' } },
  { char: 'ちゃ', romaji: 'cha', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 5, mnemonicId: 'ち + や kecil dibaca "cha".', exampleWord: { jp: 'おちゃ', romaji: 'ocha', id: 'Teh' } },
  { char: 'ちょ', romaji: 'cho', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 4, mnemonicId: 'ち + よ kecil dibaca "cho".', exampleWord: { jp: 'ちょっと', romaji: 'chotto', id: 'Sebentar' } },
  { char: 'りょ', romaji: 'ryo', type: 'hiragana', group: 'yoon', row: 'YOON', strokeCount: 4, mnemonicId: 'り + よ kecil dibaca "ryo".', exampleWord: { jp: 'りょこう', romaji: 'ryokou', id: 'Wisata' } },
];

export const ALL_KANA: KanaChar[] = [...HIRAGANA_BASIC, ...KATAKANA_BASIC, ...KANA_DAKUTEN_YOON];
