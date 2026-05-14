// ============================================================
// Praktikum 30 – Shallow Copy pada Object
// ============================================================
// const user = {
//   name: "Aubrey",
//   address: {
//     city: "Bandung",
//   },
// };
//
// const userCopy = { ...user };
//
// userCopy.name = "Karin";
// userCopy.address.city = "Jakarta";
//
// console.log("User Asli:", user);
// console.log("User Copy:", userCopy);
/*
Hasil:
- name pada object berbeda
- address.city pada DUA object ikut berubah  ← efek shallow copy
*/

// ============================================================
// Praktikum 31 – Shallow Copy pada Array
// ============================================================
// const numbers = [{ value: 1 }, { value: 2 }];
//
// const numbersCopy = [...numbers];
//
// numbersCopy[0].value = 99;
//
// console.log("Array Asli:", numbers);
// console.log("Array Copy:", numbersCopy);
/*
Hasil: Nilai di array asli IKUT berubah
*/

// ============================================================
// Praktikum 32 – Deep Copy dengan JSON
// ============================================================
const user = {
  name: "Aubrey",
  address: {
    city: "Bandung",
  },
};

const userDeep = JSON.parse(JSON.stringify(user));

userDeep.address.city = "Surabaya";

console.log("User Asli:", user);
console.log("User Deep Copy:", userDeep);
/*
Hasil:
- Object asli TIDAK berubah
- Object hasil deep copy berubah sendiri
*/
