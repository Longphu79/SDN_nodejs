const mongoose = require('mongoose');

const regSchema = new mongoose.Schema({
    studentId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    eventId: {type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true},
    registrationDate: { type: Date, default: Date.now }
}, { timestamps: true });

regSchema.index({ studentId: 1, eventId: 1 }, { unique: true }); // 1 SV chỉ đăng ký 1 lần / event

module.exports = mongoose.model('Registration', regSchema);