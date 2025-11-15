const Quiz = require('../models/Quiz');

// GET /quizzes  (yêu cầu: populate toàn bộ câu hỏi)
exports.list = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('questions');
    res.json(quizzes);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// GET /quizzes/:quizId
exports.getOne = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId).populate('questions');
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// POST /quizzes
exports.create = async (req, res) => {
  try {
    const quiz = await Quiz.create(req.body);
    res.status(201).json(quiz);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

// PUT /quizzes/:quizId
exports.update = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(req.params.quizId, req.body, { new: true });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

// DELETE /quizzes/:quizId
exports.remove = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json({ message: 'Quiz deleted' });
  } catch (e) { res.status(400).json({ message: e.message }); }
};
