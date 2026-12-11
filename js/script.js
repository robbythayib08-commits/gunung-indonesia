// Data ulasan awal sebagai contoh saat pertama kali dibuka
const ulasanDefault = [
  {
    nama: "Rizky Pratama",
    gunung: "Gunung Lawu",
    rating: 5,
    komentar: "Jalur Candi Cetho pemandangannya luar biasa, sabana dan kabut paginya bikin betah!",
    tanggal: "12 Okt 2026"
  },
  {
    nama: "Siti Nurhaliza",
    gunung: "Gunung Prau",
    rating: 5,
    komentar: "Cocok untuk pendaki pemula. Sunrise dari puncak Prau dengan latar Sindoro-Sumbing juara!",
    tanggal: "03 Nov 2026"
  },
  {
    nama: "Dimas Saputra",
    gunung: "Gunung Bromo",
    rating: 4,
    komentar: "Via Cemoro Lawang aksesnya mudah, lautan pasirnya luas dan wajib bawa jaket tebal.",
    tanggal: "21 Nov 2026"
  }
];

function ambilUlasan() {
  const tersimpan = localStorage.getItem("gunung_indonesia_ulasan");
  if (!tersimpan) {
    localStorage.setItem("gunung_indonesia_ulasan", JSON.stringify(ulasanDefault));
    return ulasanDefault;
  }
  try {
    return JSON.parse(tersimpan);
  } catch (e) {
    return ulasanDefault;
  }
}

function buatBintang(jumlah) {
  const penuh = "★".repeat(jumlah);
  const kosong = "☆".repeat(5 - jumlah);
  return penuh + kosong;
}

function renderUlasan(filterGunung = "") {
  const wadah = document.getElementById("daftar-ulasan");
  if (!wadah) return;

  const semuaUlasan = ambilUlasan();
  const daftar = filterGunung
    ? semuaUlasan.filter((item) => item.gunung === filterGunung)
    : semuaUlasan;

  wadah.innerHTML = "";

  if (daftar.length === 0) {
    wadah.innerHTML =
      '<p style="color:#718096; font-size:14px;">Belum ada ulasan untuk gunung ini. Jadilah yang pertama menulis ulasan!</p>';
    return;
  }

  daftar.forEach((item) => {
    const kartu = document.createElement("div");
    kartu.className = "kartu-ulasan";

    const header = document.createElement("div");
    header.className = "ulasan-header";

    const namaEl = document.createElement("span");
    namaEl.className = "ulasan-nama";
    namaEl.textContent = item.nama;

    const bintangEl = document.createElement("span");
    bintangEl.className = "ulasan-bintang";
    bintangEl.textContent = buatBintang(Number(item.rating)) + " (" + item.tanggal + ")";

    header.appendChild(namaEl);
    header.appendChild(bintangEl);

    const gunungEl = document.createElement("span");
    gunungEl.className = "ulasan-gunung";
    gunungEl.textContent = item.gunung;

    const teksEl = document.createElement("p");
    teksEl.className = "ulasan-teks";
    teksEl.textContent = item.komentar;

    kartu.appendChild(header);
    kartu.appendChild(gunungEl);
    kartu.appendChild(teksEl);
    wadah.appendChild(kartu);
  });
}

function initUlasan() {
  const section = document.getElementById("ulasan-section");
  const form = document.getElementById("form-ulasan");
  if (!section || !form) return;

  const gunungTetap = section.getAttribute("data-gunung") || "";
  const selectGunung = document.getElementById("ulasan-gunung");
  if (selectGunung && gunungTetap) {
    selectGunung.value = gunungTetap;
  }

  renderUlasan(gunungTetap);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("ulasan-nama").value.trim();
    const gunung = selectGunung ? selectGunung.value : gunungTetap;
    const rating = document.getElementById("ulasan-rating").value;
    const komentar = document.getElementById("ulasan-komentar").value.trim();
    const notif = document.getElementById("ulasan-notif");

    if (!nama || !komentar) {
      if (notif) notif.textContent = "Mohon isi nama dan ulasan terlebih dahulu.";
      return;
    }

    const sekarang = new Date();
    const tanggal = sekarang.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const daftar = ambilUlasan();
    daftar.unshift({
      nama: nama,
      gunung: gunung,
      rating: Number(rating),
      komentar: komentar,
      tanggal: tanggal
    });

    localStorage.setItem("gunung_indonesia_ulasan", JSON.stringify(daftar));
    form.reset();
    if (selectGunung && gunungTetap) {
      selectGunung.value = gunungTetap;
    }

    renderUlasan(gunungTetap);
    if (notif) {
      notif.textContent = "Terima kasih! Ulasan kamu berhasil ditambahkan.";
      setTimeout(() => {
        notif.textContent = "";
      }, 4000);
    }
  });
}

function initFilterGunung() {
  const inputCari = document.getElementById("cari-gunung");
  const selectProv = document.getElementById("filter-provinsi");
  const daftar = document.querySelectorAll(".daftar-gunung .card");
  const infoCount = document.getElementById("hasil-count");

  if (!inputCari || !selectProv || daftar.length === 0) return;

  function terapkanFilter() {
    const kata = inputCari.value.toLowerCase().trim();
    const prov = selectProv.value;
    let tampil = 0;

    daftar.forEach((card) => {
      const teks = card.textContent.toLowerCase();
      const cardProv = card.getAttribute("data-provinsi") || "";
      const cocokKata = teks.includes(kata);
      const cocokProv = prov === "semua" || cardProv === prov;

      if (cocokKata && cocokProv) {
        card.style.display = "flex";
        tampil++;
      } else {
        card.style.display = "none";
      }
    });

    if (infoCount) {
      infoCount.textContent = "Menampilkan " + tampil + " dari " + daftar.length + " gunung";
    }
  }

  inputCari.addEventListener("input", terapkanFilter);
  selectProv.addEventListener("change", terapkanFilter);
}

document.addEventListener("DOMContentLoaded", function () {
  initUlasan();
  initFilterGunung();
});
