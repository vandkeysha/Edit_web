// ===== 1. DATA PRODUK =====
// Array berisi object. Tambah produk baru cukup dengan menambah satu object.
const products = [
  { id: 1, nama: "Linen Everyday Shirt",   harga: 329000, hargaCoret: 429000, rating: 4.9, ulasan: 128, label: "BEST SELLER", gambar: "assets/Canvas bag image.png" },
  { id: 2, nama: "Everyday Canvas Tote",   harga: 249000, hargaCoret: null,   rating: 4.8, ulasan: 86,  label: "TERBARU",     gambar: "assets/Ceramic mug image.png" },
  { id: 3, nama: "Essential Leather Sneakers", harga: 599000, hargaCoret: null, rating: 4.9, ulasan: 94, label: "",           gambar: "assets/Linen shirt image.png" },
  { id: 4, nama: "Slow Morning Mug",       harga: 129000, hargaCoret: null,   rating: 4.8, ulasan: 52,  label: "",            gambar: "assets/Sneaker image.png" }
];

// ===== 2. VARIABEL PENYIMPAN KEADAAN (state) =====
let jumlahKeranjang = 0;
const favorit = [];   // berisi id produk yang di-love

// ===== 3. AMBIL ELEMEN HTML =====
const productGrid = document.getElementById("productGrid");
const emptyMsg    = document.getElementById("emptyMsg");
const cartCount   = document.getElementById("cartCount");
const wishCount   = document.getElementById("wishCount");
const searchInput = document.getElementById("searchInput");
const newsForm    = document.getElementById("newsForm");
const emailInput  = document.getElementById("emailInput");
const formMsg     = document.getElementById("formMsg");

// ===== 4. FUNGSI FORMAT RUPIAH =====
// 329000 -> "Rp329.000"
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 5. MENAMPILKAN PRODUK =====
function tampilkanProduk(daftar) {
  productGrid.innerHTML = "";               // kosongkan dulu

  daftar.forEach(function (p) {             // ulangi untuk setiap produk
    const kartu = document.createElement("article");
    kartu.className = "card";
    kartu.innerHTML = `
      <div class="photo">
        <img src="${p.gambar}" alt="${p.nama}" onerror="this.style.display='none'">
        ${p.label ? `<span class="tag">${p.label}</span>` : ""}
        <button class="heart ${favorit.includes(p.id) ? "on" : ""}" data-id="${p.id}" aria-label="Simpan ke favorit">
          ${favorit.includes(p.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="rating">★ ${p.rating} (${p.ulasan})</div>
      <h3>${p.nama}</h3>
      <div class="row">
        <span>${formatRupiah(p.harga)}
          ${p.hargaCoret ? `<span class="old">${formatRupiah(p.hargaCoret)}</span>` : ""}
        </span>
        <span class="colors">+ 3 warna</span>
      </div>
      <button class="add" data-id="${p.id}">Tambah ke keranjang</button>
    `;
    productGrid.appendChild(kartu);
  });

  // tampilkan pesan jika tidak ada hasil
  emptyMsg.hidden = daftar.length > 0;
}

// ===== 6. KLIK FAVORIT & KERANJANG =====
// Satu "event listener" di grid untuk semua tombol (event delegation)
productGrid.addEventListener("click", function (e) {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("add")) {
    jumlahKeranjang++;
    cartCount.textContent = jumlahKeranjang;
    e.target.textContent = "Ditambahkan ✓";
    setTimeout(function () { e.target.textContent = "Tambah ke keranjang"; }, 1200);
  }

  if (e.target.classList.contains("heart")) {
    const posisi = favorit.indexOf(id);
    if (posisi === -1) favorit.push(id);    // belum ada -> tambah
    else favorit.splice(posisi, 1);         // sudah ada -> hapus
    wishCount.textContent = favorit.length;
    cariProduk();                           // gambar ulang agar ikon berubah
  }
});

// ===== 7. PENCARIAN =====
function cariProduk() {
  const kata = searchInput.value.toLowerCase().trim();
  const hasil = products.filter(function (p) {
    return p.nama.toLowerCase().includes(kata);
  });
  tampilkanProduk(hasil);
}
searchInput.addEventListener("input", cariProduk);

// ===== 8. FORM NEWSLETTER =====
newsForm.addEventListener("submit", function (e) {
  e.preventDefault();                       // cegah halaman reload
  const email = emailInput.value.trim();
  const valid = email.includes("@") && email.includes(".");

  if (!valid) {
    formMsg.textContent = "Alamat email belum benar. Contoh: nama@email.com";
    formMsg.className = "muted error";
    return;
  }
  formMsg.textContent = "Terima kasih! Kode diskon 10% dikirim ke " + email;
  formMsg.className = "muted ok";
  newsForm.reset();
});

// ===== 9. JALANKAN SAAT HALAMAN DIBUKA =====
tampilkanProduk(products);