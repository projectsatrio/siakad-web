/* =========================================================
   SIAKAD UNTAG Surabaya — logika halaman
   Tanpa framework, tanpa server. Data contoh di data.js,
   pilihan pengguna disimpan di localStorage peramban.
   ========================================================= */
(function () {
  "use strict";
  var D = window.SIAKAD_DATA;

  /* ---------- Utilitas ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function rp(n) { return "Rp " + n.toLocaleString("id-ID"); }
  function dec(n) { return n.toFixed(2).replace(".", ","); }
  function toMin(t) { var p = t.split("."); return (+p[0]) * 60 + (+p[1]); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("siakad." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("siakad." + k, JSON.stringify(v)); } catch (e) { /* mode privat */ } },
    del: function (k) { try { localStorage.removeItem("siakad." + k); } catch (e) { } }
  };
  function flash(obj) { try { sessionStorage.setItem("siakad.flash", JSON.stringify(obj)); } catch (e) { } }
  function takeFlash() { try { var v = sessionStorage.getItem("siakad.flash"); sessionStorage.removeItem("siakad.flash"); return v ? JSON.parse(v) : null; } catch (e) { return null; } }

  /* ---------- Ikon (SVG garis) ---------- */
  var P = {
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    wifiOff: '<path d="M12 20h.01M8.5 16.43a5 5 0 0 1 7 0M2 8.82a15 15 0 0 1 4.17-2.65M10.66 5c4.01-.36 8.14.9 11.34 3.76M16.85 11.25a10 10 0 0 1 2.22 1.68M5 13a10 10 0 0 1 5.24-2.76M2 2l20 20"/>'
  };
  function icon(name, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + "</svg>"; }

  /* ---------- Data turunan ---------- */
  function mkByKode(k) { for (var i = 0; i < D.mataKuliah.length; i++) if (D.mataKuliah[i].kode === k) return D.mataKuliah[i]; return null; }
  function kelasOf(mk, id) { for (var i = 0; i < mk.kelas.length; i++) if (mk.kelas[i].id === id) return mk.kelas[i]; return null; }
  function getKrs() { return store.get("krs", D.krsAwal); }
  function setKrs(v) { store.set("krs", v); }
  function krsStatus() { return store.get("krsStatus", "draft"); }
  var STATUS_LABEL = { draft: "Belum diajukan", diajukan: "Menunggu", disetujui: "Disetujui" };

  function selected() {
    var krs = getKrs(), out = [];
    D.mataKuliah.forEach(function (mk) { if (krs[mk.kode]) { var k = kelasOf(mk, krs[mk.kode]); if (k) out.push({ mk: mk, kelas: k }); } });
    return out;
  }
  function totalSks(list) { return (list || selected()).reduce(function (s, x) { return s + x.mk.sks; }, 0); }
  function overlap(a, b) { return a.hari === b.hari && toMin(a.mulai) < toMin(b.selesai) && toMin(b.mulai) < toMin(a.selesai); }
  function conflicts(list) {
    list = list || selected();
    var map = {};
    for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) {
      if (overlap(list[i].kelas, list[j].kelas)) {
        (map[list[i].mk.kode] = map[list[i].mk.kode] || []).push(list[j]);
        (map[list[j].mk.kode] = map[list[j].mk.kode] || []).push(list[i]);
      }
    }
    return map;
  }
  function slot(k) { return k.hari + " " + k.mulai + " - " + k.selesai; }

  function semIps(s) {
    if (s.ringkas) return s.ringkas.ips;
    var b = 0, n = 0; s.nilai.forEach(function (x) { b += D.bobot[x.huruf] * x.sks; n += x.sks; }); return b / n;
  }
  function semSks(s) { return s.ringkas ? s.ringkas.sks : s.nilai.reduce(function (a, x) { return a + x.sks; }, 0); }
  function ipk() { var b = 0, n = 0; D.semester.forEach(function (s) { b += semIps(s) * semSks(s); n += semSks(s); }); return b / n; }
  function sksTempuh() { return D.semester.reduce(function (a, s) { return a + semSks(s); }, 0); }
  function gradeClass(h) { return h.charAt(0) === "A" ? "text-success" : h.charAt(0) === "B" ? "text-primary" : "text-warning"; }

  function hadir(kode) { var s = D.presensi[kode] || ""; return { h: (s.match(/H/g) || []).length, n: s.length, s: s }; }
  function pctClass(p) { return p >= 90 ? "text-success" : p >= 75 ? "text-primary" : "text-danger"; }

  /* ---------- Komponen bersama ---------- */
  function toast(msg, actionLabel, onAction) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.innerHTML = "<span>" + esc(msg) + "</span>" + (actionLabel ? '<button type="button" class="btn btn--sm" style="color:#BFD3F5;background:transparent;min-height:36px;padding:0 4px">' + esc(actionLabel) + "</button>" : "");
    t.hidden = false;
    clearTimeout(t._h);
    if (actionLabel) $("button", t).addEventListener("click", function () { t.hidden = true; onAction(); });
    t._h = setTimeout(function () { t.hidden = true; }, actionLabel ? 7000 : 4000);
  }

  function confirmDialog(o) {
    return new Promise(function (resolve) {
      var d = document.createElement("dialog");
      d.className = "dialog";
      d.setAttribute("aria-labelledby", "dlg-title");
      d.setAttribute("aria-describedby", "dlg-text");
      d.innerHTML = '<form method="dialog"><div class="dialog__body"><h2 class="dialog__title" id="dlg-title">' + esc(o.title) + '</h2><p class="dialog__text" id="dlg-text">' + esc(o.text) + '</p></div><div class="dialog__actions"><button value="batal" class="btn btn--secondary">' + esc(o.cancel || "Batal") + '</button><button value="ok" class="btn ' + (o.danger ? "btn--danger" : "btn--primary") + '">' + esc(o.ok || "Ya") + "</button></div></form>";
      document.body.appendChild(d);
      d.addEventListener("close", function () { resolve(d.returnValue === "ok"); d.remove(); });
      d.showModal();
      $('[value="batal"]', d).focus();
    });
  }

  function stateBlock(kind, ic, title, text, actionHtml) {
    return '<div class="card state' + (kind === "galat" ? " state--error" : "") + '" role="' + (kind === "galat" ? "alert" : "status") + '"><div class="state__icon">' + icon(ic) + '</div><h2 class="state__title">' + esc(title) + '</h2><p class="state__text">' + esc(text) + "</p>" + (actionHtml || "") + "</div>";
  }
  function errorState(title, text) {
    return stateBlock("galat", "wifiOff", title, text, '<button type="button" class="btn btn--primary" data-retry>' + icon("refresh") + "Coba lagi</button>");
  }
  function skStats(n) { var h = ""; for (var i = 0; i < n; i++) h += '<div class="card stat"><div class="skeleton sk-line" style="width:45%"></div><div class="skeleton sk-line--lg" style="width:60%;margin-top:14px"></div></div>'; return '<div class="stats' + (n === 2 ? " stats--2" : n === 3 ? " stats--3" : "") + '">' + h + "</div>"; }
  function skList(rows) { var h = '<div class="card list-card"><div class="list-card__head"><div class="skeleton sk-line" style="width:40%;height:15px"></div></div><ul>'; for (var i = 0; i < rows; i++) h += '<li><div class="row"><div style="flex:1"><div class="skeleton sk-line" style="width:55%"></div><div class="skeleton sk-line" style="width:35%;margin-top:8px"></div></div><div class="skeleton sk-line" style="width:48px"></div></div></li>'; return h + "</ul></div>"; }
  function loadingView(stats, rows) { return '<p class="sr-only">Memuat data…</p>' + (stats ? skStats(stats) : "") + skList(rows || 3); }

  function alertBox(kind, title, text) {
    var ic = kind === "danger" ? "alert" : kind === "success" ? "check" : "info";
    return '<div class="alert alert--' + kind + '" role="' + (kind === "danger" ? "alert" : "status") + '">' + icon(ic) + '<div><p class="alert__title">' + esc(title) + '</p><p class="alert__text">' + esc(text) + "</p></div></div>";
  }

  /* ---------- Empat keadaan data + panel mode demo ---------- */
  var KEADAAN = ["terisi", "kosong", "memuat", "galat"];
  function withStates(view, r, extraDemo) {
    var cur = KEADAAN.indexOf(qs("keadaan")) >= 0 ? qs("keadaan") : "terisi";
    var demo = document.createElement("details");
    demo.className = "demo";
    demo.innerHTML = '<summary aria-label="Mode demo: ganti keadaan data">Mode demo</summary><div class="demo__panel"><p>Tampilkan keadaan data:</p>' +
      KEADAAN.map(function (k) { return '<button type="button" data-k="' + k + '">' + k.charAt(0).toUpperCase() + k.slice(1) + "</button>"; }).join("") +
      (extraDemo || []).map(function (x, i) { return '<button type="button" data-x="' + i + '">' + esc(x.label) + "</button>"; }).join("") + "</div>";
    document.body.appendChild(demo);
    $$("[data-k]", demo).forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-k"), true); demo.open = false; }); });
    $$("[data-x]", demo).forEach(function (b) { b.addEventListener("click", function () { extraDemo[+b.getAttribute("data-x")].run(); demo.open = false; }); });

    function show(k, push) {
      cur = k;
      if (push) { try { var u = new URL(location.href); if (k === "terisi") u.searchParams.delete("keadaan"); else u.searchParams.set("keadaan", k); history.replaceState(null, "", u); } catch (e) { } }
      $$("[data-k]", demo).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-k") === k)); });
      if (k === "memuat") { view.setAttribute("aria-busy", "true"); view.innerHTML = r.memuat(); }
      else { view.removeAttribute("aria-busy"); view.innerHTML = r[k](); }
      $$("[data-retry]", view).forEach(function (b) {
        b.addEventListener("click", function () {
          b.classList.add("is-loading");
          show("memuat", true);
          setTimeout(function () { show("terisi", true); }, 900);
        });
      });
      if (r.after) r.after(k);
    }
    show(cur);
    return { rerender: function () { show(cur); } };
  }

  /* =========================================================
     Halaman
     ========================================================= */
  var pages = {};

  /* S01 Masuk */
  pages.masuk = function () {
    var f = $("#login-form"), nim = $("#nim"), pw = $("#sandi"), btn = $("#btn-masuk"), box = $("#login-alert");
    function setErr(input, msg) {
      var e = $("#" + input.id + "-error");
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      e.textContent = msg || ""; e.classList.toggle("is-shown", !!msg);
    }
    [nim, pw].forEach(function (i) { i.addEventListener("input", function () { setErr(i, ""); box.innerHTML = ""; }); });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      box.innerHTML = "";
      var v = nim.value.trim(), ok = true;
      if (!v) { setErr(nim, "NIM wajib diisi."); ok = false; }
      else if (!/^\d{10}$/.test(v)) { setErr(nim, "NIM terdiri dari 10 angka, tanpa spasi atau huruf."); ok = false; }
      else setErr(nim, "");
      if (!pw.value) { setErr(pw, "Kata sandi wajib diisi."); ok = false; } else setErr(pw, "");
      if (!ok) { $('[aria-invalid="true"]', f).focus(); return; }
      btn.classList.add("is-loading"); btn.setAttribute("aria-disabled", "true"); btn.querySelector("span").textContent = "Memeriksa…";
      setTimeout(function () {
        btn.classList.remove("is-loading"); btn.removeAttribute("aria-disabled"); btn.querySelector("span").textContent = "Masuk";
        if (v === D.mahasiswa.nim && pw.value === store.get("sandi", D.mahasiswa.sandiAwal)) {
          store.set("sesi", true);
          location.href = "beranda.html";
        } else {
          nim.setAttribute("aria-invalid", "true"); pw.setAttribute("aria-invalid", "true");
          box.innerHTML = alertBox("danger", "NIM atau kata sandi salah", "Periksa lagi NIM dan kata sandimu, lalu coba masuk ulang. Lupa kata sandi? Hubungi BAAK.");
          pw.value = ""; pw.focus();
        }
      }, 700);
    });
  };

  /* S02 Beranda */
  pages.beranda = function () {
    var hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][new Date().getDay()];
    $("#stat-ipk").textContent = dec(ipk());
    $("#stat-sks").textContent = sksTempuh();
    $("#stat-sem").textContent = D.mahasiswa.semester;
    $("#stat-batas").textContent = D.mahasiswa.batasSks;
    var today = selected().filter(function (x) { return x.kelas.hari === hari; }).sort(function (a, b) { return toMin(a.kelas.mulai) - toMin(b.kelas.mulai); });
    $("#today-title").textContent = "Jadwal hari ini · " + hari;
    /* Selalu 2 baris, sama dengan kerangka di HTML, agar tata letak tidak bergeser (CLS) */
    var rows = today.slice(0, 2).map(function (x) {
      return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(x.mk.nama) + '</p><p class="row__meta">' + x.kelas.mulai + " - " + x.kelas.selesai + " · " + esc(x.kelas.ruang) + '</p></div><div class="row__aside"><a class="row__link" href="jadwal.html">Kelas ' + x.kelas.id + "</a></div></div></li>";
    });
    if (!today.length) rows.push('<li><div class="row"><div class="row__main"><p class="row__title">Tidak ada kuliah hari ini</p><p class="row__meta">Nikmati harimu, cek lagi besok.</p></div></div></li>');
    while (rows.length < 2) rows.push('<li><div class="row"><div class="row__main"><p class="row__title">Jadwal sepekan</p><p class="row__meta">Lihat semua kelas Senin–Jumat</p></div><div class="row__aside"><a class="row__link" href="jadwal.html">Buka</a></div></div></li>');
    $("#today").innerHTML = rows.join("");
    var st = krsStatus();
    var belum = D.tagihan.filter(function (t) { return !t.lunas; }).reduce(function (a, t) { return a + t.jumlah; }, 0);
    $("#krs-sks").textContent = totalSks() + " SKS dipilih";
    var ks = $("#krs-status");
    ks.textContent = STATUS_LABEL[st];
    ks.classList.toggle("text-success", st === "disetujui");
    ks.classList.toggle("text-warning", st === "diajukan");
    $("#tagihan-belum").textContent = rp(belum);
  };

  /* S03 Pengisian KRS */
  pages.krs = function () {
    var view = $("#view");
    var fl = takeFlash();
    var ctrl = withStates(view, {
      memuat: function () { return loadingView(2, 5); },
      kosong: function () {
        return stateBlock("kosong", "calendar", "Periode KRS belum dibuka", "Pengisian KRS semester ini dibuka 3–14 Agustus 2026 (contoh). Sambil menunggu, cek tagihan agar tidak terhambat saat KRS dibuka.",
          '<a class="btn btn--secondary" href="tagihan.html">Cek Tagihan Keuangan</a>');
      },
      galat: function () { return errorState("Daftar mata kuliah gagal dimuat", "Koneksi ke server terputus. Periksa internetmu, lalu tekan Coba lagi. Pilihan KRS-mu tetap tersimpan."); },
      terisi: function () {
        var list = selected(), sks = totalSks(list), cf = conflicts(list), st = krsStatus(), batas = D.mahasiswa.batasSks;
        var over = sks > batas, nCf = Object.keys(cf).length, locked = st !== "draft";
        var h = '<div class="stats stats--2"><div class="card stat"><p class="stat__label">SKS dipilih</p><p class="stat__value' + (over ? " text-danger" : "") + '">' + sks + " / " + batas + '</p></div><div class="card stat"><p class="stat__label">Status</p><p class="stat__value">' + STATUS_LABEL[st] + "</p></div></div>";
        if (locked) h += alertBox("info", "KRS sudah diajukan", st === "disetujui" ? "Dosen wali sudah menyetujui KRS-mu. Pilihan tidak bisa diubah lagi." : "KRS menunggu persetujuan dosen wali. Pilihan dikunci sampai dosen wali menanggapi.");
        if (!locked && nCf) {
          var pairs = [], seen = {};
          Object.keys(cf).forEach(function (k) { cf[k].forEach(function (o) { var key = [k, o.mk.kode].sort().join(); if (!seen[key]) { seen[key] = 1; pairs.push(mkByKode(k).nama + " dan " + o.mk.nama + " (" + slot(o.kelas) + ")"); } }); });
          h += alertBox("danger", "Jadwal bentrok", pairs.join("; ") + ". Buka Detail salah satu mata kuliah lalu pilih kelas lain atau lepas kelasnya.");
        }
        if (!locked && over) h += alertBox("danger", "SKS melebihi batas", "Kamu memilih " + sks + " SKS, sedangkan batasmu " + batas + " SKS (contoh). Lepas mata kuliah sampai total " + batas + " SKS atau kurang.");
        h += '<section class="card list-card" aria-labelledby="t-dipilih"><div class="list-card__head"><h2 class="list-card__title" id="t-dipilih">Mata kuliah dipilih</h2><span class="text-muted" style="font-size:12px">' + list.length + " mata kuliah</span></div><ul>";
        h += list.length ? list.map(function (x) {
          var c = cf[x.mk.kode];
          return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(x.mk.nama) + '</p><p class="row__meta">' + x.mk.kode + " · " + x.mk.sks + " SKS · Kelas " + x.kelas.id + " · " + slot(x.kelas) + "</p>" +
            (c ? '<p class="row__meta text-danger" style="font-weight:600">⚠ Bentrok dengan ' + esc(c.map(function (o) { return o.mk.nama; }).join(", ")) + "</p>" : "") +
            '</div><div class="row__aside"><a class="row__link" href="kelas.html?kode=' + x.mk.kode + '" aria-label="Detail ' + esc(x.mk.nama) + '">Detail</a></div></div></li>';
        }).join("") : '<li><div class="row"><p class="row__meta" style="margin:0">Belum ada mata kuliah. Pilih dari daftar di bawah.</p></div></li>';
        h += "</ul></section>";
        var lain = D.mataKuliah.filter(function (mk) { return !getKrs()[mk.kode]; });
        if (lain.length) {
          h += '<section class="card list-card" aria-labelledby="t-lain"><div class="list-card__head"><h2 class="list-card__title" id="t-lain">Mata kuliah lain yang ditawarkan</h2></div><ul>' + lain.map(function (mk) {
            return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(mk.nama) + '</p><p class="row__meta">' + mk.kode + " · " + mk.sks + " SKS · " + mk.kelas.length + " kelas" + (mk.prasyarat.terpenuhi ? "" : ' · <span class="text-danger">prasyarat belum terpenuhi</span>') + '</p></div><div class="row__aside"><a class="row__link" href="kelas.html?kode=' + mk.kode + '" aria-label="Pilih kelas ' + esc(mk.nama) + '">Pilih kelas</a></div></div></li>';
          }).join("") + "</ul></section>";
        }
        var blocked = !list.length || over || nCf > 0;
        h += '<div class="btn-stack">' + (locked
          ? '<a class="btn btn--primary" href="status-krs.html">Lihat Status KRS</a>'
          : '<button type="button" class="btn btn--primary" id="btn-ajukan"' + (blocked ? ' disabled aria-describedby="ajukan-hint"' : "") + ">Ajukan KRS</button>" +
            (blocked ? '<p class="row__meta" id="ajukan-hint" style="margin-top:-8px">Perbaiki galat di atas sebelum mengajukan.</p>' : "") +
            '<a class="btn btn--secondary" href="status-krs.html">Lihat Status KRS</a>') + "</div>";
        return h;
      },
      after: function (k) {
        var b = $("#btn-ajukan");
        if (k !== "terisi" || !b) return;
        b.addEventListener("click", function () {
          var list = selected();
          confirmDialog({ title: "Ajukan KRS ke dosen wali?", text: "Kamu mengajukan " + list.length + " mata kuliah (" + totalSks(list) + " SKS). Setelah diajukan, pilihan dikunci sampai dosen wali " + D.mahasiswa.dosenWali.nama + " menanggapi.", ok: "Ajukan", cancel: "Periksa lagi" })
            .then(function (ok) {
              if (!ok) return;
              b.classList.add("is-loading"); b.textContent = "Mengajukan…";
              setTimeout(function () { store.set("krsStatus", "diajukan"); flash({ msg: "KRS berhasil diajukan ke dosen wali." }); location.href = "status-krs.html"; }, 800);
            });
        });
      }
    }, [{ label: "Reset KRS (data awal)", run: function () { setKrs(D.krsAwal); store.set("krsStatus", "draft"); ctrl.rerender(); toast("KRS dikembalikan ke data awal."); } }]);
    if (fl) {
      if (fl.undo) toast(fl.msg, "Urungkan", function () { var k = getKrs(); k[fl.undo.kode] = fl.undo.kelas; setKrs(k); ctrl.rerender(); toast("Kelas dikembalikan ke KRS."); });
      else toast(fl.msg);
    }
  };

  /* S04 Detail Mata Kuliah dan Kelas */
  pages.kelas = function () {
    var mk = mkByKode(qs("kode") || "IF2201") || D.mataKuliah[0];
    var krs = getKrs(), taken = krs[mk.kode], locked = krsStatus() !== "draft";
    document.title = mk.nama + " · Detail Mata Kuliah · SIAKAD";
    var others = selected().filter(function (x) { return x.mk.kode !== mk.kode; });
    var h = '<div class="stats stats--3"><div class="card stat"><p class="stat__label">Kode</p><p class="stat__value">' + mk.kode + '</p></div><div class="card stat"><p class="stat__label">SKS</p><p class="stat__value">' + mk.sks + '</p></div><div class="card stat"><p class="stat__label">Prasyarat</p><p class="stat__value ' + (mk.prasyarat.terpenuhi ? "" : "text-danger") + '">' + (mk.prasyarat.terpenuhi ? "Terpenuhi" : "Belum") + "</p></div></div>";
    h += '<p class="desc"><strong style="color:var(--c-text)">' + esc(mk.nama) + ":</strong> " + esc(mk.deskripsi) + " Prasyarat: " + esc(mk.prasyarat.nama) + ".</p>";
    if (!mk.prasyarat.terpenuhi) h += alertBox("danger", "Prasyarat belum terpenuhi", "Kamu harus lulus " + mk.prasyarat.nama + " dulu sebelum mengambil mata kuliah ini.");
    if (locked) h += alertBox("info", "KRS sudah diajukan", "Kelas tidak bisa diubah sampai dosen wali menanggapi KRS-mu.");
    h += '<form id="form-kelas"><fieldset class="card list-card" style="margin:0;min-width:0"><legend class="sr-only">Pilih kelas ' + esc(mk.nama) + '</legend><div class="list-card__head"><h2 class="list-card__title">Kelas tersedia</h2></div><ul>';
    h += mk.kelas.map(function (k) {
      var full = k.terisi >= k.kuota && taken !== k.id;
      var dis = full || locked || !mk.prasyarat.terpenuhi;
      return '<li><label class="row" style="cursor:' + (dis ? "not-allowed" : "pointer") + '"><span style="display:flex;gap:12px;align-items:center;min-width:0"><input type="radio" name="kelas" value="' + k.id + '"' + (taken === k.id || (!taken && mk.kelas.length === 1 && !dis) ? " checked" : "") + (dis ? " disabled" : "") + ' style="width:20px;height:20px;accent-color:var(--c-primary);flex-shrink:0"><span class="row__main"><span class="row__title" style="display:block">Kelas ' + k.id + (taken === k.id ? ' <span class="badge text-success" style="margin-left:4px">Diambil</span>' : "") + '</span><span class="row__meta" style="display:block">' + slot(k) + " · " + esc(k.ruang) + '</span><span class="row__meta" style="display:block">Kuota ' + k.terisi + "/" + k.kuota + (full ? ' · <span class="text-danger">Penuh</span>' : "") + '</span></span></span><span class="row__aside text-primary">' + esc(k.dosen) + "</span></label></li>";
    }).join("");
    h += '</ul></fieldset><div id="kelas-msg" style="margin-top:16px" aria-live="polite"></div><div class="btn-stack" style="margin-top:24px">';
    var dis = locked || !mk.prasyarat.terpenuhi;
    h += '<button type="submit" class="btn btn--primary" id="btn-simpan"' + (dis ? " disabled" : "") + ">Simpan ke KRS</button>";
    if (taken && !locked) h += '<button type="button" class="btn btn--secondary" id="btn-lepas">Lepas kelas</button>';
    h += "</div></form>";
    $("#view").innerHTML = h;

    var form = $("#form-kelas"), msg = $("#kelas-msg");
    function check() {
      var r = $('input[name="kelas"]:checked', form); msg.innerHTML = "";
      if (!r) return;
      var k = kelasOf(mk, r.value);
      var bentrok = others.filter(function (o) { return overlap(o.kelas, k); });
      var sksBaru = totalSks(others) + mk.sks;
      if (bentrok.length) msg.innerHTML = alertBox("warning", "Kelas " + k.id + " bentrok", "Jadwalnya sama dengan " + bentrok.map(function (o) { return o.mk.nama + " (" + slot(o.kelas) + ")"; }).join(", ") + ". Pilih kelas lain agar KRS bisa diajukan.");
      else if (sksBaru > D.mahasiswa.batasSks) msg.innerHTML = alertBox("warning", "SKS akan melebihi batas", "Totalmu menjadi " + sksBaru + " SKS dari batas " + D.mahasiswa.batasSks + ". Lepas mata kuliah lain agar KRS bisa diajukan.");
    }
    $$('input[name="kelas"]', form).forEach(function (r) { r.addEventListener("change", check); });
    check();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var r = $('input[name="kelas"]:checked', form);
      if (!r) { msg.innerHTML = alertBox("danger", "Belum memilih kelas", "Pilih salah satu kelas di atas, lalu tekan Simpan ke KRS."); return; }
      var k = getKrs(); k[mk.kode] = r.value; setKrs(k);
      flash({ msg: mk.nama + " kelas " + r.value + " disimpan ke KRS." });
      location.href = "krs.html";
    });
    var lepas = $("#btn-lepas");
    if (lepas) lepas.addEventListener("click", function () {
      var k = getKrs(), prev = k[mk.kode]; delete k[mk.kode]; setKrs(k);
      flash({ msg: mk.nama + " dilepas dari KRS.", undo: { kode: mk.kode, kelas: prev } });
      location.href = "krs.html";
    });
  };

  /* S05 Status KRS dan Perwalian */
  pages.statusKrs = function () {
    var fl = takeFlash(); if (fl) toast(fl.msg);
    function render() {
      var st = krsStatus(), list = selected();
      var steps = [["KRS diajukan", st !== "draft"], ["Menunggu persetujuan dosen wali", st !== "draft"], ["Disetujui", st === "disetujui"]];
      var h = "";
      if (st === "draft") h += alertBox("info", "KRS belum diajukan", "Pilih mata kuliah di halaman Pengisian KRS, lalu tekan Ajukan KRS.");
      if (st === "disetujui") h += alertBox("success", "KRS disetujui", "Dosen wali sudah menyetujui KRS-mu. Jadwal kuliah sudah aktif.");
      h += '<section class="card" aria-label="Tahapan KRS"><ol class="steps">' + steps.map(function (s) { return '<li class="' + (s[1] ? "is-done" : "is-todo") + '"><span class="dot">' + (s[1] ? icon("check") : "") + "</span>" + s[0] + '<span class="sr-only">' + (s[1] ? " (selesai)" : " (belum)") + "</span></li>"; }).join("") + "</ol></section>";
      var badge = st === "disetujui" ? '<span class="badge text-success">Disetujui</span>' : st === "diajukan" ? '<span class="badge text-warning">Menunggu</span>' : '<span class="badge text-muted">Belum diajukan</span>';
      h += '<div class="two-col"><section class="card list-card" aria-labelledby="t-wali"><div class="list-card__head"><h2 class="list-card__title" id="t-wali">Dosen wali</h2></div><ul><li><div class="row"><div class="row__main"><p class="row__title">' + esc(D.mahasiswa.dosenWali.nama) + '</p><p class="row__meta">NIDN ' + D.mahasiswa.dosenWali.nidn + '</p></div><div class="row__aside">' + badge + "</div></div></li></ul></section>";
      h += '<section class="card list-card" aria-labelledby="t-mk"><div class="list-card__head"><h2 class="list-card__title" id="t-mk">Mata kuliah terpilih</h2><span class="text-muted" style="font-size:12px">' + totalSks(list) + " SKS</span></div><ul>" + list.map(function (x) {
        return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(x.mk.nama) + '</p><p class="row__meta">' + x.mk.kode + " · Kelas " + x.kelas.id + " · " + slot(x.kelas) + '</p></div><div class="row__aside text-muted">' + x.mk.sks + " SKS</div></div></li>";
      }).join("") + "</ul></section></div>";
      h += '<div class="btn-stack"><button type="button" class="btn btn--secondary" id="btn-cetak"' + (st === "draft" ? " disabled" : "") + '>Cetak KRS</button><a class="btn btn--secondary" href="krs.html">Kembali ke KRS</a></div>';
      $("#view").innerHTML = h;
      $("#btn-cetak").addEventListener("click", function () { window.print(); });
    }
    render();
    var demo = document.createElement("details"); demo.className = "demo";
    demo.innerHTML = '<summary>Mode demo</summary><div class="demo__panel"><p>Simulasi tanggapan dosen wali:</p><button type="button" data-s="disetujui">Dosen wali menyetujui</button><button type="button" data-s="diajukan">Kembali ke menunggu</button><button type="button" data-s="draft">Reset ke belum diajukan</button></div>';
    document.body.appendChild(demo);
    $$("[data-s]", demo).forEach(function (b) { b.addEventListener("click", function () { store.set("krsStatus", b.getAttribute("data-s")); render(); demo.open = false; toast("Status KRS: " + STATUS_LABEL[b.getAttribute("data-s")]); }); });
  };

  /* S06 Jadwal Kuliah */
  pages.jadwal = function () {
    var mode = "pekan", hariIni = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][new Date().getDay()];
    var pilihHari = D.hari.indexOf(hariIni) >= 0 ? hariIni : "Senin";
    function rowHtml(x) {
      return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(x.mk.nama) + '</p><p class="row__meta">' + x.kelas.mulai + " - " + x.kelas.selesai + " · " + esc(x.kelas.ruang) + " · " + esc(x.kelas.dosen) + '</p></div><div class="row__aside"><a class="row__link" href="presensi.html#' + x.mk.kode + '" aria-label="Presensi ' + esc(x.mk.nama) + '">Presensi</a></div></div></li>';
    }
    function byDay(d) { return selected().filter(function (x) { return x.kelas.hari === d; }).sort(function (a, b) { return toMin(a.kelas.mulai) - toMin(b.kelas.mulai); }); }
    var ctrl = withStates($("#view"), {
      memuat: function () { return loadingView(0, 4); },
      kosong: function () { return stateBlock("kosong", "calendar", "Belum ada jadwal kuliah", "Jadwal muncul setelah KRS-mu disetujui dosen wali. Cek status persetujuannya di halaman Status KRS.", '<a class="btn btn--secondary" href="status-krs.html">Lihat Status KRS</a>'); },
      galat: function () { return errorState("Jadwal gagal dimuat", "Server jadwal sedang tidak merespons. Periksa koneksi internetmu, lalu tekan Coba lagi."); },
      terisi: function () {
        var h = '<div class="segmented" role="group" aria-label="Tampilan jadwal"><button type="button" data-mode="hari" aria-pressed="' + (mode === "hari") + '">Harian</button><button type="button" data-mode="pekan" aria-pressed="' + (mode === "pekan") + '">Pekanan</button></div>';
        if (mode === "hari") {
          h += '<div class="chips" role="group" aria-label="Pilih hari">' + D.hari.map(function (d) { return '<button type="button" class="chip" data-hari="' + d + '" aria-pressed="' + (d === pilihHari) + '">' + d.slice(0, 3) + (d === hariIni ? " ·" : "") + "</button>"; }).join("") + "</div>";
          var l = byDay(pilihHari);
          h += '<section class="card list-card"><div class="list-card__head"><h2 class="list-card__title">' + pilihHari + (pilihHari === hariIni ? " (hari ini)" : "") + "</h2></div><ul>" + (l.length ? l.map(rowHtml).join("") : '<li><div class="row"><p class="row__meta" style="margin:0">Tidak ada kuliah di hari ' + pilihHari + ".</p></div></li>") + "</ul></section>";
        } else {
          h += '<div class="two-col">' + D.hari.filter(function (d) { return byDay(d).length; }).map(function (d) {
            return '<section class="card list-card"><div class="list-card__head"><h2 class="list-card__title">' + d + (d === hariIni ? ' <span class="text-primary" style="font-size:12px;font-weight:600">· hari ini</span>' : "") + "</h2></div><ul>" + byDay(d).map(rowHtml).join("") + "</ul></section>";
          }).join("") + "</div>";
        }
        h += '<div class="btn-stack"><a class="btn btn--primary" href="presensi.html">Lihat Presensi</a></div>';
        return h;
      },
      after: function (k) {
        if (k !== "terisi") return;
        $$("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { mode = b.getAttribute("data-mode"); ctrl.rerender(); $('[data-mode="' + mode + '"]').focus(); }); });
        $$("[data-hari]").forEach(function (b) { b.addEventListener("click", function () { pilihHari = b.getAttribute("data-hari"); ctrl.rerender(); $('[data-hari="' + pilihHari + '"]').focus(); }); });
      }
    });
  };

  /* S07 Presensi */
  pages.presensi = function () {
    var list = selected(), th = 0, tn = 0;
    list.forEach(function (x) { var p = hadir(x.mk.kode); th += p.h; tn += p.n; });
    var avg = tn ? Math.round(th / tn * 100) : 0;
    var NAMA = { H: "Hadir", I: "Izin", A: "Alpa" };
    var h = '<div class="stats stats--2"><div class="card stat"><p class="stat__label">Kehadiran rata-rata</p><p class="stat__value">' + avg + '%</p></div><div class="card stat"><p class="stat__label">Pertemuan</p><p class="stat__value">14</p></div></div>';
    h += '<section class="card list-card" aria-labelledby="t-per"><div class="list-card__head"><h2 class="list-card__title" id="t-per">Per mata kuliah</h2><span class="text-muted" style="font-size:12px">Ketuk untuk riwayat</span></div><ul>' + list.map(function (x) {
      var p = hadir(x.mk.kode), pct = Math.round(p.h / p.n * 100);
      return '<li id="' + x.mk.kode + '"><details class="row-detail"><summary class="row"><span class="row__main"><span class="row__title" style="display:block">' + esc(x.mk.nama) + '</span><span class="row__meta" style="display:block">' + p.h + " dari " + p.n + " pertemuan" + (pct < 75 ? " · di bawah batas 75%" : "") + '</span></span><span class="row__aside ' + pctClass(pct) + '" style="display:flex;align-items:center;gap:8px">' + pct + "%" + icon("chevDown", "chev") + '</span></summary><div class="meet-grid" role="list" aria-label="Riwayat ' + esc(x.mk.nama) + '">' + p.s.split("").map(function (c, i) {
        return '<div role="listitem" class="meet meet--' + c + '" title="Pertemuan ' + (i + 1) + ": " + NAMA[c] + '"><span>P' + (i + 1) + "</span><b>" + c + '</b><span class="sr-only">' + NAMA[c] + "</span></div>";
      }).join("") + "</div></details></li>";
    }).join("") + "</ul></section>";
    h += '<p class="legend"><span><b>H</b> Hadir</span><span><b>I</b> Izin</span><span><b>A</b> Alpa</span><span>Batas minimal kehadiran 75% (contoh)</span></p>';
    $("#view").innerHTML = h;
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) { $("details", target).open = true; target.scrollIntoView({ block: "center" }); }
  };

  /* S08 KHS */
  pages.khs = function () {
    var detail = D.semester.filter(function (s) { return s.nilai; });
    var semNo = detail[detail.length - 1].no;
    var ctrl = withStates($("#view"), {
      memuat: function () { return loadingView(3, 5); },
      kosong: function () { return selectHtml() + stateBlock("kosong", "award", "Nilai semester " + semNo + " belum keluar", "Nilai muncul setelah semua dosen mengunggahnya. Sementara itu, kamu bisa melihat nilai semester sebelumnya.", '<button type="button" class="btn btn--secondary" id="btn-prev">Lihat Semester ' + (semNo - 1) + "</button>"); },
      galat: function () { return selectHtml() + errorState("Nilai gagal dimuat", "Data nilai semester " + semNo + " tidak bisa diambil. Periksa koneksimu, lalu tekan Coba lagi."); },
      terisi: function () {
        var s = D.semester.filter(function (x) { return x.no === semNo; })[0];
        var h = selectHtml();
        h += '<div class="stats stats--3"><div class="card stat"><p class="stat__label">IPS</p><p class="stat__value">' + dec(semIps(s)) + '</p></div><div class="card stat"><p class="stat__label">IPK</p><p class="stat__value">' + dec(ipk()) + '</p></div><div class="card stat"><p class="stat__label">SKS semester</p><p class="stat__value">' + semSks(s) + "</p></div></div>";
        h += '<section class="card list-card" aria-labelledby="t-nilai"><div class="list-card__head"><h2 class="list-card__title" id="t-nilai">Nilai semester ' + semNo + '</h2><span class="text-muted" style="font-size:12px">Huruf · Angka</span></div><ul>' + s.nilai.map(function (x) {
          return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(x.nama) + '</p><p class="row__meta">' + x.kode + " · " + x.sks + ' SKS</p></div><div class="row__aside ' + gradeClass(x.huruf) + '">' + x.huruf + ' <span class="text-muted" style="font-weight:500">· ' + dec(D.bobot[x.huruf]) + "</span></div></div></li>";
        }).join("") + "</ul></section>";
        h += '<div class="btn-stack"><a class="btn btn--secondary" href="transkrip.html">Transkrip Nilai</a></div>';
        return h;
      },
      after: function () {
        var sel = $("#pilih-sem");
        if (sel) sel.addEventListener("change", function () { semNo = +sel.value; ctrl.rerender(); $("#pilih-sem").focus(); });
        var p = $("#btn-prev");
        if (p) p.addEventListener("click", function () { semNo = semNo - 1; try { var u = new URL(location.href); u.searchParams.delete("keadaan"); history.replaceState(null, "", u); } catch (e) { } location.reload(); });
      }
    });
    function selectHtml() {
      return '<div class="field" style="max-width:320px"><label class="field__label" for="pilih-sem">Pilih semester</label><select class="input" id="pilih-sem">' + detail.map(function (s) { return '<option value="' + s.no + '"' + (s.no === semNo ? " selected" : "") + ">Semester " + s.no + (s.no === detail[detail.length - 1].no ? " (terbaru)" : "") + "</option>"; }).join("") + "</select></div>";
    }
  };

  /* S09 Tagihan Keuangan */
  pages.tagihan = function () {
    withStates($("#view"), {
      memuat: function () { return loadingView(3, 3); },
      kosong: function () { return stateBlock("kosong", "wallet", "Tidak ada tagihan", "Semua tagihan semester ini sudah lunas. Tagihan baru akan muncul di sini dan di Beranda.", '<a class="btn btn--secondary" href="beranda.html">Kembali ke Beranda</a>'); },
      galat: function () { return errorState("Tagihan gagal dimuat", "Data keuangan tidak bisa diambil saat ini. Periksa koneksimu, lalu tekan Coba lagi. Jika berlanjut, hubungi Biro Keuangan."); },
      terisi: function () {
        var tot = 0, bayar = 0;
        D.tagihan.forEach(function (t) { tot += t.jumlah; if (t.lunas) bayar += t.jumlah; });
        var h = '<div class="stats stats--3 stats--money"><div class="card stat"><p class="stat__label">Total tagihan</p><p class="stat__value">' + rp(tot) + '</p></div><div class="card stat"><p class="stat__label">Sudah dibayar</p><p class="stat__value text-success">' + rp(bayar) + '</p></div><div class="card stat"><p class="stat__label">Belum dibayar</p><p class="stat__value text-warning">' + rp(tot - bayar) + "</p></div></div>";
        h += '<section class="card list-card" aria-labelledby="t-rinci"><div class="list-card__head"><h2 class="list-card__title" id="t-rinci">Rincian</h2></div><ul>' + D.tagihan.map(function (t) {
          return '<li><div class="row"><div class="row__main"><p class="row__title">' + esc(t.jenis) + '</p><p class="row__meta">' + rp(t.jumlah) + " · " + (t.lunas ? "Dibayar " + t.dibayar : "Jatuh tempo " + t.jatuhTempo) + '</p></div><div class="row__aside">' + (t.lunas ? '<span class="badge text-success">Lunas</span>' : '<span class="badge text-warning">Belum dibayar</span>') + "</div></div></li>";
        }).join("") + "</ul></section>";
        h += '<p class="desc" style="font-size:12px">Pembayaran lewat Virtual Account bank mitra (contoh). Status lunas diperbarui paling lambat 1×24 jam setelah pembayaran.</p>';
        return h;
      }
    });
  };

  /* S10 Biodata dan Akun */
  pages.akun = function () {
    var m = D.mahasiswa;
    var foto = store.get("foto", null);
    var h = '<div class="two-col"><div style="display:flex;flex-direction:column;gap:24px">';
    h += '<section class="card" aria-label="Foto profil"><div class="avatar-row"><div class="avatar" id="avatar">' + (foto ? '<img src="' + foto + '" alt="Foto profil ' + esc(m.nama) + '">' : "AR") + '</div><div style="flex:1;min-width:0"><p class="row__title" style="font-weight:600">' + esc(m.nama) + '</p><p class="row__meta">' + m.nim + '</p></div><label class="btn btn--secondary btn--sm" for="foto">Ubah foto</label><input type="file" id="foto" accept="image/png,image/jpeg" class="sr-only" aria-describedby="foto-error"></div><p class="field__error" id="foto-error" style="padding:0 20px 16px"></p></section>';
    h += '<section class="card list-card" aria-labelledby="t-bio"><div class="list-card__head"><h2 class="list-card__title" id="t-bio">Biodata</h2></div><ul>' +
      [["Nama", m.nama], ["NIM", m.nim], ["Program studi", m.prodi], ["Email", m.email], ["Angkatan", m.angkatan], ["Dosen wali", m.dosenWali.nama]].map(function (r) {
        return '<li><div class="row"><div class="row__main"><p class="row__title">' + r[0] + '</p><p class="row__meta">' + esc(r[1]) + "</p></div></div></li>";
      }).join("") + "</ul></section></div>";
    h += '<div style="display:flex;flex-direction:column;gap:24px"><section class="card" aria-labelledby="t-sandi" style="padding:16px 20px 20px"><h2 class="list-card__title" id="t-sandi" style="padding-bottom:16px;border-bottom:1px solid var(--c-border);margin-bottom:16px">Ganti kata sandi</h2><form id="form-sandi" novalidate style="display:flex;flex-direction:column;gap:16px"><div id="sandi-alert" aria-live="polite"></div>' +
      field("sandi-lama", "Kata sandi lama", "current-password") + field("sandi-baru", "Kata sandi baru", "new-password", "Minimal 8 karakter, berisi huruf dan angka.") + field("sandi-ulang", "Ulangi kata sandi baru", "new-password") +
      '<button type="submit" class="btn btn--primary" id="btn-sandi"><span>Simpan kata sandi</span></button></form></section>';
    h += '<button type="button" class="btn btn--secondary" id="btn-keluar">Keluar</button></div></div>';
    $("#view").innerHTML = h;

    function field(id, label, ac, hint) {
      return '<div class="field"><label class="field__label" for="' + id + '">' + label + '</label><input class="input" type="password" id="' + id + '" autocomplete="' + ac + '" aria-describedby="' + id + "-error" + (hint ? " " + id + "-hint" : "") + '">' + (hint ? '<p class="row__meta" id="' + id + '-hint" style="margin:0">' + hint + "</p>" : "") + '<p class="field__error" id="' + id + '-error"></p></div>';
    }
    function setErr(id, msg) { var i = $("#" + id), e = $("#" + id + "-error"); i.setAttribute("aria-invalid", msg ? "true" : "false"); e.textContent = msg || ""; e.classList.toggle("is-shown", !!msg); }

    $("#foto").addEventListener("change", function (e) {
      var f = e.target.files[0], err = $("#foto-error");
      err.classList.remove("is-shown");
      if (!f) return;
      if (!/^image\/(png|jpeg)$/.test(f.type)) { err.textContent = "Format foto harus JPG atau PNG. Pilih berkas lain."; err.classList.add("is-shown"); return; }
      if (f.size > 2 * 1024 * 1024) { err.textContent = "Ukuran foto maksimal 2 MB. Kecilkan dulu lalu unggah ulang."; err.classList.add("is-shown"); return; }
      var rd = new FileReader();
      rd.onload = function () { store.set("foto", rd.result); $("#avatar").innerHTML = '<img src="' + rd.result + '" alt="Foto profil ' + esc(m.nama) + '">'; toast("Foto profil diperbarui."); };
      rd.readAsDataURL(f);
    });

    ["sandi-lama", "sandi-baru", "sandi-ulang"].forEach(function (id) { $("#" + id).addEventListener("input", function () { setErr(id, ""); }); });
    $("#form-sandi").addEventListener("submit", function (e) {
      e.preventDefault();
      var lama = $("#sandi-lama").value, baru = $("#sandi-baru").value, ulang = $("#sandi-ulang").value, ok = true;
      var cur = store.get("sandi", m.sandiAwal);
      $("#sandi-alert").innerHTML = "";
      if (!lama) { setErr("sandi-lama", "Kata sandi lama wajib diisi."); ok = false; }
      else if (lama !== cur) { setErr("sandi-lama", "Kata sandi lama tidak cocok. Periksa lagi huruf besar-kecilnya."); ok = false; }
      else setErr("sandi-lama", "");
      if (!baru) { setErr("sandi-baru", "Kata sandi baru wajib diisi."); ok = false; }
      else if (baru.length < 8) { setErr("sandi-baru", "Kata sandi baru minimal 8 karakter. Tambah " + (8 - baru.length) + " karakter lagi."); ok = false; }
      else if (!/[A-Za-z]/.test(baru) || !/\d/.test(baru)) { setErr("sandi-baru", "Kata sandi baru harus berisi huruf dan angka."); ok = false; }
      else if (baru === lama) { setErr("sandi-baru", "Kata sandi baru tidak boleh sama dengan yang lama."); ok = false; }
      else setErr("sandi-baru", "");
      if (!ulang) { setErr("sandi-ulang", "Ulangi kata sandi baru."); ok = false; }
      else if (ulang !== baru) { setErr("sandi-ulang", "Ulangan kata sandi tidak sama. Ketik ulang persis seperti kata sandi baru."); ok = false; }
      else setErr("sandi-ulang", "");
      if (!ok) { $('#form-sandi [aria-invalid="true"]').focus(); return; }
      var b = $("#btn-sandi"); b.classList.add("is-loading"); b.querySelector("span").textContent = "Menyimpan…";
      setTimeout(function () {
        store.set("sandi", baru);
        b.classList.remove("is-loading"); b.querySelector("span").textContent = "Simpan kata sandi";
        $("#form-sandi").reset();
        $("#sandi-alert").innerHTML = alertBox("success", "Kata sandi berhasil diganti", "Pakai kata sandi baru saat masuk berikutnya.");
      }, 700);
    });

    $("#btn-keluar").addEventListener("click", function () {
      confirmDialog({ title: "Keluar dari SIAKAD?", text: "Kamu perlu memasukkan NIM dan kata sandi lagi untuk masuk.", ok: "Keluar", cancel: "Batal", danger: true })
        .then(function (ok) { if (ok) { store.del("sesi"); location.href = "index.html"; } });
    });
  };

  /* S11 Transkrip Nilai */
  pages.transkrip = function () {
    var h = '<div class="stats stats--2"><div class="card stat"><p class="stat__label">IPK</p><p class="stat__value">' + dec(ipk()) + '</p></div><div class="card stat"><p class="stat__label">SKS ditempuh</p><p class="stat__value">' + sksTempuh() + "</p></div></div>";
    h += '<section class="card list-card" aria-labelledby="t-rk"><div class="list-card__head"><h2 class="list-card__title" id="t-rk">Ringkasan per semester</h2></div><ul>' + D.semester.map(function (s) {
      return '<li><div class="row"><div class="row__main"><p class="row__title">Semester ' + s.no + '</p><p class="row__meta">IPS ' + dec(semIps(s)) + '</p></div><div class="row__aside text-primary">' + semSks(s) + " SKS</div></div></li>";
    }).join("") + "</ul></section>";
    h += '<div class="btn-stack"><button type="button" class="btn btn--secondary" id="btn-cetak">Cetak transkrip</button></div>';
    $("#view").innerHTML = h;
    $("#btn-cetak").addEventListener("click", function () { window.print(); });
  };

  /* S12 Kuesioner Dosen */
  pages.kuesioner = function () {
    var Q = ["Dosen menjelaskan materi dengan jelas", "Dosen hadir dan memulai kuliah tepat waktu", "Materi sesuai dengan rencana pembelajaran"];
    function render() {
      var done = store.get("kuesioner", {}), list = selected();
      var h = '<div id="kq-alert" aria-live="polite"></div><form id="form-kq" novalidate><section class="card list-card" aria-labelledby="t-kq"><div class="list-card__head"><h2 class="list-card__title" id="t-kq">Mata kuliah yang dinilai</h2><span class="text-muted" style="font-size:12px">Skala 1 (kurang) – 5 (sangat baik)</span></div><ul>' + list.map(function (x) {
        var d = done[x.mk.kode];
        return '<li><details class="row-detail" data-kode="' + x.mk.kode + '"><summary class="row"><span class="row__main"><span class="row__title" style="display:block">' + esc(x.mk.nama) + '</span><span class="row__meta" style="display:block">' + esc(x.kelas.dosen) + '</span></span><span class="row__aside" style="display:flex;align-items:center;gap:8px">' + (d ? '<span class="badge text-success">Sudah diisi</span>' : '<span class="badge text-warning">Belum diisi</span>') + icon("chevDown", "chev") + '</span></summary><div style="padding:4px 0 16px;display:flex;flex-direction:column;gap:12px">' + Q.map(function (q, qi) {
          var nm = x.mk.kode + "-" + qi;
          return '<fieldset style="border:0;margin:0;padding:0"><legend class="row__meta" style="margin-bottom:8px;color:var(--c-text)">' + (qi + 1) + ". " + q + '</legend><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">' + [1, 2, 3, 4, 5].map(function (v) {
            return '<label class="chip" style="display:grid;place-items:center;min-width:0"><input type="radio" class="sr-only" name="' + nm + '" value="' + v + '"' + (d && d[qi] === v ? " checked" : "") + (d ? " disabled" : "") + ">" + v + "</label>";
          }).join("") + "</div></fieldset>";
        }).join("") + "</div></details></li>";
      }).join("") + '</ul></section><div class="btn-stack" style="margin-top:24px"><button type="submit" class="btn btn--primary" id="btn-kq">Kirim Kuesioner</button></div></form>';
      $("#view").innerHTML = h;
      $$("#form-kq input[type=radio]").forEach(function (r) {
        var sync = function () { $$('input[name="' + r.name + '"]').forEach(function (o) { o.parentNode.setAttribute("aria-pressed", String(o.checked)); }); };
        r.addEventListener("change", sync); sync();
      });
      $("#form-kq").addEventListener("submit", function (e) {
        e.preventDefault();
        var d = store.get("kuesioner", {}), kurang = [], baru = 0;
        list.forEach(function (x) {
          if (d[x.mk.kode]) return;
          var ans = Q.map(function (_, qi) { var c = $('input[name="' + x.mk.kode + "-" + qi + '"]:checked'); return c ? +c.value : null; });
          var n = ans.filter(function (a) { return a; }).length;
          if (n === Q.length) { d[x.mk.kode] = ans; baru++; } else if (n > 0) kurang.push(x.mk.nama);
        });
        if (kurang.length) { $("#kq-alert").innerHTML = alertBox("danger", "Kuesioner belum lengkap", "Jawab semua pertanyaan untuk: " + kurang.join(", ") + ". Buka mata kuliahnya, lalu pilih nilai 1–5."); return; }
        if (!baru) { $("#kq-alert").innerHTML = alertBox("danger", "Belum ada yang diisi", "Ketuk salah satu mata kuliah, jawab ketiga pertanyaannya, lalu tekan Kirim Kuesioner."); return; }
        store.set("kuesioner", d); render();
        $("#kq-alert").innerHTML = alertBox("success", "Kuesioner terkirim", baru + " mata kuliah berhasil dinilai. Terima kasih atas masukanmu.");
      });
    }
    render();
  };

  /* ---------- Jalankan ---------- */
  var page = document.body.getAttribute("data-page");
  if (pages[page]) pages[page]();
})();
