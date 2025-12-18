/* =============================
   SIMPAN DATA DARI FORM USER
   ============================= */
function simpanData() {
    let nama = document.getElementById("nama").value;
    let kelas = document.getElementById("kelas").value;
    let buku = document.getElementById("buku").value;

    if (nama === "" || kelas === "" || buku === "") {
        alert("Data tidak boleh kosong");
        return;
    }

    let data = JSON.parse(localStorage.getItem("perpustakaan")) || [];
    data.push({ nama, kelas, buku });
    localStorage.setItem("perpustakaan", JSON.stringify(data));

    alert("Data anda berhasil tersimpan");
    window.location.href = "admin.html";
}

/* =============================
   TAMPILKAN DATA DI ADMIN
   ============================= */
function tampilkanData() {
    let data = JSON.parse(localStorage.getItem("perpustakaan")) || [];
    let tbody = document.getElementById("dataBody");

    tbody.innerHTML = ""; // bersihkan tabel dulu

    data.forEach((item, index) => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kelas}</td>
            <td>${item.buku}</td>
        `;

        tbody.appendChild(row);
    });
}

/* =============================
   RESET DATA
   ============================= */
function resetData() {
    if (confirm("Yakin ingin menghapus semua data?")) {
        localStorage.removeItem("perpustakaan");
        location.reload();
    }
}

/* =============================
   EXPORT WORD
   ============================= */
function exportWord() {
    let data = JSON.parse(localStorage.getItem("perpustakaan")) || [];
    let content = "DATA PEMINJAMAN BUKU PERPUSTAKAAN SMAN 11 LUWU\n\n";

    data.forEach((d, i) => {
        content += `${i + 1}. ${d.nama} | ${d.kelas} | ${d.buku}\n`;
    });

    let blob = new Blob([content], { type: "application/msword" });
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = "Data_Perpustakaan.doc";
    a.click();
}

/* =============================
   AUTO LOAD SAAT ADMIN DIBUKA
   ============================= */
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("dataBody")) {
        tampilkanData();
    }
});
