(function () {
  function esc(str) {
    return window.KebutinStudentViews.esc(str);
  }

  function render(state) {
    const Store = window.KebutinStore;
    const D = window.KebutinData;
    const seller = Store.getSeller(state.selectedSellerId) || state.sellers[0];

    const sellerProducts = state.products.filter(function (p) {
      return p.sellerId === seller.id;
    });
    const sellerOrders = state.orders.filter(function (o) {
      return o.sellerId === seller.id;
    });
    const sellerReviews = state.reviews.filter(function (r) {
      return r.sellerId === seller.id;
    });

    const newCount = sellerOrders.filter(function (o) { return o.status === "Menunggu Konfirmasi"; }).length;
    const procCount = sellerOrders.filter(function (o) { return o.status === "Diproses" || o.status === "Siap Diambil / Diantar"; }).length;
    const doneOrders = sellerOrders.filter(function (o) { return o.status === "Selesai"; });
    const grossRevenue = doneOrders.reduce(function (sum, o) { return sum + o.subtotal; }, 0);
    const commission = Math.round(grossRevenue * 0.06);

    const sellerSelect =
      '<select class="form-select" id="seller-switcher-select" style="max-width:290px">' +
        state.sellers.map(function (s) {
          return '<option value="' + esc(s.id) + '" ' + (s.id === seller.id ? "selected" : "") + ">" + esc(s.name) + (s.verified ? " ✓" : " (Pending)") + "</option>";
        }).join("") +
      "</select>";

    const statusBadge = seller.status === "verified"
      ? '<span class="pill pill-success">✓ Mitra Terverifikasi</span>'
      : (seller.status === "pending"
        ? '<span class="pill pill-amber">⏳ Menunggu Verifikasi Admin</span>'
        : '<span class="pill pill-danger">✕ Verifikasi Ditolak</span>');

    let tabBody = "";

    if (state.sellerTab === "orders") {
      tabBody = sellerOrders.length === 0
        ? '<div class="empty-state"><p>Belum ada pesanan masuk untuk ' + esc(seller.name) + ".</p></div>"
        : '<div class="card-stack">' +
            sellerOrders.map(function (o) {
              const nextBtn = o.status === "Menunggu Konfirmasi"
                ? '<button type="button" class="btn btn-primary btn-sm" data-action="seller-advance-order" data-id="' + esc(o.id) + '">Terima & Proses</button>'
                : (o.status === "Diproses"
                  ? '<button type="button" class="btn btn-primary btn-sm" data-action="seller-advance-order" data-id="' + esc(o.id) + '">' + (o.deliveryMethod === "pickup" ? "Siap di Titik Pickup" : "Serahkan ke Kurir") + "</button>"
                  : (o.status === "Siap Diambil / Diantar"
                    ? '<button type="button" class="btn btn-soft btn-sm" data-action="seller-advance-order" data-id="' + esc(o.id) + '">Tandai Selesai</button>'
                    : ""));

              return (
                '<div class="card">' +
                  '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-bottom:8px">' +
                    "<div><strong>" + esc(o.id) + "</strong> · " + esc(o.buyerName) + " (" + esc(o.buyerNrp) + ')<div class="section-subtitle">' + esc(o.createdAt) + " · " + (o.deliveryMethod === "pickup" ? "Pickup: " : "Delivery: ") + esc(o.deliveryLocation) + "</div></div>" +
                    '<span class="pill ' + (o.status === "Selesai" ? "pill-success" : "pill-amber") + '">' + esc(o.status) + "</span>" +
                  "</div>" +
                  '<div style="font-size:0.86rem;margin-bottom:10px">' +
                    o.items.map(function (it) { return esc(it.title) + " × " + it.qty; }).join(", ") +
                    " — <strong>" + Store.formatRupiah(o.subtotal) + "</strong>" +
                  "</div>" +
                  '<div style="display:flex;justify-content:flex-end;gap:8px">' + nextBtn + "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>";
    } else if (state.sellerTab === "products") {
      tabBody =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
          '<h3 style="margin:0">Daftar Produk, Paket & Stok</h3>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="open-add-product">+ Tambah Produk / Paket</button>' +
        "</div>" +
        '<div class="table-wrap"><table class="data-table">' +
          "<thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Terjual</th><th>Aksi</th></tr></thead>" +
          "<tbody>" +
            (sellerProducts.length === 0
              ? '<tr><td colspan="6" style="text-align:center">Belum ada produk terdaftar.</td></tr>'
              : sellerProducts.map(function (p) {
                  const cat = Store.getCategory(p.category);
                  return (
                    "<tr>" +
                      '<td><strong>' + esc(p.title) + "</strong>" + (p.isBundle ? ' <span class="pill pill-soft">Paket</span>' : "") + "</td>" +
                      "<td>" + esc(cat ? cat.name : p.category) + "</td>" +
                      "<td>" + Store.formatRupiah(p.price) + "</td>" +
                      "<td><strong>" + p.stock + "</strong></td>" +
                      "<td>" + p.sold + "</td>" +
                      '<td style="display:flex;gap:6px">' +
                        '<button type="button" class="btn btn-xs btn-soft" data-action="open-edit-product" data-id="' + esc(p.id) + '">Edit</button>' +
                        '<button type="button" class="btn btn-xs btn-danger" data-action="delete-product" data-id="' + esc(p.id) + '">Hapus</button>' +
                      "</td>" +
                    "</tr>"
                  );
                }).join("")) +
          "</tbody>" +
        "</table></div>";
    } else if (state.sellerTab === "reviews") {
      tabBody = sellerReviews.length === 0
        ? '<div class="empty-state"><p>Belum ada ulasan pembeli untuk toko ini.</p></div>'
        : '<div class="card-stack">' +
            sellerReviews.map(function (r) {
              const p = Store.getProduct(r.productId);
              return (
                '<div class="card">' +
                  '<div style="display:flex;justify-content:space-between"><strong>' + esc(r.userName) + '</strong><span class="rating-badge">★ ' + r.rating + '/5</span></div>' +
                  '<div class="section-subtitle">' + esc(p ? p.title : "Produk") + " · " + esc(r.date) + "</div>" +
                  '<p style="margin:8px 0 0;font-size:0.88rem">' + esc(r.comment) + "</p>" +
                "</div>"
              );
            }).join("") +
          "</div>";
    } else {
      tabBody =
        '<div class="card" style="max-width:640px">' +
          '<h3 style="margin:0 0 6px">Pendaftaran Mitra UMKM Baru</h3>' +
          '<p class="section-subtitle" style="margin-bottom:14px">Gratis biaya admin di bulan pertama untuk penjual sekitar Kampus ITS Sukolilo. Pendaftaran akan diverifikasi oleh Admin KEBUTIN.</p>' +
          '<form id="register-seller-form">' +
            '<div class="form-group"><label class="form-label">Nama Toko / Usaha</label><input required class="form-input" name="name" placeholder="Contoh: Warung Mas Adi Keputih" /></div>' +
            '<div class="form-row">' +
              '<div class="form-group"><label class="form-label">Nama Pemilik</label><input required class="form-input" name="owner" placeholder="Nama lengkap pemilik" /></div>' +
              '<div class="form-group"><label class="form-label">Kategori Utama</label><select class="form-select" name="category">' +
                D.CATEGORIES.map(function (c) { return '<option value="' + esc(c.name) + '">' + esc(c.name) + "</option>"; }).join("") +
              "</select></div>" +
            "</div>" +
            '<div class="form-group"><label class="form-label">Alamat / Lokasi Dekat ITS</label><input required class="form-input" name="location" placeholder="Contoh: Jl. Teknik Kimia / Asrama ITS" /></div>' +
            '<button type="submit" class="btn btn-primary">Ajukan Pendaftaran Mitra</button>' +
          "</form>" +
        "</div>";
    }

    return (
      '<div class="container">' +
        '<section class="card" style="background:linear-gradient(135deg,#274D3E 0%,#366452 100%);color:#fff;margin-bottom:16px">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">' +
            "<div>" +
              '<div style="font-size:0.78rem;opacity:0.85">DASBOR PENJUAL · MITRA UMKM ITS</div>' +
              '<h1 style="margin:2px 0 6px;font-size:1.35rem">' + esc(seller.name) + "</h1>" +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
                statusBadge +
                '<span style="font-size:0.82rem;opacity:0.9">📍 ' + esc(seller.location) + " · ★ " + seller.rating.toFixed(1) + "</span>" +
              "</div>" +
            "</div>" +
            '<div style="background:rgba(255,255,255,0.12);padding:10px;border-radius:12px;color:#13251E">' +
              '<div style="font-size:0.72rem;color:#fff;font-weight:700;margin-bottom:4px">Pratinjau Akun Mitra:</div>' +
              sellerSelect +
            "</div>" +
          "</div>" +
        "</section>" +

        '<div class="kpi-grid">' +
          '<div class="kpi-card"><div class="kpi-label">Pesanan Baru</div><div class="kpi-val">' + newCount + '</div><div class="kpi-note">Perlu segera diproses</div></div>' +
          '<div class="kpi-card"><div class="kpi-label">Sedang Diproses</div><div class="kpi-val">' + procCount + '</div><div class="kpi-note">Pickup & Delivery</div></div>' +
          '<div class="kpi-card"><div class="kpi-label">Pesanan Selesai</div><div class="kpi-val">' + doneOrders.length + '</div><div class="kpi-note">Transaksi berhasil</div></div>' +
          '<div class="kpi-card"><div class="kpi-label">Ringkasan Pendapatan</div><div class="kpi-val">' + Store.formatRupiah(grossRevenue) + '</div><div class="kpi-note">Est. komisi 6%: ' + Store.formatRupiah(commission) + " · " + esc(seller.joinedMonth) + "</div></div>" +
        "</div>" +

        '<div class="chip-row" style="margin-bottom:16px">' +
          '<button type="button" class="chip ' + (state.sellerTab === "orders" ? "active" : "") + '" data-action="seller-tab" data-tab="orders">📦 Pesanan Masuk (' + sellerOrders.length + ")</button>" +
          '<button type="button" class="chip ' + (state.sellerTab === "products" ? "active" : "") + '" data-action="seller-tab" data-tab="products">🏷 Produk, Paket & Stok (' + sellerProducts.length + ")</button>" +
          '<button type="button" class="chip ' + (state.sellerTab === "reviews" ? "active" : "") + '" data-action="seller-tab" data-tab="reviews">★ Ulasan (' + sellerReviews.length + ")</button>" +
          '<button type="button" class="chip ' + (state.sellerTab === "register" ? "active" : "") + '" data-action="seller-tab" data-tab="register">+ Daftar Mitra Baru</button>' +
        "</div>" +

        tabBody +
      "</div>"
    );
  }

  window.KebutinSellerViews = {
    render: render
  };
})();
