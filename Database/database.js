require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async() => {
    try{
        await mongoose.connect(MONGO_URI)
        console.log('Connected successfully to database!')
    } catch(e){
        console.log('an error occurred', e)
    }
}


module.exports = connectDB;