const express = require('express');
const app = express();

const products = [
  { name: "Laptop", price: 1000 },
  { name: "Phone", price: 500 }
];

app.get('/', (req, res) => {
  const list = products.map(p => `<li>${p.name} - $${p.price}</li>`).join('');
  res.send(`<h1>CloudNukes Store</h1><ul>${list}</ul><a href="/checkout">Checkout</a>`);
});

app.get('/checkout', (req, res) => {
  res.send("<h2>Order placed successfully ✅</h2>");
});

app.listen(3000, () => console.log("Running on http://localhost:3000"));