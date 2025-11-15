const Question = require('../models/Question');
const Quiz = require('../models/Quiz');

// GET /question
exports.list = async (_req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// GET /question/:questionId
exports.getOne = async (req, res) => {
  try {
    const question = await Question.findById(req.params.questionId);
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json(question);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// POST /question
// có thể nhận thêm quizId để tự đẩy question vào quiz.questions
exports.create = async (req, res) => {
  try {
    const { quizId, ...payload } = req.body;
    const question = await Question.create(payload);

    if (quizId) {
      await Quiz.findByIdAndUpdate(
        quizId,
        { $addToSet: { questions: question._id } }, // tránh trùng
        { new: true }
      );
    }
    res.status(201).json(question);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

// PUT /question/:questionId
exports.update = async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.questionId, req.body, { new: true });
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json(question);
  } catch (e) { res.status(400).json({ message: e.message }); }
};

// DELETE /question/:questionId
exports.remove = async (req, res) => {
  try {
    const q = await Question.findByIdAndDelete(req.params.questionId);
    if (!q) return res.status(404).json({ message: 'Question not found' });
    // Optional: gỡ id hỏi khỏi quiz nào đang chứa nó
    await Quiz.updateMany({ questions: q._id }, { $pull: { questions: q._id } });
    res.json({ message: 'Question deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
