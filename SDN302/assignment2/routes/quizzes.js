const router = require('express').Router();
const axios = require('axios').create({ baseURL: process.env.BASE_API });

// List quizzes
router.get('/', async (req, res) => {
  try {
    const { data } = await axios.get('/quizzes');
    res.render('quizzes/index.ejs', { quizzes: data });
  } catch (e) { res.status(500).send(e.message); }
});

// New quiz form
router.get('/new', (req, res) => res.render('quizzes/form.ejs', { mode: 'create' }));

// Create quiz
router.post('/', async (req, res) => {
  try {
    await axios.post('/quizzes', req.body);
    res.redirect('/quizzes');
  } catch (e) { res.status(400).send(e.message); }
});

// Edit form
router.get('/:id/edit', async (req, res) => {
  try {
    const { data } = await axios.get(`/quizzes/${req.params.id}`);
    res.render('quizzes/form.ejs', { mode: 'edit', quiz: data });
  } catch (e) { res.status(404).send('Quiz not found'); }
});

// ✅ Update (PUT)
router.put('/:id', async (req, res) => {
  try {
    await axios.put(`/quizzes/${req.params.id}`, req.body);
    res.redirect('/quizzes');
  } catch (e) { res.status(400).send(e.message); }
});

// ✅ Delete (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    await axios.delete(`/quizzes/${req.params.id}`);
    res.redirect('/quizzes');
  } catch (e) { res.status(400).send(e.message); }
});

// Show quiz detail + questions
router.get('/:id', async (req, res) => {
  try {
    const [quizRes, qsRes] = await Promise.all([
      axios.get(`/quizzes/${req.params.id}`),
      axios.get(`/quizzes/${req.params.id}/questions`)
    ]);
    res.render('quizzes/show.ejs', { quiz: quizRes.data, questions: qsRes.data });
  } catch (e) { res.status(404).send('Quiz not found'); }
});

module.exports = router;
