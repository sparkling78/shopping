const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  {
    id: 'headphones',
    name: 'Wireless Headphones',
    price: 800,
    emoji: '🎧',
    description: 'Noise-isolating audio with comfortable wireless fit.',
    sku: 'QG-100'
  },
  {
    id: 'speakers',
    name: 'Bluetooth Speaker',
    price: 1200,
    emoji: '🔊',
    description: 'Portable stereo sound with long battery life.',
    sku: 'QG-200'
  },
  {
    id: 'flash-disk',
    name: 'High-Speed Flash Disk',
    price: 600,
    emoji: '💾',
    description: 'Fast USB storage for documents and media on the go.',
    sku: 'QG-300'
  },
  {
    id: 'smartphone',
    name: 'Smart Phone',
    price: 15000,
    emoji: '📱',
    description: 'Powerful smartphone with great camera and battery life.',
    sku: 'QG-400'
  }
];

app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/order', (req, res) => {
  const { buyer, paymentMethod, items, total } = req.body;

  if (!buyer || !buyer.email || !buyer.name) {
    return res.status(400).json({ success: false, message: 'Buyer name and email are required.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart must contain at least one item.' });
  }

  console.log('New order received:');
  console.log({ buyer, paymentMethod, total, items });

  res.json({ success: true, message: 'Order received. We will process it shortly.' });
});

app.listen(PORT, () => {
  console.log(`Quality Goods backend running on http://localhost:${PORT}`);
});
