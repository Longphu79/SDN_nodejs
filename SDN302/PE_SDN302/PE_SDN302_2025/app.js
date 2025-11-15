require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

//import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const equipmentRoutes = require('./routes/equipment.routes');
const rentalorderRoutes = require('./routes/rentalorder.routes');

const app = express();

// middleware chung
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/equipments', equipmentRoutes);
app.use('/rentals', rentalorderRoutes);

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
