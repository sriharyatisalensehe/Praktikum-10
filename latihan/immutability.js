// ============================================================
// Praktikum 8 – Immutability pada Array
// ============================================================

// --- CARA MUTABLE (tidak disarankan) ---
// let tasks = ["Belajar JavaScript", "Belajar ES6"];
// tasks.push("Belajar React");
// console.log("Mutable:", tasks);

// --- CARA IMMUTABLE (disarankan) ---
let tasks = ["Belajar JavaScript", "Belajar ES6"];

// cara immutable
let newTasks = [...tasks, "Belajar React"];

console.log("Original:", tasks);
console.log("Immutable:", newTasks);

/*
Hasil:
- tasks tidak berubah
- newTasks memiliki data tambahan
*/

// ============================================================
// Praktikum 9 – Simulasi State-Oriented Programming (Vanilla JS)
// ============================================================
let state = {
  count: 0,
};

function increment() {
  state = {
    ...state,
    count: state.count + 1,
  };
  console.log(state);
}

increment();
increment();
increment();

/*
Penjelasan:
- Setiap pemanggilan increment() tidak mengubah state lama
- State baru dibuat menggunakan spread operator
- Konsep ini menyerupai cara React memperbarui state
*/
