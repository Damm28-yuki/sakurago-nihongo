import { GrammarLesson } from '../types/learning';

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  // N5
  {
    id: 'g-n5-1', level: 'N5', pattern: 'A は B です', titleId: 'Kalimat Dasar Topik & Sopan',
    formula: 'Kata Benda + は + Kata Benda/Sifat + です',
    explanationId: 'Pola paling fundamental bahasa Jepang! Partikel は (dibaca "wa") menandai topik pembicaraan, dan です menutup kalimat secara sopan.',
    nuanceTip: 'Subjek "saya" (私は) sering dihilangkan jika sudah jelas dari konteks.',
    examples: [
      { jp: '私は学生です。', furigana: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', id: 'Saya adalah pelajar.' },
      { jp: 'ここは東京駅です。', furigana: 'ここは とうきょうえきです。', romaji: 'Koko wa Toukyou eki desu.', id: 'Di sini adalah Stasiun Tokyo.' },
    ],
    exercises: [
      {
        id: 'ex-n5-1a',
        promptId: 'Susun: "Saya adalah pelajar."',
        hintId: 'Mulai dari topik (私は), lalu predikat, tutup dengan です.',
        correctTokens: [
          { jp: '私', reading: 'わたし', romaji: 'watashi', role: 'subjek' },
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
          { jp: '学生', reading: 'がくせい', romaji: 'gakusei', role: 'objek' },
          { jp: 'です', reading: 'です', romaji: 'desu', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: 'ます', reading: 'ます', romaji: 'masu', role: 'akhiran' },
        ],
      },
      {
        id: 'ex-n5-1b',
        promptId: 'Susun: "Guru ini ramah."',
        hintId: 'この + 先生 + は + 親切 + です',
        correctTokens: [
          { jp: 'この先生', reading: 'このせんせい', romaji: 'kono sensei', role: 'subjek' },
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
          { jp: '親切', reading: 'しんせつ', romaji: 'shinsetsu', role: 'sifat' },
          { jp: 'です', reading: 'です', romaji: 'desu', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'に', reading: 'に', romaji: 'ni', role: 'partikel' },
          { jp: 'から', reading: 'から', romaji: 'kara', role: 'partikel' },
        ],
      },
    ],
  },
  {
    id: 'g-n5-2', level: 'N5', pattern: 'N を V ます', titleId: 'Struktur SOV & Partikel Objek を',
    formula: 'Subjek は + Objek を + Kata Kerja (ます)',
    explanationId: 'Berbeda dengan bahasa Indonesia (S-P-O), bahasa Jepang selalu menaruh kata kerja di AKHIR kalimat (S-O-P). Partikel を (dibaca "o") menempel pada objek.',
    nuanceTip: 'Selalu ingat: kata kerja selalu menjadi penutup kalimat!',
    examples: [
      { jp: '私は水を買います。', furigana: 'わたしは みずを かいます。', romaji: 'Watashi wa mizu wo kaimasu.', id: 'Saya membeli air.' },
      { jp: 'おにぎりを食べます。', furigana: 'おにぎりを たべます。', romaji: 'Onigiri wo tabemasu.', id: 'Saya makan onigiri.' },
    ],
    exercises: [
      {
        id: 'ex-n5-2a',
        promptId: 'Susun: "Saya makan ramen."',
        hintId: 'Taruh objek (ラーメン) + を tepat sebelum kata kerja 食べます.',
        correctTokens: [
          { jp: '私', reading: 'わたし', romaji: 'watashi', role: 'subjek' },
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
          { jp: 'ラーメン', reading: 'らーめん', romaji: 'raamen', role: 'objek' },
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '食べます', reading: 'たべます', romaji: 'tabemasu', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'で', reading: 'で', romaji: 'de', role: 'partikel' },
          { jp: 'です', reading: 'です', romaji: 'desu', role: 'akhiran' },
        ],
      },
    ],
  },
  {
    id: 'g-n5-3', level: 'N5', pattern: 'Tempat で / へ', titleId: 'Partikel Lokasi & Arah',
    formula: 'Tempat + で (melakukan aksi) / Tempat + へ (menuju arah)',
    explanationId: 'Gunakan で untuk tempat terjadinya aktivitas (makan di konbini). Gunakan へ (dibaca "e") atau に untuk arah pergerakan pergi/datang.',
    nuanceTip: 'Saat memakai へ sebagai partikel arah, selalu lafalkan sebagai "e" bukan "he"!',
    examples: [
      { jp: '電車で学校へ行きます。', furigana: 'でんしゃで がっこうへ いきます。', romaji: 'Densha de gakkou e ikimasu.', id: 'Pergi ke sekolah naik kereta.' },
      { jp: '家で日本語を勉強します。', furigana: 'いえで にほんごを べんきょうします。', romaji: 'Ie de nihongo wo benkyou shimasu.', id: 'Belajar bahasa Jepang di rumah.' },
    ],
    exercises: [
      {
        id: 'ex-n5-3a',
        promptId: 'Susun: "Pergi ke sekolah naik kereta."',
        hintId: 'Alat transportasi pakai で, tujuan arah pakai へ.',
        correctTokens: [
          { jp: '電車', reading: 'でんしゃ', romaji: 'densha', role: 'keterangan' },
          { jp: 'で', reading: 'で', romaji: 'de', role: 'partikel' },
          { jp: '学校', reading: 'がっこう', romaji: 'gakkou', role: 'objek' },
          { jp: 'へ', reading: 'え', romaji: 'e', role: 'partikel' },
          { jp: '行きます', reading: 'いきます', romaji: 'ikimasu', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
        ],
      },
    ],
  },
  {
    id: 'g-n5-4', level: 'N5', pattern: '〜てください', titleId: 'Meminta Tolong dengan Sopan',
    formula: 'Kata Kerja bentuk て + ください',
    explanationId: 'Digunakan setiap hari di konbini, restoran, stasiun, atau sekolah untuk meminta tolong secara sopan.',
    nuanceTip: 'Contoh super berguna: 待ってください (tunggu sebentar), 温めてください (hangatkan ya).',
    examples: [
      { jp: 'お弁当を温めてください。', furigana: 'おべんとうを あたためてください。', romaji: 'Obentou wo atatamete kudasai.', id: 'Tolong hangatkan bentonya.' },
      { jp: 'もう少しゆっくり話してください。', furigana: 'もうすこし ゆっくり はなしてください。', romaji: 'Mou sukoshi yukkuri hanashite kudasai.', id: 'Tolong bicara sedikit lebih pelan.' },
    ],
    exercises: [
      {
        id: 'ex-n5-4a',
        promptId: 'Susun: "Tolong ajari bahasa Jepang."',
        hintId: 'Objek + を + Kata kerja bentuk て + ください.',
        correctTokens: [
          { jp: '日本語', reading: 'にほんご', romaji: 'nihongo', role: 'objek' },
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '教えて', reading: 'おしえて', romaji: 'oshiete', role: 'kata-kerja' },
          { jp: 'ください', reading: 'ください', romaji: 'kudasai', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'ます', reading: 'ます', romaji: 'masu', role: 'akhiran' },
          { jp: 'で', reading: 'で', romaji: 'de', role: 'partikel' },
        ],
      },
    ],
  },
  {
    id: 'g-n5-5', level: 'N5', pattern: '〜たいです', titleId: 'Menyatakan Keinginan',
    formula: 'Kata Kerja stem (buang ます) + たいです',
    explanationId: 'Digunakan untuk menyatakan apa yang ingin kamu lakukan, seperti ingin makan sushi atau ingin pergi ke Jepang.',
    nuanceTip: 'Untuk keinginan orang ketiga, pakai 〜たがっています bukan 〜たいです.',
    examples: [
      { jp: '日本へ行きたいです。', furigana: 'にほんへ いきたいです。', romaji: 'Nihon e ikitai desu.', id: 'Saya ingin pergi ke Jepang.' },
      { jp: 'お寿司が食べたいです。', furigana: 'おすしが たべたいです。', romaji: 'Osushi ga tabetai desu.', id: 'Saya ingin makan sushi.' },
    ],
    exercises: [
      {
        id: 'ex-n5-5a',
        promptId: 'Susun: "Saya ingin pergi ke Tokyo."',
        hintId: 'Tujuan + へ + 行きたいです.',
        correctTokens: [
          { jp: '私', reading: 'わたし', romaji: 'watashi', role: 'subjek' },
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
          { jp: '東京', reading: 'とうきょう', romaji: 'toukyou', role: 'objek' },
          { jp: 'へ', reading: 'え', romaji: 'e', role: 'partikel' },
          { jp: '行きたいです', reading: 'いきたいです', romaji: 'ikitai desu', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '行きます', reading: 'いきます', romaji: 'ikimasu', role: 'kata-kerja' },
        ],
      },
    ],
  },

  // N4
  {
    id: 'g-n4-1', level: 'N4', pattern: '〜ことができます', titleId: 'Menyatakan Kemampuan',
    formula: 'Kata Kerja bentuk kamus + ことができます',
    explanationId: 'Menyatakan kemampuan atau hal yang memungkinkan dilakukan ("bisa ...").',
    nuanceTip: 'Dengan pola ini, partikel objek sering berubah dari を menjadi が.',
    examples: [
      { jp: '漢字を書くことができます。', furigana: 'かんじを かくことが できます。', romaji: 'Kanji wo kaku koto ga dekimasu.', id: 'Saya bisa menulis Kanji.' },
      { jp: 'ここでカードが使えます。', furigana: 'ここで かーどが つかえます。', romaji: 'Koko de kaado ga tsukaemasu.', id: 'Di sini bisa memakai kartu.' },
    ],
    exercises: [
      {
        id: 'ex-n4-1a',
        promptId: 'Susun: "Saya bisa membaca Hiragana."',
        hintId: 'ひらがな + が/を + 読む + ことができます.',
        correctTokens: [
          { jp: 'ひらがな', reading: 'ひらがな', romaji: 'hiragana', role: 'objek' },
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '読むこと', reading: 'よむこと', romaji: 'yomu koto', role: 'kata-kerja' },
          { jp: 'が', reading: 'が', romaji: 'ga', role: 'partikel' },
          { jp: 'できます', reading: 'できます', romaji: 'dekimasu', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'で', reading: 'で', romaji: 'de', role: 'partikel' },
          { jp: 'ください', reading: 'ください', romaji: 'kudasai', role: 'akhiran' },
        ],
      },
    ],
  },
  {
    id: 'g-n4-2', level: 'N4', pattern: '〜なければなりません', titleId: 'Kewajiban ("Harus")',
    formula: 'Bentuk ない (hapus い) + ければなりません',
    explanationId: 'Pola standar untuk menyatakan aturan atau kewajiban yang harus dilakukan.',
    nuanceTip: 'Dalam percakapan santai sering disingkat menjadi 〜なきゃ atau 〜なくちゃ.',
    examples: [
      { jp: '毎日勉強しなければなりません。', furigana: 'まいにち べんきょうしなければなりません。', romaji: 'Mainichi benkyou shinakereba narimasen.', id: 'Harus belajar setiap hari.' },
      { jp: 'パスポートを見せなければなりません。', furigana: 'ぱすぽーとを みせなければなりません。', romaji: 'Pasupooto wo misenakereba narimasen.', id: 'Harus menunjukkan paspor.' },
    ],
    exercises: [
      {
        id: 'ex-n4-2a',
        promptId: 'Susun: "Besok harus bangun pagi."',
        hintId: '明日 + 早く + 起きなければなりません.',
        correctTokens: [
          { jp: '明日', reading: 'あした', romaji: 'ashita', role: 'keterangan' },
          { jp: '早く', reading: 'はやく', romaji: 'hayaku', role: 'sifat' },
          { jp: '起きなければ', reading: 'おきなければ', romaji: 'okinakereba', role: 'kata-kerja' },
          { jp: 'なりません', reading: 'なりません', romaji: 'narimasen', role: 'akhiran' },
        ],
        distractors: [
          { jp: '起きたい', reading: 'おきたい', romaji: 'okitai', role: 'kata-kerja' },
          { jp: 'です', reading: 'です', romaji: 'desu', role: 'akhiran' },
        ],
      },
    ],
  },
  {
    id: 'g-n4-3', level: 'N4', pattern: '〜たら', titleId: 'Kalimat Syarat ("Kalau / Setelah")',
    formula: 'Bentuk lampau た + ら',
    explanationId: 'Bentuk pengandaian paling fleksibel dan alami dalam percakapan Jepang sehari-hari.',
    nuanceTip: 'Sering dipakai untuk momen "begitu sampai, kabari ya" (着いたら連絡してください).',
    examples: [
      { jp: '着いたら連絡してください。', furigana: 'ついたら れんらくしてください。', romaji: 'Tsuitara renraku shite kudasai.', id: 'Kalau sudah sampai tolong hubungi.' },
    ],
    exercises: [
      {
        id: 'ex-n4-3a',
        promptId: 'Susun: "Kalau sampai stasiun, tolong hubungi."',
        hintId: '駅に + 着いたら + 連絡してください.',
        correctTokens: [
          { jp: '駅', reading: 'えき', romaji: 'eki', role: 'objek' },
          { jp: 'に', reading: 'に', romaji: 'ni', role: 'partikel' },
          { jp: '着いたら', reading: 'ついたら', romaji: 'tsuitara', role: 'kata-kerja' },
          { jp: '連絡してください', reading: 'れんらくしてください', romaji: 'renraku shite kudasai', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '着いて', reading: 'ついて', romaji: 'tsuite', role: 'kata-kerja' },
        ],
      },
    ],
  },
  {
    id: 'g-n4-4', level: 'N4', pattern: '〜てみる', titleId: 'Mencoba Melakukan',
    formula: 'Kata Kerja bentuk て + みます',
    explanationId: 'Digunakan saat ingin mencoba pengalaman baru seperti mencicipi makanan atau mencoba baju.',
    nuanceTip: 'Di restoran & pasar sangat sering dipakai: 食べてみます (coba makan ah!).',
    examples: [
      { jp: 'この抹茶アイスを食べてみます。', furigana: 'この まっちゃあいすを たべてみます。', romaji: 'Kono matcha aisu wo tabete mimasu.', id: 'Saya akan mencoba es krim matcha ini.' },
    ],
    exercises: [
      {
        id: 'ex-n4-4a',
        promptId: 'Susun: "Mencoba makan ramen Jepang."',
        hintId: '日本のラーメン + を + 食べてみます.',
        correctTokens: [
          { jp: '日本のラーメン', reading: 'にほんのらーめん', romaji: 'nihon no raamen', role: 'objek' },
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
          { jp: '食べて', reading: 'たべて', romaji: 'tabete', role: 'kata-kerja' },
          { jp: 'みます', reading: 'みます', romaji: 'mimasu', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'は', reading: 'わ', romaji: 'wa', role: 'partikel' },
          { jp: 'です', reading: 'です', romaji: 'desu', role: 'akhiran' },
        ],
      },
    ],
  },

  // N3
  {
    id: 'g-n3-1', level: 'N3', pattern: '〜ようにする', titleId: 'Berusaha Membiasakan Diri',
    formula: 'Kata Kerja bentuk kamus/ない + ようにする',
    explanationId: 'Menunjukkan usaha sadar untuk menjadikan sesuatu kebiasaan positif sehari-hari.',
    nuanceTip: 'Berbeda dengan 〜ことになる (diputuskan oleh pihak luar).',
    examples: [
      { jp: '毎日漢字を書くようにしています。', furigana: 'まいにち かんじを かくように しています。', romaji: 'Mainichi kanji wo kaku you ni shite imasu.', id: 'Saya membiasakan diri menulis kanji setiap hari.' },
    ],
    exercises: [
      {
        id: 'ex-n3-1a',
        promptId: 'Susun: "Berusaha bicara bahasa Jepang setiap hari."',
        hintId: '毎日 + 日本語を + 話す + ようにしています.',
        correctTokens: [
          { jp: '毎日', reading: 'まいにち', romaji: 'mainichi', role: 'keterangan' },
          { jp: '日本語を', reading: 'にほんごを', romaji: 'nihongo wo', role: 'objek' },
          { jp: '話す', reading: 'はなす', romaji: 'hanasu', role: 'kata-kerja' },
          { jp: 'ようにしています', reading: 'ようにしています', romaji: 'you ni shite imasu', role: 'akhiran' },
        ],
        distractors: [
          { jp: '話して', reading: 'はなして', romaji: 'hanashite', role: 'kata-kerja' },
          { jp: 'ください', reading: 'ください', romaji: 'kudasai', role: 'akhiran' },
        ],
      },
    ],
  },
  {
    id: 'g-n3-2', level: 'N3', pattern: '〜おかげで', titleId: 'Berkat... (Hasil Positif)',
    formula: 'Kata Kerja/Sifat/Benda + の + おかげで',
    explanationId: 'Menyatakan rasa syukur bahwa hasil baik terjadi berkat seseorang atau sesuatu.',
    nuanceTip: 'Untuk hasil negatif ("gara-gara"), gunakan 〜せいで.',
    examples: [
      { jp: '先生のおかげで合格しました。', furigana: 'せんせいの おかげで ごうかくしました。', romaji: 'Sensei no okage de goukaku shimashita.', id: 'Berkat guru, saya lulus.' },
    ],
    exercises: [
      {
        id: 'ex-n3-2a',
        promptId: 'Susun: "Berkat teman, saya jadi paham."',
        hintId: '友達の + おかげで + 分かりました.',
        correctTokens: [
          { jp: '友達の', reading: 'ともだちの', romaji: 'tomodachi no', role: 'subjek' },
          { jp: 'おかげで', reading: 'おかげで', romaji: 'okage de', role: 'partikel' },
          { jp: '分かりました', reading: 'わかりました', romaji: 'wakarimashita', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'せいで', reading: 'せいで', romaji: 'sei de', role: 'partikel' },
          { jp: 'を', reading: 'お', romaji: 'wo', role: 'partikel' },
        ],
      },
    ],
  },
  {
    id: 'g-n3-3', level: 'N3', pattern: '〜わけだ', titleId: 'Pantas Saja / Jadi Begitu',
    formula: 'Bentuk biasa + わけだ',
    explanationId: 'Menyatakan kesimpulan logis yang baru disadari berdasarkan alasan jelas.',
    nuanceTip: 'Sangat natural saat merespons penjelasan lawan bicara!',
    examples: [
      { jp: 'だから人気があるわけですね。', furigana: 'だから にんきが あるわけですね。', romaji: 'Dakara ninki ga aru wake desu ne.', id: 'Pantas saja populer ya.' },
    ],
    exercises: [
      {
        id: 'ex-n3-3a',
        promptId: 'Susun: "Pantas saja harganya murah."',
        hintId: 'だから + 安い + わけですね.',
        correctTokens: [
          { jp: 'だから', reading: 'だから', romaji: 'dakara', role: 'keterangan' },
          { jp: '安い', reading: 'やすい', romaji: 'yasui', role: 'sifat' },
          { jp: 'わけですね', reading: 'わけですね', romaji: 'wake desu ne', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'せいで', reading: 'せいで', romaji: 'sei de', role: 'partikel' },
          { jp: 'ます', reading: 'ます', romaji: 'masu', role: 'akhiran' },
        ],
      },
    ],
  },

  // N2
  {
    id: 'g-n2-1', level: 'N2', pattern: '〜にもかかわらず', titleId: 'Meskipun Demikian',
    formula: 'Kata Benda/Sifat/Kerja + にもかかわらず',
    explanationId: 'Bentuk formal dari 〜のに. Menunjukkan kontras kuat yang di luar dugaan.',
    nuanceTip: 'Sering dipakai dalam artikel berita, laporan, dan pidato formal.',
    examples: [
      { jp: '雨にもかかわらず、多くの人が来ました。', furigana: 'あめに もかかわらず、おおくの ひとが きました。', romaji: 'Ame ni mo kakawarazu, ooku no hito ga kimashita.', id: 'Meskipun hujan, banyak orang yang datang.' },
    ],
    exercises: [
      {
        id: 'ex-n2-1a',
        promptId: 'Susun: "Meskipun sibuk, tetap belajar."',
        hintId: '忙しい + にもかかわらず + 勉強しています.',
        correctTokens: [
          { jp: '忙しい', reading: 'いそがしい', romaji: 'isogashii', role: 'sifat' },
          { jp: 'にもかかわらず', reading: 'にもかかわらず', romaji: 'ni mo kakawarazu', role: 'partikel' },
          { jp: '勉強しています', reading: 'べんきょうしています', romaji: 'benkyou shite imasu', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'おかげで', reading: 'おかげで', romaji: 'okage de', role: 'partikel' },
        ],
      },
    ],
  },
  {
    id: 'g-n2-2', level: 'N2', pattern: '〜に際して', titleId: 'Pada Kesempatan / Saat Akan',
    formula: 'Kata Benda / Kata Kerja kamus + に際して',
    explanationId: 'Menandai momen formal ketika melakukan suatu tindakan penting.',
    nuanceTip: 'Sangat lazim pada pengumuman bandara, bisnis, dan acara resmi.',
    examples: [
      { jp: 'ご出発に際して、搭乗券をご確認ください。', furigana: 'ごしゅっぱつに さいして、とうじょうけんを ごかくにんください。', romaji: 'Goshuppatsu ni saishite, toujouken wo gokakunin kudasai.', id: 'Menjelang keberangkatan, mohon periksa boarding pass Anda.' },
    ],
    exercises: [
      {
        id: 'ex-n2-2a',
        promptId: 'Susun: "Saat mendaftar, mohon konfirmasi."',
        hintId: 'お申し込み + に際して + ご確認ください.',
        correctTokens: [
          { jp: 'お申し込み', reading: 'おもうしこみ', romaji: 'omoushikomi', role: 'objek' },
          { jp: 'に際して', reading: 'にさいして', romaji: 'ni saishite', role: 'partikel' },
          { jp: 'ご確認ください', reading: 'ごかくにんください', romaji: 'gokakunin kudasai', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'によって', reading: 'によって', romaji: 'ni yotte', role: 'partikel' },
        ],
      },
    ],
  },

  // N1
  {
    id: 'g-n1-1', level: 'N1', pattern: '〜ざるを得ない', titleId: 'Mau Tidak Mau Harus',
    formula: 'Kata Kerja bentuk ない (hapus ない) + ざるを得ない',
    explanationId: 'Ekspresi tingkat tinggi bahwa meskipun tidak ingin, situasi memaksa seseorang melakukannya.',
    nuanceTip: 'Untuk する, bentuknya menjadi せざるを得ない (bukan しざる).',
    examples: [
      { jp: '台風のため、計画を変更せざるを得なかった。', furigana: 'たいふうのため、けいかくを へんこうせざるを えなかった。', romaji: 'Taifuu no tame, keikaku wo henkou sezaru wo enakatta.', id: 'Karena topan, mau tidak mau rencana harus diubah.' },
    ],
    exercises: [
      {
        id: 'ex-n1-1a',
        promptId: 'Susun: "Mau tidak mau harus mengakui."',
        hintId: 'この事実は + 認め + ざるを得ない.',
        correctTokens: [
          { jp: 'この事実は', reading: 'このじじつは', romaji: 'kono jijitsu wa', role: 'subjek' },
          { jp: '認め', reading: 'みとめ', romaji: 'mitome', role: 'kata-kerja' },
          { jp: 'ざるを得ない', reading: 'ざるをえない', romaji: 'zaru wo enai', role: 'akhiran' },
        ],
        distractors: [
          { jp: 'ようがない', reading: 'ようがない', romaji: 'you ga nai', role: 'akhiran' },
        ],
      },
    ],
  },
  {
    id: 'g-n1-2', level: 'N1', pattern: '〜をもって', titleId: 'Dengan / Mulai Dari (Resmi)',
    formula: 'Kata Benda + をもって',
    explanationId: 'Digunakan dalam pengumuman resmi, penutupan acara, atau batas waktu formal.',
    nuanceTip: 'Contoh klasik: 本日をもって閉店いたします (Mulai hari ini toko resmi tutup).',
    examples: [
      { jp: '以上をもって会議を終了します。', furigana: 'いじょうをもって かいぎを しゅうりょうします。', romaji: 'Ijou wo motte kaigi wo shuuryou shimasu.', id: 'Dengan ini rapat secara resmi ditutup.' },
    ],
    exercises: [
      {
        id: 'ex-n1-2a',
        promptId: 'Susun: "Dengan ini acara ditutup."',
        hintId: '以上 + をもって + 終了します.',
        correctTokens: [
          { jp: '以上', reading: 'いじょう', romaji: 'ijou', role: 'keterangan' },
          { jp: 'をもって', reading: 'をもって', romaji: 'wo motte', role: 'partikel' },
          { jp: '終了します', reading: 'しゅうりょうします', romaji: 'shuuryou shimasu', role: 'kata-kerja' },
        ],
        distractors: [
          { jp: 'おかげで', reading: 'おかげで', romaji: 'okage de', role: 'partikel' },
        ],
      },
    ],
  },
];
