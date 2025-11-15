const mongoose = require('mongoose');
const { Schema } = mongoose;

const quizSchema = new mongoose.Schema({
    title: String,
    description: String,
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }]
}, {timestamps: true});
module.exports = mongoose.model('Quiz', quizSchema);