const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: {type: String, enum:['admin', 'customer'], required: true}
},{timestamps: true});

module,exports = mongoose.model('User', userSchema);