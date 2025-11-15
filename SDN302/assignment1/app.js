require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/Datebase');
const quizRoutes = require('./routes/quizzes');
const questionRoutes = require('./routes/questions');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/quizzes', quizRoutes);
app.use('/app/question', questionRoutes);

app.get('/', (_req, res) => res.json({ok: true, api:'/api'}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running http://localhost:${PORT}/api`));