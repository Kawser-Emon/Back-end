
const express = require('express');
const app = express();
const port = 5000;

// Dummy product data
const products = [
  { id: 1, name: 'Product 1', price: 100, image: 'https://via.placeholder.com/200' },
  { id: 2, name: 'Product 2', price: 200, image: 'https://via.placeholder.com/200' },
  { id: 3, name: 'Product 3', price: 300, image: 'https://via.placeholder.com/200' },
  { id: 4, name: 'Product 4', price: 400, image: 'https://via.placeholder.com/200' }
];

// Serve the products API
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Serve static files from the client
app.use(express.static('client/build'));

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
