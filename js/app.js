(function () {
  const Store = window.KebutinStore;
  const D = window.KebutinData;
  const esc = window.KebutinStudentViews.esc;

  window.KebutinUIState = {
    deliveryMethod: "pickup",
    pickupPointId: D.PICKUP_POINTS[0].id,
    paymentMethod: "QRIS",
    notifOpen: false,
    modalQty: 1,
    modalRating: 5
  };

  function showToast(msg, type) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "success");
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3200);
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.classList.add("hidden");
    root.innerHTML = "";
  }

  function openModal(title, bodyHtml) {
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML =
      '<div class="modal-card" role="document">' +
        '<div class="modal-head">' +
          '<h2 class="modal-title">' + esc(title) + "</h2>" +
          '<button type="button" class="modal-close" data-action="close-modal" aria-label="Tutup">×</button>' +
        "</div>" +
        '<div class="modal-body">' + bodyHtml + "</div>" +
      "</div>";
    root.classList.remove("hidden");
  }

  function openProductModal(productId) {
    const p = Store.getProduct(productId);
    if (!p) return;
    const s = Store.getSeller(p.sellerId);
    const state = Store.getState();
    const prodReviews = state.reviews.filter(function (r) { return r.productId === p.id; });
    window.KebutinUIState.modalQty = 1;

    const bundleHtml = p.isBundle && p.bundleItems && p.bundleItems.length
      ? '<div class="card" style="background:var(--primary-soft);margin:12px 0">' +
          "<strong>📦 Isi Paket Kebutuhan:</strong>" +
          '<ul style="margin:6px 0 0;padding-left:18px;font-size:0.86rem">' +
            p.bundleItems.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
          "</ul>" +
        "</div>"
      : "";

    const reviewsHtml = prodReviews.length
      ? prodReviews.map(function (r) {
          return (
            '<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.84rem">' +
              '<div style="display:flex;justify-content:space-between"><strong>' + esc(r.userName) + '</strong><span class="rating-badge">★ ' + r.rating + "</span></div>" +
              '<div style="margin-top:2px">' + esc(r.comment) + "</div>" +
            "</div>"
          );
        }).join("")
      : '<div class="section-subtitle">Belum ada ulasan tertulis. Jadilah pembeli pertama yang mengulas!</div>';

    const html =
      '<div style="background:var(--surface-muted);border-radius:14px;padding:16px;text-align:center;margin-bottom:14px">' +
        '<div style="max-width:200px;margin:0 auto">' + D.renderProductSvg(p.svgType) + "</div>" +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">' +
        (p.isBundle ? '<span class="pill pill-soft">Paket Hemat</span>' : "") +
        (p.isService ? '<span class="pill pill-blue">Jasa Lokal</span>' : "") +
        (s && s.verified ? '<span class="pill pill-success">✓ Penjual Terverifikasi</span>' : '<span class="pill pill-amber">Menunggu Verifikasi</span>') +
      "</div>" +
      '<h3 style="margin:0 0 6px">' + esc(p.title) + "</h3>" +
      '<div class="price-row" style="margin-bottom:8px">' +
        '<span class="price-now" style="font-size:1.25rem">' + Store.formatRupiah(p.price) + "</span>" +
        (p.originalPrice > p.price ? '<span class="price-old">' + Store.formatRupiah(p.originalPrice) + "</span>" : "") +
        '<span class="section-subtitle">· Stok ' + p.stock + " · ★ " + p.rating.toFixed(1) + " (" + p.sold + " terjual)</span>" +
      "</div>" +
      '<div class="section-subtitle" style="margin-bottom:10px">Penjual: <strong>' + esc(s ? s.name : "-") + "</strong> (" + esc(s ? s.location : "Area ITS") + ")</div>" +
      '<p style="font-size:0.9rem;margin:0 0 8px">' + esc(p.desc) + "</p>" +
      '<div style="background:var(--surface-muted);padding:10px 12px;border-radius:10px;font-size:0.84rem;margin-bottom:10px"><strong>🎓 Kegunaan Mahasiswa ITS:</strong> ' + esc(p.usage) + "</div>" +
      bundleHtml +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin:14px 0">' +
        "<strong>Jumlah</strong>" +
        '<div class="qty-control">' +
          '<button type="button" class="qty-btn" data-action="modal-qty" data-delta="-1" data-max="' + p.stock + '">−</button>' +
          '<span class="qty-val" id="modal-qty-val">1</span>' +
          '<button type="button" class="qty-btn" data-action="modal-qty" data-delta="1" data-max="' + p.stock + '">+</button>' +
        "</div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-bottom:16px">' +
        '<button type="button" class="btn btn-outline" style="flex:1" data-action="modal-add-cart" data-id="' + esc(p.id) + '" ' + (p.stock <= 0 ? "disabled" : "") + ">+ Keranjang</button>" +
        '<button type="button" class="btn btn-primary" style="flex:1" data-action="modal-buy-now" data-id="' + esc(p.id) + '" ' + (p.stock <= 0 ? "disabled" : "") + ">Beli Sekarang</button>" +
      "</div>" +
      '<div class="divider"></div>' +
      '<h4 style="margin:0 0 8px">Ulasan Pembeli</h4>' +
      reviewsHtml;

    openModal("Detail Produk & Layanan", html);
  }

  function openAddressModal() {
    const state = Store.getState();
    const listHtml = state.user.addresses.map(function (addr) {
      const active = addr === state.user.activeAddress;
      return (
        '<button type="button" class="option-card ' + (active ? "active" : "") + '" style="width:100%;margin-bottom:8px" data-action="select-address" data-addr="' + esc(addr) + '">' +
          "<strong>" + (active ? "✓ " : "") + esc(addr) + "</strong>" +
        "</button>"
      );
    }).join("");

    openModal(
      "Pilih Lokasi Antar di Area ITS",
      listHtml +
      '<form id="add-address-form" style="margin-top:12px">' +
        '<div class="form-group"><label class="form-label">Tambah Alamat Baru (Asrama / Kos / Gedung ITS)</label><input required class="form-input" name="addr" placeholder="Contoh: Asrama Putra ITS Blok E / Kos Gebang Lor" /></div>' +
        '<button type="submit" class="btn btn-primary btn-sm">Simpan & Gunakan Alamat</button>' +
      "</form>"
    );
  }

  function openReviewModal(orderId) {
    const order = Store.getState().orders.find(function (o) { return o.id === orderId; });
    if (!order) return;
    window.KebutinUIState.modalRating = 5;

    const itemNames = order.items.map(function (it) { return esc(it.title); }).join(", ");
    openModal(
      "Beri Ulasan",
      '<div style="background:var(--surface-muted);padding:12px;border-radius:12px;margin-bottom:14px">' +
        '<div style="font-weight:800">' + itemNames + "</div>" +
        '<div class="section-subtitle">Pesanan ' + esc(order.id) + "</div>" +
      "</div>" +
      '<form id="submit-review-form" data-order-id="' + esc(order.id) + '">' +
        '<div style="text-align:center;margin-bottom:14px">' +
          '<div style="font-weight:700;margin-bottom:6px">Gimana produknya?</div>' +
          '<div class="star-picker" id="review-star-picker">' +
            [1, 2, 3, 4, 5].map(function (n) {
              return '<button type="button" class="star-btn active" data-action="pick-star" data-star="' + n + '">★</button>';
            }).join("") +
          "</div>" +
          '<div id="star-label" style="font-size:0.84rem;color:var(--primary);font-weight:700;margin-top:4px">Sangat puas!</div>' +
        "</div>" +
        '<div class="form-group">' +
          '<label class="form-label">Ceritakan pengalamanmu</label>' +
          '<textarea class="form-textarea" rows="3" name="comment" placeholder="Kualitas produk, pelayanan penjual, atau ketepatan pickup/delivery..."></textarea>' +
        "</div>" +
        '<button type="submit" class="btn btn-primary btn-block">Kirim Ulasan</button>' +
      "</form>"
    );
  }

  function openPremiumModal() {
    openModal(
      "Upgrade Akun KEBUTIN Premium",
      '<div class="card" style="background:var(--amber-soft);margin-bottom:14px">' +
        '<h3 style="margin:0 0 4px">Hanya Rp10.000 / bulan</h3>' +
        "<p style='margin:0;font-size:0.86rem'>Dukung mahasiswa ITS berhemat selama masa perkuliahan & orientasi.</p>" +
      "</div>" +
      '<ul style="padding-left:18px;font-size:0.9rem;margin-bottom:16px">' +
        "<li>Gratis ongkos kirim area Kampus ITS & Asrama tanpa batas.</li>" +
        "<li>Akses awal promo bundling semester baru & praktikum.</li>" +
        "<li>Lencana anggota KEBUTIN Premium di profilmu.</li>" +
      "</ul>" +
      '<button type="button" class="btn btn-primary btn-block" data-action="confirm-premium">Aktifkan Premium (Simulasi Bayar Rp10.000)</button>'
    );
  }

  function openVoucherModal() {
    const state = Store.getState();
    const list = D.VOUCHERS.map(function (v) {
      return (
        '<div class="card" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
          "<div>" +
            '<span class="pill pill-soft">' + esc(v.code) + "</span>" +
            '<div style="font-weight:800;margin-top:4px">' + esc(v.title) + "</div>" +
            '<div class="section-subtitle">' + esc(v.desc) + "</div>" +
          "</div>" +
          '<button type="button" class="btn btn-primary btn-xs" data-action="use-voucher-modal" data-code="' + esc(v.code) + '">Pakai</button>' +
        "</div>"
      );
    }).join("");

    openModal(
      "Voucher & Program Referral",
      '<div class="card" style="background:var(--primary-soft);margin-bottom:14px">' +
        '<div class="section-subtitle">Bagikan kode referral ke teman sesama mahasiswa ITS:</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">' +
          '<strong style="font-size:1.1rem;color:var(--primary)">' + esc(state.user.referralCode) + "</strong>" +
          '<button type="button" class="btn btn-soft btn-xs" data-action="copy-referral">Salin Kode</button>' +
        "</div>" +
      "</div>" +
      list
    );
  }

  function openAccountModal() {
    const u = Store.getState().user;
    openModal(
      "Pengaturan Akun Mahasiswa",
      '<div class="notice-box" style="margin-bottom:12px"><strong>Integrasi myITS SSO (Roadmap):</strong> Sesuai rencana pengembangan, saat ini login menggunakan akun lokal KEBUTIN sebelum integrasi resmi myITS SSO disetujui pihak ITS.</div>' +
      '<form id="account-settings-form">' +
        '<div class="form-group"><label class="form-label">Nama Lengkap</label><input required class="form-input" name="name" value="' + esc(u.name) + '" /></div>' +
        '<div class="form-row">' +
          '<div class="form-group"><label class="form-label">NRP</label><input required class="form-input" name="nrp" value="' + esc(u.nrp) + '" /></div>' +
          '<div class="form-group"><label class="form-label">Nomor WhatsApp</label><input required class="form-input" name="phone" value="' + esc(u.phone) + '" /></div>' +
        "</div>" +
        '<div class="form-group"><label class="form-label">Email ITS</label><input required type="email" class="form-input" name="email" value="' + esc(u.email) + '" /></div>' +
        '<button type="submit" class="btn btn-primary btn-block">Simpan Perubahan Profil</button>' +
      "</form>"
    );
  }

  function openComplaintModal() {
    const orders = Store.getState().orders;
    openModal(
      "Pusat Bantuan & Kirim Keluhan",
      '<form id="submit-complaint-form">' +
        '<div class="form-group"><label class="form-label">Terkait Pesanan (opsional)</label><select class="form-select" name="orderId"><option value="-">Umum / Layanan Platform</option>' +
          orders.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.id) + " (" + esc(o.status) + ")</option>"; }).join("") +
        "</select></div>" +
        '<div class="form-group"><label class="form-label">Subjek Keluhan / Bantuan</label><input required class="form-input" name="subject" placeholder="Contoh: Barang belum tiba di titik pickup" /></div>' +
        '<div class="form-group"><label class="form-label">Detail Laporan</label><textarea required class="form-textarea" rows="3" name="message" placeholder="Jelaskan kendala yang kamu alami..."></textarea></div>' +
        '<button type="submit" class="btn btn-primary btn-block">Kirim ke Admin KEBUTIN</button>' +
      "</form>"
    );
  }

  function openAddProductModal() {
    const state = Store.getState();
    openModal(
      "Tambah Produk atau Paket Baru",
      '<form id="seller-add-product-form">' +
        '<div class="form-group"><label class="form-label">Nama Produk / Paket / Jasa</label><input required class="form-input" name="title" placeholder="Contoh: Paket Praktikum Kimia Dasar" /></div>' +
        '<div class="form-row">' +
          '<div class="form-group"><label class="form-label">Kategori</label><select class="form-select" name="category">' +
            D.CATEGORIES.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + "</option>"; }).join("") +
          "</select></div>" +
          '<div class="form-group"><label class="form-label">Jenis</label><select class="form-select" name="kind"><option value="product">Produk Satuan</option><option value="bundle">Paket Kebutuhan</option><option value="service">Jasa Lokal</option></select></div>' +
        "</div>" +
        '<div class="form-row">' +
          '<div class="form-group"><label class="form-label">Harga Jual (Rp)</label><input required type="number" min="1000" class="form-input" name="price" value="35000" /></div>' +
          '<div class="form-group"><label class="form-label">Stok Tersedia</label><input required type="number" min="1" class="form-input" name="stock" value="25" /></div>' +
        "</div>" +
        '<div class="form-group"><label class="form-label">Deskripsi Singkat</label><textarea class="form-textarea" rows="2" name="desc" placeholder="Deskripsi produk untuk mahasiswa ITS..."></textarea></div>' +
        '<input type="hidden" name="sellerId" value="' + esc(state.selectedSellerId) + '" />' +
        '<button type="submit" class="btn btn-primary btn-block">Simpan ke Katalog</button>' +
      "</form>"
    );
  }

  function openEditProductModal(productId) {
    const p = Store.getProduct(productId);
    if (!p) return;
    openModal(
      "Edit Harga & Stok Produk",
      '<form id="seller-edit-product-form" data-id="' + esc(p.id) + '">' +
        '<div class="form-group"><label class="form-label">Nama Produk</label><input required class="form-input" name="title" value="' + esc(p.title) + '" /></div>' +
        '<div class="form-row">' +
          '<div class="form-group"><label class="form-label">Harga (Rp)</label><input required type="number" min="500" class="form-input" name="price" value="' + p.price + '" /></div>' +
          '<div class="form-group"><label class="form-label">Stok</label><input required type="number" min="0" class="form-input" name="stock" value="' + p.stock + '" /></div>' +
        "</div>" +
        '<button type="submit" class="btn btn-primary btn-block">Simpan Perubahan</button>' +
      "</form>"
    );
  }

  function renderChrome(state) {
    const desktopNav = document.getElementById("desktop-nav");
    const mobileNav = document.getElementById("mobile-nav");
    const cartBtn = document.getElementById("btn-cart");
    const cartBadge = document.getElementById("cart-badge");
    const notifBadge = document.getElementById("notif-badge");
    const notifDropdown = document.getElementById("notif-dropdown");
    const headerInitials = document.getElementById("header-initials");

    // Role buttons
    document.querySelectorAll('[data-action="switch-role"]').forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-role") === state.role);
    });

    const initials = (state.user.name || "NA").split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
    if (headerInitials) headerInitials.textContent = state.role === "student" ? initials : (state.role === "seller" ? "PJ" : "AD");

    const cartCount = state.cart.reduce(function (sum, c) { return sum + c.qty; }, 0);
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.classList.toggle("hidden", cartCount === 0);
    }
    if (cartBtn) {
      cartBtn.classList.toggle("hidden", state.role !== "student");
    }

    const unreadCount = state.notifications.filter(function (n) { return !n.read; }).length;
    if (notifBadge) {
      notifBadge.textContent = String(unreadCount);
      notifBadge.classList.toggle("hidden", unreadCount === 0);
    }

    if (notifDropdown) {
      notifDropdown.classList.toggle("hidden", !window.KebutinUIState.notifOpen);
      notifDropdown.innerHTML =
        '<div class="notif-header"><span>Notifikasi</span><button type="button" class="link-btn" data-action="read-all-notifs">Tandai dibaca</button></div>' +
        '<div class="notif-list">' +
          state.notifications.map(function (n) {
            return (
              '<div class="notif-item ' + (n.read ? "" : "unread") + '">' +
                '<div class="notif-title">' + esc(n.title) + "</div>" +
                "<div>" + esc(n.body) + "</div>" +
                '<div class="notif-time">' + esc(n.time) + "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>";
    }

    let tabs = [];
    if (state.role === "student") {
      tabs = [
        { id: "home", label: "Beranda", icon: "🏠" },
        { id: "catalog", label: "Kategori", icon: "🛍️" },
        { id: "maba", label: "Maba", icon: "🎓" },
        { id: "orders", label: "Pesanan", icon: "📦" },
        { id: "profile", label: "Profil", icon: "👤" }
      ];
    } else if (state.role === "seller") {
      tabs = [
        { id: "orders", label: "Pesanan", icon: "📦", isSellerSub: true },
        { id: "products", label: "Produk", icon: "🏷", isSellerSub: true },
        { id: "reviews", label: "Ulasan", icon: "★", isSellerSub: true },
        { id: "register", label: "Mitra Baru", icon: "➕", isSellerSub: true }
      ];
    } else {
      tabs = [
        { id: "overview", label: "Evaluasi", icon: "📊", isAdminSub: true },
        { id: "sellers", label: "Verifikasi", icon: "✅", isAdminSub: true },
        { id: "orders", label: "Transaksi", icon: "🧾", isAdminSub: true },
        { id: "complaints", label: "Keluhan", icon: "💬", isAdminSub: true },
        { id: "settings", label: "Pickup", icon: "📍", isAdminSub: true }
      ];
    }

    if (desktopNav) {
      desktopNav.innerHTML = tabs.map(function (t) {
        const active = t.isSellerSub
          ? state.sellerTab === t.id
          : (t.isAdminSub ? state.adminTab === t.id : state.activeTab === t.id);
        const action = t.isSellerSub ? "seller-tab" : (t.isAdminSub ? "admin-tab" : "nav");
        return '<button type="button" class="nav-link ' + (active ? "active" : "") + '" data-action="' + action + '" data-tab="' + esc(t.id) + '">' + esc(t.label) + "</button>";
      }).join("");
    }

    if (mobileNav) {
      mobileNav.innerHTML = tabs.map(function (t) {
        const active = t.isSellerSub
          ? state.sellerTab === t.id
          : (t.isAdminSub ? state.adminTab === t.id : state.activeTab === t.id);
        const action = t.isSellerSub ? "seller-tab" : (t.isAdminSub ? "admin-tab" : "nav");
        return (
          '<button type="button" class="mobile-nav-btn ' + (active ? "active" : "") + '" data-action="' + action + '" data-tab="' + esc(t.id) + '">' +
            '<span style="font-size:1.05rem">' + t.icon + "</span>" +
            "<span>" + esc(t.label) + "</span>" +
          "</button>"
        );
      }).join("");
    }
  }

  function renderApp() {
    const state = Store.getState();
    const main = document.getElementById("app-main");
    renderChrome(state);
    if (!main) return;

    if (state.role === "seller") {
      main.innerHTML = window.KebutinSellerViews.render(state);
    } else if (state.role === "admin") {
      main.innerHTML = window.KebutinAdminViews.render(state);
    } else {
      main.innerHTML = window.KebutinStudentViews.render(state);
    }
  }

  // Global Event Delegation
  document.addEventListener("click", function (e) {
    const modalRoot = document.getElementById("modal-root");
    if (e.target === modalRoot) {
      closeModal();
      return;
    }

    const el = e.target.closest("[data-action]");
    if (!el) {
      if (window.KebutinUIState.notifOpen && !e.target.closest(".notif-wrap")) {
        window.KebutinUIState.notifOpen = false;
        renderChrome(Store.getState());
      }
      return;
    }

    const action = el.getAttribute("data-action");
    if (action === "go-home") {
      Store.setRole("student");
      Store.setTab("home", { category: "all", search: "", mabaEventId: null });
    } else if (action === "switch-role") {
      Store.setRole(el.getAttribute("data-role"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "nav") {
      Store.setTab(el.getAttribute("data-tab"), { mabaEventId: null });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "header-account") {
      const role = Store.getState().role;
      if (role === "student") Store.setTab("profile");
    } else if (action === "toggle-notifs") {
      window.KebutinUIState.notifOpen = !window.KebutinUIState.notifOpen;
      renderChrome(Store.getState());
    } else if (action === "read-all-notifs") {
      Store.markAllNotifsRead();
    } else if (action === "select-category") {
      const cat = el.getAttribute("data-category");
      if (cat === "maba") {
        Store.setTab("maba", { mabaEventId: null });
      } else {
        Store.updateFilters({ filterBundleOnly: false });
        Store.setTab("catalog", { category: cat });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "view-bundles") {
      Store.updateFilters({ filterBundleOnly: true });
      Store.setTab("catalog", { category: "all" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "filter-cat") {
      Store.updateFilters({ selectedCategory: el.getAttribute("data-category") });
    } else if (action === "toggle-filter") {
      const f = el.getAttribute("data-filter");
      const st = Store.getState();
      if (f === "bundle") Store.updateFilters({ filterBundleOnly: !st.filterBundleOnly });
      if (f === "rating") Store.updateFilters({ filterMinRating: st.filterMinRating >= 4.7 ? 0 : 4.7 });
      if (f === "verified") Store.updateFilters({ filterVerifiedOnly: !st.filterVerifiedOnly });
    } else if (action === "clear-search") {
      Store.updateFilters({ searchQuery: "" });
    } else if (action === "clear-all-filters") {
      Store.updateFilters({
        selectedCategory: "all",
        searchQuery: "",
        filterBundleOnly: false,
        filterVerifiedOnly: false,
        filterMinRating: 0
      });
    } else if (action === "open-product") {
      openProductModal(el.getAttribute("data-id"));
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "add-to-cart") {
      const res = Store.addToCart(el.getAttribute("data-id"), 1);
      showToast(res.msg, res.ok ? "success" : "error");
    } else if (action === "modal-qty") {
      const delta = Number(el.getAttribute("data-delta"));
      const max = Number(el.getAttribute("data-max")) || 99;
      window.KebutinUIState.modalQty = Math.max(1, Math.min(max, window.KebutinUIState.modalQty + delta));
      const qtySpan = document.getElementById("modal-qty-val");
      if (qtySpan) qtySpan.textContent = String(window.KebutinUIState.modalQty);
    } else if (action === "modal-add-cart") {
      const res = Store.addToCart(el.getAttribute("data-id"), window.KebutinUIState.modalQty);
      showToast(res.msg, res.ok ? "success" : "error");
      if (res.ok) closeModal();
    } else if (action === "modal-buy-now") {
      const res = Store.addToCart(el.getAttribute("data-id"), window.KebutinUIState.modalQty);
      if (res.ok) {
        closeModal();
        Store.setTab("cart");
      } else {
        showToast(res.msg, "error");
      }
    } else if (action === "cart-qty") {
      Store.updateCartQty(el.getAttribute("data-id"), Number(el.getAttribute("data-delta")));
    } else if (action === "cart-remove") {
      Store.removeFromCart(el.getAttribute("data-id"));
      showToast("Produk dihapus dari keranjang.");
    } else if (action === "set-delivery-method") {
      window.KebutinUIState.deliveryMethod = el.getAttribute("data-method");
      renderApp();
    } else if (action === "set-payment-method") {
      window.KebutinUIState.paymentMethod = el.getAttribute("data-method");
      renderApp();
    } else if (action === "quick-voucher") {
      const res = Store.applyVoucher(el.getAttribute("data-code"));
      showToast(res.msg, res.ok ? "success" : "error");
    } else if (action === "checkout-submit") {
      const state = Store.getState();
      const dm = window.KebutinUIState.deliveryMethod;
      const pkSelect = document.getElementById("checkout-pickup-select");
      const pkId = pkSelect ? pkSelect.value : window.KebutinUIState.pickupPointId;
      const pkObj = state.pickupPoints.find(function (p) { return p.id === pkId; });
      const noteEl = document.getElementById("checkout-note");
      const locationText = dm === "pickup"
        ? (pkObj ? pkObj.name : "Lobby Asrama Putri ITS")
        : state.user.activeAddress;

      const res = Store.placeOrder({
        deliveryMethod: dm,
        deliveryLocation: locationText,
        paymentMethod: window.KebutinUIState.paymentMethod,
        note: noteEl ? noteEl.value : ""
      });
      if (res.ok) {
        showToast("Pesanan berhasil dibuat! Pantau status di Pesanan Saya.");
      } else {
        showToast(res.msg, "error");
      }
    } else if (action === "filter-maba-level") {
      Store.updateFilters({ mabaLevelFilter: el.getAttribute("data-level") });
    } else if (action === "open-maba-event") {
      Store.setTab("maba", { mabaEventId: el.getAttribute("data-event") });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "close-maba-event") {
      Store.setTab("maba", { mabaEventId: null });
    } else if (action === "filter-order-tab") {
      Store.updateFilters({ orderFilterTab: el.getAttribute("data-tab") });
    } else if (action === "simulate-complete-order") {
      Store.advanceOrderStatus(el.getAttribute("data-id"), "Selesai");
      showToast("Pesanan disimulasikan Selesai! Kamu bisa memberi ulasan sekarang.");
    } else if (action === "cancel-order") {
      Store.cancelOrder(el.getAttribute("data-id"));
      showToast("Pesanan dibatalkan.");
    } else if (action === "open-review-modal") {
      openReviewModal(el.getAttribute("data-id"));
    } else if (action === "pick-star") {
      const star = Number(el.getAttribute("data-star"));
      window.KebutinUIState.modalRating = star;
      const labels = ["Kurang", "Cukup", "Lumayan", "Puas", "Sangat puas!"];
      document.querySelectorAll("#review-star-picker .star-btn").forEach(function (b) {
        b.classList.toggle("active", Number(b.getAttribute("data-star")) <= star);
      });
      const lbl = document.getElementById("star-label");
      if (lbl) lbl.textContent = labels[star - 1] || "Sangat puas!";
    } else if (action === "open-address-modal") {
      openAddressModal();
    } else if (action === "select-address") {
      Store.updateUser({ activeAddress: el.getAttribute("data-addr") });
      closeModal();
      showToast("Alamat aktif diperbarui.");
    } else if (action === "open-premium-modal") {
      openPremiumModal();
    } else if (action === "confirm-premium") {
      Store.upgradePremium();
      closeModal();
      showToast("Selamat! Akun KEBUTIN Premium aktif.");
    } else if (action === "open-voucher-modal") {
      openVoucherModal();
    } else if (action === "use-voucher-modal") {
      const res = Store.applyVoucher(el.getAttribute("data-code"));
      closeModal();
      Store.setTab("cart");
      showToast(res.msg, res.ok ? "success" : "error");
    } else if (action === "copy-referral") {
      const code = Store.getState().user.referralCode;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
      }
      showToast("Kode referral " + code + " disalin!");
    } else if (action === "open-account-modal") {
      openAccountModal();
    } else if (action === "open-complaint-modal") {
      openComplaintModal();
    } else if (action === "reset-demo") {
      Store.resetDemo();
      showToast("Data demo berhasil dikembalikan ke kondisi awal.");
    } else if (action === "seller-tab") {
      Store.updateFilters({ sellerTab: el.getAttribute("data-tab") });
    } else if (action === "seller-advance-order") {
      Store.advanceOrderStatus(el.getAttribute("data-id"));
      showToast("Status pesanan diperbarui.");
    } else if (action === "open-add-product") {
      openAddProductModal();
    } else if (action === "open-edit-product") {
      openEditProductModal(el.getAttribute("data-id"));
    } else if (action === "delete-product") {
      Store.deleteProduct(el.getAttribute("data-id"));
      showToast("Produk dihapus dari katalog.");
    } else if (action === "admin-tab") {
      Store.updateFilters({ adminTab: el.getAttribute("data-tab") });
    } else if (action === "admin-verify-seller") {
      const dec = el.getAttribute("data-decision");
      Store.verifySeller(el.getAttribute("data-id"), dec);
      showToast(dec === "approve" ? "Penjual berhasil diverifikasi!" : "Pendaftaran penjual ditolak.");
    } else if (action === "admin-complaint-status") {
      const st = el.getAttribute("data-status");
      Store.updateComplaint(
        el.getAttribute("data-id"),
        st,
        st === "Selesai" ? "Kendala telah diselesaikan dan dikonfirmasi oleh Admin KEBUTIN." : "Tim Admin sedang berkoordinasi dengan mitra terkait."
      );
      showToast("Status keluhan diperbarui menjadi " + st + ".");
    } else if (action === "admin-toggle-pickup") {
      Store.togglePickupPoint(el.getAttribute("data-id"));
      showToast("Status titik pickup diperbarui.");
    }
  });

  document.addEventListener("change", function (e) {
    const t = e.target;
    if (t.matches('[data-action="toggle-maba-chk"]')) {
      Store.toggleMabaChecklist(t.getAttribute("data-chk"));
    } else if (t.id === "catalog-sort-select") {
      Store.updateFilters({ sortBy: t.value });
    } else if (t.id === "seller-switcher-select") {
      Store.updateFilters({ selectedSellerId: t.value });
    } else if (t.id === "checkout-pickup-select") {
      window.KebutinUIState.pickupPointId = t.value;
    }
  });

  document.addEventListener("submit", function (e) {
    const form = e.target;
    if (!form || !form.id) return;
    e.preventDefault();

    if (form.id === "home-search-form") {
      const val = document.getElementById("home-search-input").value;
      Store.setTab("catalog", { category: "all", search: val });
    } else if (form.id === "catalog-search-form") {
      const val = document.getElementById("catalog-search-input").value;
      Store.updateFilters({ searchQuery: val });
    } else if (form.id === "voucher-form") {
      const code = document.getElementById("voucher-input").value;
      const res = Store.applyVoucher(code);
      showToast(res.msg, res.ok ? "success" : "error");
    } else if (form.id === "add-address-form") {
      Store.addAddress(form.addr.value);
      closeModal();
      showToast("Alamat baru disimpan!");
    } else if (form.id === "submit-review-form") {
      const oid = form.getAttribute("data-order-id");
      const res = Store.submitReview(oid, window.KebutinUIState.modalRating, form.comment.value);
      closeModal();
      showToast(res.msg, res.ok ? "success" : "error");
    } else if (form.id === "account-settings-form") {
      Store.updateUser({
        name: form.name.value.trim(),
        nrp: form.nrp.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim()
      });
      closeModal();
      showToast("Profil mahasiswa diperbarui.");
    } else if (form.id === "submit-complaint-form") {
      Store.submitComplaint({
        orderId: form.orderId.value,
        subject: form.subject.value.trim(),
        message: form.message.value.trim()
      });
      closeModal();
      showToast("Keluhan terkirim ke Admin KEBUTIN.");
    } else if (form.id === "seller-add-product-form") {
      const kind = form.kind.value;
      Store.addProduct({
        sellerId: form.sellerId.value,
        title: form.title.value.trim(),
        category: form.category.value,
        price: form.price.value,
        stock: form.stock.value,
        desc: form.desc.value.trim(),
        isBundle: kind === "bundle",
        isService: kind === "service",
        bundleItems: kind === "bundle" ? ["Item pilihan mitra 1", "Item pilihan mitra 2"] : []
      });
      closeModal();
      showToast("Produk baru ditambahkan ke katalog!");
    } else if (form.id === "seller-edit-product-form") {
      Store.updateProduct(form.getAttribute("data-id"), {
        title: form.title.value.trim(),
        price: Number(form.price.value),
        stock: Number(form.stock.value)
      });
      closeModal();
      showToast("Data produk diperbarui.");
    } else if (form.id === "register-seller-form") {
      Store.registerSeller({
        name: form.name.value.trim(),
        owner: form.owner.value.trim(),
        category: form.category.value,
        location: form.location.value.trim()
      });
      Store.updateFilters({ sellerTab: "orders" });
      showToast("Pendaftaran mitra dikirim! Cek Panel Admin untuk verifikasi.");
    } else if (form.id === "admin-add-pickup-form") {
      Store.addPickupPoint(form.name.value.trim(), form.area.value.trim());
      form.reset();
      showToast("Titik pickup baru ditambahkan!");
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    Store.subscribe(renderApp);
    renderApp();
  });
})();
