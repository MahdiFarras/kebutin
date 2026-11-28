# Guide Book Presentasi & Pertahanan Teknis Website **KEBUTIN**
**Tagline:** *"Semua yang kamu butuhin, ada di sini."*  
**Mata Kuliah:** Sistem Informasi Bisnis (DB234304) — Departemen Manajemen Bisnis, ITS Surabaya  
**Kelompok:** Group 5 SIB (Satya Agha Pratama · 5031251035, Achmad Rajendra Nadhifputra · 5031251108, Muhammad Ihsan Mubarok · 5031251122, Indriani · 5031251140)  
**Repository GitHub:** https://github.com/MahdiFarras/kebutin

---

## 1. Ringkasan Eksekutif (Untuk Pembukaan Jawaban ke Dosen)

> **Kalimat pembuka siap ucap:**  
> *"Bu/Pak, sesuai ruang lingkup pada Bab 1.4 dan metode Agile Iterasi pada Bab 3.3, website **KEBUTIN** kami bangun sebagai **Minimum Viable Product (MVP)** tahap Research and Development (RnD). Platform ini dirancang **mobile-first** menggunakan arsitektur web **3-lapisan** (Antarmuka Pengguna, Layanan Aplikasi/Core Logic, dan Basis Data lokal) dengan **HTML5, CSS3, dan Vanilla JavaScript modular**, tanpa ketergantungan framework berat, sehingga ringan, waktu muatnya di bawah 3 detik, dan seluruh alur transaksi lintas 3 aktor—**Mahasiswa, Penjual, dan Admin**—dapat diuji secara langsung."*

---

## 2. Step-by-Step Cara Pembuatan Website KEBUTIN (6 Tahap)

Jika dosen bertanya **"Bagaimana proses atau langkah-langkah kalian membuat website ini dari awal sampai jadi?"**, jelaskan 6 tahap berikut secara berurutan:

### Tahap 1 — Penerjemahan Kebutuhan Bisnis & Fungsional Proposal (Bab 1–3)
Sebelum menulis kode, seluruh analisis bisnis pada proposal dipetakan menjadi spesifikasi fitur website:
1. **Identifikasi 3 Aktor Utama (Tabel 3.2):**
   - **Mahasiswa:** Registrasi/profil, pencarian & filter 8 kategori berbasis aktivitas (`AS` Anak Asrama, `KO` Anak Kos, `KU` Kuliah, `PR` Praktikum, `OR` Organisasi, `MA` Makanan, `MB` Mahasiswa Baru, `KH` Kebutuhan Harian & Jasa), pembelian *Paket Kebutuhan* (bundling hemat hingga 20%), *Pusat Persiapan Maba*, keranjang & checkout (`Pickup` titik ITS atau `Delivery`), pelacakan status 4 tahap, rating & ulasan, serta pengajuan keluhan.
   - **Penjual / Mitra UMKM:** Melihat KPI pesanan & ringkasan pendapatan (termasuk estimasi komisi platform 6% & status bebas biaya admin bulan pertama), memproses pesanan masuk, menambah/mengedit/menghapus produk & stok, melihat ulasan, dan mendaftar sebagai mitra baru.
   - **Admin Platform:** Memantau KPI Evaluasi Kinerja (Tabel 3.3 & proyeksi Bab 4.3), memverifikasi kelayakan mitra penjual baru, memantau seluruh transaksi, menindaklanjuti tiket keluhan, serta mengelola titik pickup resmi ITS.

### Tahap 2 — Perancangan UI/UX Mobile-First & Sistem Desain (Bab 3.2)
- Desain mengacu pada wireframe dan mockup UI/UX di laporan (Slide 5 & 6, Gambar 3.2) dengan pendekatan **mobile-first** karena mahasiswa mengakses layanan melalui ponsel di sela kuliah, lalu diperluas secara responsif untuk layar laptop/desktop.
- **Sistem Desain (`css/style.css`):**
  - Menggunakan palet **sage-forest kalem (`#2E5B49`)**, latar belakang netral hangat (`#F6F7F6`), aksen amber kalem (`#C89747`), dan biru slate (`#3C6B84`) agar nyaman dipandang.
  - Navigasi adaptif: **Sticky Bottom Navigation Bar** di layar HP (`#mobile-nav`) dan **Top Navigation Bar** di layar desktop (`#desktop-nav`).
  - Tipografi menggunakan `Plus Jakarta Sans` dengan fallback font sistem agar tetap rapi meski dibuka offline.

