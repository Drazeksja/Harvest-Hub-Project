export const penyakitData = [
  {
    id: 1,
    nama: 'Bercak Daun (Leaf Spot)',
    namaIlmiah: 'Cercospora spp.',
    kategori: 'Penyakit Jamur',
    tingkatKeparahan: 'Sedang',
    deskripsi:
      'Penyakit jamur yang menyebabkan bercak-bercak coklat atau hitam pada daun tanaman. Bercak dapat meluas dan menyebabkan daun menguning kemudian rontok.',
    gejala: [
      'Bercak bulat atau tidak beraturan berwarna coklat pada daun',
      'Bercak memiliki tepi gelap dengan bagian tengah lebih terang',
      'Daun menguning di sekitar bercak',
      'Daun rontok prematur pada serangan berat',
      'Pertumbuhan tanaman terhambat'
    ],
    penyebab: [
      'Jamur Cercospora dan genus terkait',
      'Kelembaban tinggi (>80%)',
      'Temperatur 20-30°C',
      'Percikan air hujan atau irigasi overhead',
      'Drainase buruk',
      'Tanaman terlalu rapat'
    ],
    penularan:
      'Spora jamur menyebar melalui percikan air, angin, peralatan pertanian yang terkontaminasi, dan tanaman yang terinfeksi',
    tanaman: ['Tomat', 'Cabai', 'Kentang', 'Bawang', 'Mentimun', 'Kacang-kacangan'],
    pengendalian: {
      pencegahan: [
        'Gunakan varietas tahan penyakit',
        'Jaga jarak tanam yang cukup untuk sirkulasi udara',
        'Hindari irigasi overhead, gunakan drip irrigation',
        'Sanitasi lahan: buang dan bakar tanaman yang terinfeksi',
        'Rotasi tanaman dengan tanaman non-inang',
        'Mulsa untuk mencegah percikan tanah ke daun'
      ],
      pengendalianKimiawi: [
        'Fungisida berbasis tembaga (copper oxychloride)',
        'Mankozeb 80 WP',
        'Klorotalonil 75 WP',
        'Azoksistrobin',
        'Aplikasi preventif setiap 7-10 hari saat cuaca lembab'
      ],
      pengendalianOrganik: [
        'Ekstrak bawang putih + cabai + deterjen',
        'Bacillus subtilis (bio-fungisida)',
        'Trichoderma spp.',
        'Penyemprotan air teh compost',
        'Neem oil 2-3 ml/liter air'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1518978466763-465404f8a66a?q=80&w=400',
    dampakEkonomi: 'Kehilangan hasil 20-40% pada serangan berat, penurunan kualitas produk',
    referensi: 'IPM Guidelines - Plant Pathology Department',
    featured: true,
    createdAt: '2024-01-10'
  },

  {
    id: 2,
    nama: 'Busuk Buah Antraknosa',
    namaIlmiah: 'Colletotrichum spp.',
    kategori: 'Penyakit Jamur',
    tingkatKeparahan: 'Tinggi',
    deskripsi:
      'Penyakit jamur yang menyerang buah menyebabkan busuk dengan bercak cekung berwarna coklat hingga hitam. Sangat merugikan pada tanaman buah-buahan.',
    gejala: [
      'Bercak coklat kehitaman pada buah matang',
      'Bercak cekung dengan tepi jelas',
      'Massa spora berwarna pink/oranye di tengah bercak',
      'Buah membusuk dengan cepat',
      'Dapat menyerang bunga dan daun muda',
      'Buah mengkerut dan mumifikasi'
    ],
    penyebab: [
      'Jamur Colletotrichum gloeosporioides dan C. acutatum',
      'Kelembaban sangat tinggi',
      'Luka pada kulit buah (serangga, gesekan)',
      'Buah yang terlalu matang',
      'Suhu hangat 25-30°C',
      'Hujan berkepanjangan'
    ],
    penularan:
      'Spora menyebar melalui percikan air hujan, serangga vektor, alat panen yang terkontaminasi, dan kontak antar buah',
    tanaman: ['Cabai', 'Mangga', 'Pepaya', 'Pisang', 'Alpukat', 'Strawberry', 'Anggur'],
    pengendalian: {
      pencegahan: [
        'Panen buah sebelum terlalu matang',
        'Hindari luka fisik pada buah',
        'Sanitasi kebun yang baik',
        'Buang buah yang terinfeksi dan busuk',
        'Atur drainase dengan baik',
        'Hindari pemupukan N berlebihan'
      ],
      pengendalianKimiawi: [
        'Azoksistrobin + Difenokonazol',
        'Propineb 70 WP',
        'Mankozeb + Metalaksil',
        'Benomil 50 WP (pra-panen)',
        'Aplikasi saat bunga mekar dan 2 minggu setelahnya'
      ],
      pengendalianOrganik: [
        'Hot water treatment (50°C, 5 menit) pasca panen',
        'Trichoderma harzianum (bio-fungisida)',
        'Ekstrak daun mimba',
        'Penyemprotan susu skim 10%',
        'Perawatan dengan asap belerang'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1615486511484-92e172cc416d?q=80&w=400',
    dampakEkonomi: 'Kerugian mencapai 50-80% pada buah-buahan, penurunan nilai jual drastis',
    referensi: 'Post-Harvest Disease Management Handbook',
    featured: true,
    createdAt: '2024-01-15'
  },

  {
    id: 3,
    nama: 'Layu Fusarium',
    namaIlmiah: 'Fusarium oxysporum',
    kategori: 'Penyakit Jamur',
    tingkatKeparahan: 'Sangat Tinggi',
    deskripsi:
      'Penyakit jamur tanah yang menyerang sistem pembuluh tanaman menyebabkan layu permanen dan kematian. Sangat sulit dikendalikan setelah tanah terinfeksi.',
    gejala: [
      'Daun bagian bawah menguning kemudian layu',
      'Layu satu sisi tanaman (unilateral wilting)',
      'Pembuluh kayu berwarna coklat (terlihat jika batang dipotong)',
      'Tanaman kerdil dan pertumbuhan lambat',
      'Akar membusuk berwarna coklat',
      'Tanaman mati dalam 2-4 minggu'
    ],
    penyebab: [
      'Jamur Fusarium oxysporum (pathotype spesifik)',
      'Tanah terinfeksi (bertahan >10 tahun)',
      'pH tanah rendah (asam)',
      'Nematoda akar yang melukai akar',
      'Suhu tanah 25-28°C',
      'Tanaman stres (kekeringan, pemupukan tidak tepat)'
    ],
    penularan:
      'Jamur bertahan di tanah dalam bentuk klamidospora, menyebar melalui air irigasi, peralatan, dan bibit terinfeksi',
    tanaman: ['Tomat', 'Cabai', 'Terung', 'Pisang', 'Melon', 'Semangka', 'Krisan'],
    pengendalian: {
      pencegahan: [
        'Gunakan varietas resisten',
        'Solarisasi tanah sebelum tanam',
        'Rotasi tanaman dengan famili non-solanaceae',
        'Gunakan bibit sehat bersertifikat',
        'Perbaiki drainase tanah',
        'Hindari luka akar saat transplanting',
        'Aplikasikan kapur pertanian untuk menaikkan pH'
      ],
      pengendalianKimiawi: [
        'Benomil (soil drench)',
        'Thiophanate-methyl',
        'Prochloraz',
        'Efektivitas sangat terbatas untuk Fusarium!',
        'Lebih efektif sebagai preventif pada bibit'
      ],
      pengendalianOrganik: [
        'Trichoderma harzianum + Pseudomonas fluorescens',
        'Kompos matang untuk supresi penyakit',
        'Solarisasi tanah 4-6 minggu',
        'Bacillus subtilis',
        'Mycorrhiza untuk meningkatkan ketahanan tanaman'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1611567149467-9d9484432294?q=80&w=400',
    dampakEkonomi:
      'Kehilangan 100% pada tanaman terinfeksi, kontaminasi tanah jangka panjang, biaya solarisasi tinggi',
    referensi: 'Fusarium Wilt Disease Management - CABI',
    featured: true,
    createdAt: '2024-01-20'
  },

  {
    id: 4,
    nama: 'Virus Keriting Daun Kuning (YLCV)',
    namaIlmiah: 'Begomovirus (Tomato Yellow Leaf Curl Virus)',
    kategori: 'Penyakit Virus',
    tingkatKeparahan: 'Sangat Tinggi',
    deskripsi:
      'Penyakit virus yang ditularkan kutu kebul menyebabkan daun mengkerut, menguning, dan produksi buah menurun drastis.',
    gejala: [
      'Daun muda mengkerut dan menggulung ke atas',
      'Klorosis (menguning) pada daun',
      'Tanaman kerdil (stunting)',
      'Ruas batang memendek',
      'Pembungaan berkurang atau tidak berbunga',
      'Buah kecil dan sedikit',
      'Gejala muncul 2-3 minggu setelah infeksi'
    ],
    penyebab: [
      'Virus TYLCV',
      'Ditularkan oleh kutu kebul (Bemisia tabaci)',
      'Populasi kutu kebul tinggi',
      'Gulma inang virus di sekitar lahan',
      'Cuaca kering dan panas',
      'Tidak ada varietas yang 100% tahan'
    ],
    penularan:
      'Virus ditularkan secara persisten oleh kutu kebul dewasa dan dapat menular seumur hidup vektor',
    tanaman: ['Tomat', 'Cabai', 'Terung', 'Kacang panjang', 'Tanaman Solanaceae'],
    pengendalian: {
      pencegahan: [
        'Gunakan mulsa plastik perak',
        'Pasang yellow sticky trap',
        'Gunakan insect screen pada nursery',
        'Bersihkan gulma sekitar lahan',
        'Tanam barrier crop seperti jagung',
        'Hindari tanam serentak di area luas',
        'Gunakan varietas toleran'
      ],
      pengendalianKimiawi: [
        'Imidakloprid (systemic)',
        'Thiamethoxam',
        'Spiromesifen (IGR)',
        'Pymetrozine',
        'Rotasi insektisida untuk mencegah resistensi'
      ],
      pengendalianOrganik: [
        'Minyak nimba 5ml/L',
        'Ekstrak bawang putih + cabai',
        'Sabun insektisida',
        'Pelepasan parasitoid Encarsia formosa',
        'Pelepasan predator kepik & lacewing',
        'Cabut tanaman terinfeksi berat'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?q=80&w=400',
    dampakEkonomi: 'Kehilangan hasil 50-100% terutama jika infeksi terjadi di fase awal',
    referensi: 'TYLCV Management Guidelines - FAO',
    featured: false,
    createdAt: '2024-02-01'
  },

  {
    id: 5,
    nama: 'Hawar Daun Bakteri',
    namaIlmiah: 'Xanthomonas campestris pv. oryzae',
    kategori: 'Penyakit Bakteri',
    tingkatKeparahan: 'Tinggi',
    deskripsi:
      'Penyakit bakteri pada padi menyebabkan hawar dengan pola khas dari ujung daun dan dapat menyebabkan puso.',
    gejala: [
      'Bercak basah pada daun muda',
      'Hawar dimulai dari ujung atau tepi daun',
      'Daun menguning kemudian coklat mengering',
      'Eksudat bakteri (ooze) berwarna kuning',
      'Seluruh daun mengering pada serangan berat',
      'Malai menjadi hampa'
    ],
    penyebab: [
      'Bakteri Xanthomonas oryzae pv. oryzae',
      'Kelembaban >90%',
      'Suhu 25-30°C',
      'Pemupukan N berlebihan',
      'Luka pada daun',
      'Varietas rentan'
    ],
    penularan:
      'Menyebar melalui air, angin, alat pertanian, dan benih yang terkontaminasi',
    tanaman: ['Padi', 'Jagung', 'Tebu'],
    pengendalian: {
      pencegahan: [
        'Gunakan varietas tahan seperti IR64, Ciherang, Mekongga',
        'Benih sehat bersertifikat',
        'Atur jarak tanam tidak rapat',
        'Pemupukan N berimbang',
        'Drainase baik',
        'Sanitasikan jerami terinfeksi'
      ],
      pengendalianKimiawi: [
        'Copper hydroxide',
        'Streptomycin sulfate 20 WP',
        'Oksitetrasiklin',
        'Aplikasi awal gejala, ulangi setiap 7-10 hari'
      ],
      pengendalianOrganik: [
        'Pseudomonas fluorescens',
        'Bacillus subtilis',
        'Ekstrak daun sirih + bawang putih',
        'Rendam benih air panas (52-54°C, 15 menit)'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1536147116438-62679a5e01f2?q=80&w=400',
    dampakEkonomi: 'Kehilangan hasil 20-70% tergantung fase dan tingkat infeksi',
    referensi: 'Bacterial Blight Management - IRRI',
    featured: true,
    createdAt: '2024-02-05'
  },

  {
    id: 6,
    nama: 'Kudis Buah (Scab)',
    namaIlmiah: 'Elsinoe spp., Sphaceloma spp.',
    kategori: 'Penyakit Jamur',
    tingkatKeparahan: 'Sedang',
    deskripsi:
      'Penyakit jamur yang menyebabkan bercak kasar seperti kutil pada buah, daun, dan ranting.',
    gejala: [
      'Bercak kecil berwarna kuning pada buah muda',
      'Bercak berkembang menjadi kutil coklat kelabu',
      'Permukaan buah kasar dan pecah-pecah',
      'Daun dengan bercak tepi naik',
      'Ranting kulit mengelupas',
      'Buah cacat dan pertumbuhan terhambat'
    ],
    penyebab: [
      'Jamur Elsinoe spp. dan Sphaceloma spp.',
      'Kelembaban tinggi',
      'Suhu 20-25°C',
      'Buah/daun muda rentan',
      'Percikan air hujan',
      'Kebun tidak terawat'
    ],
    penularan:
      'Spora menyebar melalui percikan air, angin, dan serangga. Jamur bertahan pada ranting dan daun terinfeksi',
    tanaman: ['Jeruk', 'Mangga', 'Apel', 'Pir', 'Jambu', 'Markisa'],
    pengendalian: {
      pencegahan: [
        'Pemangkasan untuk sirkulasi udara',
        'Buang ranting terinfeksi',
        'Sanitasi kebun',
        'Hindari pemupukan N berlebih',
        'Drainase baik',
        'Gunakan varietas tahan'
      ],
      pengendalianKimiawi: [
        'Fungisida tembaga',
        'Benomil 50 WP',
        'Difenokonazol',
        'Mankozeb 80 WP',
        'Aplikasi 2-3 minggu saat musim hujan',
        'Hentikan 2 minggu sebelum panen'
      ],
      pengendalianOrganik: [
        'Bordeaux mixture',
        'Sulfur kapur',
        'Bacillus subtilis',
        'Kompos tea',
        'Trichoderma spp.'
      ]
    },
    foto: 'https://images.unsplash.com/photo-1596436089016-3b324027d534?q=80&w=400',
    dampakEkonomi: 'Kehilangan nilai jual 40-60% karena buah cacat',
    referensi: 'Citrus Scab Disease Management - University of Florida',
    featured: false,
    createdAt: '2024-02-10'
  }
];
