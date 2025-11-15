require('dotenv').config();

const express = require('express');
const connectDB = require('./config/Database');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// 👉 PHẢI có dòng này và đặt TRƯỚC routes
app.use(express.json());              // <-- quan trọng
app.use(express.urlencoded({ extended: true })); // (tùy chọn)

connectDB();

// Mount routes sau khi đã bật parser
app.use('/api', bookingRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server http://localhost:${port}`));