### Tahap 3 — Implementasi Arsitektur Sistem 3-Lapisan (Gambar 3.1)
Sesuai **Gambar 3.1 Arsitektur Sistem KEBUTIN**, kode program tidak dicampur dalam satu file, melainkan dipisah menjadi 3 lapisan modular agar mudah dikembangkan secara bertahap:

| Lapisan di Proposal (Bab 3.1) | Peran di Sistem | File Implementasi di Folder `kebutin/` |
| :--- | :--- | :--- |
| **Lapisan 1: Antarmuka Pengguna (UI)** | Merender tampilan responsif untuk 3 aktor berbeda, form input, modal detail produk, stepper pesanan, dan tabel dasbor. | `index.html`, `css/style.css`, `js/views-student.js`, `js/views-seller.js`, `js/views-admin.js` |
| **Lapisan 2: Layanan Aplikasi (Core Logic)** | Mengelola routing antar-halaman/peran, state transaksi, kalkulasi keranjang & voucher, pemotongan/pengembalian stok, alur status pesanan, penghitungan ulang rating, dan notifikasi. | `js/store.js`, `js/app.js` |
| **Lapisan 3: Basis Data & Data Awal** | Menyimpan data terstruktur pengguna, mitra UMKM, 25 katalog produk/paket/jasa, agenda Maba, titik pickup, voucher, pesanan, ulasan, dan keluhan secara persisten di browser. | `js/data.js`, `js/store.js` (`localStorage` key `kebutin_state_v2`) |

> **Catatan teknis penting:** Semua file JavaScript dimuat dengan tag `<script defer src="js/...">` (bukan ES module `import/export`) dan aset gambar disimpan lokal di `img/` sehingga website berjalan lancar baik melalui web server (GitHub Pages) maupun dibuka langsung dari file lokal (`file://`) tanpa error CORS.

### Tahap 4 — Pembuatan Logika Transaksi & Sinkronisasi Antar-Peran (`js/store.js`)
Semua interaksi tidak bersifat statis/palsu, melainkan terhubung ke satu *central state store* (`window.KebutinStore`) yang otomatis tersimpan di `localStorage`:
1. **Checkout & Pemisahan Per Penjual:** Saat mahasiswa checkout, sistem memvalidasi stok, memotong stok produk, menghitung biaya kirim (`Rp0` untuk Pickup atau akun Premium/voucher `GRATISONGKIR`; `Rp5.000` untuk Delivery reguler), menghitung diskon voucher (`MABAITS20`, `REFERRAL10K`), lalu membuat pesanan yang langsung masuk ke antrean **Dasbor Penjual** terkait dan **Panel Admin**.
2. **Pembatalan & Pemulihan Stok:** Jika pesanan berstatus `Menunggu Konfirmasi` dibatalkan mahasiswa, stok otomatis dikembalikan.
3. **Pembaruan Rating Real-Time:** Saat mahasiswa memberi bintang & ulasan pada pesanan `Selesai`, `store.js` menghitung ulang rata-rata rating produk dan rata-rata rating toko penjual secara otomatis.
4. **Sinkronisasi Admin ke Checkout:** Jika Admin menyetujui penjual baru atau menambah **Titik Pickup ITS** di Panel Admin, perubahan langsung muncul di katalog/checkout mahasiswa.

### Tahap 5 — Pengelolaan Aset Visual & Konten Ekosistem ITS (`img/` & `js/data.js`)
- Memasang **logo resmi KEBUTIN** (`img/logo-kebutin.jpg`) pada header, footer, dan favicon browser dengan `mix-blend-mode: multiply` agar menyatu mulus.
- Menyediakan **foto nyata lokal** untuk seluruh **25 item katalog** di folder `img/` (`paket-maba.jpg`, `ayam-geprek.jpg`, `laundry-kiloan.jpg`, serta `prd-1.jpg` sampai `prd-21.jpg`), termasuk tampilan utuh `object-fit: contain` untuk **Paket Siap Ospek Maba** dan **kolase foto 2×2** otomatis (`.bundle-collage`) untuk 3 paket bundling lainnya (`Paket Anak Asrama Lengkap`, `Paket Anak Kuliah Siap Semester`, `Paket Anak Kos Praktis`).
- Menambahkan fitur **Pusat Persiapan Maba** berisi jadwal simulasi kegiatan (tingkat Institut, Fakultas, Departemen), disclaimer simulasi yang jujur, checklist perlengkapan interaktif yang tersimpan, serta tombol **Reset Data Demo** di halaman Profil.

