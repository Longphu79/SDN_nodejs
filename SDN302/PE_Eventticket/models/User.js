const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true, trim: true },
  password: { type: String, required: true }, // hashed
  role: { type: String, enum: ['admin', 'customer'], default: 'customer' }
}, { timestamps: true }); // createdAt tự động

module.exports = mongoose.model('User', userSchema);
