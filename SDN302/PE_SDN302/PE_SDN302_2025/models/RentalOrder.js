const mongoose = require('mongoose');

const rentalorderSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', required: true },
  quantity: { type: Number, required: true, min: 1 },
  startDate:{ type: Date, required: true  },
  endDate:{ type: Date, required: true  },
  totalFine: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('RentalOrder', rentalorderSchema);
