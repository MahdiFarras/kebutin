(function () {
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProductCard(product) {
    const Store = window.KebutinStore;
    const D = window.KebutinData;
    const seller = Store.getSeller(product.sellerId);
    const outOfStock = product.stock <= 0;

    return (
      '<article class="product-card">' +
        '<div class="product-thumb" data-action="open-product" data-id="' + esc(product.id) + '">' +
          D.renderProductMedia(product) +
          (product.isBundle ? '<span class="bundle-pill">Paket Hemat</span>' : "") +
          (product.isService ? '<span class="service-pill">Jasa Lokal</span>' : "") +
          '<span class="stock-pill">' + (outOfStock ? "Stok Habis" : "Stok " + product.stock) + "</span>" +
        "</div>" +
        '<div class="product-body">' +
          '<h3 class="product-title" data-action="open-product" data-id="' + esc(product.id) + '">' + esc(product.title) + "</h3>" +
          '<div class="price-row">' +
            '<span class="price-now">' + Store.formatRupiah(product.price) + "</span>" +
            (product.originalPrice > product.price ? '<span class="price-old">' + Store.formatRupiah(product.originalPrice) + "</span>" : "") +
          "</div>" +
          '<div class="seller-meta">' +
            '<span class="rating-badge">★ ' + product.rating.toFixed(1) + "</span>" +
            "<span>·</span>" +
            '<span class="' + (seller && seller.verified ? "verified-badge" : "") + '">' +
              (seller && seller.verified ? "✓ " : "") + esc(seller ? seller.name : "Mitra ITS") +
            "</span>" +
          "</div>" +
          '<div class="product-actions">' +
            '<button type="button" class="btn btn-soft btn-sm" style="flex:1" data-action="open-product" data-id="' + esc(product.id) + '">Detail</button>' +
            '<button type="button" class="btn btn-primary btn-sm" style="flex:1" data-action="add-to-cart" data-id="' + esc(product.id) + '" ' + (outOfStock ? "disabled" : "") + '>' +
              (outOfStock ? "Habis" : "+ Keranjang") +
            "</button>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderHome(state) {
    const D = window.KebutinData;
    const Store = window.KebutinStore;
    const firstName = (state.user.name || "Mahasiswa").split(" ")[0];

    const catCards = D.CATEGORIES.map(function (c) {
      return (
        '<button type="button" class="cat-card" data-action="select-category" data-category="' + esc(c.id) + '">' +
          '<span class="cat-badge" style="background:' + c.bg + ";color:" + c.fg + '">' + esc(c.code) + "</span>" +
          '<span class="cat-label">' + esc(c.short) + "</span>" +
        "</button>"
      );
    }).join("");

    const weeklyItems = state.products
      .filter(function (p) { return !p.isBundle && !p.isService; })
      .slice()
      .sort(function (a, b) { return b.sold - a.sold; })
      .slice(0, 4);

    const bundles = state.products.filter(function (p) { return p.isBundle; });
    const services = state.products.filter(function (p) { return p.isService; });

    return (
      '<div class="container">' +
        '<section class="home-top-card">' +
          '<div class="greeting-row">' +
            "<div>" +
              '<div class="greeting-small">Halo, ' + esc(firstName) + '! 👋</div>' +
              '<h1 class="greeting-big">Lagi butuh apa hari ini?</h1>' +
            "</div>" +
            '<button type="button" class="address-pill" data-action="open-address-modal">' +
              '<span>📍 Antar ke: <strong>' + esc(state.user.activeAddress) + "</strong> ▾</span>" +
            "</button>" +
          "</div>" +
          '<form class="search-bar" id="home-search-form">' +
            '<span>🔍</span>' +
            '<input type="search" id="home-search-input" value="' + esc(state.searchQuery) + '" placeholder="Cari perlengkapan asrama, ATK, kemeja ospek, laundry, makanan..." />' +
            '<button type="submit" class="btn btn-primary btn-sm">Cari</button>' +
          "</form>" +
        "</section>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Kategori Kebutuhan</h2><p class="section-subtitle">Cari berdasarkan aktivitasmu di ITS</p></div>' +
            '<button type="button" class="link-btn" data-action="nav" data-tab="catalog">Lihat semua →</button>' +
          "</div>" +
          '<div class="cat-grid">' + catCards + "</div>" +
        "</section>" +

        '<section class="banners-row">' +
          '<div class="hero-banner">' +
            '<span class="hero-chip">📦 Paket Mahasiswa ITS</span>' +
            "<div>" +
              "<h2>Satu paket, langsung beres.</h2>" +
              "<p>Lebih hemat sampai 20% untuk Paket Anak Asrama, Kuliah, Kos, dan Ospek Maba.</p>" +
            "</div>" +
            '<div><button type="button" class="btn btn-white" data-action="view-bundles">Lihat Paket Kebutuhan →</button></div>' +
          "</div>" +
          '<div class="hero-banner hero-banner-amber">' +
            '<span class="hero-chip">🎓 Khusus Mahasiswa Baru</span>' +
            "<div>" +
              "<h2>Pusat Persiapan Maba ITS</h2>" +
              "<p>Jadwal simulasi ospek, checklist perlengkapan wajib, dan layanan antar jemput.</p>" +
            "</div>" +
            '<div><button type="button" class="btn btn-white" data-action="nav" data-tab="maba">Buka Pusat Maba →</button></div>' +
          "</div>" +
        "</section>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Pilihan Minggu Ini</h2><p class="section-subtitle">Sering dicari mahasiswa ITS & penghuni asrama</p></div>' +
            '<button type="button" class="link-btn" data-action="nav" data-tab="catalog">Lihat semua →</button>' +
          "</div>" +
          '<div class="product-grid">' + weeklyItems.map(renderProductCard).join("") + "</div>" +
        "</section>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Paket Kebutuhan Hemat</h2><p class="section-subtitle">Gabungan produk esensial dalam satu kali checkout</p></div>' +
            '<button type="button" class="link-btn" data-action="view-bundles">Semua paket →</button>' +
          "</div>" +
          '<div class="product-grid">' + bundles.map(renderProductCard).join("") + "</div>" +
        "</section>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Jasa Lokal Sekitar Kampus ITS</h2><p class="section-subtitle">Laundry, cetak dokumen, antar jemput & survey kos</p></div>' +
            '<button type="button" class="link-btn" data-action="select-category" data-category="harian">Lihat jasa →</button>' +
          "</div>" +
          '<div class="product-grid">' + services.slice(0, 4).map(renderProductCard).join("") + "</div>" +
        "</section>" +

        (!state.user.isPremium
          ? '<section class="card" style="background:linear-gradient(90deg,#EEF4F1 0%,#FBF4E7 100%);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">' +
              "<div>" +
                '<span class="pill pill-amber">⭐ KEBUTIN Premium</span>' +
                '<h3 style="margin:6px 0 2px">Upgrade Akun Rp10.000 / bulan</h3>' +
                '<p class="section-subtitle">Bebas ongkir pengiriman area ITS tanpa minimum belanja & prioritas promo semester baru.</p>' +
              "</div>" +
              '<button type="button" class="btn btn-primary" data-action="open-premium-modal">Upgrade Rp10k</button>' +
            "</section>"
          : "") +
      "</div>"
    );
  }

  function renderCatalog(state) {
    const D = window.KebutinData;
    const Store = window.KebutinStore;
    const activeCat = Store.getCategory(state.selectedCategory);

    let items = state.products.filter(function (p) {
      if (state.selectedCategory !== "all" && p.category !== state.selectedCategory) return false;
      if (state.filterBundleOnly && !p.isBundle) return false;
      if (state.filterMinRating > 0 && p.rating < state.filterMinRating) return false;
      if (state.filterVerifiedOnly) {
        const s = Store.getSeller(p.sellerId);
        if (!s || !s.verified) return false;
      }
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.trim().toLowerCase();
        const s = Store.getSeller(p.sellerId);
        const hay = (p.title + " " + p.desc + " " + (s ? s.name : "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    items = items.slice().sort(function (a, b) {
      if (state.sortBy === "price-asc") return a.price - b.price;
      if (state.sortBy === "price-desc") return b.price - a.price;
      if (state.sortBy === "rating") return b.rating - a.rating;
      return b.sold - a.sold;
    });

    const catChips =
      '<button type="button" class="chip ' + (state.selectedCategory === "all" ? "active" : "") + '" data-action="filter-cat" data-category="all">Semua</button>' +
      D.CATEGORIES.map(function (c) {
        return (
          '<button type="button" class="chip ' + (state.selectedCategory === c.id ? "active" : "") + '" data-action="filter-cat" data-category="' + esc(c.id) + '">' +
            esc(c.name) +
          "</button>"
        );
      }).join("");

    return (
      '<div class="container">' +
        '<section class="card" style="background:var(--primary-soft);margin-bottom:16px">' +
          '<div class="greeting-small">PILIHAN KHUSUS MAHASISWA ITS</div>' +
          '<h1 style="margin:4px 0">' + esc(activeCat ? activeCat.name : "Semua Produk, Paket & Jasa") + "</h1>" +
          '<p class="section-subtitle">' + esc(activeCat ? activeCat.desc : "Temukan kebutuhan kuliah, asrama, kos, praktikum, dan jasa lokal dalam satu platform.") + "</p>" +
        "</section>" +

        '<section class="card-stack" style="margin-bottom:16px">' +
          '<form class="search-bar" id="catalog-search-form">' +
            "<span>🔍</span>" +
            '<input type="search" id="catalog-search-input" value="' + esc(state.searchQuery) + '" placeholder="Cari di ' + esc(activeCat ? activeCat.name : "KEBUTIN") + '..." />' +
            (state.searchQuery ? '<button type="button" class="btn btn-xs btn-soft" data-action="clear-search">Reset</button>' : "") +
          "</form>" +
          '<div class="chip-row">' + catChips + "</div>" +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">' +
            '<div class="chip-row">' +
              '<button type="button" class="chip ' + (state.filterBundleOnly ? "active" : "") + '" data-action="toggle-filter" data-filter="bundle">📦 Hanya Paket</button>' +
              '<button type="button" class="chip ' + (state.filterMinRating >= 4.7 ? "active" : "") + '" data-action="toggle-filter" data-filter="rating">★ Rating 4.7+</button>' +
              '<button type="button" class="chip ' + (state.filterVerifiedOnly ? "active" : "") + '" data-action="toggle-filter" data-filter="verified">✓ Penjual Terverifikasi</button>' +
            "</div>" +
            '<select class="form-select" id="catalog-sort-select" style="width:auto;min-width:170px;padding:7px 12px;font-size:0.82rem">' +
              '<option value="popular" ' + (state.sortBy === "popular" ? "selected" : "") + ">Urutkan: Terlaris</option>" +
              '<option value="rating" ' + (state.sortBy === "rating" ? "selected" : "") + ">Urutkan: Rating Tertinggi</option>" +
              '<option value="price-asc" ' + (state.sortBy === "price-asc" ? "selected" : "") + ">Urutkan: Harga Termurah</option>" +
              '<option value="price-desc" ' + (state.sortBy === "price-desc" ? "selected" : "") + ">Urutkan: Harga Termahal</option>" +
            "</select>" +
          "</div>" +
        "</section>" +

        '<div class="section-head">' +
          '<span class="section-subtitle">Menampilkan <strong>' + items.length + "</strong> produk & layanan tersedia</span>" +
        "</div>" +

        (items.length > 0
          ? '<div class="product-grid">' + items.map(renderProductCard).join("") + "</div>"
          : '<div class="empty-state"><h3>Produk tidak ditemukan</h3><p>Coba ubah kata kunci pencarian atau reset filter kategori.</p><button type="button" class="btn btn-primary" data-action="clear-all-filters">Reset Semua Filter</button></div>') +
      "</div>"
    );
  }

  function renderMaba(state) {
    const D = window.KebutinData;
    const Store = window.KebutinStore;

    // Sub-view: Detail Kegiatan
    if (state.activeMabaEventId) {
      const evt = D.MABA_EVENTS.find(function (e) { return e.id === state.activeMabaEventId; });
      if (evt) {
        const linkedProducts = evt.productIds
          .map(function (pid) { return Store.getProduct(pid); })
          .filter(Boolean);

        const checklistHtml = evt.checklist.map(function (chk) {
          const isDone = state.mabaChecklistDone.indexOf(chk.id) >= 0;
          return (
            '<label class="checklist-item ' + (isDone ? "checked" : "") + '">' +
              '<input type="checkbox" data-action="toggle-maba-chk" data-chk="' + esc(chk.id) + '" ' + (isDone ? "checked" : "") + " />" +
              "<span>" + esc(chk.label) + "</span>" +
            "</label>"
          );
        }).join("");

        return (
          '<div class="container">' +
            '<button type="button" class="btn btn-soft btn-sm" style="margin-bottom:14px" data-action="close-maba-event">← Kembali ke Pusat Maba</button>' +
            '<div class="notice-box"><strong>Informasi Contoh:</strong> Berisi jadwal simulasi sampai data resmi tersedia dari kanal resmi ITS.</div>' +
            '<div class="card card-stack" style="margin-bottom:18px">' +
              '<span class="pill pill-blue" style="width:fit-content">' + esc(evt.badge) + "</span>" +
              '<h1 style="margin:0">' + esc(evt.title) + "</h1>" +
              '<p class="section-subtitle">' + esc(evt.summary) + "</p>" +
              '<div class="two-col">' +
                '<div class="card" style="background:var(--surface-muted)"><strong>🗓 Jadwal Contoh</strong><div>' + esc(evt.date) + "</div></div>" +
                '<div class="card" style="background:var(--surface-muted)"><strong>📍 Lokasi Contoh</strong><div>' + esc(evt.location) + "</div></div>" +
              "</div>" +
              '<div><h3 style="margin:6px 0 8px">Checklist Perlengkapan Wajib</h3><div class="card-stack">' + checklistHtml + "</div></div>" +
              '<div class="card" style="background:var(--primary-soft)"><strong>Pengumuman</strong><p style="margin:4px 0 0;font-size:0.85rem">' + esc(evt.announcement) + "</p></div>" +
            "</div>" +
            '<div class="section-head"><div><h2 class="section-title">Perlengkapan yang Kamu Butuhkan</h2><p class="section-subtitle">Tersedia langsung di KEBUTIN</p></div></div>' +
            '<div class="product-grid">' + linkedProducts.map(renderProductCard).join("") + "</div>" +
          "</div>"
        );
      }
    }

    const levels = ["Semua", "Institut", "Fakultas", "Departemen"];
    const filteredEvents = D.MABA_EVENTS.filter(function (e) {
      return state.mabaLevelFilter === "Semua" || e.level === state.mabaLevelFilter;
    });

    const mabaProducts = state.products.filter(function (p) {
      return p.category === "maba" || p.id === "prd-9" || p.id === "pkg-1";
    });

    return (
      '<div class="container">' +
        '<section class="maba-hero">' +
          '<span class="hero-chip">🎓 Pusat Persiapan Maba ITS</span>' +
          '<h1 style="margin:8px 0 6px">Persiapan Mahasiswa Baru</h1>' +
          "<p>Cari informasi jadwal kegiatan, checklist perlengkapan ospek, pakaian wajib, dan layanan kedatangan mahasiswa baru ITS.</p>" +
        "</section>" +

        '<div class="notice-box">' +
          "<strong>Informasi Contoh (Simulasi):</strong> Jadwal, lokasi, dan pengumuman kegiatan di bawah ini merupakan simulasi antarmuka, bukan informasi resmi ITS. Selalu verifikasi melalui portal myITS dan panitia resmi." +
        "</div>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Agenda Simulasi Kegiatan</h2><p class="section-subtitle">Klik kegiatan untuk melihat detail & checklist perlengkapan</p></div>' +
          "</div>" +
          '<div class="chip-row" style="margin-bottom:12px">' +
            levels.map(function (lv) {
              return '<button type="button" class="chip ' + (state.mabaLevelFilter === lv ? "active" : "") + '" data-action="filter-maba-level" data-level="' + esc(lv) + '">' + esc(lv) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="card-stack">' +
            filteredEvents.map(function (ev) {
              return (
                '<div class="event-card" data-action="open-maba-event" data-event="' + esc(ev.id) + '">' +
                  "<div>" +
                    '<span class="pill pill-soft" style="margin-bottom:6px">' + esc(ev.level) + "</span>" +
                    '<div style="font-weight:800;font-size:1rem">' + esc(ev.title) + "</div>" +
                    '<div class="section-subtitle">' + esc(ev.date) + " · " + esc(ev.location) + "</div>" +
                  "</div>" +
                  '<span class="btn btn-soft btn-sm">Detail →</span>' +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</section>" +

        '<section class="section-block">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Perlengkapan yang Kamu Butuhkan</h2><p class="section-subtitle">Kemeja putih, celana hitam, pantofel, paket ospek & layanan maba</p></div>' +
          "</div>" +
          '<div class="product-grid">' + mabaProducts.map(renderProductCard).join("") + "</div>" +
        "</section>" +
      "</div>"
    );
  }

  function renderCart(state) {
    const Store = window.KebutinStore;
    const D = window.KebutinData;

    if (state.cart.length === 0) {
      return (
        '<div class="container">' +
          '<div class="empty-state">' +
            '<div style="font-size:2.4rem;margin-bottom:8px">🛒</div>' +
            "<h2>Keranjang Belanjamu Masih Kosong</h2>" +
            "<p>Yuk cari perlengkapan asrama, kuliah, paket kebutuhan, atau jasa lokal ITS.</p>" +
            '<button type="button" class="btn btn-primary" data-action="nav" data-tab="catalog">Jelajahi Katalog</button>' +
          "</div>" +
        "</div>"
      );
    }

    const activeDelivery = window.KebutinUIState ? window.KebutinUIState.deliveryMethod : "pickup";
    const activePickupId = window.KebutinUIState ? window.KebutinUIState.pickupPointId : state.pickupPoints[0].id;
    const activePayment = window.KebutinUIState ? window.KebutinUIState.paymentMethod : "QRIS";
    const totals = Store.computeCartTotals(activeDelivery);
    const activePoints = state.pickupPoints.filter(function (pt) { return pt.active; });

    const itemsHtml = totals.items.map(function (entry) {
      const seller = Store.getSeller(entry.product.sellerId);
      return (
        '<div class="card" style="display:flex;gap:12px;align-items:center">' +
          '<div class="cart-thumb">' + D.renderProductMedia(entry.product) + "</div>" +
          '<div style="flex:1;min-width:0">' +
            '<div style="font-weight:800;font-size:0.92rem">' + esc(entry.product.title) + "</div>" +
            '<div class="section-subtitle">' + esc(seller ? seller.name : "") + " · " + Store.formatRupiah(entry.product.price) + "</div>" +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;gap:8px">' +
              '<div class="qty-control">' +
                '<button type="button" class="qty-btn" data-action="cart-qty" data-id="' + esc(entry.product.id) + '" data-delta="-1">−</button>' +
                '<span class="qty-val">' + entry.qty + "</span>" +
                '<button type="button" class="qty-btn" data-action="cart-qty" data-id="' + esc(entry.product.id) + '" data-delta="1">+</button>' +
              "</div>" +
              '<button type="button" class="btn btn-xs btn-danger" data-action="cart-remove" data-id="' + esc(entry.product.id) + '">Hapus</button>' +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<div class="container">' +
        '<div class="section-head"><div><h1 class="section-title">Keranjang & Checkout</h1><p class="section-subtitle">Pilih metode Pickup atau Delivery serta opsi pembayaran resmi</p></div></div>' +
        '<div class="two-col">' +
          '<div class="card-stack">' +
            itemsHtml +
            '<div class="card">' +
              '<h3 style="margin:0 0 10px">1. Metode Penerimaan Pesanan</h3>' +
              '<div class="option-grid" style="margin-bottom:12px">' +
                '<button type="button" class="option-card ' + (activeDelivery === "pickup" ? "active" : "") + '" data-action="set-delivery-method" data-method="pickup">' +
                  '<div style="font-weight:800">🏪 Pickup Titik ITS</div>' +
                  '<div class="section-subtitle">Ambil sendiri · Gratis (Rp0)</div>' +
                "</button>" +
                '<button type="button" class="option-card ' + (activeDelivery === "delivery" ? "active" : "") + '" data-action="set-delivery-method" data-method="delivery">' +
                  '<div style="font-weight:800">🛵 Delivery Kampus/Kos</div>' +
                  '<div class="section-subtitle">Diantar kurir · ' + (state.user.isPremium ? "Gratis (Premium)" : "Rp5.000") + "</div>" +
                "</button>" +
              "</div>" +
              (activeDelivery === "pickup"
                ? '<div class="form-group"><label class="form-label">Pilih Titik Pickup Resmi ITS</label><select class="form-select" id="checkout-pickup-select">' +
                    activePoints.map(function (pt) {
                      return '<option value="' + esc(pt.id) + '" ' + (pt.id === activePickupId ? "selected" : "") + ">" + esc(pt.name) + " (" + esc(pt.hours) + ")</option>";
                    }).join("") +
                  "</select></div>"
                : '<div class="card" style="background:var(--surface-muted)">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                      '<div><div class="form-label" style="margin:0">Alamat Pengantaran</div><div style="font-size:0.86rem">' + esc(state.user.activeAddress) + "</div></div>" +
                      '<button type="button" class="btn btn-xs btn-soft" data-action="open-address-modal">Ubah</button>' +
                    "</div>" +
                  "</div>") +
              '<div class="form-group" style="margin-top:12px;margin-bottom:0">' +
                '<label class="form-label">Catatan untuk Penjual (opsional)</label>' +
                '<input type="text" class="form-input" id="checkout-note" placeholder="Contoh: Warna pastel, ukuran L, antar sore..." />' +
              "</div>" +
            "</div>" +

            '<div class="card">' +
              '<h3 style="margin:0 0 10px">2. Metode Pembayaran</h3>' +
              '<div class="option-grid">' +
                ["QRIS", "E-Wallet (GoPay/OVO/Dana)", "Transfer Bank VA", "COD Area ITS"].map(function (pm) {
                  return (
                    '<button type="button" class="option-card ' + (activePayment === pm ? "active" : "") + '" data-action="set-payment-method" data-method="' + esc(pm) + '">' +
                      '<div style="font-weight:700;font-size:0.85rem">' + esc(pm) + "</div>" +
                    "</button>"
                  );
                }).join("") +
              "</div>" +
            "</div>" +
          "</div>" +

          '<div class="card card-stack">' +
            '<h3 style="margin:0">Ringkasan Pembayaran</h3>' +
            '<form id="voucher-form" style="display:flex;gap:8px">' +
              '<input type="text" class="form-input" id="voucher-input" value="' + esc(state.appliedVoucherCode) + '" placeholder="Kode voucher (MABAITS20)" />' +
              '<button type="submit" class="btn btn-soft">Pakai</button>' +
            "</form>" +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
              D.VOUCHERS.map(function (v) {
                return '<button type="button" class="chip" data-action="quick-voucher" data-code="' + esc(v.code) + '">' + esc(v.code) + "</button>";
              }).join("") +
            "</div>" +
            '<div class="divider"></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>Subtotal Produk</span><strong>' + Store.formatRupiah(totals.subtotal) + "</strong></div>" +
            '<div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>Biaya Pengiriman</span><strong>' + (totals.shippingFee === 0 ? "Gratis" : Store.formatRupiah(totals.shippingFee)) + "</strong></div>" +
            (totals.discount > 0
              ? '<div style="display:flex;justify-content:space-between;font-size:0.88rem;color:var(--success)"><span>Diskon Voucher (' + esc(state.appliedVoucherCode) + ")</span><strong>-" + Store.formatRupiah(totals.discount) + "</strong></div>"
              : "") +
            '<div class="divider"></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:1.1rem;font-weight:800"><span>Total Bayar</span><span style="color:var(--primary)">' + Store.formatRupiah(totals.total) + "</span></div>" +
            '<button type="button" class="btn btn-primary btn-block" data-action="checkout-submit">Bayar & Buat Pesanan</button>' +
            '<div class="section-subtitle" style="text-align:center">Pembayaran aman melalui penyedia pembayaran resmi mitra KEBUTIN.</div>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderOrders(state) {
    const Store = window.KebutinStore;
    const tabs = ["Berjalan", "Selesai", "Dibatalkan"];
    const steps = ["Menunggu Konfirmasi", "Diproses", "Siap Diambil / Diantar", "Selesai"];

    const filtered = state.orders.filter(function (o) {
      if (state.orderFilterTab === "Berjalan") {
        return o.status !== "Selesai" && o.status !== "Dibatalkan";
      }
      return o.status === state.orderFilterTab;
    });

    const cardsHtml = filtered.map(function (o) {
      const seller = Store.getSeller(o.sellerId);
      const curIdx = steps.indexOf(o.status);

      const stepperHtml = o.status === "Dibatalkan"
        ? '<div class="pill pill-danger">Pesanan Dibatalkan</div>'
        : '<div class="stepper">' +
            steps.map(function (st, idx) {
              const cls = idx < curIdx ? "done" : (idx === curIdx ? "current" : "");
              return (
                '<div class="step-node ' + cls + '">' +
                  '<span class="step-dot">' + (idx < curIdx ? "✓" : idx + 1) + "</span>" +
                  '<span class="step-label">' + esc(st) + "</span>" +
                "</div>"
              );
            }).join("") +
          "</div>";

      return (
        '<div class="card card-stack">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center">' +
            "<div>" +
              '<div style="font-weight:800">' + esc(o.id) + "</div>" +
              '<div class="section-subtitle">' + esc(o.createdAt) + " · " + esc(seller ? seller.name : "") + "</div>" +
            "</div>" +
            '<span class="pill ' + (o.status === "Selesai" ? "pill-success" : (o.status === "Dibatalkan" ? "pill-danger" : "pill-amber")) + '">' + esc(o.status) + "</span>" +
          "</div>" +
          stepperHtml +
          '<div style="background:var(--surface-muted);padding:10px 12px;border-radius:10px">' +
            o.items.map(function (it) {
              const prod = Store.getProduct(it.productId);
              return (
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:0.86rem;margin-bottom:6px">' +
                  '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
                    (prod ? '<div class="order-thumb">' + window.KebutinData.renderProductMedia(prod) + "</div>" : "") +
                    "<span>" + esc(it.title) + " × " + it.qty + "</span>" +
                  "</div>" +
                  "<strong>" + Store.formatRupiah(it.price * it.qty) + "</strong>" +
                "</div>"
              );
            }).join("") +
            '<div class="divider" style="margin:8px 0"></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.84rem"><span>' + (o.deliveryMethod === "pickup" ? "🏪 Pickup: " : "🛵 Delivery: ") + esc(o.deliveryLocation) + "</span><strong>Total: " + Store.formatRupiah(o.total) + "</strong></div>" +
          "</div>" +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">' +
            (o.status !== "Selesai" && o.status !== "Dibatalkan"
              ? '<button type="button" class="btn btn-primary btn-sm" data-action="simulate-complete-order" data-id="' + esc(o.id) + '">Simulasikan Pesanan Selesai</button>'
              : "") +
            (o.status === "Menunggu Konfirmasi"
              ? '<button type="button" class="btn btn-danger btn-sm" data-action="cancel-order" data-id="' + esc(o.id) + '">Batalkan</button>'
              : "") +
            (o.status === "Selesai" && !o.reviewed
              ? '<button type="button" class="btn btn-amber btn-sm" data-action="open-review-modal" data-id="' + esc(o.id) + '">★ Beri Ulasan</button>'
              : "") +
            (o.status === "Selesai" && o.reviewed
              ? '<span class="pill pill-soft">✓ Sudah Diulas</span>'
              : "") +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<div class="container">' +
        '<div class="section-head"><div><h1 class="section-title">Pesanan Saya</h1><p class="section-subtitle">Pantau status pesanan secara real-time hingga selesai dan beri ulasan</p></div></div>' +
        '<div class="chip-row" style="margin-bottom:16px">' +
          tabs.map(function (t) {
            return '<button type="button" class="chip ' + (state.orderFilterTab === t ? "active" : "") + '" data-action="filter-order-tab" data-tab="' + esc(t) + '">' + esc(t) + "</button>";
          }).join("") +
        "</div>" +
        (cardsHtml ? '<div class="card-stack">' + cardsHtml + "</div>" : '<div class="empty-state"><p>Belum ada pesanan pada tab ' + esc(state.orderFilterTab) + ".</p></div>") +
      "</div>"
    );
  }

  function renderProfile(state) {
    const D = window.KebutinData;
    const u = state.user;
    const initials = (u.name || "NA").split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
    const completedCount = state.orders.filter(function (o) { return o.status === "Selesai"; }).length;

    return (
      '<div class="container">' +
        '<section class="profile-hero">' +
          '<div class="profile-top">' +
            '<div class="profile-avatar">' + esc(initials) + "</div>" +
            '<div style="flex:1">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
                '<h1 style="margin:0;font-size:1.25rem">' + esc(u.name) + "</h1>" +
                (u.isPremium ? '<span class="pill pill-amber">⭐ Premium</span>' : '<span class="pill" style="background:rgba(255,255,255,0.2);color:#fff">Reguler</span>') +
              "</div>" +
              '<div style="font-size:0.82rem;opacity:0.92">' + esc(u.email) + " · NRP " + esc(u.nrp) + "</div>" +
              '<div style="font-size:0.78rem;opacity:0.85">' + esc(u.phone) + "</div>" +
            "</div>" +
          "</div>" +
          '<div class="profile-stats">' +
            '<div class="profile-stat-box"><div class="profile-stat-num">' + state.orders.length + '</div><div class="profile-stat-label">Transaksi</div></div>' +
            '<div class="profile-stat-box"><div class="profile-stat-num">' + completedCount + '</div><div class="profile-stat-label">Selesai</div></div>' +
            '<div class="profile-stat-box"><div class="profile-stat-num">' + D.VOUCHERS.length + '</div><div class="profile-stat-label">Voucher</div></div>' +
          "</div>" +
        "</section>" +

        (!u.isPremium
          ? '<div class="card" style="margin-bottom:16px;background:var(--amber-soft);border-color:#E6D3AA;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">' +
              '<div><strong>Upgrade Akun Premium — Rp10.000/bulan</strong><div class="section-subtitle">Gratis ongkir area ITS & akses promo eksklusif mahasiswa baru.</div></div>' +
              '<button type="button" class="btn btn-amber btn-sm" data-action="open-premium-modal">Aktifkan Sekarang</button>' +
            "</div>"
          : "") +

        '<div class="menu-list" style="margin-bottom:16px">' +
          '<button type="button" class="menu-item" data-action="nav" data-tab="orders"><div><div class="menu-item-title">📦 Riwayat Transaksi</div><div class="menu-item-sub">Lihat semua pembelian & lacak status pesanan</div></div><span>›</span></button>' +
          '<button type="button" class="menu-item" data-action="open-address-modal"><div><div class="menu-item-title">📍 Alamat & Lokasi Kampus</div><div class="menu-item-sub">' + esc(u.activeAddress) + "</div></div><span>›</span></button>" +
          '<button type="button" class="menu-item" data-action="open-voucher-modal"><div><div class="menu-item-title">🎟 Voucher & Program Referral</div><div class="menu-item-sub">Kode Referralmu: <strong>' + esc(u.referralCode) + "</strong></div></div><span>›</span></button>" +
          '<button type="button" class="menu-item" data-action="open-account-modal"><div><div class="menu-item-title">⚙️ Pengaturan Akun & Login</div><div class="menu-item-sub">Edit nama, email ITS, nomor HP & integrasi myITS SSO (Roadmap)</div></div><span>›</span></button>' +
          '<button type="button" class="menu-item" data-action="open-complaint-modal"><div><div class="menu-item-title">💬 Pusat Bantuan & Keluhan</div><div class="menu-item-sub">Kirim laporan ke Admin KEBUTIN (target respon < 24 jam)</div></div><span>›</span></button>' +
          '<button type="button" class="menu-item" data-action="reset-demo"><div><div class="menu-item-title" style="color:var(--danger)">🔄 Reset Data Demo</div><div class="menu-item-sub">Kembalikan stok, pesanan, dan data demo ke kondisi awal</div></div><span>›</span></button>' +
        "</div>" +
      "</div>"
    );
  }

  function render(state) {
    if (state.activeTab === "catalog") return renderCatalog(state);
    if (state.activeTab === "maba") return renderMaba(state);
    if (state.activeTab === "cart") return renderCart(state);
    if (state.activeTab === "orders") return renderOrders(state);
    if (state.activeTab === "profile") return renderProfile(state);
    return renderHome(state);
  }

  window.KebutinStudentViews = {
    render: render,
    esc: esc
  };
})();
