const mongoose = require('mongoose');
const {Schema} = mongoose;

const bookingSchema = new Schema({
    customerId: String,
    roomId: String,
    checkInDate: Date,
    checkOutDate: Date,
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'pending',
        required: true
    }
});
module.exports = mongoose.model('Bookings', bookingSchema);

