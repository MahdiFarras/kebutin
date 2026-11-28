(function () {
  const STORAGE_KEY = "kebutin_state_v2";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createInitialState() {
    const D = window.KebutinData;
    return {
      role: "student",
      activeTab: "home",
      selectedCategory: "all",
      searchQuery: "",
      sortBy: "popular",
      filterBundleOnly: false,
      filterVerifiedOnly: false,
      filterMinRating: 0,
      selectedSellerId: D.SELLERS[0].id,
      sellerTab: "orders",
      adminTab: "overview",
      mabaLevelFilter: "Semua",
      activeMabaEventId: null,
      mabaChecklistDone: ["chk-1", "chk-5"],
      orderFilterTab: "Berjalan",
      user: deepClone(D.INITIAL_USER),
      sellers: deepClone(D.SELLERS),
      products: deepClone(D.PRODUCTS),
      pickupPoints: deepClone(D.PICKUP_POINTS),
      orders: deepClone(D.INITIAL_ORDERS),
      reviews: deepClone(D.INITIAL_REVIEWS),
      complaints: deepClone(D.INITIAL_COMPLAINTS),
      cart: [],
      appliedVoucherCode: "",
      notifications: [
        {
          id: "ntf-1",
          title: "Pesanan #KBT-261127-0192 sedang diproses",
          body: "Asrama Supply ITS sedang menyiapkan Keranjang Laundry Lipat Anda.",
          time: "Baru saja",
          read: false
        },
        {
          id: "ntf-2",
          title: "Voucher MABAITS20 tersedia!",
          body: "Dapatkan diskon 20% untuk pembelian perlengkapan asrama & ospek pertama.",
          time: "Hari ini",
          read: false
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const merged = Object.assign(base, parsed);
      const seedMap = {};
      window.KebutinData.PRODUCTS.forEach(function (sp) {
        seedMap[sp.id] = sp;
      });
      merged.products.forEach(function (p) {
        const sp = seedMap[p.id];
        if (sp) {
          if (sp.image) p.image = sp.image;
          if (sp.imgFit) p.imgFit = sp.imgFit;
          if (sp.bundleImages) p.bundleImages = sp.bundleImages;
        }
      });
      return merged;
    } catch (err) {
      return createInitialState();
    }
  }

  let state = loadState();
  const listeners = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota errors cleanly
    }
  }

  function notifyListeners() {
    saveState();
    listeners.forEach(function (fn) {
      fn(state);
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  function getState() {
    return state;
  }

  function formatRupiah(num) {
    const val = Math.round(Number(num) || 0);
    return "Rp" + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function getSeller(sellerId) {
    return state.sellers.find(function (s) {
      return s.id === sellerId;
    }) || null;
  }

  function getProduct(productId) {
    return state.products.find(function (p) {
      return p.id === productId;
    }) || null;
  }

  function getCategory(catId) {
    return window.KebutinData.CATEGORIES.find(function (c) {
      return c.id === catId;
    }) || null;
  }

  function addNotification(title, body) {
    state.notifications.unshift({
      id: "ntf-" + Date.now(),
      title: title,
      body: body,
      time: "Baru saja",
      read: false
    });
    if (state.notifications.length > 20) {
      state.notifications.length = 20;
    }
  }

  function markAllNotifsRead() {
    state.notifications.forEach(function (n) {
      n.read = true;
    });
    notifyListeners();
  }

  function setRole(role) {
    state.role = role;
    if (role === "student") state.activeTab = "home";
    if (role === "seller") state.activeTab = "seller-dashboard";
    if (role === "admin") state.activeTab = "admin-panel";
    notifyListeners();
  }

  function setTab(tab, opts) {
    state.activeTab = tab;
    if (opts && typeof opts.category === "string") {
      state.selectedCategory = opts.category;
    }
    if (opts && typeof opts.search === "string") {
      state.searchQuery = opts.search;
    }
    if (opts && opts.mabaEventId !== undefined) {
      state.activeMabaEventId = opts.mabaEventId;
    }
    notifyListeners();
  }

  function updateFilters(patch) {
    Object.assign(state, patch);
    notifyListeners();
  }

  function addToCart(productId, qty) {
    const product = getProduct(productId);
    if (!product) return { ok: false, msg: "Produk tidak ditemukan." };
    if (product.stock <= 0) return { ok: false, msg: "Stok produk sedang habis." };

    const addQty = Math.max(1, Number(qty) || 1);
    const existing = state.cart.find(function (item) {
      return item.productId === productId;
    });

    if (existing) {
      const nextQty = Math.min(product.stock, existing.qty + addQty);
      existing.qty = nextQty;
    } else {
      state.cart.push({
        productId: productId,
        qty: Math.min(product.stock, addQty)
      });
    }
    notifyListeners();
    return { ok: true, msg: product.title + " ditambahkan ke keranjang." };
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find(function (c) {
      return c.productId === productId;
    });
    if (!item) return;
    const product = getProduct(productId);
    const maxStock = product ? product.stock : 99;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter(function (c) {
        return c.productId !== productId;
      });
    } else if (item.qty > maxStock) {
      item.qty = maxStock;
    }
    notifyListeners();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter(function (c) {
      return c.productId !== productId;
    });
    notifyListeners();
  }

  function applyVoucher(code) {
    const clean = (code || "").trim().toUpperCase();
    if (!clean) {
      state.appliedVoucherCode = "";
      notifyListeners();
      return { ok: true, msg: "Voucher dilepas." };
    }
    const found = window.KebutinData.VOUCHERS.find(function (v) {
      return v.code === clean;
    });
    if (!found) {
      return { ok: false, msg: "Kode voucher tidak valid. Coba MABAITS20 atau GRATISONGKIR." };
    }
    state.appliedVoucherCode = clean;
    notifyListeners();
    return { ok: true, msg: "Voucher " + clean + " berhasil diterapkan!" };
  }

  function computeCartTotals(deliveryMethod) {
    let subtotal = 0;
    const detailedItems = [];
    state.cart.forEach(function (c) {
      const p = getProduct(c.productId);
      if (p) {
        const line = p.price * c.qty;
        subtotal += line;
        detailedItems.push({
          product: p,
          qty: c.qty,
          lineTotal: line
        });
      }
    });

    const baseShipping = deliveryMethod === "delivery" && detailedItems.length > 0 ? 5000 : 0;
    const premiumFreeShip = state.user.isPremium && deliveryMethod === "delivery" ? baseShipping : 0;

    let discount = 0;
    let shippingDiscount = premiumFreeShip;
    const voucher = window.KebutinData.VOUCHERS.find(function (v) {
      return v.code === state.appliedVoucherCode;
    });

    if (voucher && subtotal >= voucher.minSpend) {
      if (voucher.type === "percent") {
        discount = Math.min(voucher.maxDiscount, Math.round((subtotal * voucher.value) / 100));
      } else if (voucher.type === "flat") {
        discount = Math.min(subtotal, voucher.value);
      } else if (voucher.type === "shipping") {
        shippingDiscount = baseShipping;
      }
    }

    const finalShipping = Math.max(0, baseShipping - shippingDiscount);
    const total = Math.max(0, subtotal + finalShipping - discount);

    return {
      items: detailedItems,
      subtotal: subtotal,
      shippingFee: finalShipping,
      discount: discount,
      total: total,
      voucher: voucher || null
    };
  }

  function placeOrder(payload) {
    if (!state.user.isLoggedIn) {
      return { ok: false, msg: "Silakan login terlebih dahulu di menu Profil." };
    }
    if (state.cart.length === 0) {
      return { ok: false, msg: "Keranjang masih kosong." };
    }
    const totals = computeCartTotals(payload.deliveryMethod);
    // Validate stock
    for (let i = 0; i < totals.items.length; i++) {
      const entry = totals.items[i];
      if (entry.qty > entry.product.stock) {
        return { ok: false, msg: "Stok " + entry.product.title + " tidak mencukupi." };
      }
    }

    // Group by seller so each UMKM receives its own order cleanly
    const bySeller = {};
    totals.items.forEach(function (entry) {
      const sid = entry.product.sellerId;
      if (!bySeller[sid]) bySeller[sid] = [];
      bySeller[sid].push(entry);
    });

    const sellerIds = Object.keys(bySeller);
    const createdOrders = [];
    const now = new Date();
    const dateStr = now.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    const timeStr = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

    sellerIds.forEach(function (sid, idx) {
      const entries = bySeller[sid];
      let sub = 0;
      const items = entries.map(function (e) {
        sub += e.lineTotal;
        // Deduct stock and increment sold count
        e.product.stock = Math.max(0, e.product.stock - e.qty);
        e.product.sold += e.qty;
        return {
          productId: e.product.id,
          title: e.product.title,
          price: e.product.price,
          qty: e.qty
        };
      });

      const shareShip = idx === 0 ? totals.shippingFee : 0;
      const shareDisc = idx === 0 ? Math.min(sub, totals.discount) : 0;
      const orderId = "KBT-" + String(Date.now()).slice(-6) + "-" + String(Math.floor(100 + Math.random() * 899));

      const order = {
        id: orderId,
        createdAt: dateStr + ", " + timeStr,
        buyerName: state.user.name,
        buyerNrp: state.user.nrp,
        sellerId: sid,
        items: items,
        deliveryMethod: payload.deliveryMethod,
        deliveryLocation: payload.deliveryLocation,
        paymentMethod: payload.paymentMethod,
        note: payload.note || "",
        subtotal: sub,
        shippingFee: shareShip,
        discount: shareDisc,
        total: Math.max(0, sub + shareShip - shareDisc),
        status: "Menunggu Konfirmasi",
        reviewed: false
      };
      state.orders.unshift(order);
      createdOrders.push(order);

      const seller = getSeller(sid);
      addNotification(
        "Pembayaran Diterima (" + orderId + ")",
        "Pesanan ke " + (seller ? seller.name : "Mitra") + " sebesar " + formatRupiah(order.total) + " telah diteruskan."
      );
    });

    state.cart = [];
    state.appliedVoucherCode = "";
    state.orderFilterTab = "Berjalan";
    state.activeTab = "orders";
    notifyListeners();
    return { ok: true, orders: createdOrders };
  }

  function advanceOrderStatus(orderId, targetStatus) {
    const order = state.orders.find(function (o) {
      return o.id === orderId;
    });
    if (!order || order.status === "Dibatalkan") return;

    const flow = ["Menunggu Konfirmasi", "Diproses", "Siap Diambil / Diantar", "Selesai"];
    if (targetStatus) {
      order.status = targetStatus;
    } else {
      const idx = flow.indexOf(order.status);
      if (idx >= 0 && idx < flow.length - 1) {
        order.status = flow[idx + 1];
      }
    }

    addNotification(
      "Status Pesanan " + order.id,
      "Status diperbarui menjadi: " + order.status
    );
    notifyListeners();
  }

  function cancelOrder(orderId) {
    const order = state.orders.find(function (o) {
      return o.id === orderId;
    });
    if (!order || order.status === "Selesai") return;
    order.status = "Dibatalkan";
    // Restore stock
    order.items.forEach(function (it) {
      const p = getProduct(it.productId);
      if (p) {
        p.stock += it.qty;
        p.sold = Math.max(0, p.sold - it.qty);
      }
    });
    addNotification("Pesanan " + order.id + " Dibatalkan", "Stok produk telah dikembalikan.");
    notifyListeners();
  }

  function submitReview(orderId, rating, comment) {
    const order = state.orders.find(function (o) {
      return o.id === orderId;
    });
    if (!order || order.reviewed) return { ok: false, msg: "Pesanan sudah diulas." };

    const dateStr = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    order.items.forEach(function (it) {
      state.reviews.unshift({
        id: "rev-" + Date.now() + "-" + it.productId,
        productId: it.productId,
        sellerId: order.sellerId,
        userName: state.user.name,
        rating: Number(rating),
        comment: comment.trim() || "Produk sesuai kebutuhan mahasiswa ITS, sangat membantu!",
        date: dateStr
      });

      // Recalculate product rating
      const prodReviews = state.reviews.filter(function (r) {
        return r.productId === it.productId;
      });
      const p = getProduct(it.productId);
      if (p && prodReviews.length > 0) {
        const sum = prodReviews.reduce(function (acc, r) { return acc + r.rating; }, 0);
        p.rating = Math.round((sum / prodReviews.length) * 10) / 10;
      }
    });

    // Recalculate seller rating
    const seller = getSeller(order.sellerId);
    const sellerReviews = state.reviews.filter(function (r) {
      return r.sellerId === order.sellerId;
    });
    if (seller && sellerReviews.length > 0) {
      const sSum = sellerReviews.reduce(function (acc, r) { return acc + r.rating; }, 0);
      seller.rating = Math.round((sSum / sellerReviews.length) * 10) / 10;
    }

    order.reviewed = true;
    addNotification("Terima kasih atas ulasanmu!", "Rating untuk pesanan " + order.id + " telah diperbarui.");
    notifyListeners();
    return { ok: true, msg: "Ulasan berhasil dikirim!" };
  }

  function toggleMabaChecklist(chkId) {
    const idx = state.mabaChecklistDone.indexOf(chkId);
    if (idx >= 0) {
      state.mabaChecklistDone.splice(idx, 1);
    } else {
      state.mabaChecklistDone.push(chkId);
    }
    notifyListeners();
  }

  function updateUser(patch) {
    Object.assign(state.user, patch);
    notifyListeners();
  }

  function addAddress(addr) {
    const clean = (addr || "").trim();
    if (!clean) return;
    if (state.user.addresses.indexOf(clean) === -1) {
      state.user.addresses.unshift(clean);
    }
    state.user.activeAddress = clean;
    notifyListeners();
  }

  function upgradePremium() {
    state.user.isPremium = true;
    addNotification("Akun Premium Aktif!", "Nikmati gratis ongkir & prioritas promo KEBUTIN (Rp10.000/bulan).");
    notifyListeners();
  }

  function submitComplaint(payload) {
    const id = "CMP-" + String(state.complaints.length + 1).padStart(2, "0");
    state.complaints.unshift({
      id: id,
      orderId: payload.orderId || "-",
      userName: state.user.name,
      subject: payload.subject,
      message: payload.message,
      status: "Menunggu",
      adminNote: "Laporan telah diterima oleh tim Admin KEBUTIN.",
      createdAt: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
    });
    addNotification("Keluhan Terkirim (" + id + ")", "Tim Admin KEBUTIN menargetkan penanganan maksimal 24 jam.");
    notifyListeners();
  }

  // Seller actions
  function addProduct(payload) {
    const id = (payload.isBundle ? "pkg-" : "prd-") + Date.now();
    state.products.unshift({
      id: id,
      title: payload.title,
      category: payload.category,
      sellerId: payload.sellerId,
      price: Number(payload.price),
      originalPrice: Number(payload.originalPrice) || Number(payload.price),
      stock: Number(payload.stock),
      rating: 5.0,
      sold: 0,
      isBundle: Boolean(payload.isBundle),
      isService: Boolean(payload.isService),
      svgType: payload.isBundle ? "bundle-asrama" : (payload.isService ? "print" : "notebook"),
      bundleItems: payload.bundleItems || [],
      desc: payload.desc || "Produk pilihan mitra UMKM sekitar Kampus ITS.",
      usage: payload.usage || "Mendukung aktivitas perkuliahan dan kebutuhan harian mahasiswa ITS."
    });
    notifyListeners();
  }

  function updateProduct(productId, patch) {
    const p = getProduct(productId);
    if (!p) return;
    Object.assign(p, patch);
    notifyListeners();
  }

  function deleteProduct(productId) {
    state.products = state.products.filter(function (p) {
      return p.id !== productId;
    });
    notifyListeners();
  }

  function registerSeller(payload) {
    const newId = "sel-" + Date.now();
    state.sellers.unshift({
      id: newId,
      name: payload.name,
      owner: payload.owner,
      location: payload.location,
      category: payload.category,
      verified: false,
      status: "pending",
      rating: 4.8,
      joinedMonth: "Menunggu Verifikasi"
    });
    state.selectedSellerId = newId;
    addNotification("Pendaftaran Mitra Baru", payload.name + " menunggu verifikasi Admin KEBUTIN.");
    notifyListeners();
    return newId;
  }

  // Admin actions
  function verifySeller(sellerId, decision) {
    const s = getSeller(sellerId);
    if (!s) return;
    if (decision === "approve") {
      s.verified = true;
      s.status = "verified";
      s.joinedMonth = "Bulan 1 (Bebas Admin)";
      addNotification("Mitra Terverifikasi", s.name + " kini resmi aktif dan bercentang terverifikasi.");
    } else {
      s.verified = false;
      s.status = "rejected";
      s.joinedMonth = "Ditolak";
    }
    notifyListeners();
  }

  function updateComplaint(complaintId, status, adminNote) {
    const c = state.complaints.find(function (item) {
      return item.id === complaintId;
    });
    if (!c) return;
    c.status = status;
    if (adminNote !== undefined) c.adminNote = adminNote;
    notifyListeners();
  }

  function addPickupPoint(name, area, hours) {
    state.pickupPoints.push({
      id: "pk-" + Date.now(),
      name: name,
      area: area,
      hours: hours || "08.00 – 20.00 WIB",
      active: true
    });
    notifyListeners();
  }

  function togglePickupPoint(pointId) {
    const pt = state.pickupPoints.find(function (p) {
      return p.id === pointId;
    });
    if (!pt) return;
    pt.active = !pt.active;
    notifyListeners();
  }

  function resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    state = createInitialState();
    notifyListeners();
  }

  window.KebutinStore = {
    subscribe: subscribe,
    getState: getState,
    formatRupiah: formatRupiah,
    getSeller: getSeller,
    getProduct: getProduct,
    getCategory: getCategory,
    setRole: setRole,
    setTab: setTab,
    updateFilters: updateFilters,
    markAllNotifsRead: markAllNotifsRead,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    applyVoucher: applyVoucher,
    computeCartTotals: computeCartTotals,
    placeOrder: placeOrder,
    advanceOrderStatus: advanceOrderStatus,
    cancelOrder: cancelOrder,
    submitReview: submitReview,
    toggleMabaChecklist: toggleMabaChecklist,
    updateUser: updateUser,
    addAddress: addAddress,
    upgradePremium: upgradePremium,
    submitComplaint: submitComplaint,
    addProduct: addProduct,
    updateProduct: updateProduct,
    deleteProduct: deleteProduct,
    registerSeller: registerSeller,
    verifySeller: verifySeller,
    updateComplaint: updateComplaint,
    addPickupPoint: addPickupPoint,
    togglePickupPoint: togglePickupPoint,
    resetDemo: resetDemo
  };
})();
