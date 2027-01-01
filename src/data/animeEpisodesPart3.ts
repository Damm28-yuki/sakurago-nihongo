import { AnimeEpisode, EpisodeCharacter } from '../types/learning';

const C_F1: EpisodeCharacter = { name: 'Rina', roleId: 'Pelajar', hairColor: '#2B2435', outfitColor: '#2E4C80', skinTone: '#F6D7C3', accentColor: '#E03E52', pitch: 1.15, gender: 'f' };
const C_F2: EpisodeCharacter = { name: 'Yuki', roleId: 'Teman', hairColor: '#4A3122', outfitColor: '#E03E52', skinTone: '#F6D7C3', accentColor: '#F2A52C', pitch: 1.13, gender: 'f' };
const C_M1: EpisodeCharacter = { name: 'Adam', roleId: 'Tamu', hairColor: '#1E1A18', outfitColor: '#28966A', skinTone: '#E8BC98', accentColor: '#F2A52C', pitch: 0.94, gender: 'm' };
const C_M2: EpisodeCharacter = { name: 'Kenji', roleId: 'Rekan', hairColor: '#3C2A1E', outfitColor: '#1B2A4A', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.92, gender: 'm' };
const C_STAFF_F: EpisodeCharacter = { name: 'Staf', roleId: 'Resepsionis', hairColor: '#2A2226', outfitColor: '#1B2A4A', skinTone: '#F5D6C1', accentColor: '#E03E52', pitch: 1.07, gender: 'f' };
const C_STAFF_M: EpisodeCharacter = { name: 'Staf', roleId: 'Petugas', hairColor: '#2E2622', outfitColor: '#2E6FBF', skinTone: '#F1CFB6', accentColor: '#F2A52C', pitch: 0.89, gender: 'm' };