### Tahap 6 — Pengujian Fungsional & Version Control di GitHub
- Menguji seluruh alur klik lintas 3 peran, responsivitas mobile & desktop, keseimbangan sintaks, dan validitas seluruh path gambar di `img/`.
- Mengelola source code menggunakan **Git** dan menyimpannya di repository **GitHub** (`https://github.com/MahdiFarras/kebutin`).
- *(Opsional untuk presentasi online)*: Repository statis ini bisa langsung di-host gratis lewat **GitHub Pages** (`Settings → Pages → Deploy from branch main / root`) agar dosen bisa membuka website langsung dari HP lewat URL publik.

---

## 3. Kamus Singkat Istilah Teknis (Biar Tidak Bingung Jika Ditanya Dosen)

| Istilah | Penjelasan Sederhana untuk Presentasi Bisnis |
| :--- | :--- |
| **HTML5, CSS3, Vanilla JS** | Tiga teknologi inti standar browser. *Vanilla JS* artinya JavaScript murni tanpa framework tambahan sehingga web sangat ringan, cepat dibuka di jaringan seluler, dan mudah dipelihara. |
| **Mobile-First** | Pendekatan desain yang memprioritaskan kenyamanan layar HP terlebih dahulu (tombol besar, navigasi bawah, tata letak ringkas), baru menyesuaikan ke layar laptop. |
| **MVP (Minimum Viable Product)** | Produk versi awal yang sudah memiliki fungsi inti lengkap untuk diuji langsung ke target pengguna (mahasiswa & UMKM) sebelum investasi skala besar. |
| **Client-Side State & `localStorage`** | Penyimpanan data sementara di sisi browser pengguna. Digunakan di tahap RnD agar seluruh transaksi, keranjang, dan stok tetap tersimpan meski halaman di-refresh, tanpa biaya server dulu. |
| **Modular Architecture** | Pemisahan kode berdasarkan tugasnya (tampilan, logika bisnis, dan data). Jika nanti beralih ke database server, yang diubah cukup modul `store.js`, tampilannya tetap aman. |
| **myITS SSO (Roadmap)** | Single Sign-On resmi kampus ITS. Di MVP ini belum disambungkan langsung karena membutuhkan persetujuan resmi pihak ITS (Bab 3.1 & Bab 5.2.3). |
| **Payment Gateway** | Penyedia pembayaran digital resmi (seperti Midtrans/Xendit) untuk memproses QRIS, E-Wallet, dan Virtual Account sehingga KEBUTIN tidak menyimpan data sensitif kartu/rekening sendiri (Bab 3.1). |

---

## 4. Bank 12 Pertanyaan Kritis Dosen & Skrip Jawaban Siap Ucap

### Q1. "Kalian bikin website ini pakai teknologi/tools apa saja?"
> *"Kami membangun website KEBUTIN menggunakan standar web modern **HTML5, CSS3, dan Vanilla JavaScript** dengan arsitektur modular 3 lapisan sesuai Bab 3.1 di laporan, serta pengelolaan versi kode di **GitHub**. Kami sengaja memilih arsitektur ringan tanpa ketergantungan server berat agar sesuai dengan kebutuhan nonfungsional kinerja: halaman dimuat cepat di bawah 3 detik pada jaringan seluler biasa."*

### Q2. "Di laporan kalian menulis arsitektur 3 lapisan. Bagaimana buktinya di website ini?"
> *"Benar, Bu/Pak. Ketiga lapisan di Gambar 3.1 kami terapkan langsung pada struktur file kami:*
> 1. ***Lapisan Antarmuka (UI)** ada pada `index.html`, `style.css`, serta tiga modul tampilan peran: `views-student.js`, `views-seller.js`, dan `views-admin.js`.*
> 2. ***Lapisan Layanan Aplikasi (Core Logic)** ada pada `store.js` dan `app.js` yang menangani keranjang, checkout, validasi stok, voucher, status pesanan, dan rating.*
> 3. ***Lapisan Basis Data** disimulasikan melalui `data.js` dan `localStorage` di browser. Pemisahan ini memudahkan pengembangan bertahap tanpa merusak lapisan lain."*

