/**
 * Kamus Bahasa Indonesia — bahasa utama situs.
 * Harus memenuhi tipe `Dict` dari en.ts; kunci yang hilang membuat build gagal.
 */
import { RETENTION_DAYS } from '../content/site'
import type { Dict } from './en'

export const id: Dict = {
  langName: 'Bahasa Indonesia',
  meta: {
    defaultTitle: 'ELSTWICK GROUP | Membangun Bisnis, Menciptakan Nilai Jangka Panjang',
    defaultDescription:
      'ELSTWICK GROUP membangun dan mengembangkan usaha melalui strategi yang terarah, eksekusi disiplin, dan penciptaan nilai jangka panjang.',
    ogAlt: 'ELSTWICK GROUP — Membangun bisnis. Menciptakan nilai jangka panjang.',
    pages: {
      about: {
        title: 'Tentang Kami',
        description:
          'Siapa ELSTWICK GROUP, mengapa grup ini ada, serta visi, misi, dan prinsip operasional yang memandu cara kami membangun bisnis.'
      },
      approach: {
        title: 'Pendekatan Kami',
        description:
          'Siklus pengembangan bisnis ELSTWICK GROUP: delapan tahap berbasis bukti, dari penemuan peluang hingga pertumbuhan berkelanjutan.'
      },
      portfolio: {
        title: 'Portofolio',
        description:
          'Status terkini portofolio ELSTWICK GROUP, cara kami mengklasifikasikan usaha, dan kriteria yang digunakan untuk menilai peluang baru.'
      },
      contact: {
        title: 'Hubungi Kami',
        description:
          'Hubungi ELSTWICK GROUP untuk kemitraan bisnis, proposal usaha, pengembangan bisnis, atau pertanyaan umum.'
      },
      privacy: {
        title: 'Pemberitahuan Privasi',
        description: 'Cara ELSTWICK GROUP mengelola informasi yang dikirimkan melalui situs ini.'
      },
      notFound: { title: 'Halaman tidak ditemukan', description: 'Halaman yang Anda cari tidak ditemukan.' },
      error: { title: 'Terjadi kesalahan', description: 'Terjadi kesalahan yang tidak terduga.' }
    }
  },

  common: {
    skip: 'Langsung ke konten utama',
    menu: 'Menu',
    close: 'Tutup',
    primaryNav: 'Navigasi utama',
    homeLabel: 'ELSTWICK GROUP — beranda',
    langSwitch: 'Bahasa',
    switchTo: 'Read in English',
    stage: 'Tahap',
    stages: 'Tahap'
  },

  nav: {
    about: 'Tentang Kami',
    approach: 'Pendekatan',
    portfolio: 'Portofolio',
    contact: 'Hubungi Kami'
  },

  footer: {
    tagline: 'Membangun bisnis dengan tujuan. Menumbuhkan nilai melalui eksekusi.',
    groupHeading: 'Grup',
    connectHeading: 'Terhubung',
    footerNav: 'Navigasi kaki halaman',
    legalNav: 'Kontak dan legal',
    contact: 'Hubungi Kami',
    partnerships: 'Kemitraan',
    ventures: 'Proposal usaha',
    privacy: 'Pemberitahuan privasi',
    rights: 'Hak cipta dilindungi.',
    disclaimer:
      'ELSTWICK GROUP adalah merek bisnis yang berbasis di Indonesia. ELSTWICK GROUP tidak menawarkan produk investasi dan tidak menghimpun dana dari masyarakat.'
  },

  vision:
    'Membangun portofolio bisnis bernilai yang tangguh dan menciptakan peluang komersial serta ekonomi yang berkelanjutan.',
  mission: [
    'Mengidentifikasi peluang pasar yang bermakna.',
    'Mengembangkan usaha berdasarkan kebutuhan pelanggan yang tervalidasi.',
    'Membangun produk dan layanan yang bernilai.',
    'Menerapkan sistem operasional yang disiplin.',
    'Menumbuhkan usaha secara berkelanjutan.',
    'Mengembangkan portofolio bisnis yang beragam dan tangguh.'
  ],
  philosophy: [
    {
      title: 'Berawal dari kebutuhan nyata',
      body: 'Setiap usaha dimulai dari pelanggan yang spesifik dan masalah yang layak diselesaikan — bukan dari ide produk yang mencari pasar.'
    },
    {
      title: 'Tumbuh setelah terbukti',
      body: 'Sumber daya mengikuti bukti. Sebuah usaha baru diperbesar setelah pelanggan menunjukkan, melalui komitmen nyata, bahwa usaha itu menciptakan nilai.'
    },
    {
      title: 'Memiliki untuk jangka panjang',
      body: 'Kami berpikir sebagai pemilik, bukan pedagang: ekonomi yang tahan lama, hubungan yang dipercaya, dan pertumbuhan yang bertanggung jawab di atas citra jangka pendek.'
    }
  ],
  principles: [
    {
      title: 'Berpikir strategis',
      body: 'Kami memilih arena persaingan secara sadar, berlandaskan bukti dari pelanggan dan pemahaman pasar yang jernih.'
    },
    {
      title: 'Eksekusi yang disiplin',
      body: 'Tim kecil, kepemilikan tanggung jawab yang jelas, hasil yang terukur, serta ritme evaluasi dan perbaikan yang konsisten.'
    },
    {
      title: 'Relevan secara komersial',
      body: 'Setiap usaha harus menciptakan nilai yang bersedia dibayar pelanggan. Pendapatan didahulukan sebelum kompleksitas.'
    },
    {
      title: 'Berorientasi jangka panjang',
      body: 'Alokasi sumber daya yang sabar dan keputusan yang diukur dalam hitungan tahun, bukan kuartal.'
    },
    {
      title: 'Keunggulan operasional',
      body: 'Proses yang dapat diulang, biaya tetap yang rendah, dan alat bantu yang ditambahkan hanya ketika menghilangkan hambatan yang terukur.'
    },
    {
      title: 'Integritas dan transparansi',
      body: 'Kami memisahkan fakta dari rencana, dan tidak pernah mengklaim pelanggan, mitra, atau hasil yang belum kami raih.'
    }
  ],
  phases: [
    { label: 'Menemukan', from: 0, to: 2 },
    { label: 'Membangun', from: 3, to: 4 },
    { label: 'Membuktikan', from: 5, to: 6 },
    { label: 'Bertumbuh', from: 7, to: 7 }
  ],
  lifecycle: [
    {
      title: 'Penemuan peluang',
      summary:
        'Mengidentifikasi kelompok pelanggan yang spesifik dan masalah yang cukup sering, mahal, atau mendesak untuk diselesaikan.',
      question: 'Siapa yang mengalami masalah ini, dan bagaimana mereka mengatasinya saat ini?',
      gate: 'Pelanggan, masalah, dan alternatif yang ada telah terdefinisi dengan jelas.'
    },
    {
      title: 'Riset pasar',
      summary:
        'Mengukur besarnya peluang, memetakan pesaing dan substitusi, serta memahami kekuatan yang membentuk pasar.',
      question: 'Apakah pasar ini dapat dijangkau, dan masih adakah ruang untuk penawaran yang lebih baik?',
      gate: 'Gambaran yang jelas tentang ukuran pasar, persaingan, dan hambatan masuk.'
    },
    {
      title: 'Validasi pelanggan',
      summary:
        'Berbicara langsung dengan calon pelanggan dan mengamati perilaku mereka untuk memastikan masalahnya nyata dan layak dibayar untuk diselesaikan.',
      question: 'Adakah bukti permintaan di luar asumsi kami sendiri?',
      gate: 'Sinyal permintaan dan kesediaan membayar yang berulang dan independen.'
    },
    {
      title: 'Pengembangan model bisnis',
      summary:
        'Menentukan cara nilai diciptakan, disampaikan, dan ditangkap — logika harga, struktur biaya, kanal, dan margin.',
      question: 'Dapatkah usaha ini menciptakan nilai bagi pelanggan sekaligus tetap sehat secara ekonomi?',
      gate: 'Model yang masuk akal dengan hipotesis harga dan estimasi margin kontribusi.'
    },
    {
      title: 'Pengembangan produk & penawaran',
      summary:
        'Merancang penawaran paling sederhana yang dapat dijual dan disampaikan dengan baik, sering kali dengan pengerjaan manual di awal.',
      question: 'Versi paling sederhana apa yang benar-benar bersedia dibayar pelanggan?',
      gate: 'Penawaran yang konkret dan dapat disampaikan, dengan janji dan cakupan yang jelas.'
    },
    {
      title: 'Masuk ke pasar',
      summary:
        'Menjangkau pelanggan pertama melalui kanal yang terfokus dan terukur — langsung dan organik sebelum akuisisi berbayar.',
      question: 'Dapatkah kami menjangkau pembeli yang tepat dengan upaya dan biaya yang wajar?',
      gate: 'Kanal akuisisi yang berfungsi dan percakapan pertama yang berkualitas.'
    },
    {
      title: 'Validasi pendapatan',
      summary:
        'Menerima pembayaran nyata, memenuhi apa yang dijanjikan, serta mencatat biaya, waktu, dan masukan secara jujur.',
      question: 'Apakah pelanggan membayar, merasakan nilai, lalu kembali atau merekomendasikan?',
      gate: 'Pendapatan diterima dan pesanan terpenuhi, dengan masukan pelanggan yang terdokumentasi.'
    },
    {
      title: 'Perbaikan operasional & pertumbuhan berkelanjutan',
      summary:
        'Menjadikan yang berhasil sebagai sistem yang dapat diulang, lalu berinvestasi lebih jauh hanya jika ekonomi dan kapasitas mendukung.',
      question: 'Perbesar, lanjutkan, ubah arah, atau hentikan?',
      gate: 'Penyampaian yang konsisten dengan margin positif, serta keputusan alokasi yang disengaja.'
    }
  ],
  ventureStatus: {
    active: { label: 'Aktif', description: 'Beroperasi, melayani pelanggan berbayar, dengan penanggung jawab yang jelas.' },
    development: {
      label: 'Dalam pengembangan',
      description: 'Memvalidasi permintaan dan membangun penawaran yang terdefinisi. Belum beroperasi dalam skala penuh.'
    },
    concept: { label: 'Konsep', description: 'Peluang yang sedang diteliti. Belum ditawarkan kepada pelanggan.' },
    archived: {
      label: 'Diarsipkan',
      description: 'Dihentikan atau dilepas. Dicantumkan demi transparansi dan pembelajaran.'
    }
  },
  criteria: [
    { title: 'Waktu menuju pelanggan berbayar pertama', body: 'Seberapa cepat pelanggan nyata membayar untuk hasil yang nyata?' },
    {
      title: 'Kebutuhan modal awal',
      body: 'Model bermodal rendah, berbasis layanan, atau digital lebih diutamakan pada tahap awal.'
    },
    {
      title: 'Margin & upaya penyampaian',
      body: 'Margin kotor yang sehat dengan model penyampaian yang dapat menjadi rutin.'
    },
    { title: 'Permintaan yang terjangkau', body: 'Kelompok pelanggan yang dapat kami jangkau secara langsung, dimulai dari Indonesia.' },
    { title: 'Potensi berulang', body: 'Pembelian ulang, retensi, atau potensi pendapatan berulang.' },
    { title: 'Risiko & kepatuhan', body: 'Paparan risiko operasional, hukum, dan regulasi yang dapat dikelola.' }
  ],
  categories: {
    general: { label: 'Pertanyaan umum', hint: 'Pertanyaan seputar ELSTWICK GROUP.' },
    partnership: { label: 'Kemitraan bisnis', hint: 'Kolaborasi, distribusi, atau kemitraan strategis.' },
    venture: { label: 'Proposal usaha', hint: 'Peluang bisnis atau usaha yang ingin Anda ajukan untuk kami pertimbangkan.' },
    'business-development': {
      label: 'Pengembangan bisnis',
      hint: 'Peluang komersial dan diskusi bisnis baru.'
    },
    other: { label: 'Lainnya', hint: 'Hal lain yang tidak termasuk dalam kategori di atas.' }
  },
  audiences: [
    {
      title: 'Mitra bisnis',
      body: 'Organisasi yang menjajaki kolaborasi, distribusi, atau kemitraan strategis dengan orientasi jangka panjang.',
      cta: 'Diskusikan kemitraan',
      type: 'partnership'
    },
    {
      title: 'Wirausaha & pendiri usaha',
      body: 'Individu dengan peluang, produk, atau usaha tahap awal yang mungkin selaras dengan portofolio yang disiplin dan berbasis bukti.',
      cta: 'Ajukan proposal usaha',
      type: 'venture'
    },
    {
      title: 'Pemangku kepentingan komersial',
      body: 'Pelanggan, pemasok, dan pemangku kepentingan lain yang ingin memahami cara grup ini bekerja.',
      cta: 'Mulai percakapan',
      type: 'business-development'
    }
  ],

  home: {
    heroKicker: 'Perusahaan induk · Pembangun usaha · Indonesia',
    heroTitleA: 'Membangun bisnis.',
    heroTitleB: 'Menciptakan nilai jangka panjang.',
    heroLede:
      'ELSTWICK GROUP membangun dan mengembangkan usaha melalui strategi yang terarah, eksekusi disiplin, dan penciptaan nilai jangka panjang.',
    ctaPrimary: 'Jelajahi pendekatan kami',
    ctaSecondary: 'Hubungi kami',
    heroFoot: ['Perusahaan induk untuk portofolio jangka panjang', 'Bukti sebelum skala', 'Indonesia'],
    diagram: ['Strategi', 'Usaha', 'Operasional', 'Pertumbuhan'],
    intro: {
      kicker: 'Siapa kami',
      title: { a: 'Perusahaan induk yang dibangun untuk ', em: 'memiliki, membangun, dan menumbuhkan', b: ' bisnis.' },
      p1: 'ELSTWICK GROUP adalah platform perusahaan induk bagi portofolio usaha yang terfokus. Kami mengidentifikasi peluang pasar yang bermakna, membangun usaha berdasarkan kebutuhan pelanggan yang tervalidasi, dan mengembangkannya dengan sistem operasional yang disiplin.',
      p2: 'Pekerjaan kami dirancang untuk relevan secara komersial: setiap usaha harus menciptakan nilai nyata bagi pelanggannya dan membuktikan kelayakannya melalui data. Kami berada pada tahap awal yang disengaja — membangun fondasi dengan benar sebelum memperluas portofolio.',
      link: 'Selengkapnya tentang ELSTWICK GROUP'
    },
    visionMission: { kicker: 'Visi & misi', visionLabel: 'Visi', missionLabel: 'Misi', link: 'Pelajari tujuan kami' },
    philosophy: {
      kicker: 'Filosofi membangun bisnis',
      title: { a: 'Bisnis yang baik berawal dari ', em: 'kebutuhan nyata.', b: '' }
    },
    approach: {
      kicker: 'Pendekatan kami',
      title: { a: 'Delapan tahap. ', em: 'Satu disiplin.', b: '' },
      intro:
        'Dari percakapan pertama dengan pelanggan hingga pertumbuhan berkelanjutan, setiap usaha melewati tahapan yang jelas — dan hanya melangkah maju ketika bukti mendukung.',
      cta: 'Lihat siklus lengkap'
    },
    portfolio: {
      kicker: 'Portofolio',
      title: { a: 'Satu grup. ', em: 'Usaha yang berbeda.', b: '' },
      statusLabel: 'Status portofolio: dalam pengembangan',
      body: 'Portofolio ELSTWICK sedang dibangun. Tidak ada usaha yang ditampilkan sebagai perusahaan yang beroperasi sebelum diverifikasi dan disetujui untuk dipublikasikan. Ketika usaha mulai beroperasi, usaha tersebut akan ditampilkan di sini dengan status yang jelas.',
      link: 'Cara portofolio dibangun'
    },
    principles: {
      kicker: 'Prinsip operasional',
      title: { a: 'Kejelasan di atas kebisingan. ', em: 'Kemajuan di atas pencitraan.', b: '' },
      link: 'Semua prinsip'
    },
    partnership: {
      kicker: 'Bekerja sama',
      title: { a: 'Percakapan yang ', em: 'bermakna.', b: '' },
      intro:
        'Kami terbuka untuk percakapan serius dengan individu dan organisasi yang memiliki pandangan jangka panjang dan berbasis bukti dalam membangun bisnis.'
    },
    cta: {
      title: { a: 'Mari membangun ', em: 'yang benar-benar berarti.', b: '' },
      body: 'Untuk pertanyaan bisnis, kemitraan, dan proposal usaha, gunakan formulir kami. Setiap kiriman ditinjau oleh tim ELSTWICK.',
      primary: 'Hubungi kami',
      secondary: 'Tentang grup'
    }
  },

  about: {
    kicker: 'Tentang ELSTWICK GROUP',
    title: { a: 'Perusahaan induk bagi ', em: 'bisnis yang dibangun untuk bertahan.', b: '' },
    lede: 'ELSTWICK GROUP hadir untuk membangun, memiliki, mengembangkan, dan menumbuhkan portofolio bisnis — dengan pemikiran strategis, eksekusi disiplin, dan pandangan jangka panjang terhadap nilai.',
    who: {
      kicker: 'Siapa kami',
      title: { a: 'Grup bisnis pada ', em: 'tahap fondasi.', b: '' },
      p1: 'ELSTWICK GROUP adalah merek perusahaan induk yang berbasis di Indonesia. Perannya adalah memberikan arah strategis, standar bersama, dan alokasi sumber daya yang disiplin, sementara setiap usaha tetap dekat dengan pelanggannya dan bertanggung jawab atas hasilnya sendiri.',
      p2: 'Kami masih berada di awal perjalanan, dan kami menyampaikannya secara terbuka. Grup ini sedang menyusun model operasional dan menilai peluang pertamanya. Kami lebih memilih membangun sedikit bisnis yang sehat dengan baik daripada mengumumkan banyak usaha yang belum ada.'
    },
    why: {
      kicker: 'Mengapa grup ini ada',
      title: { a: 'Karena ide yang baik membutuhkan ', em: 'kepemilikan yang baik.', b: '' },
      p1: 'Banyak usaha yang menjanjikan gagal bukan karena kekurangan ide, melainkan karena kurangnya fokus, disiplin operasional, dan kepemilikan yang sabar. Sebagian lainnya tumbuh terlalu cepat berdasarkan asumsi, bukan bukti.',
      p2: 'ELSTWICK GROUP dirancang untuk menjembatani celah itu: struktur yang memungkinkan setiap usaha bergerak cepat bersama pelanggan, sementara grup menyediakan standar, evaluasi, dan perspektif jangka panjang yang membuatnya bertahan.'
    },
    visionLabel: 'Visi',
    missionLabel: 'Misi',
    philosophy: { kicker: 'Filosofi bisnis', title: { a: 'Cara kami memandang ', em: 'pembangunan usaha.', b: '' } },
    principles: { kicker: 'Prinsip operasional', title: { a: 'Standar yang kami ', em: 'pegang teguh.', b: '' } },
    direction: {
      kicker: 'Arah jangka panjang',
      title: { a: 'Pertumbuhan yang sabar, ', em: 'melalui langkah yang terencana.', b: '' },
      steps: [
        { title: 'Fondasi', body: 'Menyusun model operasional, standar, dan peluang pertama yang tervalidasi.' },
        {
          title: 'Usaha pertama',
          body: 'Membuktikan bahwa sebuah usaha mampu meraih pelanggan berbayar dan menyampaikan layanan secara konsisten dengan ekonomi yang sehat.'
        },
        {
          title: 'Portofolio',
          body: 'Menambah usaha baru hanya jika bukti, kapasitas, dan kesesuaian strategis mendukung.'
        }
      ],
      legal:
        'ELSTWICK GROUP adalah merek bisnis. Penyebutan “grup” atau “perusahaan induk” menggambarkan maksud organisasi kami dan tidak menyatakan perusahaan holding yang terdaftar, lembaga keuangan berizin, maupun penawaran investasi.'
    },
    cta: {
      title: { a: 'Lihat cara kami ', em: 'membangun.', b: '' },
      body: 'Pendekatan kami mengikuti delapan tahap yang jelas, dari penemuan peluang hingga pertumbuhan berkelanjutan.',
      primary: 'Jelajahi pendekatan kami',
      secondary: 'Hubungi kami'
    }
  },

  approach: {
    kicker: 'Pendekatan kami',
    title: { a: 'Dari peluang menuju ', em: 'bisnis yang berkelanjutan.', b: '' },
    lede: 'Setiap usaha ELSTWICK mengikuti siklus delapan tahap yang sama. Setiap tahap memiliki pertanyaan kunci dan syarat kelulusan — sebuah usaha hanya melangkah maju ketika buktinya ada.',
    phasesLabel: 'Fase siklus',
    lifecycle: { kicker: 'Siklus pengembangan', title: { a: 'Delapan tahap. ', em: 'Syarat yang jelas.', b: '' } },
    railLabel: 'Lompat ke tahap',
    keyQuestion: 'Pertanyaan kunci',
    exitGate: 'Syarat kelulusan',
    decision: {
      kicker: 'Aturan keputusan',
      title: { a: 'Perbesar, lanjutkan, ubah arah, ', em: 'atau hentikan.', b: '' },
      intro:
        'Pada setiap evaluasi, sebuah usaha menerima salah satu dari empat keputusan. Menghentikan usaha yang tidak berjalan adalah hasil yang sah dan bertanggung jawab — bukan kegagalan sistem.',
      items: [
        { term: 'Perbesar', body: 'Permintaan, ekonomi, dan kapasitas penyampaian semuanya mendukung investasi lanjutan.' },
        { term: 'Lanjutkan', body: 'Kemajuan nyata tetapi belum lengkap. Teruskan dengan eksperimen terkecil berikutnya.' },
        { term: 'Ubah arah', body: 'Kebutuhan pelanggan nyata, tetapi penawaran, kanal, atau modelnya harus diubah.' },
        { term: 'Hentikan', body: 'Bukti tidak mendukung usaha ini. Lepaskan sumber daya dan catat pembelajarannya.' }
      ]
    },
    measure: {
      kicker: 'Yang kami ukur',
      title: { a: 'Bukti di atas ', em: 'kesan.', b: '' },
      items: [
        'Prospek berkualitas dan konversi berbayar',
        'Pendapatan yang diterima — bukan sekadar dipesan',
        'Laba kotor dan margin kontribusi',
        'Waktu penyampaian, pengerjaan ulang, dan pengembalian dana',
        'Pembelian ulang dan retensi',
        'Ketahanan kas dan modal kerja'
      ],
      note: 'Jumlah pengikut dan lalu lintas situs saja tidak pernah dianggap sebagai bukti bisnis yang layak.'
    },
    cta: {
      title: { a: 'Punya peluang yang ', em: 'layak diuji?', b: '' },
      body: 'Jika Anda sedang mengembangkan usaha yang selaras dengan pendekatan ini, kami ingin mendengarnya.',
      primary: 'Ajukan proposal usaha',
      secondary: 'Lihat status portofolio'
    }
  },

  portfolio: {
    kicker: 'Portofolio',
    title: { a: 'Portofolio yang dibangun atas ', em: 'bukti, bukan pengumuman.', b: '' },
    lede: 'Setiap usaha yang tercantum di sini memiliki status yang jelas. Kami membedakan usaha yang beroperasi dari usaha dalam pengembangan, konsep awal, dan usaha yang diarsipkan.',
    status: { kicker: 'Status terkini', title: 'Usaha' },
    emptyTitle: 'Portofolio sedang dalam pengembangan.',
    emptyBody:
      'ELSTWICK GROUP belum mempublikasikan usaha yang beroperasi. Peluang sedang diteliti dan dinilai menggunakan kriteria di bawah ini. Usaha akan ditampilkan di sini — dengan status yang jelas — setelah diverifikasi dan disetujui untuk dipublikasikan.',
    visit: 'Kunjungi',
    newTab: '(terbuka di tab baru)',
    definitions: { kicker: 'Cara kami melabeli usaha', title: { a: 'Empat status. ', em: 'Tanpa ambiguitas.', b: '' } },
    evaluation: {
      kicker: 'Kriteria penilaian',
      title: { a: 'Yang membuat sebuah usaha ', em: 'layak masuk portofolio.', b: '' },
      intro:
        'Peluang baru dibandingkan dengan kriteria yang sama, dengan mengutamakan usaha yang dapat menjangkau pelanggan berbayar dengan cepat dan modal awal yang wajar.'
    },
    cta: {
      title: { a: 'Sedang membangun sesuatu ', em: 'yang selaras?', b: '' },
      body: 'Pendiri dan pengelola usaha dengan peluang yang relevan dapat mengajukan proposal usaha untuk ditinjau.',
      primary: 'Ajukan proposal usaha',
      secondary: 'Pendekatan kami'
    }
  },

  contact: {
    kicker: 'Hubungi kami',
    title: { a: 'Mulai ', em: 'percakapan yang serius.', b: '' },
    lede: 'Ceritakan ide kemitraan, usaha, atau kebutuhan bisnis Anda. Setiap kiriman dibaca dan ditinjau oleh tim ELSTWICK.',
    asideTitle: 'Sebelum Anda menulis',
    steps: [
      { strong: 'Pilih jenis pertanyaan', text: ' yang paling sesuai dengan alasan Anda menghubungi kami.' },
      { strong: 'Cantumkan kontak Anda.', text: ' Kami hanya meminta informasi yang diperlukan untuk membalas.' },
      {
        strong: 'Jelaskan kebutuhan Anda.',
        text: ' Untuk proposal usaha, sertakan target pelanggan, masalah yang diselesaikan, dan bukti permintaan yang ada.'
      },
      { strong: 'Periksa dan kirim.', text: ' Anda akan melihat konfirmasi beserta nomor referensi.' }
    ],
    asideNote:
      'Kami meninjau setiap pertanyaan, namun tidak dapat menjamin balasan untuk setiap pesan maupun waktu respons tertentu. Mohon tidak mengirimkan informasi rahasia, keuangan, atau data pribadi yang sensitif melalui formulir ini.',
    privacyPre: 'Baca ',
    privacyLink: 'pemberitahuan privasi',
    privacyPost: ' kami untuk mengetahui cara data dikelola.',
    required: 'Kolom bertanda * wajib diisi.',
    requiredSr: 'dengan tanda bintang',
    stepTitles: ['Jenis pertanyaan', 'Data Anda', 'Pesan Anda', 'Periksa & kirim'],
    labels: {
      name: 'Nama lengkap',
      email: 'Email',
      organization: 'Organisasi',
      optional: '(opsional)',
      message: 'Pesan'
    },
    messageHint: (min: number, max: number) =>
      `Antara ${min} dan ${max} karakter. Mohon tidak menyertakan informasi rahasia atau sensitif.`,
    consentPre: `Saya setuju ELSTWICK GROUP menyimpan dan menggunakan informasi dalam formulir ini untuk meninjau dan menanggapi pertanyaan saya. Data disimpan paling lama ${RETENTION_DAYS} hari, sebagaimana dijelaskan dalam `,
    consentLink: 'pemberitahuan privasi',
    consentPost: '.',
    turnstileNote: 'Formulir ini dilindungi oleh Cloudflare Turnstile.',
    noscript: 'Aktifkan JavaScript untuk menyelesaikan verifikasi anti-spam. Tanpa verifikasi tersebut, pesan tidak dapat dikirim.',
    submit: 'Kirim pesan',
    sending: 'Mengirim…',
    afterSubmit: 'Konfirmasi akan muncul di halaman ini setelah pesan Anda diterima.',
    correctFields: (n: number) => `Mohon perbaiki ${n} kolom di bawah ini.`,
    fieldsHint: 'Setiap kesalahan dijelaskan di samping kolom terkait.',
    couldNotSend: 'Pesan Anda belum terkirim.',
    network:
      'Kami tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi. Pesan Anda tidak hilang — isinya masih ada di formulir.',
    successTitle: 'Terima kasih — pesan Anda telah kami terima.',
    successPre: 'Nomor referensi Anda adalah ',
    successPost:
      '. Simpan nomor ini sebagai catatan. Tim kami meninjau setiap pesan; jika relevan, kami akan membalas melalui alamat email yang Anda cantumkan.',
    duplicate: 'Pesan ini sudah kami terima sebelumnya, sehingga tidak dikirim dua kali.',
    notConnectedTitle: 'Formulir belum terhubung.',
    notConnectedBody:
      'Sistem formulir kami sedang dikonfigurasi dan belum dapat menerima kiriman. Kami belum mempublikasikan kanal kontak alternatif. Silakan kembali lagi nanti.',
    returnHome: 'Kembali ke beranda',
    validation: {
      category: 'Pilih jenis pertanyaan.',
      nameMissing: 'Masukkan nama lengkap Anda.',
      nameShort: 'Nama Anda tampaknya terlalu pendek.',
      nameLong: (max: number) => `Nama maksimal ${max} karakter.`,
      emailMissing: 'Masukkan alamat email Anda.',
      emailInvalid: 'Masukkan alamat email yang valid, misalnya nama@perusahaan.com.',
      orgLong: (max: number) => `Nama organisasi maksimal ${max} karakter.`,
      messageMissing: 'Jelaskan kebutuhan atau pertanyaan Anda.',
      messageShort: (min: number) => `Tambahkan sedikit detail (minimal ${min} karakter).`,
      messageLong: (max: number) => `Pesan maksimal ${max} karakter.`,
      messageLinks: 'Sertakan paling banyak tiga tautan dalam pesan Anda.',
      consent: 'Mohon konfirmasi bahwa kami boleh menggunakan data ini untuk menanggapi pesan Anda.'
    },
    server: {
      spam: 'Kiriman ini tidak dapat kami verifikasi. Muat ulang halaman lalu coba lagi.',
      turnstile: 'Verifikasi anti-spam belum selesai atau telah kedaluwarsa. Selesaikan verifikasi lalu coba lagi.',
      rateLimited: 'Terlalu banyak pesan dikirim dari koneksi Anda dalam waktu singkat. Silakan coba lagi nanti.',
      serverError: 'Terjadi kendala di sisi kami dan pesan Anda belum tersimpan. Silakan coba lagi nanti.',
      notConnected: 'Formulir belum terhubung.',
      forbidden: 'Permintaan ini tidak diizinkan.',
      badRequest: 'Permintaan tidak dapat dibaca.'
    }
  },

  privacy: {
    kicker: 'Pemberitahuan privasi',
    title: { a: 'Cara kami mengelola ', em: 'informasi Anda.', b: '' },
    lede: 'Kami mengumpulkan informasi pribadi sesedikit mungkin dan hanya menggunakannya untuk menanggapi pesan Anda.',
    sections: [
      {
        h: 'Data yang kami kumpulkan',
        p: [
          'Saat Anda mengirim formulir, kami mengumpulkan nama lengkap, alamat email, nama organisasi (opsional), jenis pertanyaan, isi pesan, bahasa yang Anda gunakan, serta waktu Anda memberikan persetujuan.',
          'Untuk mencegah penyalahgunaan, kami juga menyimpan nilai hash satu arah (dengan salt) yang diturunkan dari alamat IP Anda. Kami tidak menyimpan alamat IP itu sendiri.'
        ]
      },
      {
        h: 'Tujuan pengumpulan',
        p: [
          'Kami menggunakan informasi ini hanya untuk meninjau pesan Anda dan, jika relevan, membalasnya. Kami tidak menjualnya, tidak menggunakannya untuk iklan, dan tidak memasukkan Anda ke milis.'
        ]
      },
      {
        h: 'Tempat penyimpanan dan pihak yang dapat mengakses',
        p: [
          'Pesan disimpan di Cloudflare Workers KV, layanan penyimpanan data yang dioperasikan di infrastruktur Cloudflare. Cloudflare juga mengirimkan situs ini dan dapat memproses data teknis permintaan, seperti alamat IP, untuk mengoperasikan dan mengamankan jaringannya.',
          'Tidak ada antarmuka publik untuk membaca pesan. Akses terbatas pada operator ELSTWICK yang berwenang melalui kredensial akun Cloudflare yang terautentikasi.'
        ]
      },
      {
        h: 'Notifikasi email',
        p: [
          'Notifikasi email untuk pesan baru saat ini belum diaktifkan. Jika diaktifkan di kemudian hari, pemberitahuan ini akan diperbarui dengan menyebutkan penyedia layanan email yang digunakan.'
        ]
      },
      {
        h: 'Masa penyimpanan',
        p: [
          `Data pesan diatur agar kedaluwarsa dan terhapus otomatis ${RETENTION_DAYS} hari setelah dikirim. Catatan pencegahan kiriman ganda dan pembatasan frekuensi kedaluwarsa dalam waktu satu jam.`
        ]
      },
      {
        h: 'Keamanan',
        p: [
          'Data dikirim melalui HTTPS. Situs ini menerapkan header keamanan yang ketat, validasi input, dan kontrol anti-penyalahgunaan. Tidak ada metode penyimpanan atau transmisi yang sepenuhnya aman, namun kami membatasi data yang dikumpulkan dan pihak yang dapat mengaksesnya.'
        ]
      },
      {
        h: 'Cookie dan pelacakan',
        p: [
          'Situs ini tidak menggunakan analitik, pelacak iklan, maupun cookie pemasaran.',
          'Jika Anda memilih bahasa melalui pemilih bahasa, kami menyimpan cookie fungsional kecil (elstwick_lang) selama paling lama satu tahun untuk mengingat pilihan Anda. Formulir menggunakan Cloudflare Turnstile, yang dapat memproses data teknis terbatas untuk membedakan manusia dari lalu lintas otomatis.'
        ]
      },
      {
        h: 'Hak Anda',
        p: [
          'Anda dapat meminta akses, perbaikan, atau penghapusan informasi yang Anda kirimkan. Sampai kanal kontak privasi khusus dipublikasikan, ajukan permintaan melalui formulir dengan kategori “Lainnya” dan sertakan nomor referensi Anda.'
        ]
      },
      {
        h: 'Tentang pemberitahuan ini',
        p: [
          'Pemberitahuan ini menjelaskan praktik kami saat ini. Isinya sedang ditinjau terhadap ketentuan pelindungan data pribadi yang berlaku di Indonesia dan akan diperbarui bila diperlukan.'
        ]
      }
    ],
    notifyOn:
      'Pesan baru diteruskan melalui email kepada operator ELSTWICK yang berwenang menggunakan Resend, penyedia layanan pengiriman email. Email tersebut memuat isi pesan Anda.',
    updated: 'Terakhir diperbarui: Desember 2026.'
  },

  notFound: {
    kicker: 'Galat 404',
    title: { a: 'Halaman ini ', em: 'tidak ditemukan.', b: '' },
    lede: 'Alamatnya mungkin salah ketik, atau halaman telah dipindahkan.',
    usefulTitle: 'Mungkin Anda mencari',
    home: 'Ke beranda',
    contact: 'Hubungi kami'
  },

  error: {
    kicker: 'Galat',
    title: { a: 'Terjadi ', em: 'kesalahan.', b: '' },
    lede: 'Silakan coba lagi beberapa saat lagi.',
    home: 'Ke beranda'
  }
}
