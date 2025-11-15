const mongoose = require('mongoose');

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    }catch{
        console.err(err.message);
        process.exit();
    }
};
module.exports = {connectDB};