### Q3. "Kenapa belum pakai backend/database sungguhan seperti MySQL atau PostgreSQL?"
> *"Sesuai Batasan di Bab 1.4.4 dan rencana implementasi 4 fase di Bab 4.4.1, saat ini KEBUTIN masih berada pada tahap **Research and Development (RnD)** untuk validasi konsep dan alur transaksi sebelum peluncuran terbatas. Menggunakan `localStorage` pada tahap MVP memungkinkan kami menguji seluruh alur bisnis secara nyata dengan biaya pengembangan efisien. Saat masuk fase komersial, lapisan `store.js` tinggal disambungkan ke REST API dan database server."*

### Q4. "Kenapa di bagian atas website ada tombol pindah peran Mahasiswa | Penjual | Admin? Bukannya bahaya kalau mahasiswa bisa masuk ke Admin?"
> *"Betul sekali, Bu/Pak. Pada sistem produksi nanti, hak akses dipisahkan melalui autentikasi login sesuai peran masing-masing—itu sudah kami catat di kebutuhan nonfungsional keamanan pada Bab 3.4.1. Pada prototipe presentasi ini, pemilih peran kami tampilkan di header agar penguji dapat mendemonstrasikan dan memverifikasi keterhubungan data secara langsung dari sisi Mahasiswa, Penjual, hingga Admin dalam satu layar."*

### Q5. "Apakah QRIS, E-Wallet, dan integrasi myITS SSO di website ini sudah transaksi uang beneran?"
> *"Untuk tahap RnD saat ini masih berupa **simulasi alur operasional**, Bu/Pak. Pertama, sesuai Bab 3.1, integrasi resmi **myITS SSO** baru dapat dilakukan setelah ada kesepakatan resmi dengan pihak ITS, sehingga tahap awal menggunakan akun KEBUTIN. Kedua, untuk pembayaran resmi (QRIS/E-Wallet/VA) di fase komersial akan menggunakan penyedia layanan pembayaran pihak ketiga berizin setelah pengurusan legalitas usaha (NIB) selesai."*

### Q6. "Apa bedanya website ini dengan Shopee, Tokopedia, GoFood, atau grup WA mahasiswa?"
> *"Sesuai Analisis Kompetitor di Bab 2.4, KEBUTIN bukan menggantikan seluruh marketplace umum, melainkan unggul lewat 3 spesialisasi untuk mahasiswa ITS:*
> 1. ***Kategori berbasis aktivitas mahasiswa** (Anak Asrama, Anak Kos, Kuliah, Praktikum, Organisasi, Maba), sehingga mahasiswa baru yang belum hafal nama barang atau lokasi toko di Surabaya tetap mudah mencari.*
> 2. ***Paket Kebutuhan (Bundling)** hemat hingga 20% yang menggabungkan beberapa barang penting dalam satu transaksi.*
> 3. ***Titik Pickup resmi di lingkungan kampus ITS** (seperti Lobby Asrama Putra/Putri, Kantin Pusat, Perpustakaan, Tower 2) dan jasa lokal sekitar Sukolilo dengan pengantaran cepat."*

### Q7. "Bagaimana alur transaksi di website ini berjalan dari awal sampai selesai?"
> *"Alurnya mengikuti 7 langkah pada Gambar 3.3:*
> 1. *Penjual mendaftar dan diverifikasi oleh Admin, lalu mengunggah produk dan stok.*
> 2. *Mahasiswa memilih kategori atau mencari produk/paket, lalu memasukkan ke keranjang.*
> 3. *Mahasiswa memilih metode **Pickup** (Rp0) atau **Delivery**, serta memilih metode pembayaran dan voucher.*
> 4. *Sistem memvalidasi stok & pesanan lalu mengirim notifikasi ke pembeli dan penjual.*
> 5. *Penjual menerima & menyiapkan pesanan lewat Dasbor Penjual, lalu menyerahkan ke titik pickup/kurir.*
> 6. *Mahasiswa memantau status di **Pesanan Saya** hingga diterima, lalu memberi rating & ulasan.*
> 7. *Ulasan otomatis memperbarui rating produk & toko, dan nilai transaksi tercatat di ringkasan pendapatan penjual serta KPI Admin."*

### Q8. "Bagaimana Admin mengukur keberhasilan platform seperti yang ada di Tabel 3.3?"
> *"Jika kita buka tab **Admin → Evaluasi Kinerja**, sistem langsung menghitung metrik aktual dari transaksi yang berjalan: persentase pesanan selesai (target minimal 90%), rata-rata rating ulasan (target minimal 4,0 dari 5), jumlah mitra terverifikasi aktif, jumlah tiket keluhan terbuka (target ditangani maksimal 24 jam), serta ringkasan GMV dan estimasi komisi platform 6% sesuai proyeksi Bab 4.3.2."*

