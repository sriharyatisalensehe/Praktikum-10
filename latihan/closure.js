// ============================================================
// Praktikum 16 – Closure Dasar
// ============================================================
// function buatCounter() {
//   let count = 0;
//
//   return function () {
//     count++;
//     console.log(count);
//   };
// }
//
// const counter = buatCounter();
// counter();
// counter();
// counter();

// ============================================================
// Praktikum 17 – Closure sebagai State
// ============================================================
function buatState(nilaiAwal) {
  let state = nilaiAwal;

  return function (nilaiBaru) {
    if (nilaiBaru !== undefined) {
      state = nilaiBaru;
    }
    return state;
  };
}

const hitung = buatState(0);

console.log(hitung());   // 0
console.log(hitung(5));  // 5
console.log(hitung());   // 5
