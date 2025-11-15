require('dotenv').config();
const path = require('path');
const express = require('express');
const exphbs = require('express-handlebars');
const methodOverride = require('method-override');
const morgan = require('morgan');

const quizzesRoute = require('./routes/quizzes');
const questionsRoute = require('./routes/questions');

if (!process.env.BASE_API) {
  console.warn(' Missing BASE_API in .env (ví dụ BASE_API=http://localhost:3000/api)');
}

const app = express();

// Handlebars mặc định
app.engine('hbs', exphbs.engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'views', 'partials'),
  helpers: {
    year: () => new Date().getFullYear(),
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Đăng ký EJS để render .ejs khi cần
app.engine('ejs', require('ejs').__express);

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true })); // để đọc form
app.use(express.json());                          // để đọc JSON
app.use(methodOverride('_method'));               // cho PUT/DELETE qua form

// Trang chủ (Handlebars)
app.get('/', (req, res) => res.render('home'));

// Routes UI
app.use('/quizzes', quizzesRoute);
app.use('/questions', questionsRoute);

// 404 (optional)
app.use((req, res) => res.status(404).send('Not Found'));

// 500 (optional)
app.use((err, req, res, next) => {
  console.error('🔥 ERROR:', err);
  res.status(500).send(err.message || 'Server error');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`UI running http://localhost:${PORT}`));
