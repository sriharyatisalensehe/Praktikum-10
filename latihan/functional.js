// ============================================================
// Praktikum 10 – map()
// ============================================================
const numbers = [1, 2, 3, 4];

const hasilMap = numbers.map(function (n) {
  return n * 2;
});

console.log("Map:", hasilMap);
// Hasil: Map: [2, 4, 6, 8]

// ============================================================
// Praktikum 11 – filter()
// ============================================================
const hasilFilter = numbers.filter(function (n) {
  return n % 2 === 0;
});

console.log("Filter:", hasilFilter);
// Hasil: Filter: [2, 4]

// ============================================================
// Praktikum 12 – reduce()
// ============================================================
const hasilReduce = numbers.reduce(function (acc, n) {
  return acc + n;
}, 0);

console.log("Reduce:", hasilReduce);
// Hasil: Reduce: 10
/*
Penjelasan Singkat:
- acc adalah accumulator (hasil sementara)
- n adalah nilai array saat ini
- 0 adalah nilai awal accumulator
*/

// ============================================================
// Praktikum 13 – Pure vs Non-Pure Function
// ============================================================

// Pure function
const tambah = (a, b) => a + b;
console.log("Pure:", tambah(3, 5));

// Non-pure function
let nilai = 0;

function tambahGlobal(x) {
  nilai += x;
  return nilai;
}

console.log("Non-Pure:", tambahGlobal(5));
console.log("Non-Pure:", tambahGlobal(5));

/*
Hasil yang Diharapkan:
- Pure function selalu konsisten
- Non-pure function menghasilkan output berbeda walaupun input sama
*/
