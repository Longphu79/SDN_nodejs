const mongoose = require('mongoose');
const {Schema} = mongoose;

const Doctorschema = new Schema({
    name: String,
    specialization: String,
    availableTimeSlots: [String],
    createdAt: Date
});
module.exports = mongoose.model('Doctor',Doctorschema );