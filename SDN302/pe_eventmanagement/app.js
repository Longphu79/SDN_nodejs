require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const registrationRoutes = require('./routes/registrationRoutes');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, { cors: { origin: '*' } });
app.set('io', io);

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/auth', authRoutes);
app.use('/', registrationRoutes);

app.get('/', (_req, res) => res.json({ ok: true }));

(async () => {
  await connectDB();
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => console.log(`http://localhost:${PORT}`));
})();
