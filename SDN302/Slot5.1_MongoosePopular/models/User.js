const mongoose = require('mongoose');
const router = require('../routes/posts');
const { Schema } = mongoose;

const userSchema = new Schema({
    name: String,
    email: String
});

module.exports = mongoose.model('User', userSchema);
