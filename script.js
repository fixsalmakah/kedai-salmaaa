
// ==================================================
// KEDAI SALMAAA - CUSTOMER SCRIPT
// ==================================================


// ===== PENGATURAN PEMILIK =====

const ADMIN_WA = "62895622903587";
const STATUS_MANUAL = "auto";

const NOMOR = {
  DANA: "0895618345140",
  ShopeePay: "0895622903587",
  GoPay: "0895622903587"
};


// ===== PENGATURAN DURASI =====

const H1 = "1 hari";
const H3 = "3 hari";
const H7 = "7 hari";
const B = "1 bulan";

const d = (...h) =>
  Object.fromEntries(
    [H1, H3, H7, B]
      .map((k, i) => [k, h[i]])
      .filter(x => x[1] !== undefined)
  );

const s = h => ({ [B]: h });


// ==================================================
// PENGATURAN VOUCHER
// ==================================================

const DISKON_VOUCHER = 1500;

const VOUCHER = {
  Senin: {
    nama: "Voucher Senin",
    kode: "slmayipyip",
    hari: "Monday"
  },
  Kamis: {
    nama: "Voucher Kamis",
    kode: "fakihyipyip",
    hari: "Thursday"
  }
};

const PRODUK_PROMO = [
  {
    produk: "Netflix",
    paket: "1U",
    durasi: B,
    harga: 45000
  },
  {
    produk: "Netflix",
    paket: "Semi Privat",
    durasi: B,
    harga: 55000
  },
  {
    produk: "Canva Designer",
    paket: "Paket",
    durasi: B,
    harga: 12000
  },
  {
    produk: "Microsoft 365",
    paket: "Famplan",
    durasi: B,
    harga: 15000
  },
  {
    produk: "Viu",
    paket: "Anlim",
    durasi: B,
    harga: 15000
  },
  {
    produk: "GPT Plus",
    paket: "Sharing 5U",
    durasi: B,
    harga: 55000
  },
  {
    produk: "CapCut",
    paket: "Sharing",
    durasi: B,
    harga: 35000
  },
  {
    produk: "Disney+",
    paket: "Sharing",
    durasi: B,
    harga: 35000
  }
];


// ==================================================
// DAFTAR PRODUK
// ==================================================

const PRODUK = [

  ["Netflix", "images/netflix.jpg", {
    "1U": d(7000, 14000, 18000, 45000),
    "2U": s(30000),
    "Semi Privat": s(55000)
  }],

  ["Disney+", "images/disney.jpeg", {
    Sharing: d(5000, 12000, 20000, 35000)
  }],

  ["Canva Designer", "images/canva.png", {
    Paket: {
      ...d(3000, 5000, 7000, 12000),
      "2 bulan": 14000,
      "3 bulan": 17000,
      "4 bulan": 20000
    }
  }, {
    email: true
  }],

  ["YouTube", "images/youtube.jpeg", {
    Famplan: {
      [B]: 12000,
      "2 bulan": 20000
    },
    Indplan: s(20000)
  }, {
    opsi: ["Email Customer", "Email Seller"],
    biaya: {
      "Email Seller": 6000
    }
  }],

  ["CapCut", "images/capcut.png", {
    Sharing: {
      [H7]: 18000,
      [B]: 35000
    },
    Privat: {
      [H7]: 26000,
      [B]: 48000
    }
  }, {
    info: "Laptop wajib tag Privat."
  }],

  ["Amazon Prime Video", "images/prime-video.png", {
    Sharing: d(4000, 8000, 12000),
    Anlim: s(20000),
    Privat: s(35000)
  }],

  ["Viu", "images/Viu.jpg", {
    Anlim: d(3000, 6000, 10000, 15000)
  }],

  ["Microsoft 365", "images/ms365.jpeg", {
    Famplan: s(15000)
  }, {
    email: true
  }],

  ["GPT Plus", "images/gpt.jpg", {
    "Sharing 5U": d(15000, 20000, 30000, 55000)
  }],

  ["iQIYI", "images/iqiyi.jpg", {
    Sharing: d(4000, 8000, 10000, 15000),
    Anlim: s(25000),
    Privat: s(45000)
  }],

  ["WeTV", "images/wetv.jpg", {
    Sharing: d(5000, 7000, 10000, 15000),
    Anlim: s(25000),
    Privat: s(40000)
  }],

  ["Loklok", "images/loklok.png", {
    Basic: s(25000),
    Standar: s(30000)
  }, {
    info: "Basic tidak bisa digunakan di TV.\nStandar bisa digunakan di TV."
  }],

  ["Spotify", "images/spotify.jpeg", {
    Famplan: s(25000)
  }, {
    opsi: ["ACC Seller", "ACC Customer"],
    info: "Jika menggunakan ACC Customer, terdapat risiko replace. Followers dan data lainnya bisa hilang, tetapi playlist tetap aman.\nUntuk menghindari replace, akun/email pelanggan tidak boleh pernah menggunakan Premium sebelumnya."
  }],

  ["HBO Max", "images/hbomax.jpg", {
    "Sharing Ultimate": s(25000)
  }],

  ["Wattpad", "images/wattpad.jpg", {
    Sharing: s(15000)
  }],

  ["Bstation", "images/bstation.jpeg", {
    Sharing: s(15000),
    Privat: s(43000)
  }],

  ["PicsArt", "images/picsart.jpeg", {
    Sharing: s(15000),
    Privat: s(25000)
  }],

  ["Youku", "images/youku.png", {
    Sharing: s(15000)
  }],

  ["Vidio Platinum", "images/vidio.png", null, {
    platform: {
      MOBILE: {
        Private: d(10000, 15000, 20000, 38000),
        "Sharing (2U)": s(28000)
      },
      "ALL DEVICE": {
        Private: d(14000, 21000, 32000, 56000),
        "Sharing (2U)": s(35000)
      }
    },
    info: "Garansi backfree.\nDeact = nogar.\nLimit screen 1 device."
  }]

];


