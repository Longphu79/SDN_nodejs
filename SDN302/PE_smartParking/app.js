import 'dotenv/config'; // tự động load file .env
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';

import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import ticketRoutes from './routes/ticket.routes.js';
import parkingLotRoutes from './routes/parkingLot.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/tickets', ticketRoutes);
app.use('/parkinglots', parkingLotRoutes);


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
