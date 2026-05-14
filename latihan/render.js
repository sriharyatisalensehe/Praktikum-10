// ============================================================
// Praktikum 24 – Menampilkan Data Array ke HTML
// ============================================================

// --- Langkah 4: Rendering Manual ---
// const products = ["Laptop", "Mouse", "Keyboard"];
// const app = document.getElementById("app");
// app.innerHTML = `
//   <ul>
//     <li>${products[0]}</li>
//     <li>${products[1]}</li>
//     <li>${products[2]}</li>
//   </ul>
// `;

// --- Langkah 5: Rendering Dinamis dengan map() ---
// const products = ["Laptop", "Mouse", "Keyboard"];
// const app = document.getElementById("app");
// const listHTML = products
//   .map((item) => `<li>${item}</li>`)
//   .join("");
// app.innerHTML = `<ul>${listHTML}</ul>`;

// ============================================================
// Praktikum 25 – Menampilkan Data Object ke HTML
// ============================================================
const products = [
  { name: "Laptop",   price: 10000000 },
  { name: "Mouse",    price: 150000   },
  { name: "Keyboard", price: 300000   },
];

const app = document.getElementById("app");

const listHTML = products
  .map(
    (item) => `
    <div>
      <h4>${item.name}</h4>
      <p>Harga: ${item.price}</p>
    </div>
  `
  )
  .join("");

app.innerHTML = listHTML;
