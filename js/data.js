(function () {
  const CATEGORIES = [
    {
      id: "asrama",
      code: "AS",
      name: "Anak Asrama",
      short: "Asrama",
      bg: "#E9F2ED",
      fg: "#2E5B49",
      desc: "Perlengkapan kamar, laundry, dan kebutuhan harian penghuni Asrama ITS."
    },
    {
      id: "kos",
      code: "KO",
      name: "Anak Kos",
      short: "Anak Kos",
      bg: "#EAF0F5",
      fg: "#3B5B75",
      desc: "Kebutuhan praktis anak kos sekitar Keputih, Gebang, dan Mulyosari."
    },
    {
      id: "kuliah",
      code: "KU",
      name: "Kuliah",
      short: "Kuliah",
      bg: "#F8F2E4",
      fg: "#7E602D",
      desc: "ATK, notebook, tas kuliah, dan perlengkapan penunjang perkuliahan."
    },
    {
      id: "praktikum",
      code: "PR",
      name: "Praktikum",
      short: "Praktikum",
      bg: "#ECEFF5",
      fg: "#465275",
      desc: "Jas lab, modul cetak, kalkulator teknik, dan perlengkapan praktikum."
    },
    {
      id: "organisasi",
      code: "OR",
      name: "Organisasi",
      short: "Organisasi",
      bg: "#F5ECEF",
      fg: "#7A495B",
      desc: "Atribut himpunan, ID card, banner, cetak proposal, dan konsumsi rapat."
    },
    {
      id: "makanan",
      code: "MA",
      name: "Makanan",
      short: "Makanan",
      bg: "#F7EFE8",
      fg: "#7C5132",
      desc: "Menu hemat mahasiswa dari kantin dan warung UMKM sekitar ITS."
    },
    {
      id: "maba",
      code: "MB",
      name: "Mahasiswa Baru",
      short: "Maba",
      bg: "#E7F2F0",
      fg: "#2A5C57",
      desc: "Jadwal orientasi, checklist wajib, pakaian ospek, dan antar jemput maba."
    },
    {
      id: "harian",
      code: "KH",
      name: "Kebutuhan Harian & Jasa",
      short: "Harian",
      bg: "#F1EEF5",
      fg: "#5B4A73",
      desc: "Laundry kiloan, print dokumen, galon air, dan jasa lokal cepat."
    }
  ];

  const SELLERS = [
    {
      id: "sel-asrama",
      name: "Asrama Supply ITS",
      owner: "Pak Hendra",
      location: "Area Asrama ITS Sukolilo",
      category: "Anak Asrama & Kos",
      verified: true,
      status: "verified",
      rating: 4.8,
      joinedMonth: "Bulan 1 (Bebas Admin)"
    },
    {
      id: "sel-stationery",
      name: "Stationery ITS",
      owner: "Bu Ratna",
      location: "Jl. Teknik Mesin, Kampus ITS",
      category: "Kuliah & Praktikum",
      verified: true,
      status: "verified",
      rating: 4.9,
      joinedMonth: "Bulan 1 (Bebas Admin)"
    },
    {
      id: "sel-seragam",
      name: "Seragam Kampus Surabaya",
      owner: "Mas Dimas",
      location: "Keputih Tegal Timur No. 18",
      category: "Pakaian Ospek & Kuliah",
      verified: true,
      status: "verified",
      rating: 4.7,
      joinedMonth: "Bulan 1 (Bebas Admin)"
    },
    {
      id: "sel-warung",
      name: "Warung Mbak Yanti Gebang",
      owner: "Mbak Yanti",
      location: "Gebang Kidul No. 42",
      category: "Makanan & Konsumsi",
      verified: true,
      status: "verified",
      rating: 4.9,
      joinedMonth: "Bulan 2"
    },
    {
      id: "sel-laundry",
      name: "Bersih Kilat Laundry Asrama",
      owner: "Mbak Sari",
      location: "Gerbang Asrama Mahasiswa ITS",
      category: "Jasa Laundry",
      verified: true,
      status: "verified",
      rating: 4.8,
      joinedMonth: "Bulan 1 (Bebas Admin)"
    },
    {
      id: "sel-print",
      name: "Keputih Print & Copy",
      owner: "Mas Rizal",
      location: "Jl. Arif Rahman Hakim No. 12",
      category: "Percetakan & Organisasi",
      verified: true,
      status: "verified",
      rating: 4.7,
      joinedMonth: "Bulan 2"
    },
    {
      id: "sel-trans",
      name: "TransMaba Surabaya",
      owner: "Koordinator Mitra ITS",
      location: "Posko Kedatangan ITS Sukolilo",
      category: "Transportasi & Survey Kos",
      verified: true,
      status: "verified",
      rating: 4.8,
      joinedMonth: "Bulan 1 (Bebas Admin)"
    },
    {
      id: "sel-pending-1",
      name: "Kantin Teknik Jaya",
      owner: "Pak Budi",
      location: "Kantin Pusat ITS Stand 7",
      category: "Makanan",
      verified: false,
      status: "pending",
      rating: 4.5,
      joinedMonth: "Menunggu Verifikasi"
    },
    {
      id: "sel-pending-2",
      name: "KosMart Sukolilo",
      owner: "Ibu Dewi",
      location: "Jl. Kejawan Gebang No. 9",
      category: "Anak Kos & Harian",
      verified: false,
      status: "pending",
      rating: 4.6,
      joinedMonth: "Menunggu Verifikasi"
    }
  ];

  const PRODUCTS = [
    {
      id: "prd-1",
      title: "Hanger Anti-Slip 10 pcs",
      category: "asrama",
      sellerId: "sel-asrama",
      price: 22000,
      originalPrice: 26000,
      stock: 56,
      rating: 4.8,
      sold: 142,
      isBundle: false,
      isService: false,
      svgType: "hanger",
      image: "img/prd-1.jpg",
      desc: "Set 10 gantungan baju anti-slip warna pastel, kuat menahan jas almamater dan kemeja.",
      usage: "Wajib punya untuk penghuni Asrama ITS agar lemari tetap rapi dan baju tidak mudah jatuh."
    },
    {
      id: "prd-2",
      title: "Keranjang Laundry Lipat",
      category: "asrama",
      sellerId: "sel-asrama",
      price: 38500,
      originalPrice: 45000,
      stock: 42,
      rating: 4.7,
      sold: 118,
      isBundle: false,
      isService: false,
      svgType: "basket",
      image: "img/prd-2.jpg",
      desc: "Keranjang baju kotor lipat bahan jaring breathable, ringan dibawa ke area laundry asrama.",
      usage: "Memudahkan penyimpanan pakaian kotor di kamar asrama/kos tanpa memakan banyak ruang."
    },
    {
      id: "prd-3",
      title: "Set Ember & Gayung Pastel",
      category: "asrama",
      sellerId: "sel-asrama",
      price: 29000,
      originalPrice: 34000,
      stock: 22,
      rating: 4.6,
      sold: 95,
      isBundle: false,
      isService: false,
      svgType: "bucket",
      image: "img/prd-3.jpg",
      desc: "Ember 18 liter tebal lengkap dengan gayung serasi warna mint pastel.",
      usage: "Praktis untuk keperluan mandi, merendam pakaian, atau bersih-bersih kamar asrama."
    },
    {
      id: "prd-4",
      title: "Organizer Bawah Tempat Tidur",
      category: "asrama",
      sellerId: "sel-asrama",
      price: 54000,
      originalPrice: 65000,
      stock: 18,
      rating: 4.9,
      sold: 76,
      isBundle: false,
      isService: false,
      svgType: "organizer",
      image: "img/prd-4.jpg",
      desc: "Kotak penyimpanan lipat transparan dengan ritsleting untuk menyimpan sepatu, sprei, dan buku.",
      usage: "Memaksimalkan ruang di bawah ranjang kamar Asrama Mahasiswa ITS."
    },
    {
      id: "prd-5",
      title: "Notebook & Marker Set",
      category: "kuliah",
      sellerId: "sel-stationery",
      price: 32000,
      originalPrice: 38000,
      stock: 64,
      rating: 4.9,
      sold: 210,
      isBundle: false,
      isService: false,
      svgType: "notebook",
      image: "img/prd-5.jpg",
      desc: "Buku catatan B5 grid 120 halaman + 4 highlighter pastel + 2 pulpen gel 0.5mm.",
      usage: "Ideal untuk mencatat materi kalkulus, fisika, dan manajemen bisnis di kelas."
    },
    {
      id: "prd-6",
      title: "Kemeja Putih Formal Lengan Panjang",
      category: "maba",
      sellerId: "sel-seragam",
      price: 89000,
      originalPrice: 105000,
      stock: 38,
      rating: 4.8,
      sold: 184,
      isBundle: false,
      isService: false,
      svgType: "shirt",
      image: "img/prd-6.jpg",
      desc: "Kemeja katun oxfort adem tidak menerawang, potongan rapi standar kegiatan ospek ITS.",
      usage: "Seragam wajib untuk rangkaian orientasi mahasiswa baru, seminar, dan presentasi kuliah."
    },
    {
      id: "prd-7",
      title: "Celana Kain Hitam Regular",
      category: "maba",
      sellerId: "sel-seragam",
      price: 105000,
      originalPrice: 120000,
      stock: 27,
      rating: 4.7,
      sold: 151,
      isBundle: false,
      isService: false,
      svgType: "pants",
      image: "img/prd-7.jpg",
      desc: "Celana bahan semi-wool hitam pekat tidak mudah kusut, tersedia ukuran 28–36.",
      usage: "Pasangan resmi kemeja putih saat PKKMB, orientasi fakultas, dan sidang."
    },
    {
      id: "prd-8",
      title: "Sepatu Pantofel Hitam",
      category: "maba",
      sellerId: "sel-seragam",
      price: 149000,
      originalPrice: 175000,
      stock: 19,
      rating: 4.7,
      sold: 89,
      isBundle: false,
      isService: false,
      svgType: "shoes",
      image: "img/prd-8.jpg",
      desc: "Pantofel hitam sol empuk anti-licin, nyaman dipakai jalan keliling area kampus ITS.",
      usage: "Memenuhi standar dresscode kegiatan orientasi kampus dan acara formal himpunan."
    },
    {
      id: "prd-9",
      title: "Tas Kuliah & Stationery Kit",
      category: "kuliah",
      sellerId: "sel-stationery",
      price: 135000,
      originalPrice: 165000,
      stock: 30,
      rating: 4.9,
      sold: 124,
      isBundle: false,
      isService: false,
      svgType: "bag",
      image: "img/prd-9.jpg",
      desc: "Ransel laptop 15.6 inch water-resistant lengkap dengan tempat botol dan bonus map dokumen.",
      usage: "Muat laptop, buku diktat, dan jas hujan untuk mobilitas harian di kampus Sukolilo."
    },
    {
      id: "prd-10",
      title: "Antar Jemput Kedatangan Maba",
      category: "maba",
      sellerId: "sel-trans",
      price: 45000,
      originalPrice: 55000,
      stock: 99,
      rating: 4.9,
      sold: 67,
      isBundle: false,
      isService: true,
      svgType: "transport",
      image: "img/prd-10.jpg",
      desc: "Jasa penjemputan dari Stasiun Gubeng / Pasar Turi / Terminal Bungurasih langsung ke Asrama ITS atau kos.",
      usage: "Membantu mahasiswa baru perantau yang membawa koper besar agar aman sampai tujuan."
    },
    {
      id: "prd-11",
      title: "Kabel Ekstensi 4 Lubang 3 Meter SNI",
      category: "kos",
      sellerId: "sel-asrama",
      price: 42000,
      originalPrice: 49000,
      stock: 34,
      rating: 4.8,
      sold: 163,
      isBundle: false,
      isService: false,
      svgType: "plug",
      image: "img/prd-11.jpg",
      desc: "Stop kontak saklar individual berstandar SNI, kabel tebal aman untuk laptop dan kipas.",
      usage: "Solusi colokan terbatas di kamar asrama maupun kos mahasiswa."
    },
    {
      id: "prd-12",
      title: "Jas Laboratorium Putih Lengan Panjang",
      category: "praktikum",
      sellerId: "sel-seragam",
      price: 95000,
      originalPrice: 110000,
      stock: 40,
      rating: 4.8,
      sold: 198,
      isBundle: false,
      isService: false,
      svgType: "labcoat",
      image: "img/prd-12.jpg",
      desc: "Jas lab bahan drill tebal dengan 3 saku fungsional, ukuran S hingga XXL.",
      usage: "Wajib digunakan mahasiswa teknik dan sains saat praktikum Kimia, Fisika, atau Biologi."
    },
    {
      id: "prd-13",
      title: "Kalkulator Ilmiah FX-991 ClassWiz",
      category: "praktikum",
      sellerId: "sel-stationery",
      price: 215000,
      originalPrice: 245000,
      stock: 16,
      rating: 5.0,
      sold: 84,
      isBundle: false,
      isService: false,
      svgType: "calculator",
      image: "img/prd-13.jpg",
      desc: "Kalkulator scientific 552 fungsi untuk perhitungan matriks, integral, dan statistika teknik.",
      usage: "Penunjang utama praktikum, kuis, dan ujian mata kuliah eksakta & teknik."
    },
    {
      id: "prd-14",
      title: "Paket Cetak Laporan Praktikum + Jilid Mika",
      category: "praktikum",
      sellerId: "sel-print",
      price: 15000,
      originalPrice: 18000,
      stock: 99,
      rating: 4.8,
      sold: 312,
      isBundle: false,
      isService: true,
      svgType: "print",
      image: "img/prd-14.jpg",
      desc: "Layanan print hingga 40 halaman HVS 80gr + cover warna + jilid lakban/spiral cepat 1 jam.",
      usage: "Tinggal kirim file via catatan pesanan, siap diambil di titik pickup atau antar ke kos."
    },
    {
      id: "prd-15",
      title: "Lanyard & Card Holder Panitia (Custom)",
      category: "organisasi",
      sellerId: "sel-print",
      price: 18000,
      originalPrice: 22000,
      stock: 150,
      rating: 4.8,
      sold: 270,
      isBundle: false,
      isService: false,
      svgType: "lanyard",
      image: "img/prd-15.jpg",
      desc: "Tali lanyard tisu 2cm cetak full color + case mika transparan untuk panitia UKM/himpunan.",
      usage: "Kebutuhan identitas panitia event kampus, seminar nasional, dan kepengurusan himpunan."
    },
    {
      id: "prd-16",
      title: "Papan Nama Meja & Sertifikat Acara (10 set)",
      category: "organisasi",
      sellerId: "sel-print",
      price: 45000,
      originalPrice: 55000,
      stock: 60,
      rating: 4.7,
      sold: 54,
      isBundle: false,
      isService: true,
      svgType: "certificate",
      image: "img/prd-16.jpg",
      desc: "Cetak 10 sertifikat kertas Linen 230gr + 10 nametag meja acara organisasi mahasiswa.",
      usage: "Mempercepat pengadaan logistik divisi acara dan kesekretariatan panitia ITS."
    },
    {
      id: "prd-17",
      title: "Nasi Ayam Geprek Sambal Matah + Es Teh",
      category: "makanan",
      sellerId: "sel-warung",
      price: 16000,
      originalPrice: 19000,
      stock: 45,
      rating: 4.9,
      sold: 420,
      isBundle: false,
      isService: false,
      svgType: "food",
      image: "img/ayam-geprek.jpg",
      desc: "Porsi kenyang mahasiswa: nasi hangat, ayam krispi fillet, sambal matah segar, dan es teh manis.",
      usage: "Makan siang cepat dan hemat di sela jadwal kuliah padat atau lembur tugas."
    },
    {
      id: "prd-18",
      title: "Snack Box Rapat Himpunan (Isi 4 Kue + Air)",
      category: "makanan",
      sellerId: "sel-warung",
      price: 12000,
      originalPrice: 14500,
      stock: 120,
      rating: 4.8,
      sold: 265,
      isBundle: false,
      isService: false,
      svgType: "snackbox",
      image: "img/prd-18.jpg",
      desc: "Kotak konsumsi rapat berisi risol mayo, lemper ayam, brownies, dan air mineral gelas.",
      usage: "Siap antar tepat waktu ke sekretariat himpunan atau ruang rapat gedung jurusan ITS."
    },
    {
      id: "prd-19",
      title: "Laundry Kiloan Express 24 Jam (Per 3 Kg)",
      category: "harian",
      sellerId: "sel-laundry",
      price: 21000,
      originalPrice: 24000,
      stock: 99,
      rating: 4.9,
      sold: 380,
      isBundle: false,
      isService: true,
      svgType: "laundry",
      image: "img/laundry-kiloan.jpg",
      desc: "Cuci, kering, setrika rapi dan wangi tahan lama (3 kg). Antar jemput gratis ke Asrama ITS.",
      usage: "Solusi rutin mingguan untuk mahasiswa asrama dan kos yang sibuk kuliah & praktikum."
    },
    {
      id: "prd-20",
      title: "Survey Lokasi Kos Sekitar ITS (Pendampingan)",
      category: "kos",
      sellerId: "sel-trans",
      price: 35000,
      originalPrice: 45000,
      stock: 40,
      rating: 4.8,
      sold: 49,
      isBundle: false,
      isService: true,
      svgType: "house",
      image: "img/prd-20.jpg",
      desc: "Pendampingan cek 4 titik kos area Keputih/Gebang/Mulyosari lengkap dengan video & cek fasilitas.",
      usage: "Cocok untuk mahasiswa rantau yang belum sempat survei langsung sebelum pindah ke Surabaya."
    },
    {
      id: "prd-21",
      title: "Set Alat Makan & Tumbler Anti-Tumpah",
      category: "harian",
      sellerId: "sel-asrama",
      price: 39000,
      originalPrice: 48000,
      stock: 31,
      rating: 4.7,
      sold: 109,
      isBundle: false,
      isService: false,
      svgType: "tumbler",
      image: "img/prd-21.jpg",
      desc: "Botol minum 650ml BPA-free + kotak makan sekat + sendok garpu stainless dengan pouch.",
      usage: "Hemat pengeluaran harian dengan membawa bekal dan isi ulang air minum di kampus."
    },
    // 4 PAKET KEBUTUHAN (BUNDLES)
    {
      id: "pkg-1",
      title: "Paket Anak Asrama Lengkap",
      category: "asrama",
      sellerId: "sel-asrama",
      price: 118000,
      originalPrice: 148000,
      stock: 25,
      rating: 4.9,
      sold: 134,
      isBundle: true,
      isService: false,
      svgType: "bundle-asrama",
      bundleImages: ["img/prd-1.jpg", "img/prd-2.jpg", "img/prd-3.jpg", "img/prd-11.jpg"],
      bundleItems: [
        "Hanger Anti-Slip 10 pcs",
        "Keranjang Laundry Lipat",
        "Set Ember & Gayung Pastel",
        "Kabel Ekstensi 4 Lubang 3 Meter SNI",
        "Sapu & Pengki Mini Kamar"
      ],
      desc: "Paket bundling hemat 20% khusus mahasiswa baru penghuni Asrama ITS. Sekali checkout langsung beres!",
      usage: "Memenuhi 5 perlengkapan kamar paling mendesak di hari pertama masuk asrama."
    },
    {
      id: "pkg-2",
      title: "Paket Anak Kuliah Siap Semester",
      category: "kuliah",
      sellerId: "sel-stationery",
      price: 149000,
      originalPrice: 185000,
      stock: 28,
      rating: 4.9,
      sold: 112,
      isBundle: true,
      isService: false,
      svgType: "bundle-kuliah",
      bundleImages: ["img/prd-9.jpg", "img/prd-5.jpg", "img/prd-13.jpg", "img/prd-14.jpg"],
      bundleItems: [
        "Tas Kuliah Anti-Air 15.6 inch",
        "Notebook B5 Grid 120 Hal (2 pcs)",
        "Set Pulpen Gel & Highlighter Pastel",
        "Sticky Notes & Map Dokumen Kuliah"
      ],
      desc: "Bundling perlengkapan kuliah lengkap dengan potongan harga khusus mahasiswa ITS.",
      usage: "Siap mengikuti perkuliahan minggu pertama tanpa perlu beli ATK secara terpisah."
    },
    {
      id: "pkg-3",
      title: "Paket Anak Kos Praktis",
      category: "kos",
      sellerId: "sel-asrama",
      price: 112000,
      originalPrice: 139000,
      stock: 20,
      rating: 4.8,
      sold: 87,
      isBundle: true,
      isService: false,
      svgType: "bundle-kos",
      bundleImages: ["img/prd-4.jpg", "img/prd-21.jpg", "img/prd-11.jpg", "img/prd-2.jpg"],
      bundleItems: [
        "Organizer Bawah Tempat Tidur",
        "Set Alat Makan & Tumbler Anti-Tumpah",
        "Kabel Ekstensi 4 Lubang SNI",
        "Lap Microfiber & Cairan Pembersih Kamar"
      ],
      desc: "Paket ringkas perlengkapan kamar dan alat makan sehari-hari untuk anak kos sekitar ITS.",
      usage: "Praktis untuk mahasiswa rantau yang baru menempati kamar kos di Keputih atau Gebang."
    },
    {
      id: "pkg-4",
      title: "Paket Siap Ospek Maba ITS",
      category: "maba",
      sellerId: "sel-seragam",
      price: 299000,
      originalPrice: 365000,
      stock: 24,
      rating: 4.9,
      sold: 165,
      isBundle: true,
      isService: false,
      svgType: "bundle-maba",
      image: "img/paket-maba.jpg",
      imgFit: "contain",
      bundleItems: [
        "Kemeja Putih Formal Lengan Panjang",
        "Celana Kain Hitam Regular / Rok Wiru",
        "Sepatu Pantofel Hitam",
        "Dasi Hitam + Ikat Pinggang + Kaos Kaki"
      ],
      desc: "Satu paket lengkap pakaian wajib kegiatan orientasi mahasiswa baru ITS hemat Rp66.000.",
      usage: "Memastikan pakaian orientasi kampus, fakultas, dan departemen terpenuhi dalam satu pesanan."
    }
  ];

  const MABA_EVENTS = [
    {
      id: "evt-institut",
      level: "Institut",
      badge: "Tingkat Institut - Simulasi",
      title: "Simulasi Orientasi Kampus",
      date: "Tanggal simulasi, 06.00 WIB",
      location: "Area Kampus ITS Sukolilo",
      summary: "Contoh informasi kegiatan pengenalan lingkungan kampus untuk membantu mahasiswa baru memahami format agenda.",
      checklist: [
        { id: "chk-1", label: "Identitas peserta & kartu registrasi" },
        { id: "chk-2", label: "Alat tulis pribadi & buku saku" },
        { id: "chk-3", label: "Botol minum / tumbler pribadi" },
        { id: "chk-4", label: "Kemeja putih & celana hitam sesuai ketentuan" }
      ],
      announcement: "Bukan data pengumuman resmi. Selalu periksa kanal resmi ITS dan penyelenggara sebelum mengikuti kegiatan.",
      productIds: ["pkg-4", "prd-6", "prd-7", "prd-21"]
    },
    {
      id: "evt-fakultas",
      level: "Fakultas",
      badge: "Tingkat Fakultas - Simulasi",
      title: "Simulasi Pengenalan Fakultas",
      date: "Tanggal simulasi, 08.00 WIB",
      location: "Lokasi contoh: Gedung Fakultas",
      summary: "Pengenalan sistem akademik fakultas, layanan kemahasiswaan, dan tur fasilitas laboratorium.",
      checklist: [
        { id: "chk-5", label: "Tas kuliah & notebook catatan" },
        { id: "chk-6", label: "Sepatu pantofel hitam atau sepatu tertutup rapi" },
        { id: "chk-7", label: "Modul pengenalan fakultas (hasil cetak)" }
      ],
      announcement: "Jadwal di atas bersifat simulasi edukatif fitur KEBUTIN.",
      productIds: ["prd-8", "prd-9", "prd-5", "prd-14"]
    },
    {
      id: "evt-departemen",
      level: "Departemen",
      badge: "Tingkat Departemen - Simulasi",
      title: "Simulasi Orientasi Departemen",
      date: "Tanggal simulasi, 10.00 WIB",
      location: "Lokasi contoh: Ruang Kuliah Departemen",
      summary: "Pengenalan kurikulum departemen, himpunan mahasiswa, dan persiapan praktikum semester 1.",
      checklist: [
        { id: "chk-8", label: "Lanyard & tanda pengenal peserta" },
        { id: "chk-9", label: "Perlengkapan praktikum dasar (jika ada)" },
        { id: "chk-10", label: "Alat tulis & kalkulator" }
      ],
      announcement: "Pastikan menghubungi kakak tingkat pendamping atau kanal resmi departemen masing-masing.",
      productIds: ["prd-12", "prd-13", "prd-15", "pkg-2"]
    }
  ];

  const PICKUP_POINTS = [
    { id: "pk-1", name: "Lobby Asrama Putri ITS", area: "Asrama ITS Sukolilo", hours: "08.00 – 21.00 WIB", active: true },
    { id: "pk-2", name: "Lobby Asrama Putra ITS", area: "Asrama ITS Sukolilo", hours: "08.00 – 21.00 WIB", active: true },
    { id: "pk-3", name: "Kantin Pusat ITS (Titik KEBUTIN)", area: "Kampus ITS Tengah", hours: "07.30 – 17.30 WIB", active: true },
    { id: "pk-4", name: "Perpustakaan Pusat ITS", area: "Area Akademik Utama", hours: "08.00 – 19.00 WIB", active: true },
    { id: "pk-5", name: "Tower 2 ITS", area: "Gedung Riset & Rektorat", hours: "08.00 – 17.00 WIB", active: true }
  ];

  const VOUCHERS = [
    { code: "MABAITS20", title: "Diskon Maba 20%", desc: "Potongan 20% hingga Rp25.000 untuk pengguna baru", type: "percent", value: 20, maxDiscount: 25000, minSpend: 30000 },
    { code: "GRATISONGKIR", title: "Gratis Ongkir ITS", desc: "Potongan biaya kirim Rp5.000 area Kampus ITS", type: "shipping", value: 5000, maxDiscount: 5000, minSpend: 0 },
    { code: "REFERRAL10K", title: "Bonus Referral Rp10.000", desc: "Potongan langsung Rp10.000 untuk transaksi minimal Rp50.000", type: "flat", value: 10000, maxDiscount: 10000, minSpend: 50000 }
  ];

  const INITIAL_REVIEWS = [
    {
      id: "rev-1",
      productId: "prd-1",
      sellerId: "sel-asrama",
      userName: "Raka Pratama",
      rating: 5,
      comment: "Hangernya kokoh banget, jas almamater aman nggak melorot. Pengantaran ke Asrama Putra cepat!",
      date: "24 Nov 2026"
    },
    {
      id: "rev-2",
      productId: "prd-2",
      sellerId: "sel-asrama",
      userName: "Sinta Dewi",
      rating: 5,
      comment: "Praktis bisa dilipat kalau lagi kosong. Pas banget ukuran kamarnya.",
      date: "25 Nov 2026"
    },
    {
      id: "rev-3",
      productId: "pkg-1",
      sellerId: "sel-asrama",
      userName: "Naufal Hakim",
      rating: 5,
      comment: "Sebagai maba rantau sangat terbantu. Sekali pesan semua perlengkapan kamar asrama langsung datang.",
      date: "23 Nov 2026"
    },
    {
      id: "rev-4",
      productId: "prd-6",
      sellerId: "sel-seragam",
      userName: "Aulia Rahma",
      rating: 5,
      comment: "Bahannya adem dipakai seharian waktu orientasi kampus, jahitannya rapi.",
      date: "22 Nov 2026"
    }
  ];

  const INITIAL_ORDERS = [
    {
      id: "KBT-261127-0192",
      createdAt: "27 Nov 2026, 14:15",
      buyerName: "Naya Azzahra",
      buyerNrp: "5031251088",
      sellerId: "sel-asrama",
      items: [
        { productId: "prd-2", title: "Keranjang Laundry Lipat", price: 38500, qty: 1 }
      ],
      deliveryMethod: "delivery",
      deliveryLocation: "Asrama Putri ITS, Blok C",
      paymentMethod: "QRIS",
      subtotal: 38500,
      shippingFee: 5000,
      discount: 0,
      total: 43500,
      status: "Diproses",
      reviewed: false
    },
    {
      id: "KBT-261125-0148",
      createdAt: "25 Nov 2026, 10:30",
      buyerName: "Naya Azzahra",
      buyerNrp: "5031251088",
      sellerId: "sel-stationery",
      items: [
        { productId: "prd-5", title: "Notebook & Marker Set", price: 32000, qty: 1 }
      ],
      deliveryMethod: "pickup",
      deliveryLocation: "Lobby Asrama Putri ITS",
      paymentMethod: "E-Wallet (GoPay/OVO/Dana)",
      subtotal: 32000,
      shippingFee: 0,
      discount: 0,
      total: 32000,
      status: "Selesai",
      reviewed: false
    },
    {
      id: "KBT-261120-0089",
      createdAt: "20 Nov 2026, 16:05",
      buyerName: "Naya Azzahra",
      buyerNrp: "5031251088",
      sellerId: "sel-asrama",
      items: [
        { productId: "prd-1", title: "Hanger Anti-Slip 10 pcs", price: 22000, qty: 2 }
      ],
      deliveryMethod: "pickup",
      deliveryLocation: "Lobby Asrama Putri ITS",
      paymentMethod: "QRIS",
      subtotal: 44000,
      shippingFee: 0,
      discount: 8800,
      total: 35200,
      status: "Selesai",
      reviewed: true
    }
  ];

  const INITIAL_COMPLAINTS = [
    {
      id: "CMP-01",
      orderId: "KBT-261125-0148",
      userName: "Naya Azzahra",
      subject: "Penambahan rak khusus pickup di Lobby Asrama Putri",
      message: "Mohon penanda titik pickup KEBUTIN diperjelas di dekat meja satpam agar mudah ditemukan saat sore.",
      status: "Ditangani",
      adminNote: "Sedang dikoordinasikan dengan pengelola Asrama Putri ITS untuk pemasangan standing banner QR.",
      createdAt: "26 Nov 2026"
    },
    {
      id: "CMP-02",
      orderId: "KBT-261120-0089",
      userName: "Bagas Adi",
      subject: "Konfirmasi varian warna ember asrama",
      message: "Penjual cepat merespons, hanya ingin fitur catatan warna lebih terlihat di checkout.",
      status: "Selesai",
      adminNote: "Catatan pesanan sudah diaktifkan di halaman Checkout KEBUTIN.",
      createdAt: "24 Nov 2026"
    }
  ];

  const INITIAL_USER = {
    isLoggedIn: true,
    name: "Naya Azzahra",
    nrp: "5031251088",
    email: "naya.azzahra@its.ac.id",
    phone: "0812-3456-7890",
    faculty: "Fakultas Desain Kreatif dan Bisnis Digital",
    isPremium: false,
    referralCode: "KEBUTIN-NAYA",
    addresses: [
      "Asrama Putri ITS, Blok C",
      "Kos Keputih Tegal Timur Gg. II No. 14",
      "Gedung Departemen Manajemen Bisnis ITS"
    ],
    activeAddress: "Asrama Putri ITS, Blok C"
  };

  function renderProductSvg(type) {
    const palettes = {
      hanger: ["#EEF4F1", "#2E5B49", "#C89747"],
      basket: ["#F5ECEF", "#7A495B", "#C08C9F"],
      bucket: ["#E9F2ED", "#2F6E50", "#6B95AC"],
      organizer: ["#F8F2E4", "#7E602D", "#2E5B49"],
      notebook: ["#EDF3F6", "#3C6B84", "#C89747"],
      shirt: ["#F1F4F6", "#334155", "#5C859D"],
      pants: ["#ECEFF2", "#334155", "#64748B"],
      shoes: ["#F6F0E6", "#6B5335", "#334155"],
      bag: ["#EAF0F5", "#3B5B75", "#334155"],
      transport: ["#E7F2F0", "#2A5C57", "#2E5B49"],
      plug: ["#F7ECEC", "#8A4747", "#C89747"],
      labcoat: ["#EFF5F1", "#2E5B49", "#5C859D"],
      calculator: ["#ECEFF5", "#465275", "#334155"],
      print: ["#F1EEF5", "#5B4A73", "#5C859D"],
      lanyard: ["#F5ECEF", "#7A495B", "#2E5B49"],
      certificate: ["#F8F2E4", "#7E602D", "#2E5B49"],
      food: ["#F7EFE8", "#7C5132", "#4B7D61"],
      snackbox: ["#F8F2E4", "#7E602D", "#B8843B"],
      laundry: ["#EDF3F6", "#3C6B84", "#2E5B49"],
      house: ["#E9F2ED", "#2E5B49", "#C89747"],
      tumbler: ["#EEF4F1", "#24483A", "#6B95AC"],
      "bundle-asrama": ["#E9F2ED", "#2E5B49", "#C89747"],
      "bundle-kuliah": ["#EAF0F5", "#3B5B75", "#C89747"],
      "bundle-kos": ["#E7F2F0", "#2A5C57", "#5C859D"],
      "bundle-maba": ["#F8F2E4", "#2E5B49", "#876122"]
    };
    const p = palettes[type] || ["#EEF4F1", "#2E5B49", "#C89747"];
    let icon = "";

    if (type === "hanger") {
      icon = '<path d="M60 32a7 7 0 1 1 7 7v4l33 21a4 4 0 0 1-2 7H22a4 4 0 0 1-2-7l33-21v-4" fill="none" stroke="' + p[1] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><line x1="30" y1="71" x2="90" y2="71" stroke="' + p[2] + '" stroke-width="4" stroke-linecap="round"/>';
    } else if (type === "basket" || type === "laundry") {
      icon = '<path d="M28 36h64l-8 42H36L28 36z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><line x1="24" y1="36" x2="96" y2="36" stroke="' + p[1] + '" stroke-width="5" stroke-linecap="round"/><line x1="46" y1="45" x2="48" y2="70" stroke="' + p[2] + '" stroke-width="3.5" stroke-linecap="round"/><line x1="60" y1="45" x2="60" y2="70" stroke="' + p[2] + '" stroke-width="3.5" stroke-linecap="round"/><line x1="74" y1="45" x2="72" y2="70" stroke="' + p[2] + '" stroke-width="3.5" stroke-linecap="round"/>';
    } else if (type === "bucket") {
      icon = '<path d="M34 38h52l-7 40H41l-7-40z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><path d="M36 38c0-13 48-13 48 0" fill="none" stroke="' + p[2] + '" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="68" r="10" fill="' + p[2] + '" opacity="0.85"/>';
    } else if (type === "organizer") {
      icon = '<rect x="24" y="34" width="72" height="40" rx="8" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><line x1="24" y1="50" x2="96" y2="50" stroke="' + p[2] + '" stroke-width="4"/><rect x="52" y="57" width="16" height="7" rx="3" fill="' + p[1] + '"/>';
    } else if (type === "notebook") {
      icon = '<rect x="34" y="22" width="44" height="56" rx="6" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><line x1="44" y1="22" x2="44" y2="78" stroke="' + p[2] + '" stroke-width="4"/><rect x="82" y="28" width="10" height="46" rx="4" fill="' + p[2] + '"/>';
    } else if (type === "shirt" || type === "labcoat") {
      icon = '<path d="M44 24l16 8 16-8 18 14-8 16-8-5v29H42V49l-8 5-8-16 18-14z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><line x1="60" y1="34" x2="60" y2="78" stroke="' + p[2] + '" stroke-width="3.5"/>';
    } else if (type === "pants") {
      icon = '<path d="M38 24h44l4 54H66l-6-32-6 32H34l4-54z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><line x1="38" y1="33" x2="82" y2="33" stroke="' + p[2] + '" stroke-width="4"/>';
    } else if (type === "shoes") {
      icon = '<path d="M24 62c0-10 8-18 16-24l12 8c6 4 16 6 32 8 7 1 12 6 12 13v6H24v-11z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><line x1="24" y1="68" x2="96" y2="68" stroke="' + p[2] + '" stroke-width="4"/>';
    } else if (type === "bag") {
      icon = '<rect x="34" y="30" width="52" height="48" rx="12" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><path d="M48 30v-6a12 12 0 0 1 24 0v6" fill="none" stroke="' + p[1] + '" stroke-width="4.5"/><rect x="44" y="50" width="32" height="18" rx="5" fill="' + p[2] + '" opacity="0.25" stroke="' + p[1] + '" stroke-width="3"/>';
    } else if (type === "transport") {
      icon = '<rect x="24" y="36" width="52" height="28" rx="6" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><path d="M76 44h14l8 10v10H76V44z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5" stroke-linejoin="round"/><circle cx="40" cy="68" r="8" fill="' + p[2] + '"/><circle cx="84" cy="68" r="8" fill="' + p[2] + '"/>';
    } else if (type === "calculator") {
      icon = '<rect x="36" y="20" width="48" height="60" rx="8" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><rect x="44" y="28" width="32" height="14" rx="3" fill="' + p[2] + '" opacity="0.3"/><circle cx="48" cy="54" r="3.5" fill="' + p[1] + '"/><circle cx="60" cy="54" r="3.5" fill="' + p[1] + '"/><circle cx="72" cy="54" r="3.5" fill="' + p[1] + '"/><circle cx="48" cy="66" r="3.5" fill="' + p[1] + '"/><circle cx="60" cy="66" r="3.5" fill="' + p[1] + '"/><circle cx="72" cy="66" r="3.5" fill="' + p[2] + '"/>';
    } else if (type === "food" || type === "snackbox") {
      icon = '<path d="M26 54h68a24 24 0 0 1-68 0z" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><path d="M36 54c4-14 44-14 48 0" fill="' + p[2] + '" opacity="0.3" stroke="' + p[1] + '" stroke-width="3.5"/><line x1="22" y1="54" x2="98" y2="54" stroke="' + p[1] + '" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (type.indexOf("bundle-") === 0) {
      icon = '<rect x="28" y="34" width="64" height="42" rx="8" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><line x1="28" y1="48" x2="92" y2="48" stroke="' + p[1] + '" stroke-width="4"/><line x1="60" y1="34" x2="60" y2="76" stroke="' + p[2] + '" stroke-width="5"/><path d="M60 34c-10-12-20-2-12 0h24c8-2-2-12-12 0z" fill="' + p[2] + '"/>';
    } else {
      icon = '<rect x="30" y="26" width="60" height="48" rx="10" fill="#fff" stroke="' + p[1] + '" stroke-width="4.5"/><path d="M44 50l10 10 22-22" fill="none" stroke="' + p[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    }

    return (
      '<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi produk">' +
      '<rect x="6" y="6" width="108" height="84" rx="16" fill="' + p[0] + '"/>' +
      icon +
      "</svg>"
    );
  }

  function renderProductMedia(product) {
    if (!product) return "";
    const alt = String(product.title || "Produk KEBUTIN").replace(/"/g, "&quot;");
    if (product.bundleImages && product.bundleImages.length >= 4) {
      return (
        '<div class="bundle-collage">' +
          product.bundleImages.slice(0, 4).map(function (src) {
            return '<img src="' + src + '" alt="' + alt + '" loading="lazy" />';
          }).join("") +
        "</div>"
      );
    }
    if (product.image) {
      const fitClass = product.imgFit === "contain" ? " product-photo-contain" : "";
      return '<img src="' + product.image + '" alt="' + alt + '" class="product-photo' + fitClass + '" loading="lazy" />';
    }
    return renderProductSvg(product.svgType);
  }

  window.KebutinData = {
    CATEGORIES: CATEGORIES,
    SELLERS: SELLERS,
    PRODUCTS: PRODUCTS,
    MABA_EVENTS: MABA_EVENTS,
    PICKUP_POINTS: PICKUP_POINTS,
    VOUCHERS: VOUCHERS,
    INITIAL_REVIEWS: INITIAL_REVIEWS,
    INITIAL_ORDERS: INITIAL_ORDERS,
    INITIAL_COMPLAINTS: INITIAL_COMPLAINTS,
    INITIAL_USER: INITIAL_USER,
    renderProductSvg: renderProductSvg,
    renderProductMedia: renderProductMedia
  };
})();
