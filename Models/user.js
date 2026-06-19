const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Please provide your username'],
        unique: true,
        maxLength: 15
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        // no need to make it unique because emails are unique by nature 
    },
    role: {
        type: String,
        enum: ['user', 'organizer'],
        default: 'user'
    },
    password: {
        type: String,
        required: [true, 'Please input your password'],
    }
}, { timeStamps: true})

module.exports = new mongoose.model('User', userSchema);