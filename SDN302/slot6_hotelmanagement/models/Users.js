const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    name: String,
    age: Number,
    email: String
});
module.exports = mongoose.model("Users", userSchema);