// ==================================================
// FUNGSI DASAR
// ==================================================

const $ = id => document.getElementById(id);

const rp = n =>
  "Rp" + Number(n).toLocaleString("id-ID");

const dua = n =>
  String(n).padStart(2, "0");

let P = null;
let O = {};
let nomor = "";


// ==================================================
// WAKTU WIB
// ==================================================

function hariWIB() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Jakarta"
  }).format(new Date());
}

function jamWIB() {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Jakarta"
    }).format(new Date())
  );
}

function tanggalWIB() {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date());
}

function jamTanggalWIB() {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).format(new Date());
}


// ==================================================
// CEK PROMO HARI INI
// ==================================================

function hariPromo() {
  const hari = hariWIB();

  if (hari === "Monday") return VOUCHER.Senin;
  if (hari === "Thursday") return VOUCHER.Kamis;

  return null;
}


// ==================================================
// CEK JAM OPERASIONAL
// ==================================================

function buka() {
  let m = STATUS_MANUAL;

  try {
    if (m === "auto") {
      m = localStorage.getItem("ks_status") || "auto";
    }
  } catch (e) {}

  if (m !== "auto") {
    return m === "open";
  }

  const jam = jamWIB();

  return jam >= 9 && jam < 22;
}


// ==================================================
// MENGAMBIL PAKET PRODUK
// ==================================================

const groups = () => {
  if (O.platform) {
    return O.platform[$("platform").value] || {};
  }

  return P[2] || {};
};


// ==================================================
// MEMBUAT PILIHAN
// ==================================================

function select(id, label, list) {
  return `
    <label>
      ${label}
      <select id="${id}">
        ${list.map(x => `<option>${x}</option>`).join("")}
      </select>
    </label>
  `;
}


// ==================================================
// MENGISI PILIHAN PAKET
// ==================================================

function isiPaket() {
  const paket = $("paket");

  paket.innerHTML = Object.keys(groups())
    .map(x => `<option>${x}</option>`)
    .join("");

  isiDurasi();
}


// ==================================================
// MENGISI PILIHAN DURASI
// ==================================================

function isiDurasi() {
  const data = groups()[$("paket").value] || {};

  $("durasi").innerHTML = Object.keys(data)
    .map(x => `<option>${x}</option>`)
    .join("");
}


// ==================================================
// MENCARI PRODUK PROMO
// ==================================================

function cariPromo() {
  if (!P || !hariPromo()) return null;

  return PRODUK_PROMO.find(item =>
    item.produk === P[0] &&
    item.paket === $("paket").value &&
    item.durasi === $("durasi").value
  ) || null;
}


