/* =====================================================================
   SENARAI PRODUK JOMAIN
   Untuk menambah produk baharu: salin satu blok { ... } dalam "products",
   tukar maklumatnya, dan simpan. Laman web akan dikemas kini sendiri.
   Pastikan setiap blok dipisahkan dengan koma.
   ===================================================================== */
window.CK = {
  whatsapp: "601163927569",
  whatsappDisplay: "011-6392 7569",

  // Tahap kelas yang dipaparkan dalam penapis kedai
  // Setiap kumpulan dipaparkan berasingan di laman utama dan kedai, ikut susunan ini.
  levels: [
    { id: "k2027", name: "Tahun 1 · Kurikulum 2027", note: "Silibus baharu untuk murid Tahun 1 mulai 2027: literasi, numerasi dan pembentukan karakter." },
    { id: "tahun1", name: "Tahun 1 · KSSR", note: "Silibus KSSR semasa, mengikut buku teks Tahun 1 sedia ada." },
    { id: "prasekolah", name: "Prasekolah", note: "Persediaan sebelum masuk Tahun 1." },
    { id: "tahun2", name: "Tahun 2" }, { id: "tahun3", name: "Tahun 3" }, { id: "tahun4", name: "Tahun 4" },
    { id: "tahun5", name: "Tahun 5" }, { id: "tahun6", name: "Tahun 6" },
    { id: "mpm4", name: "Matriks Pembelajaran Tahun 4", note: "Pentaksiran kebangsaan Tahun 4 oleh Lembaga Peperiksaan: Bahasa Melayu, Bahasa Inggeris, Matematik dan Sains." },
    { id: "ting1", name: "Tingkatan 1" }, { id: "ting2", name: "Tingkatan 2" }, { id: "ting3", name: "Tingkatan 3" },
    { id: "ting4", name: "Tingkatan 4" }, { id: "ting5", name: "Tingkatan 5" },
    { id: "mpmt3", name: "Matriks Pembelajaran Tingkatan 3", note: "Pentaksiran kebangsaan Tingkatan 3, bermula 2027." },
    { id: "spm", name: "SPM", note: "Sijil Pelajaran Malaysia, peperiksaan utama Tingkatan 5." }
  ],

  // Susunan Kedai: kumpulan sekolah, kemudian bahagian ulang kaji dan peperiksaan.
  groups: [
    { id: "rendah", name: "Sekolah Rendah", sections: [
      { name: "Ulang kaji ikut tahun", note: "Asas setiap tahun persekolahan, ikut buku teks.", levels: ["k2027", "tahun1", "tahun2", "tahun3", "tahun4", "tahun5", "tahun6"] },
      { name: "Peperiksaan", levels: ["mpm4"] } ] },
    { id: "menengah", name: "Sekolah Menengah", sections: [
      { name: "Ulang kaji ikut tingkatan", note: "Asas setiap tingkatan, ikut buku teks KSSM.", levels: ["ting1", "ting2", "ting3", "ting4", "ting5"] },
      { name: "Peperiksaan", levels: ["mpmt3", "spm"] } ] },
    { id: "prasekolah", name: "Prasekolah", sections: [
      { name: "Persediaan Tahun 1", levels: ["prasekolah"] } ] }
  ],

  products: [
    {
      id: "kedai-suku-kata",
      name: "JoMain Kedai Suku Kata",
      subject: "Bahasa Melayu",
      level: "k2027",
      type: "Permainan kedai",
      price: 25,
      isNew: true,
      game: "games/kedai-suku-kata.html",
      img: ["assets/img/ksk-1.webp", "assets/img/ksk-2.webp"],
      short: "Jual barang di kedai sambil membaca suku kata, perkataan dan ayat.",
      desc: "Mengikut fokus Kurikulum 2027 Tahap 1: literasi dan pembentukan karakter. Pelanggan pelbagai kaum datang membeli, anak membina nama barang dan melayan pelanggan dengan adab yang baik. Ambil Ujian 3M percuma dahulu untuk tahu tahap yang sesuai.",
      features: [
        "4 tahap: suku kata terbuka, suku kata tertutup, tiga suku kata, ayat",
        "Masa Adab: memberi salam, berterima kasih, jujur dan menolong",
        "Bantuan selepas dua cubaan, supaya anak tidak putus asa",
        "Kedai membesar daripada gerai kecil hingga pusat beli-belah"
      ],
      wa: "Salam, saya nak beli JoMain Kedai Suku Kata (RM25)."
    },
    {
      id: "pasar-malam",
      name: "JoMain Pasar Malam Kira-Kira",
      subject: "Matematik",
      level: "k2027",
      type: "Permainan kedai",
      price: 25,
      isNew: true,
      game: "games/pasar-malam.html",
      img: ["assets/img/pmk-1.webp", "assets/img/pmk-2.webp"],
      short: "Berniaga di pasar malam: kira, tambah, bayar dan beri baki dengan wang Malaysia.",
      desc: "Mengikut fokus Kurikulum 2027 Tahap 1: numerasi dan kemahiran hidup. Anak belajar mengira dengan situasi sebenar menggunakan wang kertas dan syiling Malaysia, termasuk sen. Ambil Ujian 3M percuma dahulu untuk tahu tahap yang sesuai.",
      features: [
        "5 tahap: kira barang, jumlah harga, bayar tepat, beri baki, bajet",
        "Wang kertas RM1 hingga RM50 dan syiling sen",
        "Masa Nilai Murni: jujur, amanah dan berkongsi",
        "Petunjuk jelas jika duit tidak cukup atau terlebih"
      ],
      wa: "Salam, saya nak beli JoMain Pasar Malam Kira-Kira (RM25)."
    },
    {
      id: "rasa-hati-saya",
      name: "JoMain Rasa Hati Saya",
      subject: "Karakter",
      level: "k2027",
      type: "Permainan sosioemosi",
      price: 25,
      isNew: true,
      game: "games/rasa-hati-saya.html",
      img: ["assets/img/rhs-1.webp", "assets/img/rhs-2.webp"],
      short: "Kenal perasaan, pilih tindakan yang baik dan belajar bertenang.",
      desc: "Mengikut pendekatan baharu Kurikulum 2027: pembentukan karakter dan pembelajaran sosioemosi. Anak belajar menamakan perasaan sendiri dan orang lain, memilih cara yang baik apabila marah, sedih atau takut, dan bertenang dengan latihan pernafasan.",
      features: [
        "Kenal 6 perasaan: gembira, sedih, marah, takut, terkejut, malu",
        "13 situasi sebenar di rumah dan sekolah, dengan sebab setiap pilihan",
        "Masa Tenang: latihan pernafasan sambil meniup belon",
        "Jurnal perasaan harian untuk ibu bapa"
      ],
      wa: "Salam, saya nak beli JoMain Rasa Hati Saya (RM25)."
    },
    {
      id: "adab-si-comel",
      name: "JoMain Adab Si Comel",
      subject: "Karakter",
      level: "k2027",
      type: "Permainan situasi",
      price: 25,
      isNew: true,
      game: "games/adab-si-comel.html",
      img: ["assets/img/asc-1.webp", "assets/img/asc-2.webp"],
      short: "Temani Si Comel sepanjang hari dan beraya ke rumah kawan pelbagai kaum.",
      desc: "Mengikut teras Kurikulum 2027: adab, pembentukan karakter dan perpaduan. Anak memilih watak sendiri, melalui sehari di rumah, dalam bas, di kelas, di kantin dan di taman, kemudian melawat rumah terbuka lima perayaan Malaysia.",
      features: [
        "Sehari Bersama Si Comel: 19 situasi dari pagi hingga malam",
        "Kunjungan perayaan: Hari Raya, Tahun Baru Cina, Deepavali, Gawai dan Krismas",
        "Kad Adab yang menyenaraikan nilai yang anak tunjukkan",
        "Kumpul lima lencana perayaan"
      ],
      wa: "Salam, saya nak beli JoMain Adab Si Comel (RM25)."
    },
    {
      id: "hero-kitar-semula",
      name: "JoMain Hero Kitar Semula",
      subject: "Alam Sekitar",
      level: "k2027",
      type: "Permainan arked",
      price: 25,
      isNew: true,
      game: "games/hero-kitar-semula.html",
      img: ["assets/img/hks-1.webp", "assets/img/hks-2.webp"],
      short: "Asingkan sampah ke tong kitar semula yang betul sebelum ia jatuh!",
      desc: "Mengikut fokus Kurikulum 2027: isu alam sekitar dan kelestarian. Permainan arked 60 saat yang mengajar anak mengasingkan kertas, plastik dan tin, kaca serta sisa makanan mengikut warna tong di Malaysia.",
      features: [
        "3 tahap: 2 tong, 3 tong, kemudian 4 tong yang lebih laju",
        "Warna tong mengikut amalan Malaysia: biru, oren, coklat",
        "Kombo, rekod terbaik dan 5 nyawa",
        "Senarai \"Ingat semula\" dan fakta alam sekitar selepas setiap pusingan"
      ],
      wa: "Salam, saya nak beli JoMain Hero Kitar Semula (RM25)."
    },
    {
      id: "arked",
      name: "JoMain Arked: Tambah",
      subject: "Matematik",
      level: "tahun1",
      type: "Permainan arked",
      price: 25,
      isNew: true,
      game: "games/arked.html",
      img: ["assets/img/ark-1.webp", "assets/img/ark-2.webp"],
      short: "Ketuk tikus mondok dan pecahkan belon sambil berlatih tambah.",
      desc: "Dua permainan arked yang sebenar untuk berlatih tambah. Setiap pusingan 1 minit, dengan skor, kombo dan rekod terbaik yang disimpan. Anak akan minta main lagi.",
      features: [
        "Ketuk Tikus Mondok: ketuk jawapan betul sebelum ia menyorok",
        "Pecah Belon: cari dua nombor yang jumlahnya 10 atau 20",
        "Tahap tambah hingga 10 dan hingga 20",
        "Skor, kombo dan rekod terbaik untuk dikalahkan"
      ],
      wa: "Salam, saya nak beli JoMain Arked: Tambah (RM25)."
    },
    {
      id: "suku-kata",
      name: "JoMain Suku Kata",
      subject: "Bahasa Melayu",
      level: "tahun1",
      type: "Permainan kuiz",
      price: 19,
      game: "games/suku-kata.html",
      img: ["assets/img/skc-1.webp", "assets/img/skc-2.webp"],
      short: "Bina perkataan daripada suku kata dan pilih ejaan yang betul.",
      desc: "Mengikut Unit 1 hingga 10 buku teks Bahasa Melayu Tahun 1. Setiap perkataan ada gambar dan ayat petunjuk.",
      features: [
        "124 perkataan daripada Unit 1 hingga 10 buku teks",
        "Bina perkataan daripada suku kata, termasuk kata ganda",
        "Pilih ejaan betul antara ejaan yang mengelirukan",
        "Pilih unit untuk latihan mengikut pelajaran di sekolah"
      ],
      wa: "Salam, saya nak beli JoMain Suku Kata (RM19)."
    },
    {
      id: "matematik",
      name: "JoMain Matematik",
      subject: "Matematik",
      level: "tahun1",
      type: "Permainan kuiz",
      price: 19,
      game: "games/matematik.html",
      img: ["assets/img/mtc-1.webp", "assets/img/mtc-2.webp"],
      short: "Nombor, tambah, tolak, wang, masa, pecahan dan bentuk.",
      desc: "Semua topik utama Matematik Tahun 1 KSSR. Soalan dijana secara automatik, jadi setiap pusingan berbeza.",
      features: [
        "Nombor hingga 100, nilai tempat dan urutan",
        "Tambah dan tolak, termasuk soalan cerita",
        "Wang, masa dan waktu, pecahan",
        "Bentuk 2D dan 3D"
      ],
      wa: "Salam, saya nak beli JoMain Matematik (RM19)."
    },
    {
      id: "sains",
      name: "JoMain Sains",
      subject: "Sains",
      level: "tahun1",
      type: "Permainan kuiz",
      price: 19,
      game: "games/sains.html",
      img: ["assets/img/snc-1.webp", "assets/img/snc-2.webp"],
      short: "Benda hidup, pancaindera, haiwan, tumbuhan, magnet dan penyerapan.",
      desc: "Latihan Sains Tahun 1 bergambar. Soalan dipilih secara rawak, jadi setiap pusingan berbeza.",
      features: [
        "Benda hidup atau bukan hidup",
        "Pancaindera dan organ deria",
        "Penutup badan, tempat hidup dan cara haiwan bergerak",
        "Bahagian tumbuhan, magnet dan penyerapan"
      ],
      wa: "Salam, saya nak beli JoMain Sains (RM19)."
    },
    {
      id: "english",
      name: "JoMain English",
      subject: "English",
      level: "tahun1",
      type: "Permainan kuiz",
      price: 19,
      game: "games/english.html",
      img: ["assets/img/eng-1.webp", "assets/img/eng-2.webp"],
      short: "Vocabulary, spelling dan phonics dengan gambar.",
      desc: "Latihan English Year 1 sepenuhnya dalam Bahasa Inggeris, untuk membiasakan anak dengan bahasa itu.",
      features: [
        "Vocabulary: animals, food, school things, body",
        "Spell the word dengan jubin huruf",
        "Phonics: first letter, begins with, rhyming words",
        "Colours dan numbers one to ten"
      ],
      wa: "Salam, saya nak beli JoMain English (RM19)."
    },
    {
      id: "prasekolah",
      name: "JoMain Prasekolah",
      subject: "Huruf dan nombor",
      level: "prasekolah",
      type: "Permainan kuiz",
      price: 19,
      game: "games/prasekolah.html",
      img: ["assets/img/pra-1.webp", "assets/img/pra-2.webp"],
      short: "Kenal huruf, nombor, bentuk dan warna untuk umur 4 hingga 6 tahun.",
      desc: "Persediaan awal sebelum Tahun 1. Sesuai dimainkan bersama ibu bapa atau di tadika.",
      features: [
        "Huruf besar dan huruf kecil, termasuk b, d, p dan q",
        "Huruf pertama perkataan Bahasa Melayu",
        "Kira, padankan dan susun nombor hingga 20",
        "Kenal bentuk dan warna"
      ],
      wa: "Salam, saya nak beli JoMain Prasekolah (RM19)."
    },
    {
      id: "spm-matematik-k2",
      name: "Penyelamat Markah: SPM Matematik Kertas 2",
      subject: "Matematik",
      level: "spm",
      type: "Permainan ulang kaji",
      price: null,
      freeUntil: "2027-01-13T16:00:00Z",
      freeLabel: "PERCUMA hingga 13 Jan",
      isNew: true,
      game: "games/spm-matematik-k2.html",
      img: ["assets/img/spm-mat-1.webp", "assets/img/spm-mat-2.webp"],
      short: "Lima permainan pendek untuk tabiat yang selalu menghilangkan markah dalam Matematik Kertas 2.",
      desc: "Untuk calon SPM. Setiap permainan melatih satu tabiat: menulis jawapan akhir, memplot graf, mencari parameter graf trigonometri, memberi sebab dan membundarkan jawapan. Soalan asli gaya SPM, bukan soalan sebenar SPM. Percuma untuk semua calon yang menduduki semula kertas ini sehingga 13 Jan 2027.",
      features: [
        "5 permainan pendek, 6 soalan setiap pusingan",
        "Bahasa Melayu dengan pilihan English",
        "Sehingga 5 nama pada satu telefon, dengan papan markah",
        "Cabar kawan dengan menghantar markah di WhatsApp"
      ],
      wa: "Salam, saya nak tanya tentang JoMain SPM Matematik Kertas 2 (Penyelamat Markah)."
    },
    {
      id: "spm-sejarah-k1",
      name: "Penyelamat Markah: SPM Sejarah Kertas 1",
      subject: "Sejarah",
      level: "spm",
      type: "Permainan ulang kaji",
      price: null,
      freeUntil: "2027-01-13T16:00:00Z",
      freeLabel: "PERCUMA hingga 13 Jan",
      isNew: true,
      game: "games/spm-sejarah-k1.html",
      img: ["assets/img/spm-sej-1.webp", "assets/img/spm-sej-2.webp"],
      short: "202 soalan Sejarah Kertas 1 yang disemak dengan buku teks KSSM Tingkatan 4 dan 5.",
      desc: "Untuk calon SPM. Lima permainan: Fakta atau Teka, Garis Masa, Gabungan I–IV, Siapa Saya dan Pecut 90 Saat. Pilih bab atau main semua bab. Soalan asli gaya SPM, bukan soalan sebenar SPM. Percuma untuk semua calon yang menduduki semula kertas ini sehingga 13 Jan 2027.",
      features: [
        "202 soalan, 20 bab Tingkatan 4 dan 5",
        "Penjelasan selepas setiap jawapan",
        "Sehingga 5 nama pada satu telefon, dengan papan markah",
        "Cabar kawan dengan menghantar markah di WhatsApp"
      ],
      wa: "Salam, saya nak tanya tentang JoMain SPM Sejarah Kertas 1 (Penyelamat Markah)."
    },
    {
      id: "spm-fizik-k1",
      name: "Penyelamat Markah: SPM Fizik Kertas 1",
      subject: "Fizik",
      level: "spm",
      type: "Permainan ulang kaji",
      price: null,
      freeUntil: "2027-01-13T16:00:00Z",
      freeLabel: "PERCUMA hingga 13 Jan",
      isNew: true,
      game: "games/spm-fizik-k1.html",
      img: ["assets/img/spm-fiz-1.webp", "assets/img/spm-fiz-2.webp"],
      short: "156 soalan Fizik Kertas 1: setiap pengiraan disemak dengan kod, setiap konsep dengan buku teks KSSM.",
      desc: "Untuk calon SPM aliran sains. Lima permainan: Kira Tepat, Konsep Kunci, Jika Digandakan, Unit dan Kuantiti, dan Pecut 90 Saat. Pilihan salah dalam Kira Tepat menerangkan kesilapan yang biasa berlaku. Pilih bab atau main semua bab. Soalan asli gaya SPM, bukan soalan sebenar SPM. Percuma untuk semua calon sehingga 13 Jan 2027.",
      features: [
        "156 soalan, 13 bab Tingkatan 4 dan 5",
        "Penjelasan kesilapan bagi setiap pilihan salah dalam pengiraan",
        "Sehingga 5 nama pada satu telefon, dengan papan markah",
        "Cabar kawan dengan menghantar markah di WhatsApp"
      ],
      wa: "Salam, saya nak tanya tentang JoMain SPM Fizik Kertas 1 (Penyelamat Markah)."
    },
    {
      id: "spm-biologi-k1",
      name: "Penyelamat Markah: SPM Biologi Kertas 1",
      subject: "Biologi",
      level: "spm",
      type: "Permainan ulang kaji",
      price: null,
      freeUntil: "2027-01-19T16:00:00Z",
      freeLabel: "PERCUMA hingga 19 Jan",
      isNew: true,
      game: "games/spm-biologi-k1.html",
      img: ["assets/img/spm-bio-1.webp", "assets/img/spm-bio-2.webp"],
      short: "169 soalan Biologi Kertas 1 meliputi 28 bab, setiap fakta disemak dengan buku teks KSSM.",
      desc: "Untuk calon SPM aliran sains. Lima permainan: Konsep Kunci, Urutan Proses, Gabungan I–IV, Apakah Saya? dan Pecut 90 Saat. Pilih bab atau main semua bab. Soalan asli gaya SPM, bukan soalan sebenar SPM. Percuma untuk semua calon sehingga 19 Jan 2027, sehari selepas kertas Biologi.",
      features: [
        "169 soalan, 28 bab Tingkatan 4 dan 5",
        "Susun langkah proses seperti mitosis, pembekuan darah dan fagositosis",
        "Sehingga 5 nama pada satu telefon, dengan papan markah",
        "Cabar kawan dengan menghantar markah di WhatsApp"
      ],
      wa: "Salam, saya nak tanya tentang JoMain SPM Biologi Kertas 1 (Penyelamat Markah)."
    }
  ],

  bundles: [
    {
      id: "pakej-bm-matematik",
      name: "Pakej BM + Matematik",
      items: ["suku-kata", "matematik"],
      price: 29,
      wa: "Salam, saya nak beli Pakej BM + Matematik (RM29)."
    }
  ],

  passes: [
    {
      id: "pas-tahun1",
      name: "Pas Tahun 1",
      level: "tahun1",
      levels: ["k2027", "tahun1"],  // pas meliputi kedua-dua kumpulan Tahun 1
      price: 69,
      founderPrice: 49,
      founderNote: "Harga pengasas untuk 30 pembeli pertama. Sah sehingga 31 Disember 2027.",
      period: "1 tahun",
      wa: "Salam, saya nak beli Pas Tahun 1 harga pengasas (RM49)."
    }
  ],

  // Permainan percuma (tiada kod akses). Dipaparkan di laman utama dan Sumber percuma.
  freeGames: [
    { url: "games/diagnostik-3m.html", title: "Ujian 3M: Sejauh Mana Saya?", summary: "Ujian 8 minit untuk tahu sama ada anak sedia membaca dan mengira untuk Tahun 1 2027. Dapat laporan dan cadangan latihan serta-merta." }
  ],

  articles: [
    { url: "sumber/bantu-anak-membaca-suku-kata.html", title: "Cara bantu anak membaca suku kata di rumah", summary: "Langkah mudah dari bunyi vokal hingga perkataan pertama, 10 minit sehari." },
    { url: "sumber/aktiviti-matematik-harian.html", title: "Aktiviti matematik harian untuk anak Tahun 1", summary: "Belajar mengira semasa membeli-belah, memasak dan dalam kereta." }
  ],

  freebies: [
    { url: "sumber/lembaran-suku-kata-unit-1.pdf", title: "Lembaran kerja: Suku Kata Unit 1", summary: "Dua halaman PDF untuk dicetak. Unit 1: Keluargaku Sayang, dengan jawapan." }
  ]
};
