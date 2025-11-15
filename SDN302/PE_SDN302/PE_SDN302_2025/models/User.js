const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: {type: String, enum: ['admin', 'customer'], required:true},
    createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('User', userSchema);