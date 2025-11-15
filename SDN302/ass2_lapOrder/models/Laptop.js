const mongoose = require('mongoose');

const laptopSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    stockQuantity: Number
},{timestamps: true});

module.exports = mongoose.model('Laptop', laptopSchema);