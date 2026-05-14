// ============================================================
// Praktikum jQuery – Seleksi, Manipulasi, dan Event
// ============================================================

// --- Langkah 4: Seleksi elemen dengan jQuery ---
// $("#judul").css("color", "blue");

// --- Langkah 5: Mengubah teks HTML ---
// $("#judul").text("jQuery Berhasil Jalan");

// --- Langkah 6: Event Klik ---
// $("#btn").click(function () {
//   alert("Tombol diklik!");
// });

// --- Langkah 7: Klik → Ubah Teks & Warna ---
$("#btn").click(function () {
  $("#judul").text("Judul Berubah karena Klik");
  $("#judul").css("color", "red");
});
