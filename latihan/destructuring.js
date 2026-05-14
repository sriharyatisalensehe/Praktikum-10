// ============================================================
// Praktikum 5 – Object Destructuring
// ============================================================
// const user = { nama: "Aubrey Karin", umur: 17 };
// const { nama, umur } = user;
// console.log(nama, umur);

// ============================================================
// Praktikum 6 – Array Destructuring
// ============================================================
// const angka = [1, 2, 3];
// const [a, b] = angka;
// console.log(a, b);

// ============================================================
// Praktikum 7 – Spread Operator pada Array
// ============================================================
const data = [1, 2, 3];
const dataBaru = [...data, 4];
console.log(data);
console.log(dataBaru);

/*
Hasil:
- Array data tetap berisi [1, 2, 3]
- Array dataBaru berisi [1, 2, 3, 4]
Hal ini menunjukkan bahwa spread operator membuat salinan data baru
tanpa mengubah data asli.
*/
