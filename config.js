/**
 * ============================================================
 *  KONFIGURASI WEBSITE ULANG TAHUN — EDISI NISUL 23 & KUCING
 *  Bahasa santai, informal (pakai "w" & "u"), lucu, nggak lebay.
 *  Cukup edit file ini buat ganti nama, foto, surat, atau lagu!
 * ============================================================
 */
window.BIRTHDAY_CONFIG = {
  name: "Nisul",
  age: 23,
  pageTitle: "Happy 23rd Birthday, Nisul! 🐾",
  dateLabel: "23rd Chapter",
  senderText: "Dari w yang seneng bisa kenal u, Nisul",

  // Layar pembuka (kucing di dalam kotak kardus — 3x ketuk buat buka)
  opening: {
    badge: "PAKET SPESIAL #23 • VIA KUCING POS",
    title: "Miaw! Ada paket buat u, Nisul",
    subtitle: "Ketuk kotaknya 3x ya, kucingnya agak kaget-an nih.",
    buttonText: "Ketuk Kotak",
    knockQuotes: [
      "Ehh siapa tuh ngetuk? Sekali lagi dong...",
      "Wihh selotipnya mulai sobek nih! 1x lagi...",
      "OKAYY SIAP... 3, 2, 1! 🎉",
    ],
  },

  // Hero santai (special 23rd edition)
  hero: {
    pill: "CHAPTER 23 · BIRTHDAY EDITION",
    greetingPrefix: "Happy 23rd Birthday,",
    displayName: "Nisul ♡",
    tagline:
      "Nggak ada pidato panjang dari w, cuma ada sedikit ucapan, beberapa kejutan kecil, dan sesuatu yang w siapin buat u. Jadi, semoga u suka ya, seng!",
    scrollHint: "Yuk, lanjut ke bawah. Ada sesuatu buat u!",
  },

  // Pengaturan musik modern (bukan lagu ulang tahun klasik)
  // Taruh MP3 sendiri di: assets/music/lagu-modern.mp3
  // Jika belum ada, otomatis memutar musik modern chill/city-pop lo-fi bawaan.
  music: {
    src: "./assets/music/lagu-modern.mp3",
    title: "Sunny Paw Groove",
    artist: "Modern Chill Synth",
    customTitle: "SEASONS",
    customArtist: "Wave To Earth",
    volume: 0.42,
  },

  // Widget kucing interaktif (bintang utamanya!)
  catGame: {
    eyebrow: "MAIN BENTAR YUK",
    title: "Kucing ini w suruh nemenin u hari ini",
    subtitle: "Usap kepalanya, colek hidung/perutnya, seret ikan atau benang ke dia, atau nyalain laser sampai mood-nya 100%!",
    stageLabels: {
      mager: "Masih Mager 😴",
      penasaran: "Mulai Kepo 👀",
      hepi: "Hepi Banget ✨",
      pesta: "Mode Pesta 23 🎉",
    },
    idleQuotes: [
      "Miaw… katanya Nisul hari ini ultah ya?",
      "Coba usap kepala w dong, lagi pengen dimanja nih.",
      "Pssst, coba seret ikan atau nyalain laser tuh!",
      "Di mood 100% ada kartu gosok rahasia lho 👀",
    ],
    petQuotes: [
      "Prrrr… nah gitu, enak banget Nisul!",
      "Aduh nyaman… lanjut terus dong u.",
      "Hehe makasih udah diusap 🐾",
      "Resmi: u orang paling baik hari ini.",
    ],
    zoneQuotes: {
      head: [
        "Prrrr… nah di situ paling enak!",
        "Usap terus dong, mood langsung naik nih.",
        "Hehe makasih Nisul, jangan berenti dulu 🐾",
      ],
      ear: [
        "Ehh geli tau telinganya dikelitik!",
        "Woyyy kuping w sensitif nih 😆",
        "Twitch! Hampir ketangkep tuh tangan u.",
      ],
      nose: [
        "BOOP! Ehh kaget, hampir bersin nih.",
        "Hacihhh! Hidung w jangan dicolek terus dong 😂",
        "Boop balik! *paw tap*",
      ],
      belly: [
        "Hiii geli perut w!! Berani banget u ya.",
        "Giggle! Yaudah deh spesial ultah 23 boleh pegang dikit.",
        "Waduh ini zona rawan, tapi buat u gpp deh 😆",
      ],
    },
    snackQuotes: [
      "Nyam nyam nyam! Ikan favorit nih!",
      "Wihh dapet traktiran dari u! Makasih Nisul 🐟",
      "Enak banget… mood langsung ngebut!",
    ],
    playQuotes: [
      "Wuuush! Kejar benangnya!",
      "Hampir kena nih… lempar lagi dong 🧶",
      "Hops! Mode kucing lincah aktif!",
    ],
    laserQuotes: [
      "TITIK MERAH!! Mana sini biar w tangkep!",
      "Woy jangan cepet-cepet gerakinnya Nisul 🔴",
      "Fokus maksimal… nyaris kena tuh!",
    ],
    // Hadiah kejutan saat mood kucing mencapai 100% (kartu gosok)
    rewardTitle: "Mood 100%! Kucingnya auto pesta 23 🎉",
    rewardText:
      "Gosok kartu di bawah pakai jari u buat buka 5 pilihan kupon dari w. Bebas u pilih & klaim kapan aja:",
    scratchHint: "Gosok area warna pastel di bawah buat buka hadiah u ✨",
    scratchRevealText: "Buka Langsung",
    rewardVoucherLabel: "KUPON SPESIAL • EDISI 23",
    rewardVoucher: "5 Kupon Bebas Pilih buat Nisul 🎟️",
    rewardNote: "Nggak ada tanggal kedaluwarsa, bebas kapan u sempat 🙂",
    couponPickHint: "Ketuk kupon di bawah buat pilih, terus screenshot & kirim ke w ya 📸",
    coupons: [
      {
        icon: "💬",
        label: "Kupon teman ngobrol",
        title: "1× Unlimited Yapping Pass",
        desc: "Bebas cerita, curhat, atau ngomongin hal random. W siap jadi pendengar (selama nggak ketiduran).",
      },
      {
        icon: "📚",
        label: "Kupon penyemangat skripsi",
        title: "1× Thesis Survival Pass",
        desc: "Bisa diklaim kapan aja kalau lagi pusing sama skripsi. Berlaku untuk satu sesi penyemangat dari w.",
      },
      {
        icon: "✨",
        label: "Kupon request",
        title: "1× Your Wish, My Command",
        desc: "Boleh request satu hal dari w. Selama masih bisa w lakuin secara virtual WKWK.",
      },
      {
        icon: "🎮",
        label: "Kupon mabar",
        title: "1× Gaming Buddy Pass",
        desc: "Bebas ngajak mabar kapan aja kalau kita sama-sama punya waktu.",
      },
      {
        icon: "🌈",
        label: "Kupon mood booster",
        title: "1× Emergency Happiness",
        desc: "Bisa diklaim kalau lagi bad mood. Hadiah berupa hiburan, perhatian, dan obrolan random.",
      },
    ],
  },

  // Galeri foto (Scrapbook Photo Collage — simpan foto asli di assets/photos/foto-1.jpg s.d. foto-6.jpg)
  gallery: {
    eyebrow: "NISUL'S PHOTO ALBUM",
    title: "A Little Gallery of U ♡",
    subtitle: "Beberapa foto u yang w kumpulin di sini. Geser ke bawah buat lihat semuanya, seng!",
  },
  photos: [
    {
      src: "./assets/photos/foto-1.jpg",
      caption: "Just being u ♡",
      meta: "Page #1",
      alt: "Foto Nisul 1 — Just being u",
      objectPosition: "50% 24%",
    },
    {
      src: "./assets/photos/foto-2.jpg",
      caption: "A little sunshine",
      meta: "Page #2",
      alt: "Foto Nisul 2 — A little sunshine",
      objectPosition: "50% 38%",
    },
    {
      src: "./assets/photos/foto-3.jpg",
      caption: "Main character moment",
      meta: "Page #3",
      alt: "Foto Nisul 3 — Main character moment",
      objectPosition: "50% 53%",
      frameScale: 1.54,
      frameOrigin: "50% 50%",
      lightboxRatio: "1080 / 734",
    },
    {
      src: "./assets/photos/foto-4.jpg",
      caption: "Too cute to ignore",
      meta: "Page #4",
      alt: "Foto Nisul 4 — Too cute to ignore",
      objectPosition: "50% 52%",
    },
    {
      src: "./assets/photos/foto-5.jpg",
      caption: "One of my favorites",
      meta: "Page #5",
      alt: "Foto Nisul 5 — One of my favorites",
      objectPosition: "50% 49%",
      frameScale: 1.56,
      frameOrigin: "50% 49%",
    },
    {
      src: "./assets/photos/foto-6.jpg",
      caption: "And one more for u!",
      meta: "Page #6",
      alt: "Foto Nisul 6 — And one more for u",
      objectPosition: "50% 42%",
    },
  ],

  // Surat santai & tulus (gaya w / u buat Nisul 23)
  letter: {
    eyebrow: "KUCING POS",
    title: "Ada sedikit catatan buat u",
    sealedLabel: "Ketuk segel amplopnya buat buka surat",
    openButton: "Buka Surat",
    salutation: "Hai Nisul!",
    paragraphs: [
      "Nggak nyangka ya, awalnya kita cuma ketemu di Roblox, eh sekarang malah jadi sering ngobrol. Padahal awalnya nggak tahu bakal sejauh ini, tapi ternyata ngobrol sama u bisa jadi salah satu hal kecil yang bikin hari w lebih seru.",
      "Walaupun kita belum kenal lama dan masih banyak hal tentang u yang belum w tahu, w seneng bisa kenal u. Seneng aja rasanya punya seseorang yang bisa diajak ngobrol, bercanda, atau sekadar ngomongin hal-hal nggak penting tanpa harus mikirin mau bahas apa lagi.",
      "Anyway, sekarang u udah 23 tahun aja! Happy birthday, seng! Semoga di umur yang baru ini banyak hal baik yang datang ke u. Semoga apa pun yang lagi u usahain bisa berjalan lancar, makin banyak hal yang bikin u bahagia, dan jangan lupa istirahat kalau lagi capek.",
      "Oh iya, semangat juga buat skripsinya! Semoga semuanya dilancarin, revisinya nggak bikin pusing tujuh keliling, dosen pembimbingnya selalu memudahkan, dan yang paling penting semoga u bisa segera sampai ke tahap sidang. W harap semua usaha dan waktu yang udah u keluarin selama ini bisa membuahkan hasil yang bagus. Pokoknya semoga bisa segera lega dan bilang, \"Akhirnya kelar juga!\"",
      "Semoga kita masih bisa ngobrol banyak hal ke depannya, ketawa bareng, saling cerita, dan tentunya tetap jadi diri sendiri kalau lagi ngobrol. Masih banyak hal yang belum kita tahu satu sama lain, jadi kita kenalan pelan-pelan aja, nggak perlu buru-buru.",
    ],
    closing: "Pokoknya, enjoy your day, seng! Jangan lupa bahagia dan makan yang enak hari ini. Happy 23rd birthday once again!",
    signature: "— Stay cozy & keep being u ♡",
  },

  // Kue ulang tahun bertelinga kucing dengan lilin angka 23
  cake: {
    eyebrow: "TERAKHIR, MAKE A WISH",
    title: "Tiup lilin 23 bareng kucing ini",
    ageLabel: "23",
    hint: "Tahan tombol buat tiup barengan, atau ketuk lilinnya satu-satu",
    holdHint: "Tahan terus sampe meterannya penuh…",
    blowProgressLabel: "Kekuatan tiupan",
    buttonText: "Tahan buat Tiup",
    replayText: "Nyalain Lagi",
    afterTitle: "Wish granted buat umur 23 u ✨",
    afterText:
      "Nggak tahu u punya wishlist apa tahun ini, tapi w punya beberapa harapan buat u. Hehe.",
    wishes: [
      "Semoga selalu sehat dan happy, jangan kebanyakan overthinking ya seng.",
      "Skripsi dilancarin sampai sidang! Semoga revisinya bersahabat dan semuanya berjalan sesuai harapan.",
      "Semoga makin banyak hal random yang bikin u ketawa, bahkan di hari yang biasa aja.",
    ],
  },

  // Footer
  footer: {
    note: "W bikin santai biar nggak monoton—semoga bikin u senyum dikit 🙂",
    replayOpeningText: "Masukin Kucing ke Kotak Lagi",
  },
};
