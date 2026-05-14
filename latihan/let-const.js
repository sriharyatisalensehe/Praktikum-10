// ============================================================
// Praktikum 1 – Penggunaan let
// ============================================================
// let counter = 1;
// counter = 2; // diperbolehkan
// console.log(counter);

// ============================================================
// Praktikum 2 – Penggunaan const
// ============================================================
// const MAX = 10;
// MAX = 20; // error

// ============================================================
// Praktikum 3 – Contoh block scope
// ============================================================
if (true) {
  let angka = 5;
  console.log(angka); // bisa diakses
}
// console.log(angka); // error – tidak bisa diakses di luar blok
