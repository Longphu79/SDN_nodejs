const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  maxCapacity: { type: Number, required: true, min: 1 }
}, { timestamps: true});

module.exports = mongoose.model('Event', eventSchema);
