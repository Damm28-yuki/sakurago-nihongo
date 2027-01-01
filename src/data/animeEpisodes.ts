import { AnimeEpisode } from '../types/learning';
import { ANIME_EPISODES_PART2 } from './animeEpisodesPart2';
import { ANIME_EPISODES_PART3 } from './animeEpisodesPart3';

const BASE_EPISODES: AnimeEpisode[] = [
  {
    id: 'ep-sekolah', sceneType: 'sekolah', category: 'Sekolah', level: 'N5',
    titleId: 'Di Sekolah', titleJp: '学校での会話',
    subtitleId: 'Berkenalan dengan teman sekelas & bertanya pelajaran',
    durationLabel: '01:15',
    characters: [
      { name: 'Rina', roleId: 'Pelajar baru', hairColor: '#2B2435', outfitColor: '#2E4C80', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.15, gender: 'f' },
      { name: 'Kenji', roleId: 'Teman sekelas', hairColor: '#3C2A1E', outfitColor: '#1B2A4A', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.92, gender: 'm' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'おはようございます！私はリナです。', furigana: 'おはようございます！わたしは りなです。', romaji: 'Ohayou gozaimasu! Watashi wa Rina desu.', id: 'Selamat pagi! Saya Rina.',
        emotion: 'happy', keyVocab: [{ word: 'おはようございます', reading: 'ohayou gozaimasu', meaning: 'Selamat pagi (sopan)' }],
      },
      {
        speakerIndex: 1, jp: 'おはよう、リナさん！僕はケンジです。よろしくね。', furigana: 'おはよう、りなさん！ぼくは けんじです。よろしくね。', romaji: 'Ohayou, Rina-san! Boku wa Kenji desu. Yoroshiku ne.', id: 'Pagi, Rina! Aku Kenji. Salam kenal ya.',
        emotion: 'excited', keyVocab: [{ word: 'よろしくね', reading: 'yoroshiku ne', meaning: 'Salam kenal (akrab)' }],
      },
      {
        speakerIndex: 0, jp: 'こちらこそよろしくお願いします。', furigana: 'こちらこそ よろしくおねがいします。', romaji: 'Kochira koso yoroshiku onegai shimasu.', id: 'Sama-sama, mohon bantuannya ya.',
        emotion: 'polite', keyVocab: [{ word: 'こちらこそ', reading: 'kochira koso', meaning: 'Saya justru yang terima kasih / sama-sama' }],
        roleplayChoices: [
          { jp: 'こちらこそよろしくお願いします。', reading: 'こちらこそよろしくおねがいします。', romaji: 'Kochira koso yoroshiku onegai shimasu.', id: 'Sama-sama, salam kenal juga.', isBest: true, feedbackId: 'Sempurna! Balasan paling sopan dan alami.' },
          { jp: 'ごちそうさまでした。', reading: 'ごちそうさまでした。', romaji: 'Gochisousama deshita.', id: 'Terima kasih atas makanannya.', isBest: false, feedbackId: 'Itu dipakai sesudah makan ya! Pakai こちらこそ.' },
        ],
      },
      {
        speakerIndex: 1, jp: '今日の日本語のクラスは二階ですよ。一緒に行こう！', furigana: 'きょうの にほんごの くらすは にかいですよ。いっしょに いこう！', romaji: 'Kyou no nihongo no kurasu wa nikai desu yo. Issho ni ikou!', id: 'Kelas bahasa Jepang hari ini di lantai dua lho. Ayo pergi bareng!',
        emotion: 'happy', keyVocab: [{ word: '二階', reading: 'にかい', meaning: 'Lantai dua' }, { word: '一緒に', reading: 'いっしょに', meaning: 'Bersama-sama' }],
        grammarNote: '一緒に行こう! adalah ajakan santai sesama teman.',
      },
      {
        speakerIndex: 0, jp: 'わあ、ありがとうございます！助かります。', furigana: 'わあ、ありがとうございます！たすかります。', romaji: 'Waa, arigatou gozaimasu! Tasukarimasu.', id: 'Wah, terima kasih banyak! Sangat membantu.',
        emotion: 'grateful', keyVocab: [{ word: '助かります', reading: 'たすかります', meaning: 'Sangat terbantu' }],
      },
    ],
  },
  {
    id: 'ep-rumah', sceneType: 'rumah', category: 'Harian', level: 'N5',
    titleId: 'Di Rumah', titleJp: '家での朝',
    subtitleId: 'Sarapan pagi, ungkapan makan & pamit berangkat',
    durationLabel: '01:05',
    characters: [
      { name: 'Ibu', roleId: 'Okaasan', hairColor: '#5B3A29', outfitColor: '#D97B48', skinTone: '#F6D7C3', accentColor: '#28966A', pitch: 1.05, gender: 'f' },
      { name: 'Yuki', roleId: 'Anak', hairColor: '#1E2433', outfitColor: '#E03E52', skinTone: '#F5D8C6', accentColor: '#F2A52C', pitch: 1.18, gender: 'f' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'ユキちゃん、朝ご飯ができたわよ。', furigana: 'ゆきちゃん、あさごはんが できたわよ。', romaji: 'Yuki-chan, asagohan ga dekita wa yo.', id: 'Yuki, sarapannya sudah siap ya.',
        emotion: 'happy', keyVocab: [{ word: '朝ご飯', reading: 'あさごはん', meaning: 'Sarapan pagi' }],
      },
      {
        speakerIndex: 1, jp: 'ありがとう！わあ、おいしそう。いただきます！', furigana: 'ありがとう！わあ、おいしそう。いただきます！', romaji: 'Arigatou! Waa, oishisou. Itadakimasu!', id: 'Terima kasih! Wah kelihatan enak. Selamat makan!',
        emotion: 'excited', keyVocab: [{ word: 'おいしそう', reading: 'oishisou', meaning: 'Kelihatannya enak' }, { word: 'いただきます', reading: 'itadakimasu', meaning: 'Selamat makan' }],
      },
      {
        speakerIndex: 1, jp: 'ごちそうさまでした！そろそろ学校へ行きます。', furigana: 'ごちそうさまでした！そろそろ がっこうへ いきます。', romaji: 'Gochisousama deshita! Sorosoro gakkou e ikimasu.', id: 'Terima kasih atas makanannya! Sebentar lagi berangkat ke sekolah.',
        emotion: 'grateful', keyVocab: [{ word: 'そろそろ', reading: 'sorosoro', meaning: 'Sudah waktunya / sebentar lagi' }],
      },
      {
        speakerIndex: 1, jp: 'お母さん、いってきます！', furigana: 'おかあさん、いってきます！', romaji: 'Okaasan, ittekimasu!', id: 'Ibu, aku berangkat dulu!',
        emotion: 'happy', keyVocab: [{ word: 'いってきます', reading: 'ittekimasu', meaning: 'Saya berangkat' }],
        roleplayChoices: [
          { jp: 'いってきます！', reading: 'いってきます！', romaji: 'Ittekimasu!', id: 'Saya berangkat dulu!', isBest: true, feedbackId: 'Tepat sekali! Orang di rumah akan membalas いってらっしゃい.' },
          { jp: 'ただいま！', reading: 'ただいま！', romaji: 'Tadaima!', id: 'Saya pulang!', isBest: false, feedbackId: 'ただいま dipakai saat pulang ke rumah ya.' },
        ],
      },
      {
        speakerIndex: 0, jp: 'いってらっしゃい。気をつけてね！', furigana: 'いってらっしゃい。きをつけてね！', romaji: 'Itterasshai. Ki wo tsukete ne!', id: 'Hati-hati di jalan ya!',
        emotion: 'polite', keyVocab: [{ word: '気をつけて', reading: 'きをつけて', meaning: 'Hati-hati ya' }],
      },
    ],
  },
  {
    id: 'ep-jalan', sceneType: 'jalan', category: 'Harian', level: 'N5',
    titleId: 'Di Jalan Bertemu Seseorang', titleJp: '道で会う',
    subtitleId: 'Menyapa kenalan & menanyakan arah menuju stasiun',
    durationLabel: '01:10',
    characters: [
      { name: 'Adam', roleId: 'Pelancong', hairColor: '#1E1A18', outfitColor: '#28966A', skinTone: '#E8BC98', accentColor: '#F2A52C', pitch: 0.94, gender: 'm' },
      { name: 'Sora', roleId: 'Warga lokal', hairColor: '#4A3122', outfitColor: '#3B5998', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.12, gender: 'f' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'あ、ソラさん！こんにちは！', furigana: 'あ、そらさん！こんにちは！', romaji: 'A, Sora-san! Konnichiwa!', id: 'Oh, Sora! Halo / Selamat siang!',
        emotion: 'excited', keyVocab: [{ word: 'こんにちは', reading: 'konnichiwa', meaning: 'Halo / selamat siang' }],
      },
      {
        speakerIndex: 1, jp: 'アダムさん、お久しぶりですね！お元気ですか。', furigana: 'あだむさん、おひさしぶりですね！おげんきですか。', romaji: 'Adam-san, ohisashiburi desu ne! Ogenki desu ka.', id: 'Adam, lama tidak bertemu ya! Apa kabar?',
        emotion: 'happy', keyVocab: [{ word: 'お久しぶり', reading: 'おひさしぶり', meaning: 'Lama tidak bertemu' }],
      },
      {
        speakerIndex: 0, jp: 'はい、元気です！すみません、駅はどこですか。', furigana: 'はい、げんきです！すみません、えきは どこですか。', romaji: 'Hai, genki desu! Sumimasen, eki wa doko desu ka.', id: 'Ya, sehat! Permisi, stasiunnya di mana ya?',
        emotion: 'curious', keyVocab: [{ word: 'どこ', reading: 'doko', meaning: 'Di mana' }],
      },
      {
        speakerIndex: 1, jp: 'この道をまっすぐ行って、次の角を右に曲がってください。', furigana: 'この みちを まっすぐ いって、つぎの かどを みぎに まがってください。', romaji: 'Kono michi wo massugu itte, tsugi no kado wo migi ni magatte kudasai.', id: 'Jalan lurus terus di jalan ini, lalu belok kanan di tikungan berikutnya.',
        emotion: 'polite', keyVocab: [{ word: 'まっすぐ', reading: 'massugu', meaning: 'Lurus terus' }, { word: '右に曲がる', reading: 'みぎにまがる', meaning: 'Belok kanan' }],
        grammarNote: '〜て、〜てください menghubungkan dua petunjuk arah secara berurutan.',
      },
      {
        speakerIndex: 0, jp: '分かりました。ありがとうございます！またね。', furigana: 'わかりました。ありがとうございます！またね。', romaji: 'Wakarimashita. Arigatou gozaimasu! Mata ne.', id: 'Saya mengerti. Terima kasih banyak! Sampai jumpa lagi.',
        emotion: 'grateful', keyVocab: [{ word: 'またね', reading: 'mata ne', meaning: 'Sampai jumpa' }],
      },
    ],
  },
  {
    id: 'ep-konbini', sceneType: 'konbini', category: 'Belanja', level: 'N5',
    titleId: 'Di Konbini', titleJp: 'コンビニで買い物',
    subtitleId: 'Beli bento & onigiri, panaskan & kantong plastik',
    durationLabel: '01:20',
    characters: [
      { name: 'Kasir', roleId: 'Tenin', hairColor: '#2C2420', outfitColor: '#28966A', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.08, gender: 'f' },
      { name: 'Kamu', roleId: 'Pelanggan', hairColor: '#1B2A4A', outfitColor: '#E03E52', skinTone: '#EBC29F', accentColor: '#F2A52C', pitch: 0.96, gender: 'm' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'いらっしゃいませ！お弁当は温めますか。', furigana: 'いらっしゃいませ！おべんとうは あたためますか。', romaji: 'Irasshaimase! Obentou wa atatamemasu ka.', id: 'Selamat datang! Apakah bentonya mau dihangatkan?',
        emotion: 'polite', keyVocab: [{ word: 'いらっしゃいませ', reading: 'irasshaimase', meaning: 'Selamat datang (toko)' }, { word: '温める', reading: 'あたためる', meaning: 'Menghangatkan' }],
      },
      {
        speakerIndex: 1, jp: 'はい、温めてください！', furigana: 'はい、あたためてください！', romaji: 'Hai, atatamete kudasai!', id: 'Ya, tolong dihangatkan!',
        emotion: 'happy', keyVocab: [{ word: 'お願いします', reading: 'おねがいします', meaning: 'Tolong / mohon' }],
        roleplayChoices: [
          { jp: 'はい、温めてください。', reading: 'はい、あたためてください。', romaji: 'Hai, atatamete kudasai.', id: 'Ya, tolong dihangatkan.', isBest: true, feedbackId: 'Mantap! Kalimat ini dipakai hampir setiap belanja di konbini Jepang.' },
          { jp: 'いってきます。', reading: 'いってきます。', romaji: 'Ittekimasu.', id: 'Saya berangkat.', isBest: false, feedbackId: 'Ups, itu untuk pamit dari rumah!' },
        ],
      },
      {
        speakerIndex: 0, jp: 'かしこまりました。袋はご利用ですか。', furigana: 'かしこまりました。ふくろは ごりようですか。', romaji: 'Kashikomarimashita. Fukuro wa goriyou desu ka.', id: 'Baik, dimengerti. Apakah perlu kantong belanja?',
        emotion: 'polite', keyVocab: [{ word: '袋', reading: 'ふくろ', meaning: 'Kantong plastik/belanja' }],
      },
      {
        speakerIndex: 1, jp: 'いいえ、大丈夫です。マイバッグがあります。', furigana: 'いいえ、だいじょうぶです。まいばっぐが あります。', romaji: 'Iie, daijoubu desu. Mai baggu ga arimasu.', id: 'Tidak usah, tidak apa-apa. Saya bawa tas belanja sendiri.',
        emotion: 'neutral', keyVocab: [{ word: '大丈夫です', reading: 'だいじょうぶです', meaning: 'Tidak apa-apa / cukup' }],
      },
      {
        speakerIndex: 0, jp: 'お会計は五百五十円です。レシートはどうぞ。', furigana: 'おかいけいは ごひゃくごじゅうえんです。れしーとは どうぞ。', romaji: 'Okaikei wa gohyaku gojuuen desu. Reshiito wa douzo.', id: 'Totalnya 550 yen. Silakan struknya.',
        emotion: 'happy', keyVocab: [{ word: 'お会計', reading: 'おかいけい', meaning: 'Pembayaran / total' }, { word: 'レシート', reading: 'reshiito', meaning: 'Struk' }],
      },
    ],
  },
  {
    id: 'ep-stasiun', sceneType: 'stasiun', category: 'Transportasi', level: 'N4',
    titleId: 'Di Stasiun', titleJp: '駅で切符・乗り場',
    subtitleId: 'Isi saldo kartu IC & tanya peron kereta tujuan',
    durationLabel: '01:25',
    characters: [
      { name: 'Bima', roleId: 'Penumpang', hairColor: '#1B1A1E', outfitColor: '#2E6FBF', skinTone: '#E8BC98', accentColor: '#F2A52C', pitch: 0.92, gender: 'm' },
      { name: 'Petugas', roleId: 'Ekiin', hairColor: '#2B2B38', outfitColor: '#1B2A4A', skinTone: '#F4D5C0', accentColor: '#E03E52', pitch: 0.88, gender: 'm' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'すみません、渋谷行きの電車は何番線ですか。', furigana: 'すみません、しぶやゆきの でんしゃは なんばんせんですか。', romaji: 'Sumimasen, Shibuya-yuki no densha wa nanbansen desu ka.', id: 'Permisi, kereta tujuan Shibuya di peron nomor berapa?',
        emotion: 'curious', keyVocab: [{ word: '〜行き', reading: 'ゆき', meaning: 'Tujuan ke...' }, { word: '何番線', reading: 'なんばんせん', meaning: 'Peron nomor berapa' }],
      },
      {
        speakerIndex: 1, jp: '渋谷行きは三番線です。もうすぐ来ますよ。', furigana: 'しぶやゆきは さんばんせんです。もうすぐ きますよ。', romaji: 'Shibuya-yuki wa sanbansen desu. Mousugu kimasu yo.', id: 'Tujuan Shibuya di peron nomor tiga. Sebentar lagi datang lho.',
        emotion: 'polite', keyVocab: [{ word: '三番線', reading: 'さんばんせん', meaning: 'Peron 3' }, { word: 'もうすぐ', reading: 'mousugu', meaning: 'Sebentar lagi' }],
      },
      {
        speakerIndex: 0, jp: 'ICカードはどこでチャージできますか。', furigana: 'あいしーかーどは どこで ちゃーじできますか。', romaji: 'IC kaado wa doko de chaaji dekimasu ka.', id: 'Di mana saya bisa mengisi saldo kartu IC?',
        emotion: 'curious', keyVocab: [{ word: 'チャージ', reading: 'chaaji', meaning: 'Isi saldo / top up' }],
      },
      {
        speakerIndex: 1, jp: 'あちらの券売機で千円からチャージできます。', furigana: 'あちらの けんばいきで せんえんから ちゃーじできます。', romaji: 'Achira no kenbaiki de senen kara chaaji dekimasu.', id: 'Bisa top-up di mesin tiket sebelah sana mulai dari 1.000 yen.',
        emotion: 'happy', keyVocab: [{ word: '券売機', reading: 'けんばいき', meaning: 'Mesin tiket otomatis' }],
      },
      {
        speakerIndex: 0, jp: '助かりました！ありがとうございます。', furigana: 'たすかりました！ありがとうございます。', romaji: 'Tasukarimashita! Arigatou gozaimasu.', id: 'Sangat terbantu! Terima kasih banyak.',
        emotion: 'grateful', keyVocab: [{ word: '助かりました', reading: 'たすかりました', meaning: 'Benar-benar terbantu' }],
      },
    ],
  },
  {
    id: 'ep-kereta', sceneType: 'kereta', category: 'Transportasi', level: 'N4',
    titleId: 'Di Kereta', titleJp: '電車の中で',
    subtitleId: 'Menawarkan kursi prioritas & konfirmasi stasiun transit',
    durationLabel: '01:15',
    characters: [
      { name: 'Hana', roleId: 'Penumpang', hairColor: '#4D2C1D', outfitColor: '#E03E52', skinTone: '#F6D7C3', accentColor: '#F2A52C', pitch: 1.15, gender: 'f' },
      { name: 'Kakek', roleId: 'Ojiisan', hairColor: '#9EA4B0', outfitColor: '#4E622D', skinTone: '#EED0BB', accentColor: '#28966A', pitch: 0.85, gender: 'm' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'あの、よろしければどうぞお座りください。', furigana: 'あの、よろしければ どうぞ おすわりください。', romaji: 'Ano, yoroshikereba douzo osuwari kudasai.', id: 'Permisi, kalau berkenan silakan duduk di sini.',
        emotion: 'polite', keyVocab: [{ word: 'よろしければ', reading: 'yoroshikereba', meaning: 'Kalau berkenan' }, { word: '座る', reading: 'すわる', meaning: 'Duduk' }],
      },
      {
        speakerIndex: 1, jp: 'ありがとう。次の駅で降りるから大丈夫だよ。', furigana: 'ありがとう。つぎの えきで おりるから だいじょうぶだよ。', romaji: 'Arigatou. Tsugi no eki de oriru kara daijoubu da yo.', id: 'Terima kasih. Kakek turun di stasiun berikutnya, jadi tidak apa-apa.',
        emotion: 'happy', keyVocab: [{ word: '次の駅', reading: 'つぎのえき', meaning: 'Stasiun berikutnya' }, { word: '降りる', reading: 'おりる', meaning: 'Turun kendaraan' }],
      },
      {
        speakerIndex: 0, jp: 'すみません、新宿へ行くにはここで乗り換えですか。', furigana: 'すみません、しんじゅくへ いくには ここで のりかえですか。', romaji: 'Sumimasen, Shinjuku e iku ni wa koko de norikae desu ka.', id: 'Permisi, kalau mau ke Shinjuku apakah transit di sini?',
        emotion: 'curious', keyVocab: [{ word: '乗り換え', reading: 'のりかえ', meaning: 'Transit / pindah kereta' }],
      },
      {
        speakerIndex: 1, jp: 'そうだよ。山手線に乗り換えると早いよ。', furigana: 'そうだよ。やまのてせんに のりかえると はやいよ。', romaji: 'Sou da yo. Yamanote-sen ni norikaeru to hayai yo.', id: 'Betul. Kalau pindah ke jalur Yamanote lebih cepat.',
        emotion: 'excited', keyVocab: [{ word: '山手線', reading: 'やまのてせん', meaning: 'Jalur Yamanote' }],
      },
    ],
  },
  {
    id: 'ep-halte-bus', sceneType: 'halte-bus', category: 'Transportasi', level: 'N4',
    titleId: 'Di Halte Bus', titleJp: 'バス停で',
    subtitleId: 'Menunggu bus rute kota & cara bayar ongkos bus Jepang',
    durationLabel: '01:10',
    characters: [
      { name: 'Raka', roleId: 'Mahasiswa', hairColor: '#1E1A18', outfitColor: '#F2A52C', skinTone: '#E8BC98', accentColor: '#1B2A4A', pitch: 0.93, gender: 'm' },
      { name: 'Mika', roleId: 'Teman', hairColor: '#3D2618', outfitColor: '#28966A', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.14, gender: 'f' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'このバス停から京都大学へ行けますか。', furigana: 'この ばすていから きょうとだいがくへ いけますか。', romaji: 'Kono basutei kara Kyouto daigaku e ikemasu ka.', id: 'Dari halte ini apakah bisa ke Universitas Kyoto?',
        emotion: 'curious', keyVocab: [{ word: 'バス停', reading: 'ばすてい', meaning: 'Halte bus' }],
      },
      {
        speakerIndex: 1, jp: 'うん、17番のバスに乗れば大丈夫だよ。', furigana: 'うん、じゅうななばんの ばすに のれば だいじょうぶだよ。', romaji: 'Un, juunanaban no basu ni noreba daijoubu da yo.', id: 'Iya, naik bus nomor 17 saja pasti sampai.',
        emotion: 'happy', keyVocab: [{ word: '〜に乗れば', reading: 'にのれば', meaning: 'Kalau naik...' }],
      },
      {
        speakerIndex: 0, jp: 'お金は先払いですか、後払いですか。', furigana: 'おかねは さきばらいですか、あとばらいですか。', romaji: 'Okane wa sakibarai desu ka, atobarai desu ka.', id: 'Bayarnya di depan atau saat turun?',
        emotion: 'curious', keyVocab: [{ word: '先払い', reading: 'さきばらい', meaning: 'Bayar di awal' }, { word: '後払い', reading: 'あとばらい', meaning: 'Bayar saat turun' }],
      },
      {
        speakerIndex: 1, jp: '後ろから乗って、降りる時に前で払うよ。', furigana: 'うしろから のって、おりる ときに まえで はらうよ。', romaji: 'Ushiro kara notte, oriru toki ni mae de harau yo.', id: 'Naik dari pintu belakang, bayarnya di depan pas mau turun.',
        emotion: 'polite', keyVocab: [{ word: '降りる時', reading: 'おりるとき', meaning: 'Saat turun' }],
      },
    ],
  },
  {
    id: 'ep-pasar', sceneType: 'pasar', category: 'Belanja', level: 'N4',
    titleId: 'Di Pasar / Shotengai', titleJp: '市場・商店街で',
    subtitleId: 'Memilih buah segar, tanya harga & promo sore hari',
    durationLabel: '01:15',
    characters: [
      { name: 'Penjual', roleId: 'Pemilik kios', hairColor: '#4E392C', outfitColor: '#E03E52', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.9, gender: 'm' },
      { name: 'Dina', roleId: 'Pembeli', hairColor: '#251C24', outfitColor: '#2E6FBF', skinTone: '#EAC19E', accentColor: '#28966A', pitch: 1.15, gender: 'f' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'いらっしゃい！今日のりんごは甘くて新鮮だよ。', furigana: 'いらっしゃい！きょうの りんごは あまくて しんせんだよ。', romaji: 'Irasshai! Kyou no ringo wa amakute shinsen da yo.', id: 'Mari mampir! Apel hari ini manis dan segar banget lho.',
        emotion: 'excited', keyVocab: [{ word: '甘い', reading: 'あまい', meaning: 'Manis' }, { word: '新鮮', reading: 'しんせん', meaning: 'Segar' }],
      },
      {
        speakerIndex: 1, jp: 'このりんごは一ついくらですか。', furigana: 'この りんごは ひとつ いくらですか。', romaji: 'Kono ringo wa hitotsu ikura desu ka.', id: 'Satu apel ini berapa harganya?',
        emotion: 'curious', keyVocab: [{ word: 'いくら', reading: 'ikura', meaning: 'Berapa harga' }],
      },
      {
        speakerIndex: 0, jp: '一つ百五十円、三つで四百円に割引するよ！', furigana: 'ひとつ ひゃくごじゅうえん、みっつで よんひゃくえんに わりびきするよ！', romaji: 'Hitotsu hyakugojuuen, mittsu de yonhyakuen ni waribiki suru yo!', id: 'Satu 150 yen, kalau beli tiga jadi diskon 400 yen!',
        emotion: 'happy', keyVocab: [{ word: '割引', reading: 'わりびき', meaning: 'Diskon' }],
      },
      {
        speakerIndex: 1, jp: 'わあ、安いですね！じゃあ、三つください。', furigana: 'わあ、やすいですね！じゃあ、みっつ ください。', romaji: 'Waa, yasui desu ne! Jaa, mittsu kudasai.', id: 'Wah murah ya! Kalau begitu tolong tiga buah.',
        emotion: 'excited', keyVocab: [{ word: '安い', reading: 'やすい', meaning: 'Murah' }],
        roleplayChoices: [
          { jp: 'じゃあ、三つください。', reading: 'じゃあ、みっつください。', romaji: 'Jaa, mittsu kudasai.', id: 'Kalau begitu tolong tiga buah.', isBest: true, feedbackId: 'Bagus! 自然 (alami) banget saat belanja di pasar.' },
          { jp: '三番線です。', reading: 'さんばんせんです。', romaji: 'Sanbansen desu.', id: 'Di peron 3.', isBest: false, feedbackId: 'Itu jawaban untuk stasiun kereta ya!' },
        ],
      },
    ],
  },
  {
    id: 'ep-bandara', sceneType: 'bandara', category: 'Transportasi', level: 'N3',
    titleId: 'Di Bandara', titleJp: '空港のチェックイン',
    subtitleId: 'Check-in bagasi, minta kursi jendela & gate keberangkatan',
    durationLabel: '01:30',
    characters: [
      { name: 'Staf', roleId: 'Maskapai', hairColor: '#2B2435', outfitColor: '#1B2A4A', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.06, gender: 'f' },
      { name: 'Fajar', roleId: 'Penumpang', hairColor: '#1F1B1A', outfitColor: '#28966A', skinTone: '#E8BC98', accentColor: '#F2A52C', pitch: 0.92, gender: 'm' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'パスポートと航空券を確認させていただきます。', furigana: 'ぱすぽーとと こうくうけんを かくにんさせて いただきます。', romaji: 'Pasupooto to koukuuken wo kakunin sasete itadakimasu.', id: 'Izinkan saya memeriksa paspor dan tiket pesawat Anda.',
        emotion: 'polite', keyVocab: [{ word: '航空券', reading: 'こうくうけん', meaning: 'Tiket pesawat' }, { word: '確認', reading: 'かくにん', meaning: 'Konfirmasi' }],
      },
      {
        speakerIndex: 1, jp: 'はい、お願いします。窓側の席はありますか。', furigana: 'はい、おねがいします。まどがわの せきは ありますか。', romaji: 'Hai, onegai shimasu. Madogawa no seki wa arimasu ka.', id: 'Ini, silakan. Apakah masih ada kursi dekat jendela?',
        emotion: 'curious', keyVocab: [{ word: '窓側', reading: 'まどがわ', meaning: 'Sisi jendela' }, { word: '席', reading: 'せき', meaning: 'Kursi' }],
      },
      {
        speakerIndex: 0, jp: 'はい、ご用意できます。お荷物をこちらへどうぞ。', furigana: 'はい、ごよういできます。おにもつを こちらへ どうぞ。', romaji: 'Hai, goyoui dekimasu. Onimotsu wo kochira e douzo.', id: 'Ya, bisa kami siapkan. Silakan letakkan bagasi Anda di sini.',
        emotion: 'happy', keyVocab: [{ word: '荷物', reading: 'にもつ', meaning: 'Bagasi' }],
      },
      {
        speakerIndex: 0, jp: '搭乗口は12番、搭乗開始は14時30分です。', furigana: 'とうじょうぐちは じゅうにばん、とうじょうかいしは じゅうよじさんじゅっぷんです。', romaji: 'Toujouguchi wa juuniban, toujou kaishi wa juuyoji sanjuppun desu.', id: 'Gate keberangkatan nomor 12, boarding dimulai pukul 14.30.',
        emotion: 'polite', keyVocab: [{ word: '搭乗口', reading: 'とうじょうぐち', meaning: 'Gate boarding' }],
      },
      {
        speakerIndex: 1, jp: 'ご丁寧にありがとうございます！', furigana: 'ごていねいに ありがとうございます！', romaji: 'Goteinei ni arigatou gozaimasu!', id: 'Terima kasih atas penjelasannya yang ramah!',
        emotion: 'grateful', keyVocab: [{ word: '丁寧に', reading: 'ていねいに', meaning: 'Dengan sopan/teliti' }],
      },
    ],
  },
  {
    id: 'ep-restoran', sceneType: 'restoran', category: 'Kuliner', level: 'N3',
    titleId: 'Di Restoran Ramen', titleJp: 'ラーメン屋で注文',
    subtitleId: 'Menanyakan rekomendasi chef, memesan & minta bill',
    durationLabel: '01:20',
    characters: [
      { name: 'Chef', roleId: 'Tenchou', hairColor: '#2E2622', outfitColor: '#1B2A4A', skinTone: '#F1CFB6', accentColor: '#E03E52', pitch: 0.88, gender: 'm' },
      { name: 'Nadia', roleId: 'Tamu', hairColor: '#3B2323', outfitColor: '#E03E52', skinTone: '#EAC19E', accentColor: '#F2A52C', pitch: 1.15, gender: 'f' },
    ],
    lines: [
      {
        speakerIndex: 0, jp: 'へいらっしゃい！ご注文はお決まりですか。', furigana: 'へいらっしゃい！ごちゅうもんは おきまりですか。', romaji: 'Heirasshai! Gochuumon wa okimari desu ka.', id: 'Selamat datang! Sudah memutuskan pesanannya?',
        emotion: 'excited', keyVocab: [{ word: 'ご注文', reading: 'ごちゅうもん', meaning: 'Pesanan' }],
      },
      {
        speakerIndex: 1, jp: 'おすすめは何ですか。', furigana: 'おすすめは なんですか。', romaji: 'Osusume wa nan desu ka.', id: 'Apa menu rekomendasinya?',
        emotion: 'curious', keyVocab: [{ word: 'おすすめ', reading: 'osusume', meaning: 'Rekomendasi' }],
      },
      {
        speakerIndex: 0, jp: '一番人気は特製味噌ラーメンですよ！', furigana: 'いちばん にんきは とくせい みそらーめんですよ！', romaji: 'Ichiban ninki wa tokusei miso raamen desu yo!', id: 'Yang paling favorit adalah ramen miso spesial!',
        emotion: 'happy', keyVocab: [{ word: '一番人気', reading: 'いちばんにんき', meaning: 'Paling populer' }],
      },
      {
        speakerIndex: 1, jp: 'じゃあ、それを一つと、お水をお願いします。', furigana: 'じゃあ、それを ひとつと、おみずを おねがいします。', romaji: 'Jaa, sore wo hitotsu to, omizu wo onegai shimasu.', id: 'Kalau begitu pesan itu satu, dan tolong air putihnya.',
        emotion: 'happy', keyVocab: [{ word: '一つ', reading: 'ひとつ', meaning: 'Satu buah/porsi' }],
      },
      {
        speakerIndex: 1, jp: 'ごちそうさまでした！お会計をお願いします。', furigana: 'ごちそうさまでした！おかいけいを おねがいします。', romaji: 'Gochisousama deshita! Okaikei wo onegai shimasu.', id: 'Terima kasih atas makanannya! Minta bill-nya ya.',
        emotion: 'grateful', keyVocab: [{ word: 'お会計', reading: 'おかいけい', meaning: 'Tagihan / bill' }],
      },
    ],
  },
];

export const ANIME_EPISODES: AnimeEpisode[] = [
  ...BASE_EPISODES,
  ...ANIME_EPISODES_PART2,
  ...ANIME_EPISODES_PART3,
];
