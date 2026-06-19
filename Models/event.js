const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide an event name'],
        unique: [true, 'Such an event exists already']
    },
    date: {
        type: String,
        required: [true, 'Please provide a date for your event']
    },
    time: {
        type: String,
        required: [true, 'Please provide a date for your event']
    },
    description: {
        type: String,
        required: [true, 'Please provide a description for your event']
    },
    location: {
        type: String,
        required: [true, 'Please provide a location for your event']
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }
}, { timestamps: true })

module.exports = new mongoose.model('Event', eventSchema);
