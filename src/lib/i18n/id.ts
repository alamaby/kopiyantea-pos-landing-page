import type { Dictionary } from "./types";

// Note: All visible copy intentionally avoids hyphen characters per B1 copy rules.
export const idDictionary: Dictionary = {
  locale: "id",
  htmlLang: "id",
  skipToContent: "Lompat ke konten utama",
  brandName: "KopiyanteaPOS",
  brandTag: "Kasir Android untuk kedai kopi",
  switchLanguageLabel: "Ganti bahasa ke English",
  switchLanguageShort: "EN",
  nav: {
    items: [
      { label: "Fitur", href: "#fitur" },
      { label: "Cara kerja", href: "#cara-kerja" },
      { label: "Paket", href: "#paket" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Unduh di Google Play",
    menuOpenLabel: "Buka menu navigasi",
    menuCloseLabel: "Tutup menu navigasi",
    homeLabel: "Beranda",
  },
  seo: {
    homeTitle: "KopiyanteaPOS | Kasir kedai kopi Android siap tanpa internet",
    homeDescription:
      "Aplikasi kasir Android untuk kedai kopi. Tetap jalan tanpa internet, cetak struk thermal Bluetooth, potong stok resep otomatis, dan pantau banyak cabang.",
    privacyTitle: "Kebijakan privasi | KopiyanteaPOS",
    privacyDescription:
      "Penjelasan pengumpulan, penyimpanan, keamanan, dan hak pengguna atas data pada aplikasi KopiyanteaPOS.",
    termsTitle: "Syarat dan ketentuan | KopiyanteaPOS",
    termsDescription:
      "Ketentuan penggunaan aplikasi kasir Android KopiyanteaPOS, batas paket langganan, dan tanggung jawab layanan.",
    deletionTitle: "Penghapusan akun dan data | KopiyanteaPOS",
    deletionDescription:
      "Panduan penghapusan akun langsung di dalam aplikasi KopiyanteaPOS atau melalui permintaan resmi ke tim dukungan.",
    feedbackTitle: "Masukan dan bantuan | KopiyanteaPOS",
    feedbackDescription:
      "Kirim masukan fitur, laporan kendala teknis, atau pertanyaan mengenai penggunaan aplikasi KopiyanteaPOS.",
  },
  hero: {
    eyebrow: "Aplikasi kasir Android untuk kedai kopi dan teh",
    headlineLine1: "Kasir kedai kopi yang tetap jalan",
    headlineLine2: "saat internet terputus",
    subheadline:
      "Catat pesanan, potong stok resep otomatis, dan cetak struk Bluetooth 58mm atau 80mm dari ponsel atau tablet Android. Data tersinkron otomatis ke semua cabang begitu sinyal kembali.",
    primaryCta: "Unduh di Google Play",
    proofLine:
      "Mulai gratis hingga 50 produk dan 100 transaksi per bulan. Termasuk uji coba paket Plus 30 hari tanpa kartu kredit.",
    screenshotAlt:
      "Layar kasir KopiyanteaPOS menampilkan menu kopi dan ringkasan keranjang aktif di Android",
    statusBadge: "Tersimpan lokal dan sinkron otomatis",
  },
  problem: {
    eyebrow: "Masalah harian di balik meja bar",
    heading: "Antrean pagi tidak bisa menunggu jaringan pulih",
    description:
      "Banyak aplikasi kasir berhenti bekerja saat WiFi kedai melambat. KopiyanteaPOS dibangun dengan penyimpanan lokal terlebih dahulu agar layanan di meja kasir tetap cepat dan catatan keuangan tetap rapi.",
    painsTitle: "Kendala yang sering terjadi",
    pains: [
      "Layar kasir macet saat koneksi internet kedai terputus di jam ramai",
      "Stok kopi, susu, dan sirup selisih karena masih dicatat manual di akhir shift",
      "Sulit memantau harga cabang, pajak, dan rekapan transfer bank dari berbagai outlet",
    ],
    solutionsTitle: "Cara KopiyanteaPOS menanganinya",
    solutions: [
      "Setiap transaksi ditulis ke database lokal SQLite lebih dulu lalu dikirim lewat antrean sinkron otomatis",
      "Setiap produk terhubung ke resep bahan sehingga stok berkurang otomatis setiap kali pembayaran selesai",
      "Pengaturan pajak, harga khusus cabang, rekening transfer, dan laporan omzet terpusat per organisasi",
    ],
  },
  benefits: {
    eyebrow: "Dirancang untuk alur kedai kopi nyata",
    heading: "Empat hal yang membuat operasional kasir lebih tenang",
    subheadline:
      "Fokus pada kecepatan transaksi di meja bar, ketepatan bahan baku, dan kejelasan laporan harian.",
    items: [
      {
        id: "offline",
        title: "Transaksi tetap jalan walau tanpa internet",
        description:
          "Kasir tetap dapat memilih menu, menerapkan diskon, dan menerima pembayaran saat WiFi mati. Antrean sinkron mengirimkan data ke cloud secara otomatis begitu perangkat kembali daring.",
        proofBadge: "Database lokal SQLite dengan antrean outbox",
        icon: "wifiSlash",
      },
      {
        id: "recipe",
        title: "Stok bahan baku terpotong sesuai resep",
        description:
          "Hubungkan setiap menu dengan komposisi gram kopi, mililiter susu, atau sirup. Pergerakan stok tercatat berurutan untuk memudahkan pengecekan stok menipis dan audit harian.",
        proofBadge: "Pencatatan stok berbasis pergerakan",
        icon: "coffeeBean",
      },
      {
        id: "printer",
        title: "Cetak struk thermal dan QRIS dalam satu ketukan",
        description:
          "Mendukung printer thermal Bluetooth 58mm dan 80mm dengan format ESC/POS. Tampilkan logo kedai, varian modifier pesanan, rekening transfer, hingga QRIS statis cabang langsung di struk.",
        proofBadge: "Mendukung kertas thermal 58mm dan 80mm",
        icon: "printer",
      },
      {
        id: "branches",
        title: "Kelola banyak cabang dan staf dengan akses terpisah",
        description:
          "Atur harga khusus cabang, tarif pajak inklusif atau eksklusif, serta peran pemilik dan kasir. Pantau omzet harian, rerata transaksi, metode bayar, dan menu terlaris dari satu layar.",
        proofBadge: "Isolasi data per organisasi dan cabang",
        icon: "storefront",
      },
    ],
  },
  taglineReveal: {
    eyebrow: "Prinsip utama KopiyanteaPOS",
    text: "Jam ramai bukan waktunya menunggu layar memuat. Biar kasir fokus menyeduh dan melayani, sementara stok dan laporan tetap rapi sendiri.",
  },
  howItWorks: {
    eyebrow: "Tiga langkah memulai",
    heading: "Siap menerima pesanan pertama dalam hitungan menit",
    subheadline:
      "Tidak perlu perangkat kasir mahal. Cukup gunakan ponsel atau tablet Android yang sudah ada di kedai Anda.",
    steps: [
      {
        number: "01",
        title: "Buat profil kedai dan cabang",
        description:
          "Unduh aplikasi di Google Play, masuk dengan akun Anda, lalu isi nama usaha, cabang pertama, pengaturan pajak, dan rekening transfer bank.",
      },
      {
        number: "02",
        title: "Susun menu, modifier, dan resep bahan",
        description:
          "Tambahkan produk beserta opsi ukuran gelas, level gula, atau topping, lalu tautkan ke bahan baku agar stok selalu terpantau otomatis.",
      },
      {
        number: "03",
        title: "Mulai transaksi dan cetak struk",
        description:
          "Hubungkan printer Bluetooth thermal bila tersedia, terima pembayaran tunai, QRIS, atau transfer bank, dan cek laporan penjualan kapan saja.",
      },
    ],
  },
  proof: {
    eyebrow: "Tampilan asli aplikasi",
    heading: "Antarmuka gelap yang nyaman dibaca sepanjang shift",
    subheadline:
      "Dirancang dengan kontras tinggi dan warna status ramah buta warna yang selalu berpasangan dengan ikon serta label teks.",
    screenshots: [
      {
        id: "cashier",
        src: "/images/screenshots/pos-cashier.png",
        alt: "Layar menu kasir KopiyanteaPOS dengan keranjang pesanan aktif",
        title: "Layar kasir cepat",
        caption: "Pencarian menu, kategori produk, dan tombol keranjang ringkas.",
      },
      {
        id: "receipt",
        src: "/images/screenshots/pos-receipt.png",
        alt: "Ringkasan pembayaran berhasil dengan tombol cetak struk KopiyanteaPOS",
        title: "Konfirmasi dan cetak struk",
        caption: "Rincian pajak, kembalian, serta cetak thermal dalam satu ketukan.",
      },
      {
        id: "reports",
        src: "/images/screenshots/pos-reports.png",
        alt: "Laporan pendapatan harian dan rincian metode pembayaran KopiyanteaPOS",
        title: "Laporan harian jelas",
        caption: "Ringkasan omzet, jumlah transaksi, rerata belanja, dan porsi metode bayar.",
      },
      {
        id: "sync",
        src: "/images/screenshots/pos-sync.png",
        alt: "Status sinkronisasi data dan antrean outbox KopiyanteaPOS",
        title: "Status sinkron transparan",
        caption: "Pantau waktu sinkron terakhir dan isi antrean data secara langsung.",
      },
    ],
    plansEyebrow: "Paket transparan",
    plansHeading: "Mulai gratis, naik kelas hanya saat kedai berkembang",
    plansSubheadline:
      "Seluruh akun baru menerima uji coba paket Plus gratis selama 30 hari. Penurunan paket tidak pernah menghapus data usaha Anda.",
    trialNote:
      "Harga ditampilkan sebagai informasi paket layanan. Pembayaran dan pengelolaan langganan mengikuti ketersediaan kanal resmi aplikasi.",
    plans: [
      {
        id: "free",
        name: "Free",
        price: "Rp 0",
        period: "selamanya",
        summary: "Cocok untuk kedai rintisan atau operasional pemilik mandiri.",
        limits: [
          "Hingga 50 produk aktif",
          "Hingga 100 transaksi per bulan",
          "1 organisasi dan 1 cabang",
          "0 akun staf tambahan",
          "Kasir tanpa internet dan cetak struk Bluetooth",
        ],
      },
      {
        id: "plus",
        name: "Plus",
        price: "Rp 19.000",
        period: "per bulan",
        summary: "Untuk kedai aktif dengan tim barista dan volume harian stabil.",
        highlighted: true,
        badge: "Uji coba gratis 30 hari",
        limits: [
          "Hingga 500 produk aktif",
          "Hingga 1.000 transaksi per bulan",
          "1 organisasi",
          "Hingga 2 staf per cabang",
          "Resep stok bahan, modifier, dan laporan 30 hari",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: "Rp 49.000",
        period: "per bulan",
        summary: "Untuk jaringan kedai kopi dengan banyak cabang dan organisasi.",
        limits: [
          "Produk dan transaksi tanpa batas",
          "Termasuk 3 cabang dengan opsi tambah cabang",
          "Hingga 5 organisasi dalam satu akun",
          "Hingga 10 staf per cabang",
          "Harga khusus cabang, pajak per cabang, dan rekening bank terpusat",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Pertanyaan yang sering diajukan",
    heading: "Jawaban ringkas sebelum Anda memasang aplikasi",
    subheadline:
      "Hal teknis dan operasional yang paling sering ditanyakan pemilik kedai kopi.",
    items: [
      {
        question:
          "Apakah KopiyanteaPOS tetap bisa dipakai saat koneksi internet kedai terputus?",
        answer:
          "Ya. Pencatatan pesanan, perhitungan pajak, pemotongan stok resep, dan cetak struk berjalan langsung di penyimpanan lokal perangkat. Ketika koneksi kembali aktif, antrean sinkron mengirim data otomatis ke server.",
      },
      {
        question: "Printer struk Bluetooth jenis apa yang didukung?",
        answer:
          "Aplikasi mendukung printer thermal Bluetooth ukuran kertas 58mm dan 80mm berstandar ESC/POS, termasuk pencetakan logo kedai, varian modifier, informasi rekening transfer, dan QRIS statis cabang.",
      },
      {
        question: "Apakah paket Free memiliki batas waktu pemakaian?",
        answer:
          "Tidak. Paket Free dapat digunakan seterusnya untuk 1 organisasi hingga 50 produk dan 100 transaksi per bulan. Setiap akun baru juga memperoleh satu kali masa uji coba paket Plus gratis selama 30 hari.",
      },
      {
        question:
          "Bagaimana nasib data transaksi jika saya kembali ke paket Free?",
        answer:
          "Seluruh riwayat transaksi, daftar produk, pelanggan, dan data stok tetap tersimpan utuh serta dapat dilihat kapan saja. Penurunan paket bersifat aman dan tidak pernah menghapus data Anda.",
      },
      {
        question:
          "Apakah satu aplikasi bisa memantau lebih dari satu cabang kedai?",
        answer:
          "Bisa. Paket Pro mencakup hingga 3 cabang beserta opsi penambahan cabang tambahan, lengkap dengan pengaturan harga berbeda per cabang, tarif pajak masing masing cabang, dan hak akses staf.",
      },
      {
        question:
          "Bagaimana cara mengatur varian minuman seperti ukuran gelas dan level gula?",
        answer:
          "Anda dapat membuat grup modifier dengan pilihan tunggal atau ganda beserta tambahan harganya, lalu menghubungkannya ke produk tertentu. Pilihan pelanggan akan tampil jelas di keranjang dan struk.",
      },
      {
        question:
          "Apakah aplikasi ini bisa dipakai di ponsel sekaligus tablet Android?",
        answer:
          "Ya. Tata letak menyesuaikan ukuran layar secara otomatis, mulai dari bilah keranjang ringkas di ponsel hingga tampilan menu dan keranjang berdampingan pada tablet.",
      },
      {
        question:
          "Bagaimana keamanan data usaha dan cara menghapus akun bila berhenti?",
        answer:
          "Data setiap organisasi terisolasi ketat pada lapisan database menggunakan Row Level Security. Anda dapat menghapus akun secara mandiri langsung melalui menu Pengaturan di aplikasi atau halaman Penghapusan Akun di situs ini.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Siap digunakan di meja bar Anda",
    heading: "Mulai catat pesanan lebih rapi hari ini",
    subheadline:
      "Pasang KopiyanteaPOS di ponsel atau tablet Android Anda dan jalankan uji coba paket Plus gratis selama 30 hari.",
    primaryCta: "Unduh di Google Play",
    riskReversal: [
      "Mulai gratis tanpa kartu kredit",
      "Uji coba paket Plus 30 hari",
      "Data tidak dihapus saat turun paket",
    ],
  },
  footer: {
    description:
      "Aplikasi kasir Android siap tanpa internet untuk kedai kopi dan teh. Cepat di meja bar, akurat di stok bahan, dan rapi di laporan cabang.",
    productHeading: "Produk",
    legalHeading: "Legal dan dukungan",
    contactHeading: "Kontak resmi",
    privacyLabel: "Kebijakan privasi",
    termsLabel: "Syarat dan ketentuan",
    deletionLabel: "Penghapusan akun",
    feedbackLabel: "Masukan dan bantuan",
    copyright: "Hak cipta dilindungi.",
    backToHome: "Kembali ke beranda",
  },
  privacy: {
    eyebrow: "Dokumen legal",
    title: "Kebijakan privasi KopiyanteaPOS",
    updatedAt: "Terakhir diperbarui: 18 Desember 2026",
    intro:
      "Kebijakan privasi ini menjelaskan bagaimana KopiyanteaPOS mengumpulkan, menyimpan, menggunakan, dan melindungi informasi pribadi serta data operasional usaha Anda saat menggunakan aplikasi Android KopiyanteaPOS.",
    sections: [
      {
        heading: "1. Data yang kami kumpulkan",
        paragraphs: [
          "Kami hanya mengumpulkan data yang diperlukan untuk mengoperasikan akun, sinkronisasi cabang, dan fitur kasir yang Anda aktifkan secara sadar.",
        ],
        bullets: [
          "Informasi akun: alamat email, nama pengguna, pengenal autentikasi, dan peran akses organisasi atau cabang.",
          "Data operasional usaha: profil organisasi, cabang, katalog produk, resep bahan, pergerakan stok, data pelanggan yang Anda masukkan, pengaturan struk, rekening bank transfer, serta riwayat transaksi.",
          "Preferensi perangkat: tema tampilan, pilihan bahasa, dan pengaturan koneksi printer thermal Bluetooth.",
        ],
      },
      {
        heading: "2. Izin perangkat Android",
        paragraphs: [
          "Aplikasi hanya meminta izin perangkat saat fitur terkait benar benar digunakan:",
        ],
        bullets: [
          "Bluetooth: digunakan semata mata untuk menemukan, menghubungkan, dan mengirim perintah cetak ESC/POS ke printer struk thermal Anda.",
          "Kamera dan galeri foto: bersifat opsional, digunakan hanya ketika Anda memilih atau memotret foto produk, logo struk, atau gambar QRIS cabang.",
          "Jaringan internet: digunakan untuk autentikasi pengguna dan sinkronisasi data antar perangkat melalui antrean latar belakang.",
        ],
      },
      {
        heading: "3. Penyimpanan lokal, keamanan, dan isolasi data",
        paragraphs: [
          "Data transaksi disimpan terlebih dahulu di database lokal perangkat agar kasir tetap beroperasi saat jaringan tidak tersedia. Pencadangan otomatis cloud Android (Auto Backup) dinonaktifkan agar kredensial dan database lokal tidak berpindah tanpa sepengetahuan Anda.",
          "Saat sinkronisasi berlangsung, data dikirim melalui koneksi HTTPS terenkripsi dengan verifikasi sertifikat CA tepercaya ke infrastruktur Supabase dan dilindungi kebijakan Row Level Security (RLS) sehingga data setiap organisasi terisolasi penuh.",
        ],
      },
      {
        heading: "4. Pihak ketiga dan tidak adanya penjualan data",
        paragraphs: [
          "Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi maupun data transaksi usaha Anda kepada pengiklan atau broker data mana pun.",
          "Infrastruktur cloud backend menggunakan Supabase untuk layanan autentikasi, database terkelola, dan penyimpanan media gambar yang Anda unggah.",
        ],
      },
      {
        heading: "5. Retensi dan penghapusan akun",
        paragraphs: [
          "Anda dapat menghapus akun kapan saja langsung melalui menu Pengaturan di dalam aplikasi KopiyanteaPOS atau mengajukan permintaan melalui halaman Penghapusan Akun di situs ini.",
          "Penjelasan rinci mengenai data yang dihapus permanen dan data riwayat transaksi yang dianonimkan untuk integritas pembukuan tersedia pada halaman Penghapusan Akun.",
        ],
      },
      {
        heading: "6. Kontak privasi",
        paragraphs: [
          "Jika Anda memiliki pertanyaan terkait kebijakan privasi ini atau ingin menggunakan hak akses maupun penghapusan data, hubungi pengembang melalui email alam.aby.b@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Dokumen legal",
    title: "Syarat dan ketentuan KopiyanteaPOS",
    updatedAt: "Terakhir diperbarui: 18 Desember 2026",
    intro:
      "Dengan memasang, mendaftar, atau menggunakan aplikasi KopiyanteaPOS, Anda menyetujui syarat dan ketentuan penggunaan layanan berikut.",
    sections: [
      {
        heading: "1. Ruang lingkup layanan",
        paragraphs: [
          "KopiyanteaPOS adalah perangkat lunak kasir (Point of Sale) dan manajemen stok kedai berbasis Android yang disediakan oleh pengembang individu Alam Aby Bashit.",
          "Aplikasi membantu pencatatan pesanan, inventaris berbasis resep, laporan penjualan, dan pencetakan struk thermal, namun bukan merupakan lembaga keuangan, penyedia gerbang pembayaran, atau konsultan pajak.",
        ],
      },
      {
        heading: "2. Akun dan tanggung jawab pemilik usaha",
        paragraphs: [
          "Pemilik organisasi bertanggung jawab menjaga kerahasiaan kredensial login, keakuratan daftar harga, tarif pajak daerah, nomor rekening bank, serta pengaturan hak akses setiap staf yang diundang.",
          "Anda dilarang menggunakan aplikasi untuk aktivitas yang melanggar hukum, menyalahgunakan akses antarmuka backend, atau mencoba mengakses data milik organisasi lain.",
        ],
      },
      {
        heading: "3. Paket layanan, uji coba, dan penurunan paket",
        paragraphs: [
          "KopiyanteaPOS menyediakan paket Free, Plus, dan Pro dengan batas jumlah produk, transaksi bulanan, cabang, organisasi, dan staf sesuai spesifikasi yang berlaku.",
          "Setiap akun baru berhak memperoleh satu kali masa uji coba paket Plus gratis selama 30 hari. Apabila masa uji coba atau langganan berakhir dan akun kembali ke paket Free, data yang sudah tercatat tidak akan dihapus.",
        ],
      },
      {
        heading: "4. Ketersediaan layanan dan mode tanpa internet",
        paragraphs: [
          "Aplikasi dirancang agar transaksi kasir tetap dapat berjalan secara lokal saat perangkat tidak terhubung internet. Namun, keberhasilan sinkronisasi antar cabang tetap bergantung pada ketersediaan koneksi internet perangkat dan layanan cloud.",
          "Kami berupaya menjaga keandalan sistem dan melakukan pemeliharaan berkala, namun tidak menjamin layanan cloud bebas gangguan sepenuhnya setiap saat.",
        ],
      },
      {
        heading: "5. Hak kekayaan intelektual",
        paragraphs: [
          "Seluruh kode sumber, desain antarmuka, merek, dan aset aplikasi KopiyanteaPOS merupakan hak milik eksklusif pengembang. Data operasional usaha yang Anda masukkan sepenuhnya tetap menjadi milik Anda.",
        ],
      },
      {
        heading: "6. Penghentian penggunaan dan kontak",
        paragraphs: [
          "Anda dapat berhenti menggunakan layanan dan menghapus akun Anda kapan saja. Pertanyaan terkait syarat dan ketentuan ini dapat disampaikan ke alam.aby.b@gmail.com.",
        ],
      },
    ],
  },
  accountDeletion: {
    eyebrow: "Hak atas data pengguna",
    title: "Penghapusan akun dan data KopiyanteaPOS",
    updatedAt: "Terakhir diperbarui: 18 Desember 2026",
    intro:
      "Pengguna KopiyanteaPOS memiliki kendali penuh untuk menghapus akun dan data pribadi secara mandiri langsung dari dalam aplikasi maupun melalui permintaan resmi ke tim dukungan.",
    inAppHeading: "Cara menghapus akun langsung di aplikasi",
    inAppSteps: [
      "Buka aplikasi KopiyanteaPOS di perangkat Android Anda dan pastikan sudah masuk ke akun yang ingin dihapus.",
      "Masuk ke menu Lainnya lalu pilih Pengaturan (atau ketuk opsi Hapus Akun pada layar Onboarding jika belum membuat organisasi).",
      "Gulir ke bagian Akun lalu pilih Hapus Akun.",
      "Baca ringkasan dampak penghapusan, ketik kata konfirmasi sesuai instruksi di layar, lalu konfirmasi penghapusan.",
      "Sistem akan memproses penghapusan secara otomatis di server dan membersihkan seluruh data sesi lokal di perangkat Anda.",
    ],
    dataHeading: "Rincian penanganan data saat akun dihapus",
    dataDeletedTitle: "Data yang dihapus secara permanen",
    dataDeleted: [
      "Akun autentikasi dan kredensial masuk pada sistem Supabase Auth.",
      "Informasi identitas profil pengguna termasuk nama dan alamat email.",
      "Keanggotaan organisasi, hak akses cabang, serta sesi dan data cache lokal pada perangkat.",
      "Apabila Anda adalah satu satunya pemilik pada sebuah organisasi, organisasi tersebut ditutup sesuai prosedur penghapusan akun.",
    ],
    dataRetainedTitle: "Data yang dianonimkan untuk integritas pembukuan",
    dataRetained: [
      "Apabila akun Anda tercatat sebagai kasir atau pemilik pada organisasi bersama yang masih aktif dengan pemilik lain, catatan riwayat transaksi keuangan tetap dipertahankan milik organisasi tersebut dalam bentuk anonim tanpa nama maupun email pribadi Anda.",
      "Jika organisasi memiliki pemilik lain (co owner), kendali organisasi tetap aman pada pemilik yang tersisa.",
    ],
    webRequestHeading: "Tidak bisa mengakses aplikasi?",
    webRequestBody:
      "Jika perangkat Anda hilang atau Anda tidak dapat masuk ke aplikasi, kirimkan permintaan penghapusan akun menggunakan alamat email yang terdaftar ke alam.aby.b@gmail.com. Permintaan diproses maksimal 7 hari kerja setelah verifikasi kepemilikan akun.",
    webRequestButton: "Kirim email permintaan hapus akun",
    emailSubject: "Permintaan Penghapusan Akun KopiyanteaPOS",
    feedbackLinkLabel: "Atau hubungi kami lewat halaman Masukan dan bantuan",
  },
  feedback: {
    eyebrow: "Masukan dan bantuan",
    title: "Sampaikan masukan atau laporkan kendala",
    intro:
      "Punya saran fitur untuk kedai Anda, menemukan kendala teknis, atau butuh bantuan pengaturan printer thermal? Kirim pesan melalui formulir di bawah ini.",
    emptyNoticeTitle: "Siap menerima pesan Anda",
    emptyNoticeBody:
      "Isi nama, alamat email aktif, kategori topik, dan detail singkat agar kami dapat merespons dengan tepat.",
    directFormLabel: "Buka langsung di Google Form",
    directEmailLabel: "Kirim email ke alam.aby.b@gmail.com",
    fields: {
      nameLabel: "Nama lengkap",
      namePlaceholder: "Contoh: Raka Pratama",
      emailLabel: "Alamat email",
      emailPlaceholder: "nama@kedaianda.com",
      categoryLabel: "Kategori",
      categories: [
        { value: "bug", label: "Laporan kendala teknis" },
        { value: "feature", label: "Usulan fitur baru" },
        { value: "printer", label: "Bantuan printer thermal Bluetooth" },
        { value: "account", label: "Bantuan akun dan organisasi" },
        { value: "other", label: "Pertanyaan umum lainnya" },
      ],
      messageLabel: "Detail pesan",
      messagePlaceholder:
        "Jelaskan kendala, tipe perangkat Android, atau usulan fitur yang Anda harapkan.",
      submitButton: "Kirim masukan",
      submittingButton: "Mengirim masukan...",
    },
    validation: {
      nameRequired: "Nama lengkap wajib diisi.",
      emailRequired: "Alamat email wajib diisi.",
      emailInvalid: "Format alamat email belum valid. Periksa kembali penulisan email Anda.",
      messageRequired: "Detail pesan wajib diisi.",
      messageTooShort: "Mohon tulis pesan minimal 12 karakter agar konteksnya jelas.",
    },
    status: {
      successTitle: "Masukan terkirim",
      successBody:
        "Terima kasih. Pesan Anda telah dicatat dan balasan akan dikirim ke email Anda bila diperlukan.",
      sendAnother: "Kirim masukan lainnya",
      errorGeneric:
        "Pengiriman belum berhasil. Silakan coba lagi atau kirim email langsung ke alam.aby.b@gmail.com.",
      errorNotConfigured:
        "Formulir otomatis sedang dalam penyiapan akhir. Silakan kirim pesan langsung ke alam.aby.b@gmail.com agar segera kami tanggapi.",
      errorTooFast:
        "Mohon tunggu beberapa detik sebelum mengirim formulir kembali.",
      errorRateLimit:
        "Terlalu banyak percobaan pengiriman dalam waktu singkat. Coba lagi beberapa menit lagi.",
    },
  },
  notFound: {
    code: "404",
    title: "Halaman tidak ditemukan",
    description:
      "Tautan yang Anda buka mungkin telah berpindah atau tidak tersedia lagi di KopiyanteaPOS.",
    backHome: "Kembali ke beranda",
    openFeedback: "Laporkan tautan rusak",
  },
};