### Q9. "Dari mana KEBUTIN mendapat pendapatan di sistem ini?"
> *"Sesuai Business Model Canvas dan Bab 4.3.2, sumber pendapatan utama yang sudah tercermin di aplikasi adalah:*
> 1. ***Komisi transaksi 6%–7%** yang perhitungannya sudah tampil di Dasbor Penjual dan Panel Admin (dengan insentif **bebas biaya admin bulan pertama** untuk mitra baru).*
> 2. ***Langganan Akun Premium Rp10.000/bulan** yang fitur aktivasi dan benefit gratis ongkirnya sudah berjalan langsung di halaman Mahasiswa & Checkout."*

### Q10. "Di fitur Mahasiswa Baru (Maba) ada jadwal ospek. Apakah itu data resmi ITS?"
> *"Bukan, Bu/Pak. Di halaman **Pusat Persiapan Maba** kami sudah mencantumkan kotak peringatan tegas bahwa jadwal dan lokasi tersebut adalah **Informasi Contoh (Simulasi)** agar tidak menyesatkan mahasiswa baru, dan tetap mengarahkan mahasiswa untuk mengecek portal resmi ITS serta panitia terkait. Fungsinya di sini adalah menunjukkan bagaimana informasi kegiatan dapat langsung terhubung dengan checklist dan perlengkapan yang dibutuhkan."*

### Q11. "Bagaimana kalau website ini diakses ribuan mahasiswa baru bersamaan saat awal semester (jam sibuk)?"
> *"Pada kebutuhan nonfungsional keandalan (Bab 3.4.1), kami merancang antarmuka yang sangat ringan (aset statis dan minim payload) agar cepat dimuat. Saat beralih ke tahap produksi nanti, file frontend statis dapat ditempatkan di CDN, sementara backend API dan basis data dikelola menggunakan arsitektur cloud dengan auto-scaling dan caching."*

### Q12. "Jika tugas ini dilanjutkan ke dunia nyata, apa langkah pengembangan berikutnya?"
> *"Mengacu pada Bab 5.2:*
> - ***Jangka pendek (0–12 bulan):** Validasi survei ke 100+ mahasiswa baru & 10+ UMKM sekitar ITS, legalitas NIB, serta peluncuran terbatas di Asrama ITS.*
> - ***Jangka menengah (1–2 tahun):** Backend cloud + database terpusat, integrasi payment gateway resmi, fitur rekomendasi personal berbasis jurusan/tempat tinggal, dan langganan rutin laundry/makanan.*
> - ***Jangka panjang (>2 tahun):** Pengajuan integrasi resmi **myITS SSO** dan perluasan ke perguruan tinggi lain."*

---

## 5. Panduan Live Demo 3 Menit di Depan Dosen

