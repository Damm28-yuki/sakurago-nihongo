import { AnimeEpisode, EpisodeCharacter } from '../types/learning';

const C_F1: EpisodeCharacter = { name: 'Rina', roleId: 'Pelajar', hairColor: '#2B2435', outfitColor: '#2E4C80', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.15, gender: 'f' };
const C_F2: EpisodeCharacter = { name: 'Hana', roleId: 'Teman', hairColor: '#4D2C1D', outfitColor: '#E03E52', skinTone: '#F6D7C3', accentColor: '#F2A52C', pitch: 1.12, gender: 'f' };
const C_M1: EpisodeCharacter = { name: 'Adam', roleId: 'Pelancong', hairColor: '#1E1A18', outfitColor: '#28966A', skinTone: '#E8BC98', accentColor: '#F2A52C', pitch: 0.94, gender: 'm' };
const C_M2: EpisodeCharacter = { name: 'Kenji', roleId: 'Lokal', hairColor: '#3C2A1E', outfitColor: '#1B2A4A', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.92, gender: 'm' };
const C_STAFF_F: EpisodeCharacter = { name: 'Staf', roleId: 'Pegawai', hairColor: '#2A2226', outfitColor: '#28966A', skinTone: '#F5D6C1', accentColor: '#E03E52', pitch: 1.08, gender: 'f' };
const C_STAFF_M: EpisodeCharacter = { name: 'Staf', roleId: 'Pegawai', hairColor: '#2E2622', outfitColor: '#1B2A4A', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.89, gender: 'm' };

