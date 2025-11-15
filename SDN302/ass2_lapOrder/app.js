require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

const authRoutes = require('./Routes/authRoutes');
const userRoutes = require('./Routes/userRoutes');
const laptopRoutes = require('./Routes/laptopRoutes');
const orderRoutes = require('./Routes/orderRoutes');

const app = express();

// middleware chung
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/laptops', laptopRoutes);
app.use('/orders', orderRoutes);

app.get('/', (_req, res) => res.json({ ok: true }));

// connect DB & start
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server http://localhost:${PORT}`));
  } catch (e) {
    console.error('❌ DB connect failed:', e.message);
    process.exit(1);
  }
})();
