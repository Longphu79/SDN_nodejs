const mongoose = require('mongoose');
const {schema} = mongoose;

const questionSchema = new mongoose.Schema({
    Text: String,
    options:{ type: [String], require: true, minlength: 2},
    keywords: String,
    conrrectAnswerIndex: Number
},{timestamps: true});

module.exports = mongoose.model('Question', questionSchema);