// ==================================================
// VALIDASI VOUCHER
// ==================================================

function validasiVoucher() {
  const kode = $("voucher").value.trim().toLowerCase();

  // Voucher kosong berarti tidak menggunakan voucher.
  if (!kode) {
    return {
      valid: false,
      pesan: ""
    };
  }

  const hari = hariPromo();

  if (!hari) {
    return {
      valid: false,
      pesan: "Voucher hanya berlaku pada hari Senin dan Kamis."
    };
  }

  if (kode !== hari.kode) {
    return {
      valid: false,
      pesan: "Kode voucher tidak sesuai dengan promo hari ini."
    };
  }

  if (!cariPromo()) {
    return {
      valid: false,
      pesan: "Produk atau durasi ini tidak termasuk promo."
    };
  }

  return {
    valid: true,
    pesan: "Voucher berhasil digunakan! Potongan Rp1.500."
  };
}


// ==================================================
// DETAIL PRODUK
// ==================================================

function detail(p) {
  P = p;
  O = p[3] || {};

  const t = new Date();

  nomor =
    "KS-" +
    t.getFullYear().toString().slice(2) +
    dua(t.getMonth() + 1) +
    dua(t.getDate()) +
    "-" +
    Math.floor(100000 + Math.random() * 900000);

  $("judul").textContent = p[0];
  $("info").textContent = O.info || "";

  $("pilih").innerHTML =
    (O.platform
      ? select("platform", "Platform", Object.keys(O.platform))
      : "") +
    select("paket", "Paket", []) +
    select("durasi", "Durasi", []) +
    (O.opsi
      ? select("opsi", "Pilihan", O.opsi)
      : "");

  isiPaket();

  if (O.platform) {
    $("platform").onchange = () => {
      isiPaket();
      update();
    };
  }

  $("paket").onchange = () => {
    isiDurasi();
    update();
  };

  $("durasi").onchange = update;

  ["qty", "nama", "wa", "email", "catatan"].forEach(id => {
    $(id).value = id === "qty" ? 1 : "";
  });

  $("voucher").value = "";
  $("hasilVoucher").textContent = "";
  $("hasilVoucher").className = "";

  $("bayar").value = "";

  $("lEmail").hidden = !O.email;
  $("lCatatan").hidden = !!O.email;

  bayar();
  update();

  $("detail").showModal();
}


// ==================================================
// HITUNG HARGA
// ==================================================

function hitung() {
  const q = Number($("qty").value);

  const data = groups();
  const paket = data[$("paket").value] || {};

  const h = paket[$("durasi").value];

  const o = O.opsi
    ? $("opsi").value
    : "";

  const biayaSatuan =
    (O.biaya && O.biaya[o]) || 0;

  const biayaTambahan = biayaSatuan * q;

  const subtotal = (h || 0) * q + biayaTambahan;

  const hasilVoucher = validasiVoucher();

  // Diskon hanya satu kali per transaksi.
  const diskon = hasilVoucher.valid
    ? DISKON_VOUCHER
    : 0;

  const total = Math.max(0, subtotal - diskon);

  return {
    q,
    h,
    o,
    biayaSatuan,
    biayaTambahan,
    subtotal,
    diskon,
    total,
    hasilVoucher,
    ok:
      Number.isInteger(q) &&
      q > 0 &&
      Number.isFinite(h) &&
      h > 0
  };
}


// ==================================================
// VALIDASI FORM PEMESANAN
// ==================================================

