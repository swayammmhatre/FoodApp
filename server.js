require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Order = require('./models/Order');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodapp';
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err.message));

// Simple menu data (could come from DB later)
const menu = [
  { id: 1, name: 'Margherita Pizza', price: 9.99, desc: 'Classic tomato, mozzarella & basil', image: '/images/margherita.svg' },
  { id: 2, name: 'Spicy Chicken Wrap', price: 7.49, desc: 'Grilled chicken, spicy mayo, crisp veggies', image: '/images/wrap.svg' },
  { id: 3, name: 'Veggie Burger', price: 8.25, desc: 'House patty, lettuce, tomato, pickles', image: '/images/burger.svg' },
  { id: 4, name: 'Caesar Salad', price: 6.5, desc: 'Romaine, parmesan, croutons, light dressing', image: '/images/salad.svg' }
];

app.get('/api/menu', (req, res) => {
  res.json(menu);
});

app.post('/api/orders', async (req, res) => {
  try {
    const { name, phone, address, items } = req.body;
    if (!name || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Please include your name and at least one menu item.' });
    }

    const order = new Order({ name, phone, address, items, status: 'received' });
    await order.save();

    // simple ETA calculation
    const etaMinutes = 20 + Math.floor(Math.random() * 15);

    res.json({ message: 'Order received. Thank you!', orderId: order._id, etaMinutes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while placing order' });
  }
});

app.get('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).lean();
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: 'Invalid order id' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
