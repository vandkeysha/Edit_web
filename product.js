// ===== 1. DATA PRODUK =====
// kategori, warna, dan ukuran berupa array supaya satu produk bisa punya banyak nilai
const products = [
  { id: 1, nama: "Linen Everyday Shirt", harga: 329000, rating: 4.9, ulasan: 128,
    kategori: ["wanita", "pria"], warna: ["krem", "putih", "hijau"], ukuran: ["S", "M", "L", "XL"], gambar: "assets/Linen shirt image.png" },
  { id: 2, nama: "Everyday Canvas Tote", harga: 249000, rating: 4.8, ulasan: 86,
    kategori: ["tas"], warna: ["krem", "coklat", "hitam"], ukuran: [], gambar: "assets/Ceramic mug image.png" },
  { id: 3, nama: "Essential Leather Sneakers", harga: 599000, rating: 4.9, ulasan: 94,
    kategori: ["wanita", "pria"], warna: ["putih", "krem", "coklat"], ukuran: ["M", "L", "XL"], gambar: "assets/Canvas bag image.png" },
  { id: 4, nama: "Slow Morning Mug", harga: 129000, rating: 4.8, ulasan: 52,
    kategori: ["home"], warna: ["krem", "putih", "hijau"], ukuran: [], gambar: "assets/Sneaker image.png" }
];

// ===== 2. STATE: menyimpan pilihan filter saat ini =====
const filter = {
  kategori: ["semua"],
  hargaMax: 750000,
  warna: [],
  ukuran: [],
  rating4: false,
  kataKunci: "",
  urutan: "rekomendasi"
};
const favorit = [];

// ===== 3. ELEMEN HTML =====
const grid        = document.getElementById("productGrid");
const emptyMsg    = document.getElementById("emptyMsg");
const countTop    = document.getElementById("countTop");
const countBottom = document.getElementById("countBottom");
const wishCount   = document.getElementById("wishCount");
const priceRange  = document.getElementById("priceRange");
const priceLabel  = document.getElementById("priceLabel");
const sortSelect  = document.getElementById("sortSelect");
const ratingCheck = document.getElementById("ratingCheck");
const searchInput = document.getElementById("searchInput");
const katBoxes    = document.querySelectorAll('input[name="kategori"]');

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 4. FUNGSI UTAMA: saring -> urutkan -> tampilkan =====
function perbarui() {
  // a) SARING (filter): produk dipertahankan hanya jika lolos semua syarat
  let hasil = products.filter(function (p) {
    const cocokKategori = filter.kategori.includes("semua") ||
      p.kategori.some(function (k) { return filter.kategori.includes(k); });
    const cocokHarga  = p.harga <= filter.hargaMax;
    const cocokWarna  = filter.warna.length === 0 ||
      p.warna.some(function (w) { return filter.warna.includes(w); });
    const cocokUkuran = filter.ukuran.length === 0 ||
      p.ukuran.some(function (u) { return filter.ukuran.includes(u); });
    const cocokRating = !filter.rating4 || p.rating >= 4;
    const cocokCari   = p.nama.toLowerCase().includes(filter.kataKunci);
    return cocokKategori && cocokHarga && cocokWarna && cocokUkuran && cocokRating && cocokCari;
  });

  // b) URUTKAN (sort)
  if (filter.urutan === "murah")  hasil.sort(function (a, b) { return a.harga - b.harga; });
  if (filter.urutan === "mahal")  hasil.sort(function (a, b) { return b.harga - a.harga; });
  if (filter.urutan === "rating") hasil.sort(function (a, b) { return b.rating - a.rating; });

  tampilkan(hasil);
}

