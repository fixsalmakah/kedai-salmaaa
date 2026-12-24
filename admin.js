
/* =========================================
   KEDAI SALMAAA
   ADMIN.JS
========================================= */


/* =========================================
   1. PENGATURAN DAN PENYIMPANAN
========================================= */

const baca = (key, fallback) => {
  try {
    const hasil = JSON.parse(localStorage.getItem(key));
    return hasil ?? fallback;
  } catch (e) {
    return fallback;
  }
};

let data = baca("ks_order", []);
let tukar = baca("ks_tukar", {});

if (!Array.isArray(data)) data = [];

if (!tukar || typeof tukar !== "object" || Array.isArray(tukar)) {
  tukar = {};
}


/* =========================================
   2. FUNGSI BANTU
========================================= */

const $ = id => document.getElementById(id);

const rp = angka =>
  "Rp" + Number(angka || 0).toLocaleString("id-ID");

const el = (tag, isi) => {
  const e = document.createElement(tag);

  if (isi !== undefined && isi !== null) {
    e.textContent = isi;
  }

  return e;
};


/* =========================================
   3. SIMPAN DATA
========================================= */

const simpan = () => {
  try {
    localStorage.setItem("ks_order", JSON.stringify(data));
    localStorage.setItem("ks_tukar", JSON.stringify(tukar));

    render();

  } catch (e) {
    alert("Penyimpanan gagal. Periksa ruang penyimpanan browser.");
  }
};


/* =========================================
   4. PILIHAN STATUS
========================================= */

const pilih = (daftar, nilai, callback) => {
  const select = el("select");

  daftar.forEach(item => {
    select.append(new Option(item, item));
  });

  select.value = nilai;

  select.onchange = () => callback(select.value);

  return select;
};


/* =========================================
   5. PENGATURAN STATUS TOKO
========================================= */

$("mode").value = localStorage.getItem("ks_status") || "auto";

$("mode").onchange = () => {
  localStorage.setItem("ks_status", $("mode").value);
};


/* =========================================
   6. NORMALISASI WHATSAPP
========================================= */

function normalisasiWA(nomor) {
  let wa = String(nomor || "").replace(/\D/g, "");

  if (wa.startsWith("0")) {
    wa = "62" + wa.slice(1);
  } else if (!wa.startsWith("62")) {
    wa = "62" + wa;
  }

  if (!/^628\d{7,12}$/.test(wa)) {
    return "";
  }

  return wa;
}


/* =========================================
   7. BACA TOTAL PEMBAYARAN
========================================= */

function bacaTotal(teks) {
  const cocok = teks.match(
    /Total pembayaran:\s*Rp\s*([\d.,]+)/i
  );

  if (!cocok) return null;

  const angka = cocok[1].replace(/[.,]/g, "");

  const total = Number(angka);

  return Number.isSafeInteger(total) && total > 0
    ? total
    : null;
}


/* =========================================
   8. TAMBAH PESANAN
========================================= */

$("tambah").onclick = () => {

  const teks = $("teks").value.trim();

  const ambil = regex =>
    (teks.match(regex) || [])[1]?.trim();

  const id = ambil(/Nomor Pesanan:\s*(KS-\S+)/i);

  const nomorWA = ambil(/WhatsApp:\s*(.+)/i);

  const wa = normalisasiWA(nomorWA);

  const total = bacaTotal(teks);


  if (!id || !wa || total === null) {
    return alert(
      "Format pesan tidak dikenali. Periksa nomor pesanan, WhatsApp, dan total pembayaran."
    );
  }


  if (data.some(o => o.id === id)) {
    return alert("Pesanan ini sudah pernah dicatat.");
  }


  data.unshift({
    id,
    wa,
    total,
    teks,

    status: "Pending",
    bayar: "Belum dicek",
    catatan: ""
  });


  $("teks").value = "";

  simpan();

  alert("Pesanan berhasil ditambahkan!");
};


/* =========================================
   9. HITUNG TRANSAKSI DAN PENJUALAN
========================================= */

function render() {

  const lunas = data.filter(o =>
    o.bayar === "Terkonfirmasi" &&
    o.status !== "Dibatalkan"
  );

  const pending = data.filter(o =>
    o.status === "Pending"
  );

  const penjualan = lunas.reduce(
    (jumlah, pesanan) => jumlah + pesanan.total,
    0
  );


  $("ringkas").textContent =
    `Produk aktif: ${PRODUK.length}
Pesanan: ${data.length}
Pending: ${pending.length}
Transaksi terkonfirmasi: ${lunas.length}
Penjualan: ${rp(penjualan)}`;


  /* =====================================
     10. DAFTAR PESANAN
  ====================================== */

  $("list").replaceChildren(

    ...data.map(o => {

      const artikel = el("article");
      const detail = el("details");
      const catatan = el("input");


      detail.append(
        el("summary", `${o.id} · ${rp(o.total)}`),
        el("pre", o.teks)
      );


      catatan.type = "text";
      catatan.value = o.catatan || "";
      catatan.placeholder = "Catatan pemeriksaan";


      catatan.onchange = () => {
        o.catatan = catatan.value;
        simpan();
      };


      /* STATUS PESANAN */

      const status = pilih(
        ["Pending", "Diproses", "Selesai", "Dibatalkan"],
        o.status,
        nilai => {
          o.status = nilai;
          simpan();
        }
      );


      /* STATUS PEMBAYARAN */

      const pembayaran = pilih(
        ["Belum dicek", "Terkonfirmasi", "Ditolak"],
        o.bayar,
        nilai => {
          o.bayar = nilai;
          simpan();
        }
      );


      artikel.append(
        detail,

        el("label", "Status pesanan"),
        status,

        el("label", "Pembayaran (cek manual)"),
        pembayaran,

        el("label", "Catatan"),
        catatan
      );


      return artikel;

    })

  );


  /* =====================================
     11. KARTU LOYALITAS
  ====================================== */

  const stampPelanggan = {};


  lunas
    .filter(o => o.total >= 15000)
    .forEach(o => {

      stampPelanggan[o.wa] =
        (stampPelanggan[o.wa] || 0) + 1;

    });


  $("stamp").replaceChildren(

    ...Object.entries(stampPelanggan).map(([wa, jumlah]) => {

      const sudahDitukar = Number(tukar[wa]) || 0;

      const sisa = Math.max(
        0,
        jumlah - sudahDitukar * 10
      );


      const baris = el(
        "p",
        `${wa}: ${sisa} stamp`
      );


      if (sisa >= 10) {

        const tombol = el("button", "Tukar hadiah");

        tombol.type = "button";
        tombol.className = "btn";


        tombol.onclick = () => {

          if (!confirm(
            `Tukarkan 10 stamp milik ${wa}?`
          )) {
            return;
          }

          tukar[wa] = sudahDitukar + 1;

          simpan();

        };


        baris.append(tombol);

      }


      return baris;

    })

  );

}


/* =========================================
   12. TAMPILKAN DATA SAAT HALAMAN DIBUKA
========================================= */

render();
