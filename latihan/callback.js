// ============================================================
// Praktikum 14 – Callback Dasar
// ============================================================
function prosesData(data, callback) {
  console.log("Data diterima:", data);
  callback(data);
}

function tampilkanData(data) {
  console.log("Menampilkan data:", data);
}

prosesData("Belajar Callback", tampilkanData);

/*
Penjelasan:
- tampilkanData tidak dipanggil langsung
- Fungsi dikirim sebagai parameter
- Fungsi dipanggil di dalam fungsi lain
*/

// ============================================================
// Praktikum 15 – Callback dengan Arrow Function
// ============================================================
prosesData("Callback Arrow", (data) => {
  console.log("Arrow callback:", data);
});

prosesData("Belajar Callback", tampilkanData);