export const ANIME_EPISODES_PART3: AnimeEpisode[] = [
  // 31
  {
    id: 'ep-hotel-checkin', sceneType: 'hotel', category: 'Wisata', level: 'N4',
    titleId: 'Check-in Hotel Jepang', titleJp: 'ホテルのチェックイン',
    subtitleId: 'Menyebutkan reservasi, jam sarapan & kunci kamar', durationLabel: '01:20',
    characters: [C_STAFF_F, C_M1],
    lines: [
      { speakerIndex: 0, jp: 'いらっしゃいませ。ご予約のお名前をお願いします。', furigana: 'いらっしゃいませ。ごよやくの おなまえを おねがいします。', romaji: 'Irasshaimase. Goyoyaku no onamae wo onegai shimasu.', id: 'Selamat datang. Boleh sebutkan nama reservasi Anda?', emotion: 'polite', keyVocab: [{ word: 'ご予約', reading: 'ごよやく', meaning: 'Reservasi' }] },
      {
        speakerIndex: 1, jp: 'チェックインをお願いします。アダムと申します。', furigana: 'ちぇっくいんを おねがいします。あだむと もうします。', romaji: 'Chekkuin wo onegai shimasu. Adamu to moushimasu.', id: 'Saya mau check-in. Nama saya Adam.', emotion: 'polite', keyVocab: [{ word: '〜と申します', reading: 'ともうします', meaning: 'Nama saya... (sopan)' }],
        roleplayChoices: [
          { jp: 'チェックインをお願いします。', reading: 'ちぇっくいんを おねがいします。', romaji: 'Chekkuin wo onegai shimasu.', id: 'Saya mau check-in.', isBest: true, feedbackId: 'Sopan dan tepat saat tiba di meja resepsionis!' },
          { jp: 'ごちそうさまでした。', reading: 'ごちそうさまでした。', romaji: 'Gochisousama deshita.', id: 'Terima kasih atas makanannya.', isBest: false, feedbackId: 'Itu setelah makan ya!' },
        ],
      },
      { speakerIndex: 0, jp: 'お部屋は502号室、朝食は7時から一階です。', furigana: 'おへやは ごひゃくにごうしつ、ちょうしょくは しちじから いっかいです。', romaji: 'Oheya wa gohyakunigoushitsu, choushoku wa shichiji kara ikkai desu.', id: 'Kamar Anda nomor 502, sarapan jam 7 pagi di lantai 1.', emotion: 'happy', keyVocab: [{ word: '朝食', reading: 'ちょうしょく', meaning: 'Sarapan' }] },
      { speakerIndex: 1, jp: 'ありがとうございます！エレベーターはどこですか。', furigana: 'ありがとうございます！えれべーたーは どこですか。', romaji: 'Arigatou gozaimasu! Erebeetaa wa doko desu ka.', id: 'Terima kasih! Liftnya di mana ya?', emotion: 'curious', keyVocab: [{ word: 'エレベーター', reading: 'erebeetaa', meaning: 'Lift' }] },
    ],
  },
  // 32
  {
    id: 'ep-hotel-checkout', sceneType: 'hotel', category: 'Wisata', level: 'N4',
    titleId: 'Check-out & Titip Koper', titleJp: 'チェックアウトと荷物預かり',
    subtitleId: 'Check-out kamar & menitipkan koper sebelum jalan-jalan', durationLabel: '01:10',
    characters: [C_F1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、チェックアウトをお願いします。', furigana: 'すみません、ちぇっくあうとを おねがいします。', romaji: 'Sumimasen, chekkuauto wo onegai shimasu.', id: 'Permisi, saya mau check-out.', emotion: 'polite', keyVocab: [{ word: 'チェックアウト', reading: 'chekkuauto', meaning: 'Check-out' }] },
      { speakerIndex: 1, jp: 'ご滞在はいかがでしたか。カードキーをお預かりします。', furigana: 'ごたいざいは いかがでしたか。かーどきーを おあずかりします。', romaji: 'Gotaizai wa ikaga deshita ka. Kaado kii wo oazukari shimasu.', id: 'Bagaimana pengalaman menginapnya? Saya terima kartu kuncinya.', emotion: 'happy', keyVocab: [{ word: '滞在', reading: 'たいざい', meaning: 'Masa menginap' }] },
      {
        speakerIndex: 0, jp: 'とても快適でした！夕方まで荷物を預かってもらえますか。', furigana: 'とても かいてきでした！ゆうがたまで にもつを あずかって もらえますか。', romaji: 'Totemo kaiteki deshita! Yuugata made nimotsu wo azukatte moraemasu ka.', id: 'Nyaman sekali! Boleh titip koper sampai sore?', emotion: 'curious', keyVocab: [{ word: '預かる', reading: 'あずかる', meaning: 'Menitipkan / menyimpan sementara' }],
        roleplayChoices: [
          { jp: '荷物を預かってもらえますか。', reading: 'にもつを あずかって もらえますか。', romaji: 'Nimotsu wo azukatte moraemasu ka.', id: 'Boleh titip barang sampai sore?', isBest: true, feedbackId: 'Kalimat favorit para traveler di Jepang!' },
          { jp: 'お腹すいた。', reading: 'おなかすいた。', romaji: 'Onaka suita.', id: 'Aku lapar.', isBest: false, feedbackId: 'Kurang sesuai saat check-out.' },
        ],
      },
      { speakerIndex: 1, jp: 'はい、喜んで！引き換え札をお渡ししますね。', furigana: 'はい、よろこんで！ひきかえふだを おわたししますね。', romaji: 'Hai, yorokonde! Hikikaefuda wo owatashi shimasu ne.', id: 'Dengan senang hati! Ini kartu tanda pengambilan barangnya.', emotion: 'happy', keyVocab: [{ word: '喜んで', reading: 'よろこんで', meaning: 'Dengan senang hati' }] },
    ],
  },
  // 33
  {
    id: 'ep-onsen', sceneType: 'onsen', category: 'Wisata', level: 'N3',
    titleId: 'Ryokan & Etika Onsen', titleJp: '旅館と温泉のマナー',
    subtitleId: 'Aturan mandi air panas alami Jepang: bilas dulu & yukata', durationLabel: '01:25',
    characters: [C_STAFF_F, C_F2],
    lines: [
      { speakerIndex: 0, jp: '温泉は一階の奥でございます。浴衣でお越しください。', furigana: 'おんせんは いっかいの おくで ございます。ゆかたで おこしください。', romaji: 'Onsen wa ikkai no oku de gozaimasu. Yukata de okoshi kudasai.', id: 'Onsen berada di belakang lantai satu. Silakan pakai yukata.', emotion: 'polite', keyVocab: [{ word: '温泉', reading: 'おんせん', meaning: 'Pemandian air panas' }, { word: '浴衣', reading: 'ゆかた', meaning: 'Kimono santai yukata' }] },
      { speakerIndex: 1, jp: 'タオルはお湯に入れてもいいですか。', furigana: 'たおるは おゆに いれても いいですか。', romaji: 'Taoru wa oyu ni irete mo ii desu ka.', id: 'Boleh memasukkan handuk ke dalam air panasnya?', emotion: 'curious', keyVocab: [{ word: 'お湯', reading: 'おゆ', meaning: 'Air panas' }] },
      {
        speakerIndex: 0, jp: 'いいえ、タオルはお湯に入れないでくださいね。頭の上に乗せます。', furigana: 'いいえ、たおるは おゆに いれないでくださいね。あたまの うえに のせます。', romaji: 'Iie, taoru wa oyu ni irenaide kudasai ne. Atama no ue ni nosemasu.', id: 'Jangan celupkan handuk ke air ya. Taruh di atas kepala saja.', emotion: 'polite', keyVocab: [{ word: '〜ないでください', reading: 'naide kudasai', meaning: 'Tolong jangan...' }],
        roleplayChoices: [
          { jp: '先に体を洗ってから入ります。', reading: 'さきに からだを あらってから はいります。', romaji: 'Saki ni karada wo aratte kara hairimasu.', id: 'Cuci badan dulu sebelum berendam.', isBest: true, feedbackId: 'Benar! Itu etika nomor 1 saat masuk onsen di Jepang.' },
          { jp: '靴のまま入ります。', reading: 'くつのまま はいります。', romaji: 'Kutsu no mama hairimasu.', id: 'Masuk pakai sepatu.', isBest: false, feedbackId: 'Wah jangan sampai pakai sepatu di onsen!' },
        ],
      },
      { speakerIndex: 1, jp: '分かりました！露天風呂がすごく楽しみです。', furigana: 'わかりました！ろてんぶろが すごく たのしみです。', romaji: 'Wakarimashita! Rotenburo ga sugoku tanoshimi desu.', id: 'Mengerti! Saya tidak sabar mencoba onsen luar ruangan.', emotion: 'excited', keyVocab: [{ word: '露天風呂', reading: 'ろてんぶろ', meaning: 'Onsen luar ruangan' }] },
    ],
  },
  // 34
  {
    id: 'ep-kuil', sceneType: 'kuil', category: 'Wisata', level: 'N4',
    titleId: 'Berkunjung ke Kuil & Omikuji', titleJp: '神社でおみくじ',
    subtitleId: 'Tata cara berdoa di Jinja & mengambil ramalan keberuntungan', durationLabel: '01:20',
    characters: [C_M2, C_M1],
    lines: [
      { speakerIndex: 0, jp: '鳥居をくぐる前に軽くおじぎをしよう。', furigana: 'とりいを くぐる まえに かるく おじぎを しよう。', romaji: 'Torii wo kuguru mae ni karuku ojigi wo shiyou.', id: 'Sebelum melewati gerbang Torii, ayo membungkuk ringan dulu.', emotion: 'polite', keyVocab: [{ word: '鳥居', reading: 'とりい', meaning: 'Gerbang merah kuil' }, { word: 'おじぎ', reading: 'ojigi', meaning: 'Membungkuk sopan' }] },
      { speakerIndex: 1, jp: 'あそこでおみくじが引けるんだね！やってみよう。', furigana: 'あそこで おみくじが ひけるんだね！やってみよう。', romaji: 'Asoko de omikuji ga hikerun da ne! Yatte miyou.', id: 'Di sana bisa ambil kertas ramalan omikuji ya! Ayo coba.', emotion: 'excited', keyVocab: [{ word: 'おみくじ', reading: 'omikuji', meaning: 'Kertas ramalan kuil' }] },
      {
        speakerIndex: 0, jp: 'おっ、アダムさんは何が出た？', furigana: 'おっ、あだむさんは なにが でた？', romaji: 'O, Adam-san wa nani ga deta?', id: 'Wah, punya Adam dapat hasil apa?', emotion: 'curious', keyVocab: [{ word: '何が出た', reading: 'なにがでた', meaning: 'Keluar/dapat apa?' }],
        roleplayChoices: [
          { jp: '大吉が出ました！ラッキー！', reading: 'だいきちが でました！らっきー！', romaji: 'Daikichi ga demashita! Rakkii!', id: 'Dapat keberuntungan besar (Daikichi)!', isBest: true, feedbackId: '大吉 (daikichi) adalah keberuntungan tertinggi di omikuji!' },
          { jp: '三番線です。', reading: 'さんばんせんです。', romaji: 'Sanbansen desu.', id: 'Peron 3.', isBest: false, feedbackId: 'Itu jawaban di stasiun kereta!' },
        ],
      },
      { speakerIndex: 1, jp: 'やった！日本の旅行がもっと楽しくなりそう！', furigana: 'やった！にほんの りょこうが もっと たのしく なりそう！', romaji: 'Yatta! Nihon no ryokou ga motto tanoshiku narisou!', id: 'Asyik! Liburan di Jepang bakal makin seru nih!', emotion: 'excited', keyVocab: [{ word: 'やった', reading: 'yatta', meaning: 'Hore / berhasil!' }] },
    ],
  },
  // 35
  {
    id: 'ep-hanami', sceneType: 'taman', category: 'Wisata', level: 'N5',
    titleId: 'Piknik Hanami Bunga Sakura', titleJp: 'お花見ピクニック',
    subtitleId: 'Menikmati sakura mekar bersama teman di taman Tokyo', durationLabel: '01:10',
    characters: [C_F2, C_F1],
    lines: [
      { speakerIndex: 0, jp: '桜が満開だね！すごくきれい！', furigana: 'さくらが まんかいだね！すごく きれい！', romaji: 'Sakura ga mankai da ne! Sugoku kirei!', id: 'Sakuranya mekar sempurna! Indah banget!', emotion: 'excited', keyVocab: [{ word: '満開', reading: 'まんかい', meaning: 'Mekar penuh' }] },
      { speakerIndex: 1, jp: 'お弁当とお茶を持ってきたよ。座ろう！', furigana: 'おべんとうと おちゃを もってきたよ。すわろう！', romaji: 'Obentou to ocha wo motte kita yo. Suwarou!', id: 'Aku bawa bento dan teh nih. Ayo duduk!', emotion: 'happy', keyVocab: [{ word: '持ってきた', reading: 'もってきた', meaning: 'Membawa datang' }] },
      {
        speakerIndex: 0, jp: '花より団子って言葉、知ってる？', furigana: 'はなより だんごって ことば、しってる？', romaji: 'Hana yori dango tte kotoba, shitteru?', id: 'Tahu peribahasa "dango lebih penting daripada bunga"?', emotion: 'curious', keyVocab: [{ word: '知ってる', reading: 'しってる', meaning: 'Tahu?' }],
        roleplayChoices: [
          { jp: 'うん！食べるのが大好き！', reading: 'うん！たべるのが だいすき！', romaji: 'Un! Taberu no ga daisuki!', id: 'Iya! Suka banget makan!', isBest: true, feedbackId: 'Lucu & akrab! Peribahasa Jepang yang super terkenal.' },
          { jp: '右に曲がってください。', reading: 'みぎに まがってください。', romaji: 'Migi ni magatte kudasai.', id: 'Belok kanan.', isBest: false, feedbackId: 'Tidak nyambung ya.' },
        ],
      },
      { speakerIndex: 1, jp: 'あはは、そうだね！いただきまーす！', furigana: 'あはは、そうだね！いただきまーす！', romaji: 'Ahaha, sou da ne! Itadakimaasu!', id: 'Hahaha benar juga! Selamat makan!', emotion: 'happy', keyVocab: [{ word: 'そうだね', reading: 'sou da ne', meaning: 'Benar juga ya' }] },
    ],
  },
  // 36
  {
    id: 'ep-foto-wisata', sceneType: 'kuil', category: 'Wisata', level: 'N5',
    titleId: 'Minta Tolong Diambilkan Foto', titleJp: '写真を撮ってもらう',
    subtitleId: 'Kalimat sopan meminta turis/warga lokal memotretkan kita', durationLabel: '01:05',
    characters: [C_F1, C_M2],
    lines: [
      {
        speakerIndex: 0, jp: 'すみません、写真を撮っていただけませんか。', furigana: 'すみません、しゃしんを とって いただけませんか。', romaji: 'Sumimasen, shashin wo totte itadakemasen ka.', id: 'Permisi, bisakah tolong fotoin saya?', emotion: 'polite', keyVocab: [{ word: '撮る', reading: 'とる', meaning: 'Memotret' }],
        roleplayChoices: [
          { jp: '写真を撮っていただけませんか。', reading: 'しゃしんを とって いただけませんか。', romaji: 'Shashin wo totte itadakemasen ka.', id: 'Bisa tolong ambilkan foto?', isBest: true, feedbackId: 'Bentuk sangat sopan & disukai di Jepang!' },
          { jp: '熱があります。', reading: 'ねつが あります。', romaji: 'Netsu ga arimasu.', id: 'Saya demam.', isBest: false, feedbackId: 'Salah konteks ya!' },
        ],
      },
      { speakerIndex: 1, jp: 'いいですよ！鳥居が入るように撮りますね。はい、チーズ！', furigana: 'いいですよ！とりいが はいるように とりますね。はい、ちーず！', romaji: 'Ii desu yo! Torii ga hairu you ni torimasu ne. Hai, chiizu!', id: 'Boleh! Saya foto supaya gerbang torii-nya masuk. Hai, cheese!', emotion: 'happy', keyVocab: [{ word: 'はい、チーズ', reading: 'hai chiizu', meaning: 'Say cheese!' }] },
      { speakerIndex: 0, jp: 'もう一枚お願いします！', furigana: 'もう いちまい おねがいします！', romaji: 'Mou ichimai onegai shimasu!', id: 'Tolong satu foto lagi ya!', emotion: 'excited', keyVocab: [{ word: 'もう一枚', reading: 'もういちまい', meaning: 'Satu lembar lagi' }] },
      { speakerIndex: 1, jp: 'どうぞ！すごくきれいに撮れましたよ。', furigana: 'どうぞ！すごく きれいに とれましたよ。', romaji: 'Douzo! Sugoku kirei ni toremashita yo.', id: 'Silakan! Hasil fotonya bagus banget lho.', emotion: 'happy', keyVocab: [{ word: '撮れました', reading: 'とれました', meaning: 'Berhasil terfoto' }] },
    ],
  },
  // 37
  {
    id: 'ep-hanabi', sceneType: 'pantai', category: 'Wisata', level: 'N4',
    titleId: 'Kembang Api & Matsuri Musim Panas', titleJp: '花火大会とお祭り',
    subtitleId: 'Menonton hanabi di pantai & memuji yukata teman', durationLabel: '01:15',
    characters: [C_M2, C_F2],
    lines: [
      { speakerIndex: 0, jp: 'ユキさん、その浴衣とても似合ってるね！', furigana: 'ゆきさん、その ゆかた とても にあってるね！', romaji: 'Yuki-san, sono yukata totemo niatteru ne!', id: 'Yuki, yukata itu cocok banget sama kamu!', emotion: 'happy', keyVocab: [{ word: '似合ってる', reading: 'にあってる', meaning: 'Cocok dipakai' }] },
      { speakerIndex: 1, jp: 'ありがとう！あっ、花火が上がったよ！', furigana: 'ありがとう！あっ、はなびが あがったよ！', romaji: 'Arigatou! A, hanabi ga agatta yo!', id: 'Terima kasih! Eh, kembang apinya sudah meluncur!', emotion: 'excited', keyVocab: [{ word: '花火', reading: 'はなび', meaning: 'Kembang api' }] },
      {
        speakerIndex: 0, jp: '音が大きいね。たまや〜！', furigana: 'おとが おおきいね。たまや〜！', romaji: 'Oto ga ookii ne. Tamayaa!', id: 'Suaranya kencang ya. Tamayaa!', emotion: 'excited', keyVocab: [{ word: 'たまや', reading: 'tamaya', meaning: 'Seruan khas saat nonton hanabi' }],
        roleplayChoices: [
          { jp: '最高にきれいですね！', reading: 'さいこうに きれいですね！', romaji: 'Saikou ni kirei desu ne!', id: 'Indah maksimal ya!', isBest: true, feedbackId: 'Ekspresi keren untuk memuji kembang api!' },
          { jp: 'レシートはいりません。', reading: 'れしーとは いりません。', romaji: 'Reshiito wa irimasen.', id: 'Tidak perlu struk.', isBest: false, feedbackId: 'Itu di kasir konbini.' },
        ],
      },
      { speakerIndex: 1, jp: '来年もまた一緒に来ようね！', furigana: 'らいねんも また いっしょに こようね！', romaji: 'Rainen mo mata issho ni koyou ne!', id: 'Tahun depan ayo datang bareng lagi ya!', emotion: 'grateful', keyVocab: [{ word: '来年', reading: 'らいねん', meaning: 'Tahun depan' }] },
    ],
  },
  // 38
  {
    id: 'ep-perpustakaan', sceneType: 'perpustakaan', category: 'Sekolah', level: 'N5',
    titleId: 'Di Perpustakaan — Pinjam Buku', titleJp: '図書館で本を借りる',
    subtitleId: 'Meminjam buku dengan kartu anggota & tanya batas pengembalian', durationLabel: '01:10',
    characters: [C_F1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、この本を借りたいです。', furigana: 'すみません、この ほんを かりたいです。', romaji: 'Sumimasen, kono hon wo karitai desu.', id: 'Permisi, saya ingin meminjam buku ini.', emotion: 'polite', keyVocab: [{ word: '借りたい', reading: 'かりたい', meaning: 'Ingin meminjam' }] },
      { speakerIndex: 1, jp: '利用者カードはお持ちですか。', furigana: 'りようしゃ かーどは おもちですか。', romaji: 'Riyousha kaado wa omochi desu ka.', id: 'Apakah membawa kartu perpustakaan?', emotion: 'curious', keyVocab: [{ word: '利用者カード', reading: 'りようしゃかーど', meaning: 'Kartu anggota' }] },
      {
        speakerIndex: 0, jp: 'はい、どうぞ。返却日はいつですか。', furigana: 'はい、どうぞ。へんきゃくびは いつですか。', romaji: 'Hai, douzo. Henkyakubi wa itsu desu ka.', id: 'Ini silakan. Tanggal pengembaliannya kapan?', emotion: 'curious', keyVocab: [{ word: '返却日', reading: 'へんきゃくび', meaning: 'Tanggal kembali' }],
        roleplayChoices: [
          { jp: '二週間後ですね、分かりました。', reading: 'にしゅうかんごですね、わかりました。', romaji: 'Nishuukango desu ne, wakarimashita.', id: 'Dua minggu lagi ya, mengerti.', isBest: true, feedbackId: 'Tepat & sopan!' },
          { jp: '熱いですね！', reading: 'あついですね！', romaji: 'Atsui desu ne!', id: 'Panas ya!', isBest: false, feedbackId: 'Tidak nyambung.' },
        ],
      },
      { speakerIndex: 1, jp: '来週の金曜日までにお返しください。静かにどうぞ！', furigana: 'らいしゅうの きんようびまでに おかえしください。しずかに どうぞ！', romaji: 'Raishuu no kinyoubi made ni okaeshi kudasai. Shizuka ni douzo!', id: 'Kembalikan paling lambat Jumat depan. Selamat membaca dengan tenang!', emotion: 'happy', keyVocab: [{ word: '静かに', reading: 'しずかに', meaning: 'Dengan tenang' }] },
    ],
  },
  // 39
  {
    id: 'ep-tanya-pr', sceneType: 'sekolah', category: 'Sekolah', level: 'N5',
    titleId: 'Tanya PR & Belajar Bareng', titleJp: '宿題を聞く',
    subtitleId: 'Bertanya arti kanji yang susah & mengajak belajar bersama', durationLabel: '01:10',
    characters: [C_M1, C_F2],
    lines: [
      { speakerIndex: 0, jp: 'ユキさん、この漢字の読み方を教えてくれませんか。', furigana: 'ゆきさん、この かんじの よみかたを おしえてくれませんか。', romaji: 'Yuki-san, kono kanji no yomikata wo oshiete kuremasen ka.', id: 'Yuki, boleh ajari cara baca kanji ini?', emotion: 'curious', keyVocab: [{ word: '読み方', reading: 'よみかた', meaning: 'Cara membaca' }] },
      { speakerIndex: 1, jp: 'いいよ！これは「べんきょう」って読むんだよ。', furigana: 'いいよ！これは「べんきょう」って よむんだよ。', romaji: 'Ii yo! Kore wa "benkyou" tte yomun da yo.', id: 'Boleh! Ini dibaca "benkyou" (belajar) lho.', emotion: 'happy', keyVocab: [{ word: '勉強', reading: 'べんきょう', meaning: 'Belajar' }] },
      {
        speakerIndex: 0, jp: 'ありがとう！放課後、図書館で一緒に宿題をしませんか。', furigana: 'ありがとう！ほうかご、としょかんで いっしょに しゅくだいを しませんか。', romaji: 'Arigatou! Houkago, toshokan de issho ni shukudai wo shimasen ka.', id: 'Terima kasih! Sepulang sekolah, mau kerjakan PR bareng di perpustakaan?', emotion: 'excited', keyVocab: [{ word: '放課後', reading: 'ほうかご', meaning: 'Sepulang sekolah' }],
        roleplayChoices: [
          { jp: 'いいですね、一緒に行きましょう！', reading: 'いいですね、いっしょに いきましょう！', romaji: 'Ii desu ne, issho ni ikimashou!', id: 'Ide bagus, ayo bareng!', isBest: true, feedbackId: 'Respons ajakan paling positif dan alami!' },
          { jp: 'お会計お願いします。', reading: 'おかいけい おねがいします。', romaji: 'Okaikei onegai shimasu.', id: 'Minta bill.', isBest: false, feedbackId: 'Itu di restoran!' },
        ],
      },
      { speakerIndex: 1, jp: 'うん！分からないところはどんどん聞いてね。', furigana: 'うん！わからない ところは どんどん きいてね。', romaji: 'Un! Wakaranai tokoro wa dondon kiite ne.', id: 'Siap! Bagian yang belum paham tanyakan saja terus ya.', emotion: 'happy', keyVocab: [{ word: 'どんどん', reading: 'dondon', meaning: 'Terus / jangan ragu' }] },
    ],
  },
  // 40
  {
    id: 'ep-karaoke-film', sceneType: 'mal', category: 'Sekolah', level: 'N4',
    titleId: 'Ajak Teman Nonton & Karaoke', titleJp: '映画とカラオケの約束',
    subtitleId: 'Mengatur jadwal hang out akhir pekan bersama teman', durationLabel: '01:15',
    characters: [C_M2, C_F1],
    lines: [
      { speakerIndex: 0, jp: '今度の日曜日、新しいアニメ映画を見に行かない？', furigana: 'こんどの にちようび、あたらしい あにめえいがを みに いかない？', romaji: 'Kondo no nichiyoubi, atarashii anime eiga wo mi ni ikanai?', id: 'Minggu ini, mau pergi nonton film anime baru?', emotion: 'excited', keyVocab: [{ word: '見に行かない？', reading: 'みにいかない？', meaning: 'Mau pergi menonton?' }] },
      { speakerIndex: 1, jp: 'いいね！見た後にカラオケにも行きたいな。', furigana: 'いいね！みたあとに からおけにも いきたいな。', romaji: 'Ii ne! Mita ato ni karaoke ni mo ikitai na.', id: 'Asyik! Habis nonton aku mau karaokean juga.', emotion: 'happy', keyVocab: [{ word: '見た後に', reading: 'みたあとに', meaning: 'Setelah menonton' }] },
      {
        speakerIndex: 0, jp: 'じゃあ一時半に駅前の改札で待ち合わせね！', furigana: 'じゃあ いちじはんに えきまえの かいさつで まちあわせね！', romaji: 'Jaa ichijihan ni ekimae no kaisatsu de machiawase ne!', id: 'Oke, janjian jam 1.30 di gerbang tiket depan stasiun ya!', emotion: 'happy', keyVocab: [{ word: '待ち合わせ', reading: 'まちあわせ', meaning: 'Janjian bertemu' }],
        roleplayChoices: [
          { jp: '了解！楽しみにしているね。', reading: 'りょうかい！たのしみに しているね。', romaji: 'Ryoukai! Tanoshimi ni shite iru ne.', id: 'Siap! Aku tunggu-tunggu ya.', isBest: true, feedbackId: 'Natural banget dipakai chat sesama teman!' },
          { jp: '免税できますか。', reading: 'めんぜいできますか。', romaji: 'Menzei dekimasu ka.', id: 'Bisa tax-free?', isBest: false, feedbackId: 'Itu untuk belanja.' },
        ],
      },
      { speakerIndex: 1, jp: '遅れないように行くよ！また日曜日にね。', furigana: 'おくれないように いくよ！また にちようびにね。', romaji: 'Okurenai you ni iku yo! Mata nichiyoubi ni ne.', id: 'Aku usahakan tidak telat! Sampai jumpa hari Minggu.', emotion: 'excited', keyVocab: [{ word: '遅れないように', reading: 'おくれないように', meaning: 'Supaya tidak terlambat' }] },
    ],
  },
  // 41
  {
    id: 'ep-izin-guru', sceneType: 'sekolah', category: 'Sekolah', level: 'N4',
    titleId: 'Minta Izin Tidak Masuk ke Guru', titleJp: '先生に欠席の連絡',
    subtitleId: 'Menghubungi Sensei dengan sopan saat sedang sakit', durationLabel: '01:15',
    characters: [C_F1, { ...C_STAFF_F, name: 'Sensei', roleId: 'Guru' }],
    lines: [
      { speakerIndex: 0, jp: '先生、すみません。今日体調が悪くて休みたいです。', furigana: 'せんせい、すみません。きょう たいちょうが わるくて やすみたいです。', romaji: 'Sensei, sumimasen. Kyou taichou ga warukute yasumitai desu.', id: 'Sensei, maaf. Hari ini badan saya kurang sehat jadi izin tidak masuk.', emotion: 'polite', keyVocab: [{ word: '体調が悪い', reading: 'たいちょうがわるい', meaning: 'Kondisi badan kurang sehat' }] },
      { speakerIndex: 1, jp: 'あら、大丈夫ですか。無理をしないでゆっくり休んでくださいね。', furigana: 'あら、だいじょうぶですか。むりを しないで ゆっくり やすんでくださいね。', romaji: 'Ara, daijoubu desu ka. Muri wo shinaide yukkuri yasunde kudasai ne.', id: 'Wah, tidak apa-apa? Jangan dipaksakan, istirahat yang cukup ya.', emotion: 'happy', keyVocab: [{ word: '無理をしないで', reading: 'むりをしないで', meaning: 'Jangan memaksakan diri' }] },
      {
        speakerIndex: 0, jp: 'ありがとうございます。今日の宿題は後で提出してもいいですか。', furigana: 'ありがとうございます。きょうの しゅくだいは あとで ていしゅつしても いいですか。', romaji: 'Arigatou gozaimasu. Kyou no shukudai wa ato de teishutsu shite mo ii desu ka.', id: 'Terima kasih. Apakah PR hari ini boleh dikumpulkan menyusul?', emotion: 'polite', keyVocab: [{ word: '提出', reading: 'ていしゅつ', meaning: 'Mengumpulkan tugas' }],
        roleplayChoices: [
          { jp: 'ご連絡ありがとうございます。お大事に！', reading: 'ごれんらくありがとうございます。おだいじに！', romaji: 'Gorenraku arigatou gozaimasu. Odaiji ni!', id: 'Terima kasih sudah mengabari. Lekas sembuh!', isBest: true, feedbackId: 'Inilah mengapa Sensei Indah senang kalau kamu kirim izin!' },
          { jp: 'もう！どうして休んだの！', reading: 'もう！どうしてやすんだの！', romaji: 'Mou! Doushite yasunda no!', id: 'Kenapa bolos!', isBest: false, feedbackId: 'Itu kalau tidak ada kabar 5 hari!' },
        ],
      },
      { speakerIndex: 1, jp: 'もちろんです。明日元気になったらまた頑張りましょう！', furigana: 'もちろんです。あした げんきに なったら また がんばりましょう！', romaji: 'Mochiron desu. Ashita genki ni nattara mata ganbarimashou!', id: 'Tentu saja. Besok kalau sudah sehat kita semangat lagi!', emotion: 'happy', keyVocab: [{ word: '元気になったら', reading: 'げんきになったら', meaning: 'Kalau sudah sehat' }] },
    ],
  },
  // 42
  {
    id: 'ep-presentasi', sceneType: 'sekolah', category: 'Sekolah', level: 'N3',
    titleId: 'Diskusi & Presentasi Kampus', titleJp: 'グループ発表と意見交換',
    subtitleId: 'Menyampaikan pendapat & menjawab pertanyaan dalam seminar', durationLabel: '01:25',
    characters: [C_M2, C_F2],
    lines: [
      { speakerIndex: 0, jp: 'では、私たちのグループの発表を始めます。', furigana: 'では、わたしたちの ぐるーぷの はっぴょうを はじめます。', romaji: 'Dewa, watashitachi no guruupu no happyou wo hajimemasu.', id: 'Baiklah, kami mulai presentasi kelompok kami.', emotion: 'polite', keyVocab: [{ word: '発表', reading: 'はっぴょう', meaning: 'Presentasi' }] },
      { speakerIndex: 1, jp: '日本の観光について、とても分かりやすいデータですね。', furigana: 'にほんの かんこうに ついて、とても わかりやすい でーたですね。', romaji: 'Nihon no kankou ni tsuite, totemo wakariyasui deeta desu ne.', id: 'Mengenai pariwisata Jepang, datanya sangat mudah dipahami.', emotion: 'happy', keyVocab: [{ word: '〜について', reading: 'ni tsuite', meaning: 'Mengenai / tentang' }] },
      {
        speakerIndex: 0, jp: 'ご質問やご意見があれば、ぜひお願いします。', furigana: 'ごしつもんや ごいけんが あれば、ぜひ おねがいします。', romaji: 'Goshitsumon ya goiken ga areba, zehi onegai shimasu.', id: 'Jika ada pertanyaan atau pendapat, silakan disampaikan.', emotion: 'polite', keyVocab: [{ word: '意見', reading: 'いけん', meaning: 'Pendapat' }],
        roleplayChoices: [
          { jp: '一点だけ質問してもよろしいですか。', reading: 'いってんだけ しつもんしても よろしいですか。', romaji: 'Itten dake shitsumon shite mo yoroshii desu ka.', id: 'Boleh saya bertanya satu hal saja?', isBest: true, feedbackId: 'Frasa emas untuk diskusi kampus/rapat di Jepang!' },
          { jp: 'これ温めてください。', reading: 'これ あたためてください。', romaji: 'Kore atatamete kudasai.', id: 'Tolong hangatkan ini.', isBest: false, feedbackId: 'Bukan untuk presentasi!' },
        ],
      },
      { speakerIndex: 1, jp: '素晴らしい提案でした。お疲れ様でした！', furigana: 'すばらしい ていあんでした。おつかれさまでした！', romaji: 'Subarashii teian deshita. Otsukaresama deshita!', id: 'Usulan yang luar biasa. Kerja bagus!', emotion: 'grateful', keyVocab: [{ word: '提案', reading: 'ていあん', meaning: 'Usulan' }] },
    ],
  },
  // 43
  {
    id: 'ep-klinik', sceneType: 'rumah-sakit', category: 'Darurat', level: 'N4',
    titleId: 'Di Klinik — Jelaskan Gejala', titleJp: '病院で診察',
    subtitleId: 'Menjelaskan demam, sakit perut & menunjukkan kartu asuransi', durationLabel: '01:20',
    characters: [{ ...C_STAFF_M, name: 'Dokter', roleId: 'Isha' }, C_M1],
    lines: [
      { speakerIndex: 0, jp: '今日はどうされましたか。', furigana: 'きょうは どうされましたか。', romaji: 'Kyou wa dou saremashita ka.', id: 'Hari ini ada keluhan apa?', emotion: 'curious', keyVocab: [{ word: 'どうされましたか', reading: 'dou saremashita ka', meaning: 'Apa keluhannya?' }] },
      {
        speakerIndex: 1, jp: '昨夜からお腹が痛くて、熱が38度あります。', furigana: 'さくやから おなかが いたくて、ねつが さんじゅうはちど あります。', romaji: 'Sakuya kara onaka ga itakute, netsu ga sanjuuhachido arimasu.', id: 'Sejak semalam perut sakit dan demam 38 derajat.', emotion: 'neutral', keyVocab: [{ word: 'お腹が痛い', reading: 'おなかがいたい', meaning: 'Sakit perut' }],
        roleplayChoices: [
          { jp: '保険証を持っています。', reading: 'ほけんしょうを もっています。', romaji: 'Hokenshou wo motte imasu.', id: 'Saya membawa kartu asuransi.', isBest: true, feedbackId: 'Wajib dibawa ke klinik Jepang agar biaya jauh lebih murah!' },
          { jp: 'お花見しましょう。', reading: 'おはなみしましょう。', romaji: 'Ohanami shimashou.', id: 'Ayo piknik sakura.', isBest: false, feedbackId: 'Lagi sakit, istirahat dulu!' },
        ],
      },
      { speakerIndex: 0, jp: 'なるほど。お薬を出しますので、水分をたくさん取ってください。', furigana: 'なるほど。おくすりを だしますので、すいぶんを たくさん とってください。', romaji: 'Naruhodo. Okusuri wo dashimasu node, suibun wo takusan totte kudasai.', id: 'Baik, saya resepkan obat. Tolong banyak minum air putih ya.', emotion: 'polite', keyVocab: [{ word: '水分', reading: 'すいぶん', meaning: 'Cairan / air' }] },
      { speakerIndex: 1, jp: '分かりました。ありがとうございます。', furigana: 'わかりました。ありがとうございます。', romaji: 'Wakarimashita. Arigatou gozaimasu.', id: 'Baik dokter. Terima kasih banyak.', emotion: 'grateful', keyVocab: [{ word: '分かりました', reading: 'わかりました', meaning: 'Saya mengerti' }] },
    ],
  },
  // 44
  {
    id: 'ep-koban', sceneType: 'jalan', category: 'Darurat', level: 'N3',
    titleId: 'Lapor Kehilangan di Koban', titleJp: '交番で落とし物届',
    subtitleId: 'Melaporkan dompet/HP hilang di pos polisi Jepang', durationLabel: '01:25',
    characters: [C_F2, { ...C_STAFF_M, name: 'Polisi', roleId: 'Keisatsukan' }],
    lines: [
      { speakerIndex: 0, jp: 'すみません、黒い財布を落としてしまいました。', furigana: 'すみません、くろい さいふを おとして しまいました。', romaji: 'Sumimasen, kuroi saifu wo otoshite shimaimashita.', id: 'Permisi, saya tidak sengaja menjatuhkan dompet hitam.', emotion: 'curious', keyVocab: [{ word: '財布', reading: 'さいふ', meaning: 'Dompet' }, { word: '落としてしまった', reading: 'おとしてしまった', meaning: 'Terjatuh/hilang (menyesal)' }] },
      { speakerIndex: 1, jp: '落ち着いてくださいね。どこでなくしましたか。', furigana: 'おちついてくださいね。どこで なくしましたか。', romaji: 'Ochitsuite kudasai ne. Doko de nakushimashita ka.', id: 'Tenang saja ya. Hilangnya di sekitar mana?', emotion: 'polite', keyVocab: [{ word: '落ち着いて', reading: 'おちついて', meaning: 'Tenanglah' }] },
      {
        speakerIndex: 0, jp: 'さっき新宿駅の近くを歩いていた時だと思います。', furigana: 'さっき しんじゅくえきの ちかくを あるいていた ときだと おもいます。', romaji: 'Sakki Shinjuku eki no chikaku wo aruite ita toki da to omoimasu.', id: 'Sepertinya tadi saat berjalan dekat Stasiun Shinjuku.', emotion: 'curious', keyVocab: [{ word: 'さっき', reading: 'sakki', meaning: 'Baru saja tadi' }],
        roleplayChoices: [
          { jp: '届いたら連絡をもらえますか。', reading: 'とどいたら れんらくを もらえますか。', romaji: 'Todoitara renraku wo moraemasu ka.', id: 'Kalau ditemukan, boleh kabari saya?', isBest: true, feedbackId: 'Di Jepang barang hilang sering banget kembali lewat Koban!' },
          { jp: '二階にあります。', reading: 'にかいに あります。', romaji: 'Nikai ni arimasu.', id: 'Ada di lantai 2.', isBest: false, feedbackId: 'Tidak sesuai konteks laporan kehilangan.' },
        ],
      },
      { speakerIndex: 1, jp: 'はい、連絡先を記入してください。見つかればすぐお電話します。', furigana: 'はい、れんらくさきを きにゅうしてください。みつかれば すぐ おでんわします。', romaji: 'Hai, renrakusaki wo kinyuu shite kudasai. Mitsukareba sugu odenwa shimasu.', id: 'Baik, tulis nomor kontak Anda. Begitu ketemu kami langsung hubungi.', emotion: 'happy', keyVocab: [{ word: '連絡先', reading: 'れんらくさき', meaning: 'Nomor kontak' }] },
    ],
  },
  // 45
  {
    id: 'ep-gempa', sceneType: 'rumah', category: 'Darurat', level: 'N3',
    titleId: 'Peringatan Gempa & Evakuasi', titleJp: '地震と避難の会話',
    subtitleId: 'Frasa keselamatan penting saat gempa bumi di Jepang', durationLabel: '01:15',
    characters: [C_M2, C_F1],
    lines: [
      { speakerIndex: 0, jp: 'あっ、地震だ！頭を守って、机の下に入って！', furigana: 'あっ、じしんだ！あたまを まもって、つくえの したに はいって！', romaji: 'A, jishin da! Atama wo mamotte, tsukue no shita ni haitte!', id: 'Eh, gempa! Lindungi kepala, masuk ke bawah meja!', emotion: 'excited', keyVocab: [{ word: '地震', reading: 'じしん', meaning: 'Gempa bumi' }, { word: '守って', reading: 'まもって', meaning: 'Lindungi' }] },
      { speakerIndex: 1, jp: 'はい！揺れが収まるまで待ちましょう。', furigana: 'はい！ゆれが おさまるまで まちましょう。', romaji: 'Hai! Yure ga osamaru made machimashou.', id: 'Iya! Ayo tunggu sampai guncangannya mereda.', emotion: 'polite', keyVocab: [{ word: '揺れ', reading: 'ゆれ', meaning: 'Guncangan' }] },
      {
        speakerIndex: 0, jp: '避難所は近くの小学校だよね。非常袋を持って行こう。', furigana: 'ひなんじょは ちかくの しょうがっこうだよね。ひじょうぶくろを もって いこう。', romaji: 'Hinanjo wa chikaku no shougakkou da yo ne. Hijoubukuro wo motte ikou.', id: 'Tempat evakuasinya di SD terdekat kan. Ayo bawa tas darurat.', emotion: 'polite', keyVocab: [{ word: '避難所', reading: 'ひなんじょ', meaning: 'Tempat evakuasi' }],
        roleplayChoices: [
          { jp: 'エレベーターは使わないで階段で降りよう！', reading: 'えれべーたーは つかわないで かいだんで おりよう！', romaji: 'Erebeetaa wa tsukawanaide kaidan de oriyou!', id: 'Jangan pakai lift, turun lewat tangga!', isBest: true, feedbackId: 'Wajib diingat saat gempa di Jepang!' },
          { jp: '写真を撮ってください。', reading: 'しゃしんを とってください。', romaji: 'Shashin wo totte kudasai.', id: 'Tolong fotoin.', isBest: false, feedbackId: 'Utamakan keselamatan!' },
        ],
      },
      { speakerIndex: 1, jp: '無事で本当によかった。家族にも連絡しよう。', furigana: 'ぶじで ほんとうに よかった。かぞくにも れんらくしよう。', romaji: 'Buji de hontou ni yokatta. Kazoku ni mo renraku shiyou.', id: 'Syukurlah kita selamat. Ayo kabari keluarga juga.', emotion: 'grateful', keyVocab: [{ word: '無事', reading: 'ぶじ', meaning: 'Selamat / baik-baik saja' }] },
    ],
  },
  // 46
  {
    id: 'ep-tersesat', sceneType: 'stasiun', category: 'Darurat', level: 'N4',
    titleId: 'Tersesat & HP Lowbat', titleJp: '道に迷った・充電',
    subtitleId: 'Meminta bantuan saat baterai habis & tersesat arah pulang', durationLabel: '01:10',
    characters: [C_M1, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'すみません、道に迷ってしまいました。充電が切れてしまって…', furigana: 'すみません、みちに まよって しまいました。じゅうでんが きれてしまって…', romaji: 'Sumimasen, michi ni mayotte shimaimashita. Juuden ga kirete shimatte...', id: 'Permisi, saya tersesat. Baterai HP saya juga habis...', emotion: 'curious', keyVocab: [{ word: '道に迷う', reading: 'みちにまよう', meaning: 'Tersesat' }, { word: '充電が切れる', reading: 'じゅうでんがきれる', meaning: 'Baterai habis' }] },
      { speakerIndex: 1, jp: '大変ですね！どちらへ戻られますか。', furigana: 'たいへんですね！どちらへ もどられますか。', romaji: 'Taihen desu ne! Dochira e modoraremasu ka.', id: 'Pasti repot ya! Anda mau kembali ke mana?', emotion: 'polite', keyVocab: [{ word: '戻られますか', reading: 'もどられますか', meaning: 'Mau kembali ke (sopan)' }] },
      {
        speakerIndex: 0, jp: '上野駅に戻りたいのですが。充電器を借りられますか。', furigana: 'うえのえきに もどりたいのですが。じゅうでんきを かりられますか。', romaji: 'Ueno eki ni modoritai no desu ga. Juudenki wo kariraremasu ka.', id: 'Saya ingin kembali ke Stasiun Ueno. Bisakah pinjam charger?', emotion: 'curious', keyVocab: [{ word: '充電器', reading: 'じゅうでんき', meaning: 'Charger' }],
        roleplayChoices: [
          { jp: '地図で教えていただけますか。', reading: 'ちずで おしえて いただけますか。', romaji: 'Chizu de oshiete itadakemasu ka.', id: 'Boleh tunjukkan di peta?', isBest: true, feedbackId: 'Sangat jelas dan sopan!' },
          { jp: 'いただきます。', reading: 'いただきます。', romaji: 'Itadakimasu.', id: 'Selamat makan.', isBest: false, feedbackId: 'Bukan untuk minta arah!' },
        ],
      },
      { speakerIndex: 1, jp: '改札の横にレンタル充電器がありますよ。案内しますね！', furigana: 'かいさつの よこに れんたる じゅうでんきが ありますよ。あんないしますね！', romaji: 'Kaisatsu no yoko ni rentaru juudenki ga arimasu yo. Annai shimasu ne!', id: 'Di samping gerbang tiket ada sewa powerbank. Saya antar ya!', emotion: 'happy', keyVocab: [{ word: '案内します', reading: 'あんないします', meaning: 'Saya antar/tunjukkan' }] },
    ],
  },
  // 47
  {
    id: 'ep-wawancara-baito', sceneType: 'kafe', category: 'Bisnis', level: 'N3',
    titleId: 'Wawancara Kerja Paruh Waktu', titleJp: 'アルバイトの面接',
    subtitleId: 'Menjawab pengalaman, jadwal shift & semangat kerja', durationLabel: '01:25',
    characters: [{ ...C_STAFF_M, name: 'Manajer', roleId: 'Tenchou' }, C_F1],
    lines: [
      { speakerIndex: 0, jp: '本日は面接にお越しいただきありがとうございます。', furigana: 'ほんじつは めんせつに おこしいただき ありがとうございます。', romaji: 'Honjitsu wa mensetsu ni okoshi itadaki arigatou gozaimasu.', id: 'Terima kasih sudah hadir pada wawancara hari ini.', emotion: 'polite', keyVocab: [{ word: '面接', reading: 'めんせつ', meaning: 'Wawancara' }] },
      { speakerIndex: 1, jp: 'リナと申します。週に三日、夕方から働きたいです！', furigana: 'りなと もうします。しゅうに みっか、ゆうがたから はたらきたいです！', romaji: 'Rina to moushimasu. Shuu ni mikka, yuugata kara hatarakitai desu!', id: 'Saya Rina. Saya ingin bekerja 3 kali seminggu mulai sore!', emotion: 'happy', keyVocab: [{ word: '週に三日', reading: 'しゅうにみっか', meaning: '3 hari seminggu' }] },
      {
        speakerIndex: 0, jp: '接客の経験はありますか。', furigana: 'せっきゃくの けいけんは ありますか。', romaji: 'Sekkyaku no keiken wa arimasu ka.', id: 'Apakah punya pengalaman melayani pelanggan?', emotion: 'curious', keyVocab: [{ word: '接客', reading: 'せっきゃく', meaning: 'Layanan pelanggan' }],
        roleplayChoices: [
          { jp: 'はい、カフェで一年働いた経験があります。', reading: 'はい、かふぇで いちねん はたらいた けいけんが あります。', romaji: 'Hai, kafe de ichinen hataraita keiken ga arimasu.', id: 'Ya, pernah bekerja setahun di kafe.', isBest: true, feedbackId: 'Bentuk 〜た経験があります tepat sekali untuk CV/interview!' },
          { jp: '大吉が出ました！', reading: 'だいきちが でました！', romaji: 'Daikichi ga demashita!', id: 'Dapat ramalan Daikichi!', isBest: false, feedbackId: 'Jangan dipakai saat interview ya!' },
        ],
      },
      { speakerIndex: 1, jp: '一生懸命頑張りますので、よろしくお願いいたします！', furigana: 'いっしょうけんめい がんばりますので、よろしくおねがいいたします！', romaji: 'Isshoukenmei ganbarimasu node, yoroshiku onegai itashimasu!', id: 'Saya akan berusaha sekuat tenaga, mohon bimbingannya!', emotion: 'excited', keyVocab: [{ word: '一生懸命', reading: 'いっしょうけんめい', meaning: 'Sungguh-sungguh' }] },
    ],
  },
  // 48
  {
    id: 'ep-kartu-nama', sceneType: 'kantor', category: 'Bisnis', level: 'N2',
    titleId: 'Bertukar Kartu Nama (名刺交換)', titleJp: 'ビジネスの名刺交換',
    subtitleId: 'Etika kantor Jepang: dua tangan, posisi & Keigo resmi', durationLabel: '01:25',
    characters: [C_M2, C_STAFF_F],
    lines: [
      { speakerIndex: 0, jp: 'はじめまして。さくら株式会社のケンジと申します。頂戴いたします。', furigana: 'はじめまして。さくら かぶしきがいしゃの けんじと もうします。ちょうだいいたします。', romaji: 'Hajimemashite. Sakura kabushikigaisha no Kenji to moushimasu. Choudai itashimasu.', id: 'Perkenalkan, saya Kenji dari Sakura Corp. Saya terima kartu nama Anda.', emotion: 'polite', keyVocab: [{ word: '名刺', reading: 'めいし', meaning: 'Kartu nama' }, { word: '頂戴いたします', reading: 'ちょうだいいたします', meaning: 'Saya terima (Keigo)' }] },
      {
        speakerIndex: 1, jp: 'こちらこそ、よろしくお願いいたします。', furigana: 'こちらこそ、よろしくおねがいいたします。', romaji: 'Kochira koso, yoroshiku onegai itashimasu.', id: 'Sama-sama, mohon kerja samanya.', emotion: 'polite', keyVocab: [{ word: 'お願いいたします', reading: 'おねがいいたします', meaning: 'Mohon kerja samanya (Keigo)' }],
        roleplayChoices: [
          { jp: '両手で丁寧に差し出します。', reading: 'りょうてで ていねいに さしだします。', romaji: 'Ryoute de teinei ni sashidashimasu.', id: 'Serahkan dengan dua tangan secara sopan.', isBest: true, feedbackId: 'Etika bisnis wajib Jepang: selalu pakai dua tangan!' },
          { jp: 'ポケットにすぐしまいます。', reading: 'ぽけっとに すぐ しまいます。', romaji: 'Poketto ni sugu shimaimasu.', id: 'Langsung masukkan ke saku.', isBest: false, feedbackId: 'Jangan! Letakkan rapi di atas meja selama rapat.' },
        ],
      },
      { speakerIndex: 0, jp: '本日はお時間をいただき、誠にありがとうございます。', furigana: 'ほんじつは おじかんを いただき、まことに ありがとうございます。', romaji: 'Honjitsu wa ojikan wo itadaki, makoto ni arigatou gozaimasu.', id: 'Terima kasih banyak atas waktu Anda hari ini.', emotion: 'grateful', keyVocab: [{ word: '誠に', reading: 'まことに', meaning: 'Sungguh-sungguh (formal)' }] },
      { speakerIndex: 1, jp: 'では、会議室へご案内いたします。どうぞこちらへ。', furigana: 'では、かいぎしつへ ごあんないいたします。どうぞ こちらへ。', romaji: 'Dewa, kaigishitsu e goannai itashimasu. Douzo kochira e.', id: 'Baik, saya antar ke ruang rapat. Silakan ke sini.', emotion: 'polite', keyVocab: [{ word: '会議室', reading: 'かいぎしつ', meaning: 'Ruang rapat' }] },
    ],
  },
  // 49
  {
    id: 'ep-rapat-bisnis', sceneType: 'kantor', category: 'Bisnis', level: 'N2',
    titleId: 'Rapat Proyek & Usulan Bisnis', titleJp: '会議での提案・改善',
    subtitleId: 'Menyampaikan evaluasi situasi & solusi kaizen dalam tim', durationLabel: '01:25',
    characters: [C_STAFF_F, C_M2],
    lines: [
      { speakerIndex: 0, jp: '現在の状況を確認し、改善案を議論したいと思います。', furigana: 'げんざいの じょうきょうを かくにんし、かいぜんあんを ぎろんしたいと おもいます。', romaji: 'Genzai no joukyou wo kakunin shi, kaizenan wo giron shitai to omoimasu.', id: 'Mari kita cek situasi terkini dan bahas usulan perbaikan.', emotion: 'polite', keyVocab: [{ word: '状況', reading: 'じょうきょう', meaning: 'Situasi' }, { word: '改善案', reading: 'かいぜんあん', meaning: 'Rencana perbaikan' }] },
      { speakerIndex: 1, jp: 'ユーザーの評価を踏まえ、アプリの操作性を改善すべきです。', furigana: 'ゆーざーの ひょうかを ふまえ、あぷりの そうさせいを かいぜんすべきです。', romaji: 'Yuuzaa no hyouka wo fumae, apuri no sousasei wo kaizen subeki desu.', id: 'Berdasarkan evaluasi pengguna, kita perlu meningkatkan kemudahan aplikasi.', emotion: 'polite', keyVocab: [{ word: '評価', reading: 'ひょうか', meaning: 'Evaluasi' }, { word: '〜すべき', reading: 'subeki', meaning: 'Sebaiknya / seharusnya' }] },
      {
        speakerIndex: 0, jp: '良い提案ですね。提出期限は来週の水曜日でいかがですか。', furigana: 'よい ていあんですね。ていしゅつきげんは らいしゅうの すいようびで いかがですか。', romaji: 'Yoi teian desu ne. Teishutsu kigen wa raishuu no suiyoubi de ikaga desu ka.', id: 'Usulan bagus. Bagaimana jika tenggatnya Rabu depan?', emotion: 'curious', keyVocab: [{ word: '提出期限', reading: 'ていしゅつきげん', meaning: 'Tenggat penyerahan' }],
        roleplayChoices: [
          { jp: '承知いたしました。必ず間に合わせます。', reading: 'しょうちいたしました。かならず まにあわせます。', romaji: 'Shouchi itashimashita. Kanarazu maniawasemasu.', id: 'Baik, saya mengerti. Pasti tepat waktu.', isBest: true, feedbackId: 'Keigo kantor level tinggi: 承知いたしました!' },
          { jp: 'ラーメン大盛りください。', reading: 'らーめん おおもりください。', romaji: 'Raamen oomori kudasai.', id: 'Minta ramen porsi besar.', isBest: false, feedbackId: 'Nanti ya pas jam makan siang!' },
        ],
      },
      { speakerIndex: 1, jp: '引き続き、チームで連携して進めていきましょう。', furigana: 'ひきつづき、ちーむで れんけいして すすめて いきましょう。', romaji: 'Hikitsuzuki, chiimu de renkei shite susumete ikimashou.', id: 'Mari terus berkolaborasi erat sebagai satu tim.', emotion: 'happy', keyVocab: [{ word: '連携', reading: 'れんけい', meaning: 'Kolaborasi / sinergi' }] },
    ],
  },
  // 50
  {
    id: 'ep-negosiasi-n1', sceneType: 'kantor', category: 'Bisnis', level: 'N1',
    titleId: 'Negosiasi & Pidato Formal N1', titleJp: '提携交渉と正式な挨拶',
    subtitleId: 'Tata bahasa formal N1: 〜に際して, 〜ざるを得ない, 〜をもって', durationLabel: '01:30',
    characters: [C_STAFF_M, C_F1],
    lines: [
      { speakerIndex: 0, jp: '新規提携に際して、双方の課題を徹底的に把握する必要があります。', furigana: 'しんき ていけいに さいして、そうほうの かだいを てっていてきに はあくする ひつようが あります。', romaji: 'Shinki teikei ni saishite, souhou no kadai wo tetteiteki ni haaku suru hitsuyou ga arimasu.', id: 'Menjelang kemitraan baru, kita perlu memahami tantangan kedua pihak secara menyeluruh.', emotion: 'polite', keyVocab: [{ word: '徹底的', reading: 'てっていてき', meaning: 'Menyeluruh' }, { word: '把握', reading: 'はあく', meaning: 'Memahami sepenuhnya' }] },
      { speakerIndex: 1, jp: 'おっしゃる通りです。品質には一切妥協せざるを得ない側面もございます。', furigana: 'おっしゃる とおりです。ひんしつには いっさい だきょうせざるを えない そくめんも ございます。', romaji: 'Ossharu toori desu. Hinshitsu ni wa issai dakyou sezaru wo enai sokumen mo gozaimasu.', id: 'Tepat sekali. Di sisi kualitas, ada hal yang mau tidak mau tidak dapat dikompromikan.', emotion: 'polite', keyVocab: [{ word: '妥協', reading: 'だきょう', meaning: 'Kompromi' }] },
      {
        speakerIndex: 0, jp: 'ご見解を伺い、大変参考になりました。心より感謝申し上げます。', furigana: 'ごけんかいを うかがい、たいへん さんこうに なりました。こころより かんしゃ もうしあげます。', romaji: 'Gokenkai wo ukagai, taihen sankou ni narimashita. Kokoro yori kansha moushiagemasu.', id: 'Mendengar pandangan Anda sangat bermanfaat. Terima kasih dari lubuk hati.', emotion: 'grateful', keyVocab: [{ word: '見解', reading: 'けんかい', meaning: 'Pandangan resmi' }],
        roleplayChoices: [
          { jp: '以上をもって本日の協議を終了いたします。', reading: 'いじょうをもって ほんじつの きょうぎを しゅうりょういたします。', romaji: 'Ijou wo motte honjitsu no kyougi wo shuuryou itashimasu.', id: 'Dengan ini rapat hari ini resmi ditutup.', isBest: true, feedbackId: '完璧 (Kanpeki)! Kalimat penutup N1 super elegan!' },
          { jp: 'またね〜！バイバイ！', reading: 'またね〜！ばいばい！', romaji: 'Mata ne! Baibai!', id: 'Dadah sampai jumpa!', isBest: false, feedbackId: 'Terlalu santai untuk rapat formal N1!' },
        ],
      },
      { speakerIndex: 1, jp: '今後とも国際交流を促進してまいりましょう。', furigana: 'こんごとも こくさいこうりゅうを そくしんして まいりましょう。', romaji: 'Kongotomo kokusai kouryuu wo sokushin shite mairimashou.', id: 'Mari terus mendorong pertukaran internasional ke depannya.', emotion: 'happy', keyVocab: [{ word: '促進', reading: 'そくしん', meaning: 'Mendorong percepatan' }] },
    ],
  },
];