### Persiapan Sebelum Tampil
1. Buka [index.html](file:///c:/Users/mahdi/Desktop/Manajemen%20Bisnis/kebutin/index.html) di browser (atau link GitHub Pages jika sudah diaktifkan).
2. Jika sebelumnya sudah dipakai uji coba, klik **Profil → Reset Data Demo** agar stok, keranjang, dan status pesanan kembali bersih.
3. Siapkan kode voucher untuk dicoba saat demo: **`MABAITS20`** (diskon 20%) atau **`GRATISONGKIR`**.

### Skenario Demo Cepat (Klik demi Klik)
1. **Beranda Mahasiswa (30 detik):**
   - Tunjukkan identitas visual KEBUTIN, 8 kategori aktivitas (`AS`–`KH`), banner *Paket Mahasiswa*, dan ubah alamat antar ke *Asrama Putri ITS, Blok C*.
2. **Pusat Persiapan Maba (30 detik):**
   - Klik kategori **MB (Maba)** → klik **Simulasi Orientasi Kampus** → centang salah satu checklist perlengkapan → tunjukkan bagaimana informasi kegiatan langsung terhubung dengan **Paket Siap Ospek Maba ITS**.
3. **Belanja & Checkout (45 detik):**
   - Klik **+ Keranjang** pada *Paket Siap Ospek Maba ITS* dan *Nasi Ayam Geprek Sambal Matah* → buka ikon **Keranjang** → masukkan voucher **`MABAITS20`** → tunjukkan toggle **Pickup Titik ITS** vs **Delivery** → pilih **QRIS** → klik **Bayar & Buat Pesanan**.
4. **Sinkronisasi Penjual (30 detik):**
   - Klik pemilih peran **Penjual** di header → pilih toko mitra terkait (misal *Seragam Kampus Surabaya* / *Warung Mbak Yanti Gebang*) → tunjukkan pesanan baru yang barusan dibuat mahasiswa langsung muncul → klik **Terima & Proses**.
5. **Ulasan Mahasiswa & Panel Admin (45 detik):**
   - Kembali ke peran **Mahasiswa → Pesanan Saya** → klik **Simulasikan Pesanan Selesai** → klik **Beri Ulasan** → beri bintang 5 & kirim.
   - Pindah ke peran **Admin** → tunjukkan **Evaluasi Kinerja KPI (Tabel 3.3)** yang terupdate otomatis → buka tab **Verifikasi Penjual** dan setujui satu mitra pending (`Kantin Teknik Jaya`) → tunjukkan pengelolaan **Titik Pickup ITS**.

---

## 6. System Architecture & Penjelasan Kode Kunci (Untuk Pertanyaan Teknis Mendalam)

### 6.1 Diagram Arsitektur 3-Lapisan (Client-Side MVP)

```text
LAPISAN 1 — ANTARMUKA PENGGUNA (UI / VIEW)
  index.html + css/style.css
  ├── views-student.js  (Aplikasi Mahasiswa: Beranda, Katalog, Maba, Cart, Pesanan, Profil)
  ├── views-seller.js   (Dasbor Penjual: Pesanan Masuk, Produk & Stok, Ulasan, Mitra Baru)
  └── views-admin.js    (Panel Admin: KPI Evaluasi, Verifikasi Penjual, Keluhan, Titik Pickup)
         │ Event User (data-action / submit)        ▲ Re-render Otomatis (subscribe)
         ▼                                          │
LAPISAN 2 — LAYANAN APLIKASI (CORE LOGIC & CONTROLLER)
  ├── app.js   (Router Peran/Tab, Event Delegation Terpusat, Modal, Toast, Notifikasi)
  └── store.js (Validasi Stok, Voucher, Checkout, Alur Status 4 Tahap, Hitung Ulang Rating)
         │ Baca / Tulis State Persisten
         ▼
LAPISAN 3 — BASIS DATA (DATA LAYER TAHAP RnD)
  ├── data.js      (Master Kategori, Mitra UMKM, 25 Produk/Paket, Agenda Maba, Titik Pickup)
  └── localStorage (Key: "kebutin_state_v2" — sinkron real-time antar peran)
```

### 6.2 Struktur Folder Proyek
- `index.html` — Cangkang Single Page Application (SPA), pemilih 3 peran, mount `#app-main`, modal, dan toast.
- `css/style.css` — Design tokens palet sage-forest (`#2E5B49`) dan layout responsif *mobile-first*.
- `js/data.js` — Seed data ekosistem ITS + helper `renderProductMedia(product)` (mendukung foto lokal tunggal, kolase 2×2 paket bundling, dan fallback SVG).
- `js/store.js` — Central state store (`window.KebutinStore`) dengan pola Observer (`subscribe` / `notifyListeners`) dan persistensi `localStorage`.
- `js/views-student.js`, `js/views-seller.js`, `js/views-admin.js` — Renderer tampilan per peran dengan sanitasi input `esc(str)`.
- `js/app.js` — Entry point aplikasi, router, dan event delegation (`document.addEventListener("click", ...)`).
- `img/` — Logo resmi dan foto produk lokal untuk seluruh 25 item katalog.

### 6.3 Alur Data 1-Klik Checkout (End-to-End)
1. **UI (`views-student.js`)**: Klik tombol **Bayar & Buat Pesanan** (`data-action="checkout-submit"`).
2. **Controller (`app.js`)**: Menangkap event klik, mengumpulkan metode Pickup/Delivery, lokasi, metode bayar, dan memanggil `Store.placeOrder(...)`.
3. **Core Logic (`store.js`)**: Memvalidasi & mengurangi stok, memisahkan order berdasarkan `sellerId`, menghitung komisi/ongkir/diskon, menambahkan notifikasi, dan memanggil `notifyListeners()`.
4. **Data Layer (`localStorage`)**: Menyimpan state terbaru di `kebutin_state_v2`.
5. **Sinkronisasi Lintas Peran**: Pesanan langsung tampil di **Pesanan Saya** (Mahasiswa), **Pesanan Masuk** (Penjual), dan **Pantau Transaksi** (Admin).
