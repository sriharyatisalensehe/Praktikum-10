// ============================================================
// Praktikum 26 – Event Handling Klik Dasar
// ============================================================
// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
// button.addEventListener("click", function () {
//   alert("Tombol berhasil diklik");
// });

// ============================================================
// Praktikum 27 – Event Handler Menggunakan Function
// ============================================================
// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
//
// function handleClick() {
//   alert("Function handleClick dipanggil");
// }
//
// button.addEventListener("click", handleClick);

// ============================================================
// Praktikum 28 – Mengenal this Context
// ============================================================
// const app = document.getElementById("app");
// app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;
//
// const button = document.getElementById("btnKlik");
//
// button.addEventListener("click", function () {
//   console.log(this);
//   this.innerText = "Sudah Diklik";
// });

// ============================================================
// Praktikum 29 – this pada Arrow Function (PERHATIKAN)
// ============================================================
const app = document.getElementById("app");

app.innerHTML = `<button id="btnKlik">Klik Saya</button>`;

const button = document.getElementById("btnKlik");

button.addEventListener("click", () => {
  console.log(this); // this menunjuk window / undefined, BUKAN button
});

/*
Penjelasan:
- Function biasa  → this = element pemicu event
- Arrow function  → tidak punya this sendiri
- Arrow function mengambil this dari scope luar
*/
