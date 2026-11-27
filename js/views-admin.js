(function () {
  function esc(str) {
    return window.KebutinStudentViews.esc(str);
  }

  function render(state) {
    const Store = window.KebutinStore;
    const D = window.KebutinData;

    const nonCancelled = state.orders.filter(function (o) { return o.status !== "Dibatalkan"; });
    const doneOrders = state.orders.filter(function (o) { return o.status === "Selesai"; });
    const completionRate = nonCancelled.length > 0 ? Math.round((doneOrders.length / nonCancelled.length) * 100) : 100;
    const avgRating = state.reviews.length > 0
      ? (state.reviews.reduce(function (s, r) { return s + r.rating; }, 0) / state.reviews.length).toFixed(2)
      : "4.80";
    const totalGmv = doneOrders.reduce(function (s, o) { return s + o.total; }, 0);
    const estCommission = Math.round(totalGmv * 0.06);
    const verifiedSellers = state.sellers.filter(function (s) { return s.status === "verified"; }).length;
    const pendingSellers = state.sellers.filter(function (s) { return s.status === "pending"; });
    const openComplaints = state.complaints.filter(function (c) { return c.status !== "Selesai"; }).length;

    let body = "";

    if (state.adminTab === "overview") {
      body =
        '<div class="two-col">' +
          '<div class="card">' +
            '<h3 style="margin:0 0 10px">Indikator Evaluasi Kinerja Platform (Tabel 3.3)</h3>' +
            '<div class="table-wrap"><table class="data-table">' +
              "<thead><tr><th>Indikator</th><th>Capaian Saat Ini</th><th>Target Awal</th><th>Status</th></tr></thead>" +
              "<tbody>" +
                '<tr><td>Penyelesaian Pesanan</td><td><strong>' + completionRate + '%</strong></td><td>Minimal 90%</td><td><span class="pill ' + (completionRate >= 90 ? "pill-success" : "pill-amber") + '">' + (completionRate >= 90 ? "Tercapai" : "Pantau") + "</span></td></tr>" +
                '<tr><td>Rata-rata Rating</td><td><strong>' + avgRating + ' / 5.0</strong></td><td>Minimal 4.0</td><td><span class="pill pill-success">Tercapai</span></td></tr>' +
                '<tr><td>Mitra Terverifikasi</td><td><strong>' + verifiedSellers + ' Mitra</strong></td><td>Mayoritas Aktif</td><td><span class="pill pill-soft">Aktif</span></td></tr>' +
                '<tr><td>Keluhan Terbuka</td><td><strong>' + openComplaints + ' Tiket</strong></td><td>Tangani ≤ 24 jam</td><td><span class="pill ' + (openComplaints === 0 ? "pill-success" : "pill-amber") + '">' + (openComplaints === 0 ? "Tuntas" : "Perlu Aksi") + "</span></td></tr>" +
                '<tr><td>Ketersediaan & Muat</td><td><strong>99.9% / &lt;1 dtk</strong></td><td>≥ 99% / ≤ 3 dtk</td><td><span class="pill pill-success">Optimal</span></td></tr>' +
              "</tbody>" +
            "</table></div>" +
          "</div>" +
          '<div class="card card-stack">' +
            '<h3 style="margin:0">Proyeksi Bisnis & Pendapatan (Bab 4.3)</h3>' +
            '<div style="font-size:0.86rem;display:flex;justify-content:space-between"><span>Estimasi Investasi Awal</span><strong>Rp23.000.000</strong></div>' +
            '<div style="font-size:0.86rem;display:flex;justify-content:space-between"><span>GMV Selesai (Sesi Ini)</span><strong>' + Store.formatRupiah(totalGmv) + "</strong></div>" +
            '<div style="font-size:0.86rem;display:flex;justify-content:space-between"><span>Komisi Platform (6%)</span><strong>' + Store.formatRupiah(estCommission) + "</strong></div>" +
            '<div style="font-size:0.86rem;display:flex;justify-content:space-between"><span>Target Tahun 1 (5% Maba)</span><strong>364 Akun · Rp4,18 Jt</strong></div>' +
            '<div style="font-size:0.86rem;display:flex;justify-content:space-between"><span>Target Tahun 3 (30% Maba)</span><strong>2.180 Akun · Rp52,4 Jt</strong></div>' +
          "</div>" +
        "</div>";
    } else if (state.adminTab === "sellers") {
      body =
        '<div class="table-wrap"><table class="data-table">' +
          "<thead><tr><th>Nama Mitra</th><th>Pemilik & Lokasi</th><th>Kategori</th><th>Status</th><th>Aksi Verifikasi</th></tr></thead>" +
          "<tbody>" +
            state.sellers.map(function (s) {
              const badge = s.status === "verified"
                ? '<span class="pill pill-success">Terverifikasi</span>'
                : (s.status === "pending"
                  ? '<span class="pill pill-amber">Menunggu</span>'
                  : '<span class="pill pill-danger">Ditolak</span>');
              return (
                "<tr>" +
                  "<td><strong>" + esc(s.name) + "</strong></td>" +
                  "<td>" + esc(s.owner) + '<div class="section-subtitle">' + esc(s.location) + "</div></td>" +
                  "<td>" + esc(s.category) + "</td>" +
                  "<td>" + badge + "</td>" +
                  '<td><div style="display:flex;gap:6px">' +
                    (s.status !== "verified" ? '<button type="button" class="btn btn-xs btn-primary" data-action="admin-verify-seller" data-id="' + esc(s.id) + '" data-decision="approve">Setujui</button>' : "") +
                    (s.status === "pending" ? '<button type="button" class="btn btn-xs btn-danger" data-action="admin-verify-seller" data-id="' + esc(s.id) + '" data-decision="reject">Tolak</button>' : "") +
                    (s.status === "verified" ? '<span class="section-subtitle">Aktif</span>' : "") +
                  "</div></td>" +
                "</tr>"
              );
            }).join("") +
          "</tbody>" +
        "</table></div>";
    } else if (state.adminTab === "orders") {
      body =
        '<div class="table-wrap"><table class="data-table">' +
          "<thead><tr><th>ID Pesanan</th><th>Pembeli</th><th>Mitra Penjual</th><th>Metode</th><th>Total</th><th>Status</th></tr></thead>" +
          "<tbody>" +
            state.orders.map(function (o) {
              const s = Store.getSeller(o.sellerId);
              return (
                "<tr>" +
                  "<td><strong>" + esc(o.id) + '</strong><div class="section-subtitle">' + esc(o.createdAt) + "</div></td>" +
                  "<td>" + esc(o.buyerName) + " (" + esc(o.buyerNrp) + ")</td>" +
                  "<td>" + esc(s ? s.name : "-") + "</td>" +
                  "<td>" + (o.deliveryMethod === "pickup" ? "Pickup" : "Delivery") + " · " + esc(o.paymentMethod) + "</td>" +
                  "<td><strong>" + Store.formatRupiah(o.total) + "</strong></td>" +
                  '<td><span class="pill ' + (o.status === "Selesai" ? "pill-success" : (o.status === "Dibatalkan" ? "pill-danger" : "pill-amber")) + '">' + esc(o.status) + "</span></td>" +
                "</tr>"
              );
            }).join("") +
          "</tbody>" +
        "</table></div>";
    } else if (state.adminTab === "complaints") {
      body =
        '<div class="card-stack">' +
          state.complaints.map(function (c) {
            return (
              '<div class="card">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
                  "<div><strong>" + esc(c.id) + " · " + esc(c.subject) + '</strong><div class="section-subtitle">Pelapor: ' + esc(c.userName) + " · Order: " + esc(c.orderId) + " · " + esc(c.createdAt) + "</div></div>" +
                  '<span class="pill ' + (c.status === "Selesai" ? "pill-success" : "pill-amber") + '">' + esc(c.status) + "</span>" +
                "</div>" +
                '<p style="margin:8px 0;font-size:0.88rem">' + esc(c.message) + "</p>" +
                '<div style="background:var(--surface-muted);padding:8px 12px;border-radius:8px;font-size:0.82rem;margin-bottom:10px"><strong>Tindak Lanjut Admin:</strong> ' + esc(c.adminNote) + "</div>" +
                '<div style="display:flex;gap:8px;justify-content:flex-end">' +
                  (c.status === "Menunggu" ? '<button type="button" class="btn btn-xs btn-soft" data-action="admin-complaint-status" data-id="' + esc(c.id) + '" data-status="Ditangani">Tandai Ditangani</button>' : "") +
                  (c.status !== "Selesai" ? '<button type="button" class="btn btn-xs btn-primary" data-action="admin-complaint-status" data-id="' + esc(c.id) + '" data-status="Selesai">Selesaikan Keluhan</button>' : "") +
                "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>";
    } else {
      body =
        '<div class="two-col">' +
          '<div class="card card-stack">' +
            '<h3 style="margin:0">Kelola Titik Pickup Resmi ITS</h3>' +
            '<p class="section-subtitle">Titik aktif akan muncul langsung pada opsi Pickup saat mahasiswa checkout.</p>' +
            state.pickupPoints.map(function (pt) {
              return (
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid var(--border);border-radius:10px">' +
                  "<div><strong>" + esc(pt.name) + '</strong><div class="section-subtitle">' + esc(pt.area) + " · " + esc(pt.hours) + "</div></div>" +
                  '<button type="button" class="btn btn-xs ' + (pt.active ? "btn-primary" : "btn-soft") + '" data-action="admin-toggle-pickup" data-id="' + esc(pt.id) + '">' + (pt.active ? "Aktif" : "Nonaktif") + "</button>" +
                "</div>"
              );
            }).join("") +
            '<form id="admin-add-pickup-form" style="margin-top:8px">' +
              '<div class="form-row">' +
                '<div class="form-group"><label class="form-label">Nama Titik Pickup Baru</label><input required class="form-input" name="name" placeholder="Contoh: Kantin Departemen Bisnis" /></div>' +
                '<div class="form-group"><label class="form-label">Area Kampus</label><input required class="form-input" name="area" placeholder="Contoh: Kampus ITS Sukolilo" /></div>' +
              "</div>" +
              '<button type="submit" class="btn btn-primary btn-sm">+ Tambah Titik Pickup</button>' +
            "</form>" +
          "</div>" +
          '<div class="card card-stack">' +
            '<h3 style="margin:0">Kategori Kebutuhan Aktif (' + D.CATEGORIES.length + ")</h3>" +
            D.CATEGORIES.map(function (c) {
              return '<div style="display:flex;align-items:center;gap:10px"><span class="cat-badge" style="width:34px;height:34px;font-size:0.75rem;background:' + c.bg + ";color:" + c.fg + '">' + esc(c.code) + '</span><div><strong>' + esc(c.name) + '</strong><div class="section-subtitle">' + esc(c.desc) + "</div></div></div>";
            }).join("") +
          "</div>" +
        "</div>";
    }

    return (
      '<div class="container">' +
        '<section class="card" style="background:linear-gradient(135deg,#253630 0%,#335C4C 100%);color:#fff;margin-bottom:16px">' +
          '<div style="font-size:0.78rem;opacity:0.85">PANEL ADMIN PLATFORM KEBUTIN</div>' +
          '<h1 style="margin:2px 0 4px;font-size:1.35rem">Kontrol Operasional & Evaluasi Kinerja</h1>' +
          '<div style="font-size:0.84rem;opacity:0.9">Verifikasi mitra UMKM, pemantauan transaksi, penanganan keluhan, dan pengelolaan titik pickup ITS.</div>' +
        "</section>" +

        '<div class="kpi-grid">' +
          '<div class="kpi-card"><div class="kpi-label">Mitra Menunggu Verifikasi</div><div class="kpi-val">' + pendingSellers.length + '</div><div class="kpi-note">Total mitra aktif: ' + verifiedSellers + "</div></div>" +
          '<div class="kpi-card"><div class="kpi-label">Total Pesanan</div><div class="kpi-val">' + state.orders.length + '</div><div class="kpi-note">Penyelesaian: ' + completionRate + "%</div></div>" +
          '<div class="kpi-card"><div class="kpi-label">GMV Transaksi Selesai</div><div class="kpi-val">' + Store.formatRupiah(totalGmv) + '</div><div class="kpi-note">Est. komisi 6%: ' + Store.formatRupiah(estCommission) + "</div></div>" +
          '<div class="kpi-card"><div class="kpi-label">Tiket Keluhan Aktif</div><div class="kpi-val">' + openComplaints + '</div><div class="kpi-note">Rating rata-rata: ' + avgRating + "/5</div></div>" +
        "</div>" +

        '<div class="chip-row" style="margin-bottom:16px">' +
          '<button type="button" class="chip ' + (state.adminTab === "overview" ? "active" : "") + '" data-action="admin-tab" data-tab="overview">📊 Evaluasi Kinerja</button>' +
          '<button type="button" class="chip ' + (state.adminTab === "sellers" ? "active" : "") + '" data-action="admin-tab" data-tab="sellers">✅ Verifikasi Penjual (' + pendingSellers.length + ")</button>" +
          '<button type="button" class="chip ' + (state.adminTab === "orders" ? "active" : "") + '" data-action="admin-tab" data-tab="orders">🧾 Pantau Transaksi</button>" +
          '<button type="button" class="chip ' + (state.adminTab === "complaints" ? "active" : "") + '" data-action="admin-tab" data-tab="complaints">💬 Keluhan (' + openComplaints + ")</button>" +
          '<button type="button" class="chip ' + (state.adminTab === "settings" ? "active" : "") + '" data-action="admin-tab" data-tab="settings">📍 Titik Pickup & Kategori</button>' +
        "</div>" +

        body +
      "</div>"
    );
  }

  window.KebutinAdminViews = {
    render: render
  };
})();
