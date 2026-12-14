
// DATA BARANG
let barang = [
    { nama: "Kursi Minimalis", kategori: "Kursi", harga: 250000, stok: 15 },
    { nama: "Meja Makan", kategori: "Meja", harga: 750000, stok: 8 },
    { nama: "Lemari Pakaian", kategori: "Lemari", harga: 1250000, stok: 3 },
    { nama: "Rak Sepatu", kategori: "Rak", harga: 175000, stok: 12 },
    { nama: "Tempat Tidur", kategori: "Tempat Tidur", harga: 1500000, stok: 2 }
];

// MENAMPILKAN BARANG
function tampilkanBarang() {
    const tabel = document.getElementById("daftarBarang");
    const pencarian = document.getElementById("pencarian");

    if (!tabel) return;

    tabel.innerHTML = "";

    const kataKunci = pencarian
        ? pencarian.value.toLowerCase()
        : "";

    barang.forEach((item, index) => {
        if (!item.nama.toLowerCase().includes(kataKunci)) return;

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.kategori}</td>
                <td>Rp ${item.harga.toLocaleString("id-ID")}</td>
                <td>${item.stok}</td>
                <td>${item.stok <= 5 ? "Menipis" : "Aman"}</td>
                <td>
                    <button onclick="hapusBarang(${index})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalBarang").innerText = barang.length;

    document.getElementById("totalStok").innerText =
        barang.reduce((total, item) => total + item.stok, 0);

    document.getElementById("stokMenipis").innerText =
        barang.filter(item => item.stok <= 5).length;
}

// TAMBAH BARANG
function tambahBarang() {
    const data = prompt(
        "Masukkan data barang dengan format:\nNama,Kategori,Harga,Stok\n\nContoh:\nSofa Minimalis,Sofa,2000000,10"
    );

    if (data === null) return;

    const bagian = data.split(",");

    if (bagian.length !== 4) {
        alert("Format salah! Masukkan 4 data dipisahkan koma.");
        return;
    }

    const nama = bagian[0].trim();
    const kategori = bagian[1].trim();
    const harga = Number(bagian[2].trim());
    const stok = Number(bagian[3].trim());

    if (!nama || !kategori) {
        alert("Nama dan kategori harus diisi!");
        return;
    }

    if (!Number.isFinite(harga) || harga <= 0) {
        alert("Harga harus lebih dari 0!");
        return;
    }

    if (!Number.isInteger(stok) || stok < 0) {
        alert("Stok harus berupa angka 0 atau lebih!");
        return;
    }

    barang.push({
        nama: nama,
        kategori: kategori,
        harga: harga,
        stok: stok
    });

    tampilkanBarang();
    alert("Barang berhasil ditambahkan!");
}

// HAPUS BARANG
function hapusBarang(index) {
    if (confirm("Yakin ingin menghapus barang ini?")) {
        barang.splice(index, 1);
        tampilkanBarang();
    }
}

// TAMPILKAN DATA AWAL
tampilkanBarang();
