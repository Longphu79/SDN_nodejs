const mongoose = require('mongoose');
const {Schema} = mongoose;

const Userschema = new Schema ({
    name: String,
    age: String,
    email: String
});
module.exports = mongoose.model('User', Userschema);

