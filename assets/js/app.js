/* Warteg Simulator Wiki, masthead, chip kategori, tema, pencarian, TOC */
(function () {
  "use strict";

  var ICONS = {
    search: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>',
    sun: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>',
    moon: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>',
    install: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/></svg>',
    share: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m0 0 4 4m-4-4L8 7M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>'
  };

  // ponytail: satu daftar untuk navigasi, pencarian, dan remah roti. Tambah halaman cukup di sini.
  var GROUPS = [
    { id: "utama", label: "Utama", items: [
      { id: "index", href: "index.html", title: "Beranda", desc: "Peta lengkap wiki" }
    ]},
    { id: "quest", label: "Quest & Cerita", items: [
      { id: "cerita-utama", href: "pages/cerita-utama.html", title: "Cerita & Cutscene", desc: "175 adegan 0.3A dan pemicunya", kw: "cutscene cerita alur adegan cerita utama cerita serangga cara menyelesaikan syarat hp bintang relasi agus yuli jaka ayam kabur bakar ikan tata rak bibit" },
      { id: "quest-harian", href: "pages/quest-harian.html", title: "Quest Harian", desc: "Papan quest, hadiah, denda", kw: "quest papan batas waktu batal pesanan sms bungkus ikan serangga denda reputasi cara menyelesaikan langkah antar penerima" },
      { id: "event-kampung", href: "pages/event-kampung.html", title: "Event Kampung", desc: "6 acara, lomba, hadiah", kw: "agustusan 17an lomba kampung kerupuk balap karung cerdas cermat hadiah" }
    ]},
    { id: "karakter", label: "Karakter", items: [
      { id: "npc", href: "pages/npc.html", title: "NPC & Pelanggan", desc: "21 warga, jadwal, peran", kw: "npc warga profil jadwal lokasi peta pelanggan kontak hp bang jaka mas agus bu yuli pindah jadwal dimas wulan pendeta yohanes ulang tahun" },
      { id: "relasi-hadiah", href: "pages/relasi-hadiah.html", title: "Relasi & Kado", desc: "Poin, preferensi, ulang tahun", kw: "relasi poin kado hadiah toko pelangi selera suka tidak suka ulang tahun teman" },
      { id: "romansa", href: "pages/romansa.html", title: "Romansa", desc: "8 jalur, tingkat obrolan", kw: "romansa cinta rani dani laras putri bima tirto dimas wulan tier dialog pacar lamaran" },
      { id: "pacaran", href: "pages/pacaran.html", title: "Pacaran", desc: "Poin, Mawar, jalur romantis", kw: "pacaran pacar jadian ditolak putus hati pink mawar cokelat pahit romantis gender nikah lamaran" },
      { id: "pernikahan-rumah-tangga", href: "pages/pernikahan-rumah-tangga.html", title: "Pernikahan & Rumah Tangga", desc: "Lamaran, 8 calon, nafkah", kw: "nikah pernikahan rumah tangga lamaran cincin nikah hati ungu nafkah pasangan suami istri dimas wulan akad gereja hijab" },
      { id: "sms", href: "pages/sms.html", title: "SMS & Balasan", desc: "20 pengirim, balasan chat", kw: "sms balasan pesan chat pengirim romantis sms romantis inbox mesin auto feeder kandang sapi toko bangunan jaya abadi dimas wulan" }
    ]},
    { id: "ekonomi", label: "Data & Ekonomi", items: [
      { id: "warteg-shop", href: "pages/warteg-shop.html", title: "Buka Warung", desc: "Loop inti: etalase, masak, layani", tag: "INTI", kw: "warung buka etalase masak goreng wajan layani pelanggan tutup shift nasi bungkus" },
      { id: "menu-harga", href: "pages/menu-harga.html", title: "Menu & Harga", desc: "30 menu, resep & pasar mingguan", kw: "menu harga jual modal untung nasi ayam ikan telur sayur minuman resep" },
      { id: "uang-bank", href: "pages/uang-bank.html", title: "Uang, Kas & Bank", desc: "Pecahan, QRIS, tagihan, ongkir", kw: "uang kas bank tabungan qris tunai tagihan ojek online ongkir kirim besok h+1" },
      { id: "belanja-inventory", href: "pages/belanja-inventory.html", title: "Belanja & Inventory", desc: "Bahan, perabot, pakaian", kw: "belanja toko pasar jam buka tutup bahan perabot mei butik outfit hadiah pelangi vitamin puskesmas inventory tas" },
      { id: "buff-kafe", href: "pages/buff-kafe.html", title: "Efek Makanan Kafe", desc: "10 item & efeknya", kw: "kafe kopi minuman buff efek makanan teh jus jeruk mie goreng" }
    ]},
    { id: "usaha", label: "Rumah & Usaha", items: [
      { id: "rumah-furnitur", href: "pages/rumah-furnitur.html", title: "Rumah & Furnitur", desc: "8 tema, 61 item, jual beli", kw: "rumah furnitur perabot kasur lemari meja tv sekat ruang tema cat renovasi luas tanah jual" },
      { id: "ternak", href: "pages/ternak.html", title: "Ternak & Breeding", desc: "Kandang, pakan, hati, anak", kw: "ternak peternakan kandang sapi ayam domba kambing breeding kawin susu telur wol pakan hati alat auto feeder collect" },
      { id: "ladang", href: "pages/ladang.html", title: "Ladang & Kebun", desc: "24 tanaman, 6 petak, sprinkler", kw: "ladang kebun tanam bibit panen petak musim layu siram cangkul sprinkler sayur buah" },
      { id: "toko-ternak-bibit", href: "pages/toko-ternak-bibit.html", title: "Toko Ternak & Bibit", desc: "Mas Agus, Bu Yuli, alat, Jaka", kw: "toko ternak bibit mas agus bu yuli pak joko bangunan perahu jaka memancing kerja gerobak kandang upgrade" },
      { id: "peliharaan", href: "pages/peliharaan.html", title: "Peliharaan", desc: "9 hewan, adopsi, teman peta", kw: "peliharaan hewan adopsi kucing anjing capybara ferret rakun adopsi hewan nama pilihan obrolan" },
      { id: "gerobak-sayur", href: "pages/gerobak-sayur.html", title: "Gerobak Sayur", desc: "16 slot, harga, pegawai", kw: "gerobak sayur jualan sayur hasil kebun telur susu wol slot harga wajar pegawai shift" },
      { id: "hewan-liar", href: "pages/hewan-liar.html", title: "Hewan Liar", desc: "4 jenis, peta, suara", kw: "hewan liar kucing anjing kucing hitam putih kucing krem anjing beagle anjing kampung suara jalan taman" },
      { id: "akun-cloud", href: "pages/akun-cloud.html", title: "Akun, Cloud & Hadiah Harian", desc: "10 slot cloud, login, outfit", kw: "cloud save backup sinkron login harian hadiah profil ganti nama outfit jadwal vip slot" }
    ]},
    { id: "koleksi", label: "Koleksi & Mini-Game", items: [
      { id: "ikan-mancing", href: "pages/ikan-mancing.html", title: "Ikan & Mancing", desc: "DB ikan, syarat, umpan", kw: "mancing ikan pancing umpan dermaga joran reel" },
      { id: "serangga", href: "pages/serangga.html", title: "Serangga", desc: "25 jenis, pola gerak, harga", kw: "serangga jaring kupu kupu belalang capung tangkap" },
      { id: "minigame", href: "pages/minigame.html", title: "Semua Mini-Game", desc: "18 konteks, 57 bantuan Mei", kw: "minigame kerupuk karung penalti cerdas cermat iqro hiragana kerja sampingan tata rak bibit tangkap anak ayam bakar ikan giring" }
    ]},
    { id: "panduan", label: "Panduan", items: [
      { id: "vip-iplan", href: "pages/vip-iplan.html", title: "VIP, IAP & Iklan", desc: "Keuntungan VIP, kit, iklan", kw: "vip iap iklan special launch kit beli premium" },
      { id: "kalender-waktu", href: "pages/kalender-waktu.html", title: "Kalender & Waktu", desc: "Musim, fase, action, cuaca", kw: "kalender musim hari fase pagi siang malam action energi cuaca hujan panas cerah lewati rumah tidur kamar kasur" },
      { id: "tips-trik", href: "pages/tips-trik.html", title: "Tips & Trik", desc: "Strategi awal & efisiensi", kw: "tips trik strategi hemat cepat untung pemula" },
      { id: "changelog", href: "pages/changelog.html", title: "Catatan Versi", desc: "Perubahan antar versi game", kw: "changelog catatan versi update pembaruan 0.3b 0.2f 0.2b 0.1c 0.1b 0.1a" }
    ]}
  ];

  function findPage(id) {
    for (var g = 0; g < GROUPS.length; g++) {
      var items = GROUPS[g].items;
      for (var i = 0; i < items.length; i++) if (items[i].id === id) return { page: items[i], group: GROUPS[g] };
    }
    return null;
  }

  function prefix() {
    return document.body.dataset.page === "index" ? "" : "../";
  }

  function renderShell(activeId) {
    var root = document.getElementById("shell-root");
    if (!root) return;
    var found = findPage(activeId);
    var page = found ? found.page : null;
    var group = found ? found.group : null;
    var px = prefix();
    var isIndex = activeId === "index";

    var html =
      '<header class="masthead"><div class="wrap masthead-row">' +
      '<a class="brand" href="' + px + 'index.html">' +
      '<img src="' + px + 'assets/img/icon.png" alt="" width="40" height="40">' +
      '<span><strong>Warteg Simulator</strong><small>UNOFFICIAL WIKI · 0.3B</small></span></a>' +
      '<div class="masthead-search">' + ICONS.search +
      '<input id="search-input" type="search" placeholder="Cari panduan" aria-label="Cari panduan" autocomplete="off" spellcheck="false">' +
      '<div id="search-out"></div></div>' +
      '<button class="icon-btn" id="theme-btn" aria-label="Ganti tema terang/gelap">' + ICONS.sun + "</button>" +
      '<button class="icon-btn install-btn" id="install-btn" aria-label="Install wiki" hidden>' + ICONS.install + "</button>" +
      '<button class="icon-btn shortcut-btn" id="shortcut-btn" type="button" aria-label="Cara simpan wiki ke layar utama" hidden>' + ICONS.share + "</button>" +
      "</div></header>" +
      '<nav class="cat-nav" aria-label="Kategori"><div class="wrap cat-row">';
    GROUPS.forEach(function (g) {
      if (g.id === "utama") return;
      var target = isIndex ? "#" + g.id : px + "index.html#" + g.id;
      var active = group && group.id === g.id ? " active" : "";
      html += '<a class="cat-chip' + active + '" href="' + target + '"' + (active ? ' aria-current="page"' : "") + '>' + g.label + "</a>";
    });
    html += "</div></nav>";

    root.innerHTML = html;

    var catRow = root.querySelector(".cat-row");
    var activeChip = root.querySelector(".cat-chip.active");
    if (catRow && activeChip && catRow.scrollWidth > catRow.clientWidth) {
      catRow.scrollLeft = Math.max(0, activeChip.offsetLeft - (catRow.clientWidth - activeChip.offsetWidth) / 2);
    }

    var themeBtn = document.getElementById("theme-btn");
    themeBtn.addEventListener("click", function () {
      var el = document.documentElement;
      var h = el.dataset.theme;
      var toDark = h !== "dark";
      var next = toDark ? "dark" : "light";
      el.dataset.theme = next;
      try { localStorage.setItem("wt-theme", next); } catch (e) {}
      themeBtn.innerHTML = toDark ? ICONS.moon : ICONS.sun;
      themeBtn.setAttribute("aria-pressed", toDark ? "true" : "false");
      themeBtn.setAttribute("aria-label", toDark ? "Ganti tema terang" : "Ganti tema gelap");
    });
    themeBtn.innerHTML = document.documentElement.dataset.theme === "dark" ? ICONS.moon : ICONS.sun;
    var isDark = document.documentElement.dataset.theme === "dark";
    themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeBtn.setAttribute("aria-label", isDark ? "Ganti tema terang" : "Ganti tema gelap");

    var input = document.getElementById("search-input");
    var out = document.getElementById("search-out");
    out.setAttribute("aria-live", "polite");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = ""; return; }
      var hits = [];
      GROUPS.forEach(function (g) {
        g.items.forEach(function (p) {
          if (p.id === "index") return;
          var hay = (p.title + " " + p.desc + " " + (p.kw || "")).toLowerCase();
          if (hay.indexOf(q) !== -1) hits.push({ p: p, g: g });
        });
      });
      if (!hits.length) {
        out.innerHTML = '<div class="search-results"><h3>Tidak ada hasil untuk "' + q.replace(/</g, "&lt;") + '"</h3></div>';
        return;
      }
      var html2 = '<div class="search-results"><h3>' + hits.length + ' hasil</h3>';
      hits.slice(0, 8).forEach(function (h) {
        html2 += '<a class="result-item" href="' + px + h.p.href + '"><b>' + h.p.title + "</b><small>" + h.g.label + " · " + h.p.desc + "</small></a>";
      });
      out.innerHTML = html2 + "</div>";
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; out.innerHTML = ""; input.blur(); }
      if (e.key === "Enter") {
        var first = out.querySelector(".result-item");
        if (first) window.location.href = first.getAttribute("href");
      }
    });
    document.addEventListener("click", function (e) {
      if (!out.contains(e.target) && e.target !== input) out.innerHTML = "";
    });

    return page;
  }

  function renderCrumb(page, group) {
    var root = document.getElementById("crumb-root");
    if (!root || !page) return;
    var px = prefix();
    root.innerHTML =
      '<div class="crumb"><a href="' + px + 'index.html">WIKI</a><i>/</i>' +
      '<a href="' + px + 'index.html#' + group.id + '">' + group.label + "</a><i>/</i>" +
      page.title + "</div>";
  }

  function buildToc() {
    var note = document.getElementById("toc-root");
    var card = document.querySelector(".article-card");
    if (!note || !card) return;
    var heads = card.querySelectorAll("h2");
    if (heads.length < 2) { note.closest(".toc-note").style.display = "none"; return; }
    var html = '<div class="rail-heading">DI HALAMAN INI</div><nav>';
    heads.forEach(function (h, i) {
      if (!h.id) h.id = "sec-" + i;
      html += '<a href="#' + h.id + '">' + h.textContent + "</a>";
    });
    note.innerHTML = html + "</nav>" +
      '<div class="rail-note"><b>Sumber:</b> kode game v0.3B yang dibongkar dari APK. Angka di halaman ini nilai asli, bukan perkiraan.</div>';
    var links = note.querySelectorAll("nav a");
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-120px 0px -70% 0px" });
    heads.forEach(function (h) { obs.observe(h); });
  }

  function isIOSDevice(userAgent, platform, maxTouchPoints) {
    return /iPad|iPhone|iPod/.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1);
  }

  function openShortcutModal() {
    var previous = document.activeElement;
    if (document.getElementById("shortcut-modal")) return;
    document.body.insertAdjacentHTML("beforeend",
      '<div id="shortcut-modal" class="shortcut-modal" role="dialog" aria-modal="true" aria-labelledby="shortcut-title">' +
      '<div class="shortcut-card">' +
      '<h2 id="shortcut-title">Simpan wiki ini</h2>' +
      '<p>Ketuk Bagikan, lalu Tambahkan ke Layar Utama agar mudah dibuka lain kali.</p>' +
      '<button id="shortcut-ok" type="button">Mengerti</button>' +
      "</div></div>"
    );

    var modal = document.getElementById("shortcut-modal");
    var ok = document.getElementById("shortcut-ok");
    var card = modal.querySelector(".shortcut-card");
    ok.focus();

    function close() {
      try { localStorage.setItem("warteg-wiki-ios-shortcut-hint", "1"); } catch (e) {}
      document.removeEventListener("keydown", onKeyDown, true);
      modal.remove();
      if (previous && typeof previous.focus === "function") previous.focus();
    }
    function onKeyDown(e) {
      if (e.key === "Tab") {
        e.preventDefault();
        ok.focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    }
    ok.addEventListener("click", close);
    modal.addEventListener("click", function (e) {
      if (!card.contains(e.target)) close();
    });
    document.addEventListener("keydown", onKeyDown, true);
  }

  function isShortcutContext() {
    if (navigator.standalone === true) return false;
    var forced = /[?&]shortcut-test=ios(?:[&#]|$)/.test(window.location.search || "");
    return forced || isIOSDevice(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);
  }

  function initShortcutHint() {
    if (!isShortcutContext()) return;
    var seen = null;
    try { seen = localStorage.getItem("warteg-wiki-ios-shortcut-hint"); } catch (e) {}
    if (seen === "1") return;
    openShortcutModal();
  }

  function initShortcutButton() {
    var btn = document.getElementById("shortcut-btn");
    if (!btn || !isShortcutContext()) return;
    btn.removeAttribute("hidden");
    btn.addEventListener("click", function () {
      openShortcutModal();
    });
  }

  function initInstallButton() {
    var installPrompt = null;
    var btn = document.getElementById("install-btn");
    if (!btn) return;
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      installPrompt = e;
      btn.removeAttribute("hidden");
    });
    window.addEventListener("appinstalled", function () {
      installPrompt = null;
      btn.setAttribute("hidden", "");
    });
    btn.addEventListener("click", function () {
      if (!installPrompt) return;
      btn.setAttribute("hidden", "");
      installPrompt.prompt();
      var pending = installPrompt;
      pending.userChoice.then(function () {
        if (installPrompt === pending) installPrompt = null;
      }, function () {
        if (installPrompt === pending) installPrompt = null;
      });
    });
  }

  function initTables() {
    var tables = document.querySelectorAll(".price-table");
    for (var i = 0; i < tables.length; i++) {
      (function (t) {
        var wrap = t.parentNode;
        if (!wrap || !wrap.classList || !wrap.classList.contains("table-wrap")) {
          wrap = document.createElement("div");
          wrap.className = "table-wrap";
          t.parentNode.insertBefore(wrap, t);
          wrap.appendChild(t);
        }
        function sync() {
          var scroll = wrap.scrollWidth > wrap.clientWidth + 1;
          wrap.classList.toggle("is-scroll", scroll);
          if (scroll) {
            t.setAttribute("tabindex", "0");
            t.setAttribute("role", "region");
            t.setAttribute("aria-label", "Tabel, geser ke samping");
          } else {
            t.removeAttribute("tabindex");
            t.removeAttribute("role");
            t.removeAttribute("aria-label");
          }
        }
        sync();
        window.addEventListener("resize", sync);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
      })(tables[i]);
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("wt-theme"); } catch (e) {}
    if (saved) document.documentElement.dataset.theme = saved;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    var activeId = document.body.dataset.page || "index";
    var page = renderShell(activeId);
    var found = findPage(activeId);
    renderCrumb(page, found ? found.group : null);
    buildToc();
    initShortcutButton();
    initShortcutHint();
    initInstallButton();
    initTables();
  });
})();

(function () {
  if (!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'))) return;
  var el = document.createElement('script');
  el.type = 'speculationrules';
  el.textContent = JSON.stringify({ prerender: [{ source: 'document', where: { selector_matches: "a[href$='.html']" }, eagerness: 'moderate' }] });
  document.head.appendChild(el);
})();