function update() {
  if (!P) return;

  const x = hitung();

  $("hitung").textContent = x.ok
    ? `Harga satuan: ${rp(x.h)}` +
      (x.biayaTambahan
        ? `\nBiaya tambahan: ${rp(x.biayaTambahan)}`
        : "") +
      `\nSubtotal: ${rp(x.subtotal)}` +
      (x.diskon
        ? `\nDiskon voucher: -${rp(x.diskon)}`
        : "") +
      `\nTotal pembayaran: ${rp(x.total)}`
    : "Jumlah harus angka bulat minimal 1.";

  $("hasilVoucher").textContent = x.hasilVoucher.pesan;

  $("hasilVoucher").className =
    x.hasilVoucher.valid
      ? "voucher-berhasil"
      : x.hasilVoucher.pesan
        ? "voucher-gagal"
        : "";

  const k = [];

  if (!buka()) {
    k.push("Kedai sedang tutup, buka lagi pukul 09.00 WIB.");
  }

  if (!ADMIN_WA) {
    k.push("Nomor admin belum diatur.");
  }

  if (!x.ok) {
    k.push("Isi jumlah dengan benar.");
  }

  if (!$("nama").value.trim()) {
    k.push("Isi nama.");
  }

  const wa = $("wa").value.replace(/[\s-]/g, "");

  if (!/^(\+?62|0)8\d{7,12}$/.test(wa)) {
    k.push("Isi nomor WhatsApp yang benar.");
  }

  if (
    O.email &&
    !(
      $("email").value.trim() &&
      $("email").checkValidity()
    )
  ) {
    k.push("Isi email yang benar.");
  }

  if (!$("bayar").value) {
    k.push("Pilih pembayaran.");
  }

  $("kurang").textContent = k.join("\n");

  $("kirim").disabled = k.length > 0;
}


// ==================================================
// PEMBAYARAN
// ==================================================

function bayar() {
  const m = $("bayar").value;

  if (!m) {
    $("instruksi").innerHTML = "";
    return;
  }

  if (m === "QRIS") {
    $("instruksi").innerHTML = `
      <p>Scan QRIS ini, lalu bayar sesuai total.</p>
      <img src="images/QRIS.jpg" alt="QRIS">
    `;

    return;
  }

  $("instruksi").innerHTML = `
    <p>
      Transfer sesuai total ke ${m}:
      <b>${NOMOR[m]}</b>
    </p>
  `;
}


// ==================================================
// FORMAT PESAN WHATSAPP
// ==================================================

function pesan() {
  const x = hitung();

  const tgl = tanggalWIB();
  const jam = jamTanggalWIB();

  const paket = [
    O.platform && $("platform").value,
    $("paket").value,
    $("durasi").value
  ]
    .filter(Boolean)
    .join(" - ") +
    (x.o ? ` (${x.o})` : "");

  const c = $("catatan").value.trim();
  const kode = $("voucher").value.trim();

  return `*PESANAN KEDAI SALMAAA*
--------------------------------

Nomor Pesanan: ${nomor}
Tanggal: ${tgl}, ${jam} WIB

*DATA PELANGGAN*
Nama: ${$("nama").value.trim()}
WhatsApp: ${$("wa").value.trim()}${
    O.email
      ? `\nEmail: ${$("email").value.trim()}`
      : ""
  }${
    !O.email && c
      ? `\nCatatan: ${c}`
      : ""
  }

*DETAIL PESANAN*
Produk: ${P[0]}
Paket: ${paket}

Jumlah: ${x.q}
Harga satuan: ${rp(x.h)}${
    x.biayaSatuan
      ? `\nBiaya tambahan per unit: ${rp(x.biayaSatuan)}`
      : ""
  }${
    x.biayaTambahan
      ? `\nTotal biaya tambahan: ${rp(x.biayaTambahan)}`
      : ""
  }
Subtotal: ${rp(x.subtotal)}${
    x.diskon
      ? `\nVoucher: ${kode}\nDiskon: -${rp(x.diskon)}`
      : ""
  }
Total pembayaran: ${rp(x.total)}

Metode pembayaran: ${$("bayar").value}

--------------------------------
Setelah pembayaran, screenshot bukti pembayaran dan kirim ke WhatsApp admin, ya kak.

Tolong dicek dan diproses yaa kak. Terima kasih! 🍅`;
}


// ==================================================
// DAFTAR PROMO
// ==================================================

function tampilkanPromo() {
  const wadah = $("promoList");

  if (!wadah) return;

  const hari = hariPromo();

  wadah.innerHTML = PRODUK_PROMO.map(item => {
    const hargaDiskon = item.harga - DISKON_VOUCHER;

    return `
      <article class="promo-item">
        <h3>${item.produk}</h3>
        <p>${item.paket} · ${item.durasi}</p>
        ${
          hari
            ? `
              <p class="harga-normal">${rp(item.harga)}</p>
              <p class="harga-promo">${rp(hargaDiskon)}</p>
              <span>Hemat ${rp(DISKON_VOUCHER)}</span>
            `
            : `
              <p class="harga-normal">${rp(item.harga)}</p>
              <span>Voucher tersedia hari Senin & Kamis</span>
            `
        }
      </article>
    `;
  }).join("");
}


