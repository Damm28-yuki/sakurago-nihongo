import { VocabItem } from '../types/learning';

export const VOCAB_LIST: VocabItem[] = [
  // N5 — Salam & Perkenalan
  { id: 'v1', level: 'N5', category: 'Salam', jp: 'おはようございます', reading: 'おはようございます', romaji: 'ohayou gozaimasu', meaningId: 'Selamat pagi (sopan)', exampleJp: '先生、おはようございます。', exampleId: 'Selamat pagi, Guru.' },
  { id: 'v2', level: 'N5', category: 'Salam', jp: 'こんにちは', reading: 'こんにちは', romaji: 'konnichiwa', meaningId: 'Halo / Selamat siang', exampleJp: 'こんにちは、元気ですか。', exampleId: 'Halo, apa kabar?' },
  { id: 'v3', level: 'N5', category: 'Salam', jp: 'こんばんは', reading: 'こんばんは', romaji: 'konbanwa', meaningId: 'Selamat malam', exampleJp: 'こんばんは、寒いですね。', exampleId: 'Selamat malam, dingin ya.' },
  { id: 'v4', level: 'N5', category: 'Salam', jp: 'ありがとうございます', reading: 'ありがとうございます', romaji: 'arigatou gozaimasu', meaningId: 'Terima kasih banyak', exampleJp: '教えてくれてありがとうございます。', exampleId: 'Terima kasih sudah mengajariku.' },
  { id: 'v5', level: 'N5', category: 'Salam', jp: 'すみません', reading: 'すみません', romaji: 'sumimasen', meaningId: 'Permisi / Maaf', exampleJp: 'すみません、駅はどこですか。', exampleId: 'Permisi, stasiun di mana ya?' },
  { id: 'v6', level: 'N5', category: 'Salam', jp: 'いただきます', reading: 'いただきます', romaji: 'itadakimasu', meaningId: 'Selamat makan (sebelum makan)', exampleJp: 'ラーメン、いただきます！', exampleId: 'Selamat makan ramen!' },
  { id: 'v7', level: 'N5', category: 'Salam', jp: 'ごちそうさまでした', reading: 'ごちそうさまでした', romaji: 'gochisousama deshita', meaningId: 'Terima kasih atas hidangannya', exampleJp: 'おいしかったです。ごちそうさまでした。', exampleId: 'Enak sekali. Terima kasih atas makanannya.' },
  { id: 'v8', level: 'N5', category: 'Salam', jp: 'いってきます', reading: 'いってきます', romaji: 'ittekimasu', meaningId: 'Saya berangkat dulu', exampleJp: 'お母さん、いってきます！', exampleId: 'Ibu, saya berangkat dulu!' },
  { id: 'v9', level: 'N5', category: 'Salam', jp: 'ただいま', reading: 'ただいま', romaji: 'tadaima', meaningId: 'Saya pulang', exampleJp: 'ただいま！お腹すいた。', exampleId: 'Saya pulang! Lapar banget.' },
  { id: 'v10', level: 'N5', category: 'Salam', jp: 'おねがいします', reading: 'おねがいします', romaji: 'onegai shimasu', meaningId: 'Tolong / Mohon bantuannya', exampleJp: 'これをお願いします。', exampleId: 'Tolong yang ini.' },

  // N5 — Makanan & Konbini
  { id: 'v11', level: 'N5', category: 'Makanan', jp: 'おにぎり', reading: 'おにぎり', romaji: 'onigiri', meaningId: 'Nasi kepal segitiga', exampleJp: 'さけのおにぎりをください。', exampleId: 'Tolong nasi kepal salmon.' },
  { id: 'v12', level: 'N5', category: 'Makanan', jp: 'お弁当', reading: 'おべんとう', romaji: 'obentou', meaningId: 'Nasi kotak / bekal', exampleJp: 'お弁当を温めてください。', exampleId: 'Tolong hangatkan bento-nya.' },
  { id: 'v13', level: 'N5', category: 'Makanan', jp: '水', reading: 'みず', romaji: 'mizu', meaningId: 'Air putih', exampleJp: '水を二本買いました。', exampleId: 'Saya membeli dua botol air.' },
  { id: 'v14', level: 'N5', category: 'Makanan', jp: 'お茶', reading: 'おちゃ', romaji: 'ocha', meaningId: 'Teh hijau', exampleJp: '冷たいお茶を飲みます。', exampleId: 'Saya minum teh dingin.' },
  { id: 'v15', level: 'N5', category: 'Makanan', jp: 'ご飯', reading: 'ごはん', romaji: 'gohan', meaningId: 'Nasi / makanan', exampleJp: '朝ご飯を食べましたか。', exampleId: 'Apakah sudah sarapan?' },
  { id: 'v16', level: 'N5', category: 'Makanan', jp: 'パン', reading: 'ぱん', romaji: 'pan', meaningId: 'Roti', exampleJp: '毎日パンを食べます。', exampleId: 'Setiap hari makan roti.' },
  { id: 'v17', level: 'N5', category: 'Makanan', jp: 'レシート', reading: 'れしーと', romaji: 'reshiito', meaningId: 'Struk belanja', exampleJp: 'レシートはいりません。', exampleId: 'Tidak perlu struk.' },
  { id: 'v18', level: 'N5', category: 'Makanan', jp: '袋', reading: 'ふくろ', romaji: 'fukuro', meaningId: 'Kantong belanja', exampleJp: '袋をお願いします。', exampleId: 'Tolong pakai kantong.' },

  // N5 — Sekolah & Rumah
  { id: 'v19', level: 'N5', category: 'Sekolah', jp: '学校', reading: 'がっこう', romaji: 'gakkou', meaningId: 'Sekolah', exampleJp: '歩いて学校へ行きます。', exampleId: 'Pergi ke sekolah jalan kaki.' },
  { id: 'v20', level: 'N5', category: 'Sekolah', jp: '先生', reading: 'せんせい', romaji: 'sensei', meaningId: 'Guru / Dokter', exampleJp: '田中先生はとても親切です。', exampleId: 'Guru Tanaka sangat ramah.' },
  { id: 'v21', level: 'N5', category: 'Sekolah', jp: '学生', reading: 'がくせい', romaji: 'gakusei', meaningId: 'Pelajar / Mahasiswa', exampleJp: '私はインドネシアの学生です。', exampleId: 'Saya mahasiswa dari Indonesia.' },
  { id: 'v22', level: 'N5', category: 'Sekolah', jp: '本', reading: 'ほん', romaji: 'hon', meaningId: 'Buku', exampleJp: '日本語の本を読みます。', exampleId: 'Saya membaca buku bahasa Jepang.' },
  { id: 'v23', level: 'N5', category: 'Sekolah', jp: '友達', reading: 'ともだち', romaji: 'tomodachi', meaningId: 'Teman', exampleJp: '友達と話します。', exampleId: 'Berbicara dengan teman.' },
  { id: 'v24', level: 'N5', category: 'Sekolah', jp: '家', reading: 'いえ', romaji: 'ie', meaningId: 'Rumah', exampleJp: '家は駅の近くです。', exampleId: 'Rumah saya dekat stasiun.' },
  { id: 'v25', level: 'N5', category: 'Sekolah', jp: '部屋', reading: 'へや', romaji: 'heya', meaningId: 'Kamar / ruangan', exampleJp: '部屋は広くてきれいです。', exampleId: 'Kamarnya luas dan bersih.' },

  // N5 — Waktu & Angka
  { id: 'v26', level: 'N5', category: 'Waktu', jp: '今日', reading: 'きょう', romaji: 'kyou', meaningId: 'Hari ini', exampleJp: '今日はいい天気ですね。', exampleId: 'Hari ini cuacanya cerah ya.' },
  { id: 'v27', level: 'N5', category: 'Waktu', jp: '明日', reading: 'あした', romaji: 'ashita', meaningId: 'Besok', exampleJp: '明日また会いましょう。', exampleId: 'Sampai jumpa lagi besok.' },
  { id: 'v28', level: 'N5', category: 'Waktu', jp: '昨日', reading: 'きのう', romaji: 'kinou', meaningId: 'Kemarin', exampleJp: '昨日映画を見ました。', exampleId: 'Kemarin menonton film.' },
  { id: 'v29', level: 'N5', category: 'Waktu', jp: '時間', reading: 'じかん', romaji: 'jikan', meaningId: 'Waktu / durasi', exampleJp: '今、時間がありますか。', exampleId: 'Sekarang ada waktu?' },
  { id: 'v30', level: 'N5', category: 'Waktu', jp: '毎日', reading: 'まいにち', romaji: 'mainichi', meaningId: 'Setiap hari', exampleJp: '毎日日本語を勉強します。', exampleId: 'Belajar bahasa Jepang setiap hari.' },

  // N4 — Transportasi & Pasar
  { id: 'v31', level: 'N4', category: 'Transportasi', jp: '駅', reading: 'えき', romaji: 'eki', meaningId: 'Stasiun kereta', exampleJp: '次の駅で降ります。', exampleId: 'Turun di stasiun berikutnya.' },
  { id: 'v32', level: 'N4', category: 'Transportasi', jp: '電車', reading: 'でんしゃ', romaji: 'densha', meaningId: 'Kereta listrik', exampleJp: '電車がもうすぐ来ます。', exampleId: 'Kereta akan segera tiba.' },
  { id: 'v33', level: 'N4', category: 'Transportasi', jp: '乗り換え', reading: 'のりかえ', romaji: 'norikae', meaningId: 'Transit / ganti kereta', exampleJp: '新宿で乗り換えてください。', exampleId: 'Silakan transit di Shinjuku.' },
  { id: 'v34', level: 'N4', category: 'Transportasi', jp: 'バス停', reading: 'ばすてい', romaji: 'basutei', meaningId: 'Halte bus', exampleJp: 'バス停はあちらです。', exampleId: 'Halte busnya di sebelah sana.' },
  { id: 'v35', level: 'N4', category: 'Transportasi', jp: '切符', reading: 'きっぷ', romaji: 'kippu', meaningId: 'Tiket', exampleJp: '切符を買い忘れました。', exampleId: 'Saya lupa membeli tiket.' },
  { id: 'v36', level: 'N4', category: 'Transportasi', jp: '出口', reading: 'でぐち', romaji: 'deguchi', meaningId: 'Pintu keluar', exampleJp: '東口から出ましょう。', exampleId: 'Ayo keluar dari pintu timur.' },
  { id: 'v37', level: 'N4', category: 'Belanja', jp: '値段', reading: 'ねだん', romaji: 'nedan', meaningId: 'Harga', exampleJp: 'このりんごの値段はいくらですか。', exampleId: 'Berapa harga apel ini?' },
  { id: 'v38', level: 'N4', category: 'Belanja', jp: '安い', reading: 'やすい', romaji: 'yasui', meaningId: 'Murah', exampleJp: 'このスーパーは野菜が安いです。', exampleId: 'Supermarket ini sayurnya murah.' },
  { id: 'v39', level: 'N4', category: 'Belanja', jp: '新鮮', reading: 'しんせん', romaji: 'shinsen', meaningId: 'Segar', exampleJp: '新鮮な魚を買いました。', exampleId: 'Saya membeli ikan segar.' },
  { id: 'v40', level: 'N4', category: 'Belanja', jp: '割引', reading: 'わりびき', romaji: 'waribiki', meaningId: 'Diskon / potongan harga', exampleJp: '夕方は弁当が割引になります。', exampleId: 'Sore hari bento dapat diskon.' },
  { id: 'v41', level: 'N4', category: 'Kehidupan', jp: '予約', reading: 'よやく', romaji: 'yoyaku', meaningId: 'Reservasi / pemesanan', exampleJp: 'テーブルを予約しました。', exampleId: 'Saya sudah memesan meja.' },
  { id: 'v42', level: 'N4', category: 'Kehidupan', jp: '準備', reading: 'じゅんび', romaji: 'junbi', meaningId: 'Persiapan', exampleJp: '旅行の準備をしています。', exampleId: 'Sedang mempersiapkan perjalanan.' },
  { id: 'v43', level: 'N4', category: 'Kehidupan', jp: '習慣', reading: 'しゅうかん', romaji: 'shuukan', meaningId: 'Kebiasaan', exampleJp: '早起きの習慣をつけたい。', exampleId: 'Ingin membiasakan bangun pagi.' },
  { id: 'v44', level: 'N4', category: 'Kehidupan', jp: '道', reading: 'みち', romaji: 'michi', meaningId: 'Jalan', exampleJp: 'この道をまっすぐ行ってください。', exampleId: 'Silakan lurus saja di jalan ini.' },
  { id: 'v45', level: 'N4', category: 'Kehidupan', jp: '案内', reading: 'あんない', romaji: 'annai', meaningId: 'Panduan / mengantar', exampleJp: '京都を案内してもらいました。', exampleId: 'Saya diajak keliling Kyoto.' },

  // N3 — Bandara, Kerja & Sosial
  { id: 'v46', level: 'N3', category: 'Bandara', jp: '空港', reading: 'くうこう', romaji: 'kuukou', meaningId: 'Bandara', exampleJp: '空港まで一時間かかります。', exampleId: 'Butuh satu jam ke bandara.' },
  { id: 'v47', level: 'N3', category: 'Bandara', jp: '搭乗口', reading: 'とうじょうぐち', romaji: 'toujouguchi', meaningId: 'Gate keberangkatan', exampleJp: '搭乗口は12番です。', exampleId: 'Gate keberangkatan nomor 12.' },
  { id: 'v48', level: 'N3', category: 'Bandara', jp: '窓側', reading: 'まどがわ', romaji: 'madogawa', meaningId: 'Sisi jendela', exampleJp: '窓側の席をお願いします。', exampleId: 'Tolong kursi dekat jendela.' },
  { id: 'v49', level: 'N3', category: 'Bandara', jp: '荷物', reading: 'にもつ', romaji: 'nimotsu', meaningId: 'Bagasi / barang bawaan', exampleJp: '荷物を預けてください。', exampleId: 'Silakan titipkan/check-in bagasinya.' },
  { id: 'v50', level: 'N3', category: 'Sosial', jp: '経験', reading: 'けいけん', romaji: 'keiken', meaningId: 'Pengalaman', exampleJp: '日本での生活はいい経験です。', exampleId: 'Tinggal di Jepang adalah pengalaman berharga.' },
  { id: 'v51', level: 'N3', category: 'Sosial', jp: '約束', reading: 'やくそく', romaji: 'yakusoku', meaningId: 'Janji', exampleJp: '友達と約束があります。', exampleId: 'Saya ada janji dengan teman.' },
  { id: 'v52', level: 'N3', category: 'Sosial', jp: '確認', reading: 'かくにん', romaji: 'kakunin', meaningId: 'Konfirmasi / pengecekan', exampleJp: 'パスポートを確認します。', exampleId: 'Saya akan memeriksa paspor Anda.' },
  { id: 'v53', level: 'N3', category: 'Sosial', jp: '説明', reading: 'せつめい', romaji: 'setsumei', meaningId: 'Penjelasan', exampleJp: '丁寧な説明をありがとう。', exampleId: 'Terima kasih atas penjelasan detailnya.' },
  { id: 'v54', level: 'N3', category: 'Sosial', jp: '予定', reading: 'よてい', romaji: 'yotei', meaningId: 'Jadwal / rencana', exampleJp: '週末の予定はどうですか。', exampleId: 'Bagaimana rencana akhir pekan?' },
  { id: 'v55', level: 'N3', category: 'Sosial', jp: '連絡', reading: 'れんらく', romaji: 'renraku', meaningId: 'Menghubungi / kontak', exampleJp: '着いたら連絡してください。', exampleId: 'Kalau sudah sampai tolong hubungi.' },

  // N2 — Bisnis & Masyarakat
  { id: 'v56', level: 'N2', category: 'Bisnis', jp: '影響', reading: 'えいきょう', romaji: 'eikyou', meaningId: 'Pengaruh / dampak', exampleJp: '台風が交通に影響を与えた。', exampleId: 'Topan berdampak pada transportasi.' },
  { id: 'v57', level: 'N2', category: 'Bisnis', jp: '改善', reading: 'かいぜん', romaji: 'kaizen', meaningId: 'Perbaikan berkelanjutan', exampleJp: 'サービスを改善していきます。', exampleId: 'Kami terus meningkatkan layanan.' },
  { id: 'v58', level: 'N2', category: 'Bisnis', jp: '提出', reading: 'ていしゅつ', romaji: 'teishutsu', meaningId: 'Penyerahan / pengumpulan', exampleJp: '書類を明日までに提出する。', exampleId: 'Mengumpulkan dokumen sebelum besok.' },
  { id: 'v59', level: 'N2', category: 'Bisnis', jp: '状況', reading: 'じょうきょう', romaji: 'joukyou', meaningId: 'Situasi / kondisi', exampleJp: '現在の状況を報告します。', exampleId: 'Melaporkan kondisi terkini.' },
  { id: 'v60', level: 'N2', category: 'Bisnis', jp: '評価', reading: 'ひょうか', romaji: 'hyouka', meaningId: 'Evaluasi / penilaian', exampleJp: '高い評価を受けました。', exampleId: 'Mendapat penilaian tinggi.' },
  { id: 'v61', level: 'N2', category: 'Masyarakat', jp: '環境', reading: 'かんきょう', romaji: 'kankyou', meaningId: 'Lingkungan', exampleJp: '環境に優しい商品を選ぶ。', exampleId: 'Memilih produk ramah lingkungan.' },
  { id: 'v62', level: 'N2', category: 'Masyarakat', jp: '責任', reading: 'せきにん', romaji: 'sekinin', meaningId: 'Tanggung jawab', exampleJp: '自分の仕事に責任を持つ。', exampleId: 'Bertanggung jawab atas pekerjaan sendiri.' },
  { id: 'v63', level: 'N2', category: 'Masyarakat', jp: '対象', reading: 'たいしょう', romaji: 'taishou', meaningId: 'Target / sasaran', exampleJp: '学生を対象とした割引。', exampleId: 'Diskon yang ditujukan untuk pelajar.' },

  // N1 — Akademik & Formal
  { id: 'v64', level: 'N1', category: 'Akademik', jp: '把握', reading: 'はあく', romaji: 'haaku', meaningId: 'Memahami sepenuhnya / menguasai', exampleJp: '全体の課題を把握する。', exampleId: 'Memahami keseluruhan permasalahan.' },
  { id: 'v65', level: 'N1', category: 'Akademik', jp: '見解', reading: 'けんかい', romaji: 'kenkai', meaningId: 'Pandangan / opini resmi', exampleJp: '専門家の見解を伺う。', exampleId: 'Meminta pandangan pakar.' },
  { id: 'v66', level: 'N1', category: 'Akademik', jp: '妥協', reading: 'だきょう', romaji: 'dakyou', meaningId: 'Kompromi', exampleJp: '品質には一切妥協しない。', exampleId: 'Tidak berkompromi sama sekali soal kualitas.' },
  { id: 'v67', level: 'N1', category: 'Akademik', jp: '懸念', reading: 'けねん', romaji: 'kenen', meaningId: 'Kekhawatiran mendalam', exampleJp: '経済への懸念が広がる。', exampleId: 'Kekhawatiran terhadap ekonomi meluas.' },
  { id: 'v68', level: 'N1', category: 'Akademik', jp: '徹底', reading: 'てってい', romaji: 'tettei', meaningId: 'Menyeluruh / tuntas', exampleJp: '安全対策を徹底する。', exampleId: 'Menerapkan langkah keselamatan secara menyeluruh.' },
  { id: 'v69', level: 'N1', category: 'Akademik', jp: '余儀なくされる', reading: 'よぎなくされる', romaji: 'yoginakusareru', meaningId: 'Terpaksa melakukan', exampleJp: '計画の変更を余儀なくされた。', exampleId: 'Terpaksa mengubah rencana.' },
  { id: 'v70', level: 'N1', category: 'Akademik', jp: '洗練', reading: 'せんれん', romaji: 'senren', meaningId: 'Elegan / sangat halus & terasah', exampleJp: '洗練されたデザインですね。', exampleId: 'Desainnya sangat elegan ya.' },
  { id: 'v71', level: 'N1', category: 'Akademik', jp: '促進', reading: 'そくしん', romaji: 'sokushin', meaningId: 'Mendorong / mempercepat', exampleJp: '国際交流を促進する。', exampleId: 'Mendorong pertukaran internasional.' },
];
