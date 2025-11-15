const router = require('express').Router();
const axios = require('axios').create({ baseURL: process.env.BASE_API });

// List questions
router.get('/', async (_req, res) => {
  try {
    const { data } = await axios.get('/questions');
    res.render('questions/index.ejs', { questions: data });
  } catch (e) { res.status(500).send(e.message); }
});

// New question
router.get('/new', (_req, res) => res.render('questions/form.ejs', { mode: 'create' }));

// Create
router.post('/', async (req, res) => {
  try {
    await axios.post('/questions', req.body);
    res.redirect('/questions');
  } catch (e) { res.status(400).send(e.message); }
});

// Edit form
router.get('/:id/edit', async (req, res) => {
  try {
    const { data } = await axios.get(`/questions/${req.params.id}`);
    res.render('questions/form.ejs', { mode: 'edit', question: data });
  } catch (e) { res.status(404).send('Question not found'); }
});

// ✅ Update (PUT) — KHÔNG có ?_method trong path
router.put('/:id', async (req, res) => {
  try {
    await axios.put(`/questions/${req.params.id}`, req.body);
    res.redirect('/questions');
  } catch (e) { res.status(400).send(e.message); }
});

// ✅ Delete (DELETE) — KHÔNG có ?_method trong path
router.delete('/:id', async (req, res) => {
  try {
    await axios.delete(`/questions/${req.params.id}`);
    res.redirect('/questions');
  } catch (e) { res.status(400).send(e.message); }
});

// Add question to a quiz
router.post('/:id/add-to-quiz', async (req, res) => {
  try {
    await axios.post(`/quizzes/${req.query.quizId}/questions`, { questionId: req.params.id });
    res.redirect(`/quizzes/${req.query.quizId}`);
  } catch (e) { res.status(400).send(e.message); }
});

module.exports = router;