// ==================================================
// POPUP VOUCHER
// ==================================================

function tampilkanPopupVoucher() {
  const hari = hariPromo();
  const popup = $("promoPopup");

  if (!popup || !hari) {
    if (popup) popup.hidden = true;
    return;
  }

  $("namaVoucher").textContent = hari.nama;
  $("kodePromo").textContent = hari.kode;

  popup.hidden = false;
}

function klaimVoucher() {
  const hari = hariPromo();

  if (!hari) return;

  $("kodePromo").textContent = hari.kode;

  $("klaimHasil").textContent =
    "Kode voucher berhasil ditampilkan. Salin dan masukkan saat memesan.";

  $("klaimHasil").hidden = false;
}

async function salinVoucher() {
  const kode = $("kodePromo").textContent;

  try {
    await navigator.clipboard.writeText(kode);

    $("klaimHasil").textContent =
      "Kode voucher berhasil disalin! 💗";
  } catch (e) {
    $("klaimHasil").textContent =
      "Silakan salin kode voucher secara manual: " + kode;
  }

  $("klaimHasil").hidden = false;
}

function tutupPopupVoucher() {
  $("promoPopup").hidden = true;
}


// ==================================================
// STATUS KEDAI
// ==================================================

function status() {
  const o = buka();

  $("status").textContent = o
    ? "🟢 OPEN"
    : STATUS_MANUAL === "closed"
      ? "🔴 CLOSED, menunggu dibuka admin"
      : "🔴 CLOSED, buka lagi pukul 09.00 WIB";

  document.querySelectorAll(".produk button").forEach(b => {
    b.textContent = o
      ? "Lihat detail"
      : "Lihat detail (tutup)";
  });

  if ($("detail").open) {
    update();
  }
}


// ==================================================
// MENAMPILKAN PRODUK DAN MENJALANKAN WEBSITE
// ==================================================

if ($("grid")) {

  PRODUK.forEach(p => {
    const c = document.createElement("article");

    c.className = "produk";

    c.innerHTML = `
      <img src="${p[1]}" alt="Logo ${p[0]}">
      <h3>${p[0]}</h3>
      <button class="btn" type="button">Lihat detail</button>
    `;

    c.querySelector("img").onerror = function () {
      this.style.display = "none";
    };

    c.querySelector("button").onclick = () => detail(p);

    $("grid").append(c);
  });


  // ===== TOMBOL MASUK KEDAI =====

  $("buka").onclick = () => {
    $("welcome").hidden = true;
    $("toko").hidden = false;

    window.scrollTo(0, 0);

    tampilkanPromo();

    // Popup hanya diperiksa ketika masuk toko.
    tampilkanPopupVoucher();
  };


  // ===== EVENT FORM =====

  $("detail").addEventListener("input", update);

  $("detail").addEventListener("change", e => {
    if (e.target.id === "bayar") {
      bayar();
    }

    update();
  });


  // ===== TUTUP DETAIL =====

  document.querySelector(".tutup").onclick = () => {
    $("detail").close();
  };


  // ===== KIRIM PESANAN =====

  $("kirim").onclick = () => {
    update();

    if (!$("kirim").disabled) {
      const url =
        `https://wa.me/${ADMIN_WA}?text=` +
        encodeURIComponent(pesan());

      window.open(url, "_blank");
    }
  };


  // ===== KONTAK ADMIN =====

  $("kontakWa").disabled = !ADMIN_WA;

  if (!ADMIN_WA) {
    $("kontakWa").textContent = "Nomor admin belum diatur";
  }

  $("kontakWa").onclick = () => {
    if (ADMIN_WA) {
      window.open(
        "https://wa.me/" + ADMIN_WA,
        "_blank"
      );
    }
  };


  // ===== TOMBOL VOUCHER =====

  $("klaimVoucher").onclick = klaimVoucher;
  $("salinVoucher").onclick = salinVoucher;
  $("tutupPromo").onclick = tutupPopupVoucher;


  // ===== JALANKAN WEBSITE =====

  tampilkanPromo();
  status();

  // Status diperbarui setiap menit.
  // Popup tidak dipanggil lagi di interval ini.
  setInterval(() => {
    status();
  }, 60000);

}