export const ANIME_EPISODES_PART2: AnimeEpisode[] = [
  // 11
  {
    id: 'ep-pulang-rumah', sceneType: 'rumah', category: 'Harian', level: 'N5',
    titleId: 'Pulang ke Rumah & Makan Malam', titleJp: 'ただいま・おかえり',
    subtitleId: 'Sapaan saat tiba di rumah & berbagi cerita seharian', durationLabel: '01:05',
    characters: [C_F1, { ...C_F2, name: 'Ibu', roleId: 'Okaasan', outfitColor: '#D97B48' }],
    lines: [
      { speakerIndex: 0, jp: 'ただいま！今日はつかれました。', furigana: 'ただいま！きょうは つかれました。', romaji: 'Tadaima! Kyou wa tsukaremashita.', id: 'Saya pulang! Hari ini capek banget.', emotion: 'neutral', keyVocab: [{ word: 'ただいま', reading: 'tadaima', meaning: 'Saya pulang' }, { word: '疲れました', reading: 'つかれました', meaning: 'Capek / lelah' }] },
      { speakerIndex: 1, jp: 'おかえりなさい！手洗いうがいをしてね。', furigana: 'おかえりなさい！てあらい うがいを してね。', romaji: 'Okaerinasai! Tearai ugai wo shite ne.', id: 'Selamat datang kembali! Cuci tangan dan berkumur dulu ya.', emotion: 'happy', keyVocab: [{ word: 'おかえりなさい', reading: 'okaerinasai', meaning: 'Selamat datang kembali' }] },
      {
        speakerIndex: 0, jp: 'はーい！今夜の晩ご飯は何ですか。', furigana: 'はーい！こんやの ばんごはんは なんですか。', romaji: 'Haai! Konya no bangohan wa nan desu ka.', id: 'Iya! Makan malam hari ini apa?', emotion: 'curious', keyVocab: [{ word: '晩ご飯', reading: 'ばんごはん', meaning: 'Makan malam' }],
        roleplayChoices: [
          { jp: 'ただいま！', reading: 'ただいま！', romaji: 'Tadaima!', id: 'Saya pulang!', isBest: true, feedbackId: 'Benar! Sapaan wajib saat membuka pintu rumah.' },
          { jp: 'おじゃまします。', reading: 'おじゃまします。', romaji: 'Ojama shimasu.', id: 'Permisi masuk (rumah orang lain).', isBest: false, feedbackId: 'Itu untuk berkunjung ke rumah orang lain!' },
        ],
      },
      { speakerIndex: 1, jp: 'カレーライスですよ。もうすぐできます。', furigana: 'かれーらいすですよ。もうすぐ できます。', romaji: 'Karee raisu desu yo. Mousugu dekimasu.', id: 'Nasi kari lho. Sebentar lagi matang.', emotion: 'excited', keyVocab: [{ word: 'もうすぐ', reading: 'mousugu', meaning: 'Sebentar lagi' }] },
    ],
  },
  // 12
  {
    id: 'ep-hobi', sceneType: 'taman', category: 'Harian', level: 'N5',
    titleId: 'Perkenalan Hobi & Asal', titleJp: '趣味と国の紹介',
    subtitleId: 'Bercerita tentang asal Indonesia & hobi favorit', durationLabel: '01:10',
    characters: [C_M1, C_F2],
    lines: [
      { speakerIndex: 1, jp: 'アダムさんの国はどこですか。', furigana: 'あだむさんの くには どこですか。', romaji: 'Adam-san no kuni wa doko desu ka.', id: 'Negara asal Adam di mana?', emotion: 'curious', keyVocab: [{ word: '国', reading: 'くに', meaning: 'Negara' }] },
      { speakerIndex: 0, jp: 'インドネシアです。ジャカルタから来ました。', furigana: 'いんどねしあです。じゃかるたから きました。', romaji: 'Indoneshia desu. Jakaruta kara kimashita.', id: 'Indonesia. Saya datang dari Jakarta.', emotion: 'happy', keyVocab: [{ word: '〜から来ました', reading: 'からきました', meaning: 'Datang dari...' }] },
      {
        speakerIndex: 1, jp: '趣味は何ですか。', furigana: 'しゅみは なんですか。', romaji: 'Shumi wa nan desu ka.', id: 'Apa hobi kamu?', emotion: 'curious', keyVocab: [{ word: '趣味', reading: 'しゅみ', meaning: 'Hobi' }],
        roleplayChoices: [
          { jp: 'アニメを見ることです。', reading: 'あにめを みることです。', romaji: 'Anime wo miru koto desu.', id: 'Menonton anime.', isBest: true, feedbackId: 'Natural sekali! Kata kerja + ことです mengubah aksi jadi kata benda.' },
          { jp: '昨日食べました。', reading: 'きのうたべました。', romaji: 'Kinou tabemashita.', id: 'Kemarin saya makan.', isBest: false, feedbackId: 'Kurang nyambung dengan pertanyaan hobi ya.' },
        ],
      },
      { speakerIndex: 0, jp: '私の趣味は写真と料理です！', furigana: 'わたしの しゅみは しゃしんと りょうりです！', romaji: 'Watashi no shumi wa shashin to ryouri desu!', id: 'Hobi saya fotografi dan memasak!', emotion: 'excited', keyVocab: [{ word: '写真', reading: 'しゃしん', meaning: 'Foto' }, { word: '料理', reading: 'りょうり', meaning: 'Memasak' }] },
    ],
  },
  // 13
  {
    id: 'ep-cuaca', sceneType: 'taman', category: 'Harian', level: 'N5',
    titleId: 'Cuaca & 4 Musim di Jepang', titleJp: '天気と四季',
    subtitleId: 'Basa-basi cuaca khas Jepang: cerah, hujan & musim semi', durationLabel: '01:05',
    characters: [C_F1, C_M2],
    lines: [
      { speakerIndex: 0, jp: '今日はいい天気ですね！あたたかいです。', furigana: 'きょうは いいてんきですね！あたたかいです。', romaji: 'Kyou wa ii tenki desu ne! Atatakai desu.', id: 'Hari ini cuacanya cerah ya! Hangat sekali.', emotion: 'happy', keyVocab: [{ word: '天気', reading: 'てんき', meaning: 'Cuaca' }, { word: '暖かい', reading: 'あたたかい', meaning: 'Hangat' }] },
      { speakerIndex: 1, jp: 'そうですね。日本の春は気持ちがいいですよ。', furigana: 'そうですね。にほんの はるは きもちが いいですよ。', romaji: 'Sou desu ne. Nihon no haru wa kimochi ga ii desu yo.', id: 'Betul. Musim semi di Jepang rasanya nyaman banget.', emotion: 'happy', keyVocab: [{ word: '春', reading: 'はる', meaning: 'Musim semi' }, { word: '気持ちがいい', reading: 'きもちがいい', meaning: 'Nyaman / menyegarkan' }] },
      {
        speakerIndex: 0, jp: 'ケンジさんはどの季節が一番好きですか。', furigana: 'けんじさんは どの きせつが いちばん すきですか。', romaji: 'Kenji-san wa dono kisetsu ga ichiban suki desu ka.', id: 'Kenji paling suka musim apa?', emotion: 'curious', keyVocab: [{ word: '季節', reading: 'きせつ', meaning: 'Musim' }],
        roleplayChoices: [
          { jp: '秋が一番好きです。', reading: 'あきが いちばん すきです。', romaji: 'Aki ga ichiban suki desu.', id: 'Paling suka musim gugur.', isBest: true, feedbackId: 'Bagus! 〜が一番好きです dipakai untuk menyatakan hal favorit.' },
          { jp: '五百円です。', reading: 'ごひゃくえんです。', romaji: 'Gohyakuen desu.', id: '500 yen.', isBest: false, feedbackId: 'Itu jawaban harga!' },
        ],
      },
      { speakerIndex: 1, jp: '紅葉がきれいな秋が好きです。でも明日は雨らしいよ。', furigana: 'こうようが きれいな あきが すきです。でも あしたは あめらしいよ。', romaji: 'Kouyou ga kirei na aki ga suki desu. Demo ashita wa ame rashii yo.', id: 'Suka musim gugur yang daunnya indah. Tapi katanya besok hujan.', emotion: 'neutral', keyVocab: [{ word: '紅葉', reading: 'こうよう', meaning: 'Daun musim gugur' }, { word: '雨', reading: 'あめ', meaning: 'Hujan' }] },
    ],
  },
  // 14
  {
    id: 'ep-jam-jadwal', sceneType: 'sekolah', category: 'Harian', level: 'N5',
    titleId: 'Tanya Jam & Jadwal Harian', titleJp: '時間とスケジュール',
    subtitleId: 'Menanyakan jam sekarang & waktu mulai pelajaran', durationLabel: '01:05',
    characters: [C_M1, C_F1],
    lines: [
      { speakerIndex: 0, jp: 'すみません、今何時ですか。', furigana: 'すみません、いま なんじですか。', romaji: 'Sumimasen, ima nanji desu ka.', id: 'Permisi, sekarang jam berapa?', emotion: 'curious', keyVocab: [{ word: '今', reading: 'いま', meaning: 'Sekarang' }, { word: '何時', reading: 'なんじ', meaning: 'Jam berapa' }] },
      { speakerIndex: 1, jp: '今九時十五分です。', furigana: 'いま くじ じゅうごふんです。', romaji: 'Ima kuji juugofun desu.', id: 'Sekarang jam 09.15.', emotion: 'polite', keyVocab: [{ word: '九時十五分', reading: 'くじじゅうごふん', meaning: 'Jam 9 lewat 15 menit' }] },
      {
        speakerIndex: 0, jp: '日本語のテストは何時からですか。', furigana: 'にほんごの てすとは なんじからですか。', romaji: 'Nihongo no tesuto wa nanji kara desu ka.', id: 'Tes bahasa Jepang mulai jam berapa?', emotion: 'curious', keyVocab: [{ word: '〜から', reading: 'kara', meaning: 'Mulai dari' }],
        roleplayChoices: [
          { jp: '十時からです。', reading: 'じゅうじからです。', romaji: 'Juuji kara desu.', id: 'Mulai jam 10.', isBest: true, feedbackId: 'Tepat! 〜からです menjawab pertanyaan waktu mulai.' },
          { jp: '昨日です。', reading: 'きのうです。', romaji: 'Kinou desu.', id: 'Kemarin.', isBest: false, feedbackId: 'Sebutkan jam dengan 〜からです.' },
        ],
      },
      { speakerIndex: 1, jp: 'あと四十五分ありますね！復習しましょう。', furigana: 'あと よんじゅうごふん ありますね！ふくしゅうしましょう。', romaji: 'Ato yonjuugofun arimasu ne! Fukushuu shimashou.', id: 'Masih ada 45 menit lagi! Ayo mengulang materi.', emotion: 'excited', keyVocab: [{ word: '復習', reading: 'ふくしゅう', meaning: 'Mengulang pelajaran' }] },
    ],
  },
  // 15
  {
    id: 'ep-sampah', sceneType: 'rumah', category: 'Harian', level: 'N4',
    titleId: 'Memilah Sampah di Jepang', titleJp: 'ゴミの分別',
    subtitleId: 'Sampah bisa dibakar, tidak bisa dibakar & botol plastik', durationLabel: '01:15',
    characters: [C_M1, C_F2],
    lines: [
      { speakerIndex: 0, jp: 'ハナさん、このペットボトルはどこに捨てますか。', furigana: 'はなさん、この ぺっとぼとるは どこに すてますか。', romaji: 'Hana-san, kono petto botoru wa doko ni sutemasu ka.', id: 'Hana, botol plastik ini dibuang di mana?', emotion: 'curious', keyVocab: [{ word: '捨てる', reading: 'すてる', meaning: 'Membuang' }] },
      { speakerIndex: 1, jp: 'ラベルとキャップを外して、資源ゴミに出すよ。', furigana: 'らべる と きゃっぷを はずして、しげんごみに だすよ。', romaji: 'Raberu to kyappu wo hazushite, shigen gomi ni dasu yo.', id: 'Lepas label dan tutupnya, lalu masukkan ke sampah daur ulang.', emotion: 'polite', keyVocab: [{ word: '資源ゴミ', reading: 'しげんごみ', meaning: 'Sampah daur ulang' }] },
      {
        speakerIndex: 0, jp: 'なるほど！燃えるゴミの日は何曜日ですか。', furigana: 'なるほど！もえるごみの ひは なんようびですか。', romaji: 'Naruhodo! Moeru gomi no hi wa nanyoubi desu ka.', id: 'Oh begitu! Hari sampah yang bisa dibakar hari apa?', emotion: 'curious', keyVocab: [{ word: '燃えるゴミ', reading: 'もえるごみ', meaning: 'Sampah yang bisa dibakar' }],
        roleplayChoices: [
          { jp: '火曜日と金曜日です。', reading: 'かようびと きんようびです。', romaji: 'Kayoubi to kinyoubi desu.', id: 'Hari Selasa dan Jumat.', isBest: true, feedbackId: 'Benar! Partikel と dipakai untuk menyebutkan dua hari.' },
          { jp: '温めてください。', reading: 'あたためてください。', romaji: 'Atatamete kudasai.', id: 'Tolong hangatkan.', isBest: false, feedbackId: 'Itu kalimat di konbini!' },
        ],
      },
      { speakerIndex: 1, jp: '朝の八時までに出してね。忘れないで！', furigana: 'あさの はちじまでに だしてね。わすれないで！', romaji: 'Asa no hachiji made ni dashite ne. Wasurenaide!', id: 'Keluarkan sebelum jam 8 pagi ya. Jangan lupa!', emotion: 'happy', keyVocab: [{ word: '〜までに', reading: 'made ni', meaning: 'Paling lambat sebelum' }] },
    ],
  },
  // 16
  {
    id: 'ep-taksi', sceneType: 'jalan', category: 'Transportasi', level: 'N5',
    titleId: 'Naik Taksi & Alamat', titleJp: 'タクシーに乗る',
    subtitleId: 'Menyebutkan tujuan, belok & membayar ongkos taksi', durationLabel: '01:10',
    characters: [C_F1, { ...C_STAFF_M, name: 'Supir', roleId: 'Untenshu' }],
    lines: [
      { speakerIndex: 1, jp: 'どちらまで行かれますか。', furigana: 'どちらまで いかれますか。', romaji: 'Dochira made ikaremasu ka.', id: 'Mau menuju ke mana?', emotion: 'polite', keyVocab: [{ word: 'どちらまで', reading: 'dochira made', meaning: 'Mau sampai mana (sopan)' }] },
      {
        speakerIndex: 0, jp: '東京タワーまでお願いします。', furigana: 'とうきょうたわーまで おねがいします。', romaji: 'Toukyou Tawaa made onegai shimasu.', id: 'Tolong antar sampai Tokyo Tower.', emotion: 'happy', keyVocab: [{ word: '〜までお願いします', reading: 'made onegai shimasu', meaning: 'Tolong sampai...' }],
        roleplayChoices: [
          { jp: '東京駅までお願いします。', reading: 'とうきょうえきまで おねがいします。', romaji: 'Toukyou eki made onegai shimasu.', id: 'Tolong sampai Stasiun Tokyo.', isBest: true, feedbackId: 'Paling sopan & jelas untuk supir taksi!' },
          { jp: 'いただきます。', reading: 'いただきます。', romaji: 'Itadakimasu.', id: 'Selamat makan.', isBest: false, feedbackId: 'Itu sapaan sebelum makan.' },
        ],
      },
      { speakerIndex: 1, jp: 'かしこまりました。だいたい十五分かかります。', furigana: 'かしこまりました。だいたい じゅうごふん かかります。', romaji: 'Kashikomarimashita. Daitai juugofun kakarimasu.', id: 'Baik, kira-kira butuh 15 menit.', emotion: 'polite', keyVocab: [{ word: 'だいたい', reading: 'daitai', meaning: 'Kira-kira' }] },
      { speakerIndex: 0, jp: 'ここで止めてください。カードで払えますか。', furigana: 'ここで とめてください。かーどで はらえますか。', romaji: 'Koko de tomete kudasai. Kaado de haraemasu ka.', id: 'Tolong berhenti di sini. Bisa bayar pakai kartu?', emotion: 'curious', keyVocab: [{ word: '止める', reading: 'とめる', meaning: 'Menghentikan' }] },
    ],
  },
  // 17
  {
    id: 'ep-shinkansen', sceneType: 'stasiun', category: 'Transportasi', level: 'N4',
    titleId: 'Naik Shinkansen', titleJp: '新幹線で京都へ',
    subtitleId: 'Beli kursi reservasi (指定席) & cek jadwal kereta cepat', durationLabel: '01:20',
    characters: [C_M1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: '京都行きの新幹線の指定席を一つください。', furigana: 'きょうとゆきの しんかんせんの していせきを ひとつ ください。', romaji: 'Kyouto-yuki no Shinkansen no shiteiseki wo hitotsu kudasai.', id: 'Tolong satu tiket kursi reservasi Shinkansen tujuan Kyoto.', emotion: 'polite', keyVocab: [{ word: '指定席', reading: 'していせき', meaning: 'Kursi reservasi' }, { word: '自由席', reading: 'じゆうせき', meaning: 'Kursi bebas' }] },
      { speakerIndex: 1, jp: '窓側と通路側、どちらがいいですか。', furigana: 'まどがわと つうろがわ、どちらが いいですか。', romaji: 'Madogawa to tsuurogawa, dochira ga ii desu ka.', id: 'Lebih suka dekat jendela atau lorong?', emotion: 'curious', keyVocab: [{ word: '通路側', reading: 'つうろがわ', meaning: 'Sisi lorong' }] },
      {
        speakerIndex: 0, jp: '富士山が見たいので、窓側がいいです！', furigana: 'ふじさんが みたいので、まどがわが いいです！', romaji: 'Fujisan ga mitai node, madogawa ga ii desu!', id: 'Karena ingin lihat Gunung Fuji, dekat jendela saja!', emotion: 'excited', keyVocab: [{ word: '〜ので', reading: 'node', meaning: 'Karena...' }],
        roleplayChoices: [
          { jp: '窓側をお願いします。', reading: 'まどがわを おねがいします。', romaji: 'Madogawa wo onegai shimasu.', id: 'Tolong sisi jendela.', isBest: true, feedbackId: 'Benar! Dari Tokyo ke Kyoto, kursi E adalah sisi Gunung Fuji!' },
          { jp: 'ごちそうさまでした。', reading: 'ごちそうさまでした。', romaji: 'Gochisousama deshita.', id: 'Terima kasih atas makanannya.', isBest: false, feedbackId: 'Tidak cocok di loket tiket!' },
        ],
      },
      { speakerIndex: 1, jp: '14番線から10時発です。良い旅を！', furigana: 'じゅうよんばんせんから じゅうじはつです。よい たびを！', romaji: 'Juuyonbansen kara juuji hatsu desu. Yoi tabi wo!', id: 'Berangkat jam 10 dari peron 14. Selamat berwisata!', emotion: 'happy', keyVocab: [{ word: '良い旅を', reading: 'よいたびを', meaning: 'Selamat berwisata' }] },
    ],
  },
  // 18
  {
    id: 'ep-coin-locker', sceneType: 'stasiun', category: 'Transportasi', level: 'N4',
    titleId: 'Pintu Keluar & Coin Locker', titleJp: '出口とコインロッカー',
    subtitleId: 'Menemukan loker koin untuk menitipkan koper besar', durationLabel: '01:10',
    characters: [C_F2, C_STAFF_M],
    lines: [
      { speakerIndex: 0, jp: 'すみません、コインロッカーはどこにありますか。', furigana: 'すみません、こいんろっかーは どこに ありますか。', romaji: 'Sumimasen, koin rokkaa wa doko ni arimasu ka.', id: 'Permisi, di mana lokasi loker koin?', emotion: 'curious', keyVocab: [{ word: 'コインロッカー', reading: 'koin rokkaa', meaning: 'Loker koin' }] },
      { speakerIndex: 1, jp: '中央改札を出て、右の階段の近くですよ。', furigana: 'ちゅうおう かいさつを でて、みぎの かいだんの ちかくですよ。', romaji: 'Chuuou kaisatsu wo dete, migi no kaidan no chikaku desu yo.', id: 'Keluar dari gerbang tiket tengah, dekat tangga kanan.', emotion: 'polite', keyVocab: [{ word: '中央改札', reading: 'ちゅうおうかいさつ', meaning: 'Gerbang tengah' }, { word: '階段', reading: 'かいだん', meaning: 'Tangga' }] },
      {
        speakerIndex: 0, jp: '大きいスーツケースも入りますか。', furigana: 'おおきい すーつけーすも はいりますか。', romaji: 'Ookii suutsukeesu mo hairimasu ka.', id: 'Apakah koper besar juga muat?', emotion: 'curious', keyVocab: [{ word: '入ります', reading: 'はいります', meaning: 'Muat / masuk' }],
        roleplayChoices: [
          { jp: 'Suicaも使えますか。', reading: 'すいかも つかえますか。', romaji: 'Suica mo tsukaemasu ka.', id: 'Bisa pakai Suica juga?', isBest: true, feedbackId: 'Pertanyaan super praktis di stasiun Jepang!' },
          { jp: 'いってきます。', reading: 'いってきます。', romaji: 'Ittekimasu.', id: 'Saya berangkat.', isBest: false, feedbackId: 'Itu untuk pamit dari rumah.' },
        ],
      },
      { speakerIndex: 1, jp: 'はい、大きいサイズがあります。Suicaで払えますよ。', furigana: 'はい、おおきい さいずが あります。すいかで はらえますよ。', romaji: 'Hai, ookii saizu ga arimasu. Suica de haraemasu yo.', id: 'Ya, ada ukuran besar. Bisa bayar pakai Suica.', emotion: 'happy', keyVocab: [{ word: '使えます', reading: 'つかえます', meaning: 'Bisa digunakan' }] },
    ],
  },
  // 19
  {
    id: 'ep-kafe', sceneType: 'kafe', category: 'Kuliner', level: 'N5',
    titleId: 'Di Kafe Matcha & Wi-Fi', titleJp: 'カフェで注文',
    subtitleId: 'Memesan matcha latte dingin & menanyakan password Wi-Fi', durationLabel: '01:15',
    characters: [C_STAFF_F, C_F1],
    lines: [
      { speakerIndex: 0, jp: 'こんにちは！こちらでお召し上がりですか。', furigana: 'こんにちは！こちらで おめしあがりですか。', romaji: 'Konnichiwa! Kochira de omeshiagari desu ka.', id: 'Halo! Mau dinikmati di sini?', emotion: 'polite', keyVocab: [{ word: 'お召し上がり', reading: 'おめしあがり', meaning: 'Makan di tempat (sopan)' }] },
      {
        speakerIndex: 1, jp: 'はい、店内で。アイス抹茶ラテを一つください。', furigana: 'はい、てんないで。あいす まっちゃらてを ひとつ ください。', romaji: 'Hai, tennai de. Aisu matcha rate wo hitotsu kudasai.', id: 'Ya, di dalam toko. Tolong satu es matcha latte.', emotion: 'happy', keyVocab: [{ word: '店内', reading: 'てんない', meaning: 'Di dalam toko' }],
        roleplayChoices: [
          { jp: '持ち帰りでお願いします。', reading: 'もちかえりで おねがいします。', romaji: 'Mochikaeri de onegai shimasu.', id: 'Tolong bungkus / take away.', isBest: true, feedbackId: 'Mantap! 持ち帰り (mochikaeri) = take away.' },
          { jp: 'ここは学校です。', reading: 'ここは がっこうです。', romaji: 'Koko wa gakkou desu.', id: 'Di sini sekolah.', isBest: false, feedbackId: 'Ini lagi di kafe!' },
        ],
      },
      { speakerIndex: 0, jp: 'サイズはMでよろしいですか。', furigana: 'さいずは えむで よろしいですか。', romaji: 'Saizu wa emu de yoroshii desu ka.', id: 'Ukurannya M tidak apa-apa?', emotion: 'curious', keyVocab: [{ word: 'よろしいですか', reading: 'yoroshii desu ka', meaning: 'Apakah boleh/setuju (sopan)' }] },
      { speakerIndex: 1, jp: 'はい！すみません、Wi-Fiのパスワードは何ですか。', furigana: 'はい！すみません、わいふぁいの ぱすわーどは なんですか。', romaji: 'Hai! Sumimasen, waifai no pasuwaado wa nan desu ka.', id: 'Ya! Permisi, password Wi-Fi-nya apa ya?', emotion: 'curious', keyVocab: [{ word: 'パスワード', reading: 'pasuwaado', meaning: 'Kata sandi' }] },
    ],
  },
  // 20
  {
    id: 'ep-sushi', sceneType: 'restoran', category: 'Kuliner', level: 'N5',
    titleId: 'Di Sushi Conveyor', titleJp: '回転寿司で食べる',
    subtitleId: 'Memilih piring sushi, pakai kecap asin & wasabi', durationLabel: '01:10',
    characters: [C_M1, C_M2],
    lines: [
      { speakerIndex: 1, jp: 'ここはタッチパネルで注文できるよ。', furigana: 'ここは たっちぱねるで ちゅうもんできるよ。', romaji: 'Koko wa tatchi paneru de chuumon dekiru yo.', id: 'Di sini bisa pesan lewat layar sentuh lho.', emotion: 'happy', keyVocab: [{ word: '注文', reading: 'ちゅうもん', meaning: 'Pesan makanan' }] },
      { speakerIndex: 0, jp: 'わさび抜きもありますか。', furigana: 'わさびぬきも ありますか。', romaji: 'Wasabi nuki mo arimasu ka.', id: 'Apakah ada yang tanpa wasabi?', emotion: 'curious', keyVocab: [{ word: '〜抜き', reading: 'ぬき', meaning: 'Tanpa (bahan tertentu)' }] },
      {
        speakerIndex: 1, jp: 'うん！選べるから安心だよ。お皿は最後にお会計。', furigana: 'うん！えらべるから あんしんだよ。おさらは さいごに おかいけい。', romaji: 'Un! Eraberu kara anshin da yo. Osara wa saigo ni okaikei.', id: 'Iya! Bisa pilih jadi aman. Piringnya dihitung di akhir.', emotion: 'happy', keyVocab: [{ word: 'お皿', reading: 'おさら', meaning: 'Piring' }],
        roleplayChoices: [
          { jp: 'わさび抜きでお願いします。', reading: 'わさびぬきで おねがいします。', romaji: 'Wasabi nuki de onegai shimasu.', id: 'Tolong tanpa wasabi.', isBest: true, feedbackId: 'Wajib hapal! 〜抜き berguna untuk request makanan.' },
          { jp: 'おはようございます。', reading: 'おはようございます。', romaji: 'Ohayou gozaimasu.', id: 'Selamat pagi.', isBest: false, feedbackId: 'Itu salam pagi.' },
        ],
      },
      { speakerIndex: 0, jp: 'サーモンがとてもおいしいです！もう一皿食べよう。', furigana: 'さーもんが とても おいしいです！もう ひとさら たべよう。', romaji: 'Saamon ga totemo oishii desu! Mou hitosara tabeyou.', id: 'Salmonnya enak sekali! Ayo makan satu piring lagi.', emotion: 'excited', keyVocab: [{ word: 'もう一皿', reading: 'もうひとさら', meaning: 'Satu piring lagi' }] },
    ],
  },
  // 21
  {
    id: 'ep-izakaya', sceneType: 'restoran', category: 'Kuliner', level: 'N4',
    titleId: 'Makan Malam & 乾杯 di Izakaya', titleJp: '居酒屋で乾杯',
    subtitleId: 'Berbagi menu, bersulang, dan patungan bayar (割り勘)', durationLabel: '01:15',
    characters: [C_M2, C_F2],
    lines: [
      { speakerIndex: 0, jp: 'お疲れ様！とりあえず何飲む？', furigana: 'おつかれさま！とりあえず なに のむ？', romaji: 'Otsukaresama! Toriaezu nani nomu?', id: 'Terima kasih kerja kerasnya! Pertama mau minum apa?', emotion: 'happy', keyVocab: [{ word: 'お疲れ様', reading: 'おつかれさま', meaning: 'Apresiasi kerja keras' }, { word: 'とりあえず', reading: 'toriaezu', meaning: 'Untuk awal / sementara' }] },
      { speakerIndex: 1, jp: 'ウーロン茶にする！じゃあ、乾杯！', furigana: 'うーろんちゃに する！じゃあ、かんぱい！', romaji: 'Uuroncha ni suru! Jaa, kanpai!', id: 'Aku pilih teh oolong! Kalau begitu, bersulang!', emotion: 'excited', keyVocab: [{ word: '乾杯', reading: 'かんぱい', meaning: 'Bersulang / cheers' }] },
      {
        speakerIndex: 0, jp: '枝豆と焼き鳥をみんなでシェアしよう。', furigana: 'えだまめと やきとりを みんなで しぇあしよう。', romaji: 'Edamame to yakitori wo minna de shea shiyou.', id: 'Ayo berbagi edamame dan yakitori bareng-bareng.', emotion: 'happy', keyVocab: [{ word: 'みんなで', reading: 'minna de', meaning: 'Bersama-sama' }],
        roleplayChoices: [
          { jp: 'お会計は割り勘にしましょう。', reading: 'おかいけいは わりかんに しましょう。', romaji: 'Okaikei wa warikan ni shimashou.', id: 'Ayo bayar patungan rata.', isBest: true, feedbackId: 'Budaya populer di Jepang: 割り勘 (warikan) = split bill!' },
          { jp: '乗り換えはここです。', reading: 'のりかえは ここです。', romaji: 'Norikae wa koko desu.', id: 'Transit di sini.', isBest: false, feedbackId: 'Itu untuk kereta ya!' },
        ],
      },
      { speakerIndex: 1, jp: 'いいね！すごく楽しかったよ。', furigana: 'いいね！すごく たのしかったよ。', romaji: 'Ii ne! Sugoku tanoshikatta yo.', id: 'Bagus! Seru banget malam ini.', emotion: 'grateful', keyVocab: [{ word: '楽しかった', reading: 'たのしかった', meaning: 'Menyenangkan (lampau)' }] },
    ],
  },
  // 22
  {
    id: 'ep-halal-alergi', sceneType: 'restoran', category: 'Kuliner', level: 'N4',
    titleId: 'Tanya Makanan Halal & Alergi', titleJp: 'ハラール・アレルギー確認',
    subtitleId: 'Bertanya dengan sopan bahan makanan yang terkandung di menu', durationLabel: '01:20',
    characters: [C_M1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、このスープに豚肉は入っていますか。', furigana: 'すみません、この すーぷに ぶたにくは はいっていますか。', romaji: 'Sumimasen, kono suupu ni butaniku wa haitte imasu ka.', id: 'Permisi, apakah sup ini mengandung daging babi?', emotion: 'curious', keyVocab: [{ word: '豚肉', reading: 'ぶたにく', meaning: 'Daging babi' }, { word: '入っていますか', reading: 'はいっていますか', meaning: 'Apakah mengandung...' }] },
      { speakerIndex: 1, jp: '少々お待ちください、厨房に確認いたします。', furigana: 'しょうしょう おまちください、ちゅうぼうに かくにんいたします。', romaji: 'Shoushou omachi kudasai, chuubou ni kakunin itashimasu.', id: 'Mohon tunggu sebentar, saya tanyakan ke dapur.', emotion: 'polite', keyVocab: [{ word: '確認いたします', reading: 'かくにんいたします', meaning: 'Saya periksa (sopan)' }] },
      {
        speakerIndex: 1, jp: 'こちらは鶏肉と野菜のだしだけですよ。', furigana: 'こちらは とりにくと やさいの だしだけですよ。', romaji: 'Kochira wa toriniku to yasai no dashi dake desu yo.', id: 'Yang ini hanya kaldu ayam dan sayuran saja kok.', emotion: 'happy', keyVocab: [{ word: '鶏肉', reading: 'とりにく', meaning: 'Daging ayam' }, { word: '野菜', reading: 'やさい', meaning: 'Sayuran' }],
        roleplayChoices: [
          { jp: 'ありがとうございます、安心しました！', reading: 'ありがとうございます、あんしんしました！', romaji: 'Arigatou gozaimasu, anshin shimashita!', id: 'Terima kasih, saya jadi lega!', isBest: true, feedbackId: 'Sangat sopan dan hangat!' },
          { jp: '切符がありません。', reading: 'きっぷが ありません。', romaji: 'Kippu ga arimasen.', id: 'Saya tidak punya tiket.', isBest: false, feedbackId: 'Tidak sesuai konteks restoran.' },
        ],
      },
      { speakerIndex: 0, jp: 'お酒も使っていないですか？はい、ではこれを注文します！', furigana: 'おさけも つかっていないですか？はい、では これを ちゅうもんします！', romaji: 'Osake mo tsukatte inai desu ka? Hai, dewa kore wo chuumon shimasu!', id: 'Alkohol juga tidak dipakai? Baik, kalau begitu saya pesan ini!', emotion: 'grateful', keyVocab: [{ word: '使っていません', reading: 'つかっていません', meaning: 'Tidak digunakan' }] },
    ],
  },
  // 23
  {
    id: 'ep-takoyaki', sceneType: 'pantai', category: 'Kuliner', level: 'N5',
    titleId: 'Beli Takoyaki di Stand Festival', titleJp: '屋台でたこ焼き',
    subtitleId: 'Memesan jajanan malam yatai saat festival Jepang', durationLabel: '01:05',
    characters: [C_STAFF_M, C_F1],
    lines: [
      { speakerIndex: 0, jp: 'いらっしゃい！熱々のたこ焼き、6個で500円だよ！', furigana: 'いらっしゃい！あつあつの たこやき、ろっこで ごひゃくえんだよ！', romaji: 'Irasshai! Atsuatsu no takoyaki, rokko de gohyakuen da yo!', id: 'Selamat datang! Takoyaki panas, 6 buah 500 yen!', emotion: 'excited', keyVocab: [{ word: '熱々', reading: 'あつあつ', meaning: 'Panas mengepul' }, { word: '6個', reading: 'ろっこ', meaning: '6 buah' }] },
      {
        speakerIndex: 1, jp: 'わあ、一つください！マヨネーズありで。', furigana: 'わあ、ひとつ ください！まよねーず ありで。', romaji: 'Waa, hitotsu kudasai! Mayoneezu ari de.', id: 'Wah tolong satu porsi! Pakai mayones ya.', emotion: 'happy', keyVocab: [{ word: '〜ありで', reading: 'ari de', meaning: 'Dengan / pakai...' }],
        roleplayChoices: [
          { jp: 'マヨネーズありでお願いします。', reading: 'まよねーず ありで おねがいします。', romaji: 'Mayoneezu ari de onegai shimasu.', id: 'Pakai mayones ya.', isBest: true, feedbackId: 'あり = pakai, なし = tanpa!' },
          { jp: '左に曲がります。', reading: 'ひだりに まがります。', romaji: 'Hidari ni magarimasu.', id: 'Belok kiri.', isBest: false, feedbackId: 'Itu petunjuk arah.' },
        ],
      },
      { speakerIndex: 0, jp: 'はい、どうぞ！熱いから気をつけて食べてね。', furigana: 'はい、どうぞ！あついから きをつけて たべてね。', romaji: 'Hai, douzo! Atsui kara ki wo tsukete tabete ne.', id: 'Ini silakan! Panas lho, hati-hati makannya.', emotion: 'happy', keyVocab: [{ word: '熱い', reading: 'あつい', meaning: 'Panas (makanan)' }] },
      { speakerIndex: 1, jp: 'ありがとうございます！すごくおいしそう。', furigana: 'ありがとうございます！すごく おいしそう。', romaji: 'Arigatou gozaimasu! Sugoku oishisou.', id: 'Terima kasih! Kelihatan enak banget.', emotion: 'grateful', keyVocab: [{ word: 'おいしそう', reading: 'oishisou', meaning: 'Kelihatannya enak' }] },
    ],
  },
  // 24
  {
    id: 'ep-reservasi-telp', sceneType: 'restoran', category: 'Kuliner', level: 'N3',
    titleId: 'Reservasi Restoran via Telepon', titleJp: '電話で席を予約',
    subtitleId: 'Memesan meja, jumlah orang & jam kedatangan dengan sopan', durationLabel: '01:20',
    characters: [C_M2, C_STAFF_F],
    lines: [
      { speakerIndex: 1, jp: 'お電話ありがとうございます。さくらレストランです。', furigana: 'おでんわ ありがとうございます。さくら れすとらんです。', romaji: 'Odenwa arigatou gozaimasu. Sakura resutoran desu.', id: 'Terima kasih sudah menelepon. Ini Restoran Sakura.', emotion: 'polite', keyVocab: [{ word: 'お電話', reading: 'おでんわ', meaning: 'Telepon (sopan)' }] },
      { speakerIndex: 0, jp: 'すみません、今週の土曜日の夜に予約をお願いしたいのですが。', furigana: 'すみません、こんしゅうの どようびの よるに よやくを おねがいしたいのですが。', romaji: 'Sumimasen, konshuu no doyoubi no yoru ni yoyaku wo onegai shitai no desu ga.', id: 'Permisi, saya ingin reservasi untuk Sabtu malam minggu ini.', emotion: 'polite', keyVocab: [{ word: '予約', reading: 'よやく', meaning: 'Reservasi' }] },
      {
        speakerIndex: 1, jp: '何名様で、何時からのご希望でしょうか。', furigana: 'なんめいさまで、なんじからの ごきぼうでしょうか。', romaji: 'Nanmeisama de, nanji kara no gokibou deshou ka.', id: 'Untuk berapa orang dan jam berapa?', emotion: 'curious', keyVocab: [{ word: '何名様', reading: 'なんめいさま', meaning: 'Berapa orang (sopan)' }],
        roleplayChoices: [
          { jp: '四人で七時からお願いします。', reading: 'よにんで しちじから おねがいします。', romaji: 'Yonnin de shichiji kara onegai shimasu.', id: 'Empat orang mulai jam 7 malam.', isBest: true, feedbackId: 'Sempurna! 〜人で berarti "berjumlah ... orang".' },
          { jp: 'パスポートがあります。', reading: 'ぱすぽーとが あります。', romaji: 'Pasupooto ga arimasu.', id: 'Saya punya paspor.', isBest: false, feedbackId: 'Itu untuk bandara.' },
        ],
      },
      { speakerIndex: 0, jp: '名前はケンジです。よろしくお願いします。', furigana: 'なまえは けんじです。よろしくおねがいします。', romaji: 'Namae wa Kenji desu. Yoroshiku onegai shimasu.', id: 'Atas nama Kenji. Terima kasih sebelumnya.', emotion: 'grateful', keyVocab: [{ word: '名前', reading: 'なまえ', meaning: 'Nama' }] },
    ],
  },
  // 25
  {
    id: 'ep-toko-baju', sceneType: 'mal', category: 'Belanja', level: 'N5',
    titleId: 'Di Toko Baju — Ukuran & Fitting', titleJp: '服屋で試着',
    subtitleId: 'Menanyakan ukuran lain, warna & izin mencoba di kamar pas', durationLabel: '01:15',
    characters: [C_F2, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、これを試着してもいいですか。', furigana: 'すみません、これを しちゃくしても いいですか。', romaji: 'Sumimasen, kore wo shichaku shite mo ii desu ka.', id: 'Permisi, boleh saya coba baju ini?', emotion: 'curious', keyVocab: [{ word: '試着', reading: 'しちゃく', meaning: 'Mencoba baju' }] },
      { speakerIndex: 1, jp: 'はい、どうぞ！試着室はあちらです。', furigana: 'はい、どうぞ！しちゃくしつは あちらです。', romaji: 'Hai, douzo! Shichakushitsu wa achira desu.', id: 'Silakan! Kamar pasnya ada di sebelah sana.', emotion: 'happy', keyVocab: [{ word: '試着室', reading: 'しちゃくしつ', meaning: 'Kamar pas' }] },
      {
        speakerIndex: 0, jp: 'ちょっと小さいです。Lサイズはありますか。', furigana: 'ちょっと ちいさいです。えるさいずは ありますか。', romaji: 'Chotto chiisai desu. Eru saizu wa arimasu ka.', id: 'Sedikit kekecilan. Apakah ada ukuran L?', emotion: 'curious', keyVocab: [{ word: 'サイズ', reading: 'saizu', meaning: 'Ukuran' }],
        roleplayChoices: [
          { jp: '他の色もありますか。', reading: 'ほかの いろも ありますか。', romaji: 'Hoka no iro mo arimasu ka.', id: 'Apakah ada warna lain juga?', isBest: true, feedbackId: 'Super berguna saat belanja di Uniqlo/GU Jepang!' },
          { jp: 'お腹が痛いです。', reading: 'おなかが いたいです。', romaji: 'Onaka ga itai desu.', id: 'Perut saya sakit.', isBest: false, feedbackId: 'Itu untuk klinik ya!' },
        ],
      },
      { speakerIndex: 1, jp: '少々お待ちください、在庫をお調べしますね。', furigana: 'しょうしょう おまちください、ざいこを おしらべしますね。', romaji: 'Shoushou omachi kudasai, zaiko wo oshirabe shimasu ne.', id: 'Tunggu sebentar, saya cek stoknya ya.', emotion: 'polite', keyVocab: [{ word: '在庫', reading: 'ざいこ', meaning: 'Stok barang' }] },
    ],
  },
  // 26
  {
    id: 'ep-akihabara', sceneType: 'mal', category: 'Belanja', level: 'N4',
    titleId: 'Akihabara & Belanja Tax-Free', titleJp: '家電店で免税',
    subtitleId: 'Beli elektronik & prosedur bebas pajak 10% dengan paspor', durationLabel: '01:20',
    characters: [C_M1, C_STAFF_M],
    lines: [
      { speakerIndex: 0, jp: 'すみません、このカメラは免税できますか。', furigana: 'すみません、この かめらは めんぜいできますか。', romaji: 'Sumimasen, kono kamera wa menzei dekimasu ka.', id: 'Permisi, kamera ini bisa bebas pajak (tax-free)?', emotion: 'curious', keyVocab: [{ word: '免税', reading: 'めんぜい', meaning: 'Bebas pajak / tax-free' }] },
      { speakerIndex: 1, jp: 'はい、5,000円以上のお買い物で免税になります。', furigana: 'はい、ごせんえん いじょうの おかいもので めんぜいに なります。', romaji: 'Hai, gosenen ijou no okaimono de menzei ni narimasu.', id: 'Ya, belanja di atas 5.000 yen otomatis bebas pajak.', emotion: 'polite', keyVocab: [{ word: '以上', reading: 'いじょう', meaning: 'Lebih dari / minimal' }] },
      {
        speakerIndex: 1, jp: 'パスポートはお持ちですか。', furigana: 'ぱすぽーとは おもちですか。', romaji: 'Pasupooto wa omochi desu ka.', id: 'Apakah Anda membawa paspor?', emotion: 'curious', keyVocab: [{ word: 'お持ちですか', reading: 'おもちですか', meaning: 'Apakah membawa (sopan)' }],
        roleplayChoices: [
          { jp: 'はい、ここにあります。', reading: 'はい、ここに あります。', romaji: 'Hai, koko ni arimasu.', id: 'Ya, ada di sini.', isBest: true, feedbackId: 'Benar! Wajib tunjukkan paspor asli untuk tax-free.' },
          { jp: 'おやすみなさい。', reading: 'おやすみなさい。', romaji: 'Oyasuminasai.', id: 'Selamat tidur.', isBest: false, feedbackId: 'Itu salam sebelum tidur!' },
        ],
      },
      { speakerIndex: 0, jp: 'クレジットカードで支払います。ありがとう！', furigana: 'くれじっとかーどで しはらいます。ありがとう！', romaji: 'Kurejitto kaado de shiharaimasu. Arigatou!', id: 'Saya bayar pakai kartu kredit. Terima kasih!', emotion: 'happy', keyVocab: [{ word: '支払います', reading: 'しはらいます', meaning: 'Membayar' }] },
    ],
  },
  // 27
  {
    id: 'ep-toko-buku', sceneType: 'perpustakaan', category: 'Belanja', level: 'N5',
    titleId: 'Di Toko Buku — Cari Buku JLPT', titleJp: '本屋でJLPTの本',
    subtitleId: 'Menanyakan letak rak buku belajar Jepang & manga', durationLabel: '01:05',
    characters: [C_F1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、日本語の勉強の本はどこですか。', furigana: 'すみません、にほんごの べんきょうの ほんは どこですか。', romaji: 'Sumimasen, nihongo no benkyou no hon wa doko desu ka.', id: 'Permisi, buku belajar bahasa Jepang di mana ya?', emotion: 'curious', keyVocab: [{ word: '勉強', reading: 'べんきょう', meaning: 'Belajar' }] },
      { speakerIndex: 1, jp: '二階のCコーナーにありますよ。', furigana: 'にかいの しーこーなーに ありますよ。', romaji: 'Nikai no shii koonaa ni arimasu yo.', id: 'Ada di lantai dua, rak C ya.', emotion: 'polite', keyVocab: [{ word: '二階', reading: 'にかい', meaning: 'Lantai dua' }] },
      {
        speakerIndex: 0, jp: 'マンガのコーナーも同じ階ですか。', furigana: 'まんがの こーなーも おなじかいですか。', romaji: 'Manga no koonaa mo onaji kai desu ka.', id: 'Bagian manga juga di lantai yang sama?', emotion: 'curious', keyVocab: [{ word: '同じ', reading: 'おなじ', meaning: 'Sama' }],
        roleplayChoices: [
          { jp: 'ありがとうございます、行ってきます！', reading: 'ありがとうございます、いってきます！', romaji: 'Arigatou gozaimasu, ittekimasu!', id: 'Terima kasih, saya ke sana dulu!', isBest: true, feedbackId: 'Ramah dan alami!' },
          { jp: '痛いです！', reading: 'いたいです！', romaji: 'Itai desu!', id: 'Sakit!', isBest: false, feedbackId: 'Tidak cocok di toko buku.' },
        ],
      },
      { speakerIndex: 1, jp: 'マンガは三階です。エスカレーターをご利用ください。', furigana: 'まんがは さんがいです。えすかれーたーを ごりようください。', romaji: 'Manga wa sangai desu. Esukareetaa wo goriyou kudasai.', id: 'Manga di lantai tiga. Silakan gunakan eskalator.', emotion: 'happy', keyVocab: [{ word: '三階', reading: 'さんがい', meaning: 'Lantai tiga' }] },
    ],
  },
  // 28
  {
    id: 'ep-kantor-pos', sceneType: 'jalan', category: 'Belanja', level: 'N4',
    titleId: 'Di Kantor Pos — Kirim Paket', titleJp: '郵便局で荷物発送',
    subtitleId: 'Kirim paket ke Indonesia lewat EMS atau jalur laut', durationLabel: '01:20',
    characters: [C_M1, C_STAFF_M],
    lines: [
      { speakerIndex: 0, jp: 'この荷物をインドネシアまで送りたいです。', furigana: 'この にもつを いんどねしあまで おくりたいです。', romaji: 'Kono nimotsu wo Indoneshia made okuritai desu.', id: 'Saya ingin mengirim paket ini ke Indonesia.', emotion: 'polite', keyVocab: [{ word: '送りたい', reading: 'おくりたい', meaning: 'Ingin mengirim' }] },
      { speakerIndex: 1, jp: 'EMSと船便がありますが、どちらがいいですか。', furigana: 'いーえむえすと ふなびんが ありますが、どちらが いいですか。', romaji: 'EMS to funabin ga arimasu ga, dochira ga ii desu ka.', id: 'Ada EMS (ekspres) dan kapal laut, mau pilih mana?', emotion: 'curious', keyVocab: [{ word: '船便', reading: 'ふなびん', meaning: 'Pengiriman laut' }] },
      {
        speakerIndex: 0, jp: '早いEMSでお願いします。何日くらいかかりますか。', furigana: 'はやい いーえむえすで おねがいします。なんにちくらい かかりますか。', romaji: 'Hayai EMS de onegai shimasu. Nannichi kurai kakarimasu ka.', id: 'EMS yang cepat saja. Kira-kira berapa hari?', emotion: 'curious', keyVocab: [{ word: '何日くらい', reading: 'なんにちくらい', meaning: 'Kira-kira berapa hari' }],
        roleplayChoices: [
          { jp: '一週間以内につきますか。', reading: 'いっしゅうかん いないに つきますか。', romaji: 'Isshuukan inai ni tsukimasu ka.', id: 'Apakah sampai dalam seminggu?', isBest: true, feedbackId: 'Pertanyaan tepat saat kirim paket!' },
          { jp: '窓側の席ください。', reading: 'まどがわの せきください。', romaji: 'Madogawa no seki kudasai.', id: 'Kursi jendela.', isBest: false, feedbackId: 'Itu untuk pesawat.' },
        ],
      },
      { speakerIndex: 1, jp: '五日から七日ほどで届きますよ。中身は何ですか。', furigana: 'いつかから なのかほどで とどきますよ。なかみは なんですか。', romaji: 'Itsuka kara nanoka hodo de todokimasu yo. Nakami wa nan desu ka.', id: 'Akan sampai dalam 5–7 hari. Isinya apa ya?', emotion: 'polite', keyVocab: [{ word: '中身', reading: 'なかみ', meaning: 'Isi paket' }] },
    ],
  },
  // 29
  {
    id: 'ep-apotek', sceneType: 'rumah-sakit', category: 'Belanja', level: 'N4',
    titleId: 'Di Apotek — Beli Obat Flu', titleJp: '薬局で風邪薬',
    subtitleId: 'Mencari obat batuk/demam & cara minum sesudah makan', durationLabel: '01:15',
    characters: [C_F1, { ...C_STAFF_F, name: 'Apoteker', roleId: 'Yakuzaishi' }],
    lines: [
      { speakerIndex: 0, jp: 'すみません、のどが痛くて少し熱があります。', furigana: 'すみません、のどが いたくて すこし ねつが あります。', romaji: 'Sumimasen, nodo ga itakute sukoshi netsu ga arimasu.', id: 'Permisi, tenggorokan saya sakit dan agak demam.', emotion: 'neutral', keyVocab: [{ word: 'のどが痛い', reading: 'のどがいたい', meaning: 'Sakit tenggorokan' }, { word: '熱がある', reading: 'ねつがある', meaning: 'Demam' }] },
      { speakerIndex: 1, jp: 'こちらの風邪薬がおすすめですよ。', furigana: 'こちらの かぜぐすりが おすすめですよ。', romaji: 'Kochira no kazegusuri ga osusume desu yo.', id: 'Obat flu yang ini saya rekomendasikan ya.', emotion: 'polite', keyVocab: [{ word: '風邪薬', reading: 'かぜぐすり', meaning: 'Obat flu' }] },
      {
        speakerIndex: 0, jp: '一日に何回飲みますか。', furigana: 'いちにちに なんかい のみますか。', romaji: 'Ichinichi ni nankai nomimasu ka.', id: 'Sehari diminum berapa kali?', emotion: 'curious', keyVocab: [{ word: '何回', reading: 'なんかい', meaning: 'Berapa kali' }],
        roleplayChoices: [
          { jp: '食後に飲んでくださいですね。', reading: 'しょくごに のんでくださいですね。', romaji: 'Shokugo ni nonde kudasai desu ne.', id: 'Diminum sesudah makan ya.', isBest: true, feedbackId: 'Benar! 食後 (shokugo) = sesudah makan, 食前 (shokuzen) = sebelum makan.' },
          { jp: '乾杯しましょう！', reading: 'かんぱいしましょう！', romaji: 'Kanpai shimashou!', id: 'Ayo bersulang!', isBest: false, feedbackId: 'Jangan bersulang dengan obat flu!' },
        ],
      },
      { speakerIndex: 1, jp: '一日三回、食後に二錠飲んでください。お大事に！', furigana: 'いちにち さんかい、しょくごに にじょう のんでください。おだいじに！', romaji: 'Ichinichi sankai, shokugo ni nijou nonde kudasai. Odaiji ni!', id: 'Sehari 3 kali, 2 tablet sesudah makan. Semoga lekas sembuh!', emotion: 'happy', keyVocab: [{ word: 'お大事に', reading: 'おだいじに', meaning: 'Semoga lekas sembuh' }] },
    ],
  },
  // 30
  {
    id: 'ep-bank-atm', sceneType: 'kantor', category: 'Belanja', level: 'N3',
    titleId: 'Di Bank & ATM — Tukar Yen', titleJp: '銀行と両替',
    subtitleId: 'Menukar uang asing ke Yen & menanyakan limit penarikan ATM', durationLabel: '01:15',
    characters: [C_M2, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、ドルを日本円に両替したいのですが。', furigana: 'すみません、どるを にほんえんに りょうがえしたいのですが。', romaji: 'Sumimasen, doru wo nihonen ni ryougae shitai no desu ga.', id: 'Permisi, saya ingin menukar dolar ke Yen Jepang.', emotion: 'polite', keyVocab: [{ word: '両替', reading: 'りょうがえ', meaning: 'Tukar uang' }] },
      { speakerIndex: 1, jp: 'かしこまりました。こちらの申込書にご記入ください。', furigana: 'かしこまりました。こちらの もうしこみしょに ごきにゅうください。', romaji: 'Kashikomarimashita. Kochira no moushikomisho ni gokinyuu kudasai.', id: 'Baik. Silakan isi formulir ini ya.', emotion: 'polite', keyVocab: [{ word: '記入', reading: 'きにゅう', meaning: 'Mengisi formulir' }] },
      {
        speakerIndex: 0, jp: '海外のカードはATMで使えますか。', furigana: 'かいがいの かーどは えーてぃーえむで つかえますか。', romaji: 'Kaigai no kaado wa ATM de tsukaemasu ka.', id: 'Apakah kartu luar negeri bisa dipakai di ATM?', emotion: 'curious', keyVocab: [{ word: '海外', reading: 'かいがい', meaning: 'Luar negeri' }],
        roleplayChoices: [
          { jp: '手数料はいくらですか。', reading: 'てすうりょうは いくらですか。', romaji: 'Tesuuryou wa ikura desu ka.', id: 'Berapa biaya adminnya?', isBest: true, feedbackId: 'Sangat penting ditanyakan di bank/ATM!' },
          { jp: '試着したいです。', reading: 'しちゃくしたいです。', romaji: 'Shichaku shitai desu.', id: 'Ingin coba baju.', isBest: false, feedbackId: 'Itu di toko baju.' },
        ],
      },
      { speakerIndex: 1, jp: 'はい、国際マークのあるATMなら24時間ご利用いただけます。', furigana: 'はい、こくさい まーくの ある ATM なら 24じかん ごりよう いただけます。', romaji: 'Hai, kokusai maaku no aru ATM nara nijuuyojikan goriyou itadakemasu.', id: 'Ya, di ATM berlogo internasional bisa dipakai 24 jam.', emotion: 'happy', keyVocab: [{ word: 'ご利用いただけます', reading: 'ごりよういただけます', meaning: 'Dapat digunakan (sopan)' }] },
    ],
  },
];