// ===== 5. TAMPILKAN KARTU PRODUK =====
function tampilkan(daftar) {
  grid.innerHTML = "";
  daftar.forEach(function (p) {
    const suka = favorit.includes(p.id);
    const kartu = document.createElement("article");
    kartu.className = "card";
    kartu.innerHTML = `
      <div class="photo">
        <img src="${p.gambar}" alt="${p.nama}" onerror="this.style.display='none'">
        <button class="heart ${suka ? "on" : ""}" data-id="${p.id}" aria-label="Simpan ke favorit">${suka ? "♥" : "♡"}</button>
      </div>
      <div class="rating">★ ${p.rating} (${p.ulasan})</div>
      <h3>${p.nama}</h3>
      <div class="row">
        <span>${formatRupiah(p.harga)}</span>
        <span class="colors">+ ${p.warna.length} warna</span>
      </div>
    `;
    grid.appendChild(kartu);
  });

  emptyMsg.hidden = daftar.length > 0;
  countTop.textContent = daftar.length + " produk";
  countBottom.textContent = "Menampilkan " + daftar.length + " dari " + products.length + " produk";
}

// ===== 6. EVENT: KATEGORI (checkbox) =====
katBoxes.forEach(function (box) {
  box.addEventListener("change", function () {
    if (box.value === "semua" && box.checked) {
      // pilih "Semua" -> matikan yang lain
      katBoxes.forEach(function (b) { if (b !== box) b.checked = false; });
    } else if (box.value !== "semua") {
      // pilih kategori tertentu -> matikan "Semua"
      katBoxes[0].checked = false;
    }
    // kalau tidak ada yang dicentang, kembali ke "Semua"
    const terpilih = Array.from(katBoxes).filter(function (b) { return b.checked; });
    if (terpilih.length === 0) katBoxes[0].checked = true;

    filter.kategori = Array.from(katBoxes)
      .filter(function (b) { return b.checked; })
      .map(function (b) { return b.value; });
    perbarui();
  });
});

// ===== 7. EVENT: HARGA, RATING, URUTAN, PENCARIAN =====
priceRange.addEventListener("input", function () {
  filter.hargaMax = Number(priceRange.value);
  priceLabel.textContent = "Rp100.000 — " + formatRupiah(filter.hargaMax);
  perbarui();
});
ratingCheck.addEventListener("change", function () {
  filter.rating4 = ratingCheck.checked;
  perbarui();
});
sortSelect.addEventListener("change", function () {
  filter.urutan = sortSelect.value;
  perbarui();
});
searchInput.addEventListener("input", function () {
  filter.kataKunci = searchInput.value.toLowerCase().trim();
  perbarui();
});

// ===== 8. EVENT: WARNA & UKURAN (tombol toggle) =====
// Fungsi bantu: klik pertama = pilih, klik kedua = batal
function pasangToggle(selector, atribut, daftarFilter) {
  document.querySelectorAll(selector).forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      const nilai = tombol.dataset[atribut];
      const posisi = filter[daftarFilter].indexOf(nilai);
      if (posisi === -1) filter[daftarFilter].push(nilai);
      else filter[daftarFilter].splice(posisi, 1);
      tombol.classList.toggle("aktif");
      perbarui();
    });
  });
}
pasangToggle(".swatch", "warna", "warna");
pasangToggle(".size", "ukuran", "ukuran");

// ===== 9. EVENT: FAVORIT =====
grid.addEventListener("click", function (e) {
  if (!e.target.classList.contains("heart")) return;
  const id = Number(e.target.dataset.id);
  const posisi = favorit.indexOf(id);
  if (posisi === -1) favorit.push(id);
  else favorit.splice(posisi, 1);
  wishCount.textContent = favorit.length;
  perbarui();
});

// ===== 10. TOMBOL RESET =====
document.getElementById("resetBtn").addEventListener("click", function () {
  filter.kategori = ["semua"];
  filter.hargaMax = 750000;
  filter.warna = [];
  filter.ukuran = [];
  filter.rating4 = false;
  filter.kataKunci = "";
  filter.urutan = "rekomendasi";

  katBoxes.forEach(function (b) { b.checked = (b.value === "semua"); });
  priceRange.value = 750000;
  priceLabel.textContent = "Rp100.000 — Rp750.000";
  ratingCheck.checked = false;
  sortSelect.value = "rekomendasi";
  searchInput.value = "";
  document.querySelectorAll(".swatch, .size").forEach(function (t) { t.classList.remove("aktif"); });
  perbarui();
});

// ===== 11. JALANKAN SAAT HALAMAN DIBUKA =====
perbarui();