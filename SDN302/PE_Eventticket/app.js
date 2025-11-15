require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json()); // ✅ để nhận JSON body từ Postman
app.use(express.urlencoded({ extended: true })); // ✅ để nhận form-data hoặc x-www-form-urlencoded
app.use(morgan('dev'));

// ===== Test route =====
app.get('/', (_req, res) => res.json({ ok: true }));

// ===== API routes =====
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/events', eventRoutes);
app.use('/bookings', bookingRoutes);

// ===== Connect MongoDB and start server =====
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
  } catch (e) {
    console.error('❌ DB connection failed:', e.message);
    process.exit(1);
  }
})();
