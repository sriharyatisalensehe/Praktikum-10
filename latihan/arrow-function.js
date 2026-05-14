// ============================================================
// Praktikum 4 – Perbandingan Function Biasa dan Arrow Function
// ============================================================

// Function biasa
function tambah(a, b) {
  // function biasa
  return a + b;
}
console.log(tambah(1, 2));

// Arrow function
const tambahArrow = (a, b) => a + b; // arrow function
console.log(tambahArrow(2, 3));

/*
Perbedaan yang diperhatikan:
- Arrow function memiliki sintaks yang lebih ringkas.
- Arrow function tidak memiliki this sendiri.
- Arrow function sangat cocok digunakan sebagai callback.
*/
