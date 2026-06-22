require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../Models/user')
const Event = require('../Models/event')

// create an event only as an Organizer
const createEvent = async(req, res) => {
        try{    
            const { name, date, time, description, location, organizer } = req.body;

            //check if such event with exact name exists already
            const existingEvent = await Event.findOne({ name: req.body.name });

            if(existingEvent){
                return res.status(400).json({
                    success: false,
                    message: 'Such an event exists already!'
                })
            }

            if(!date || !time || !description || !location){
                return res.status(400).json({
                    success: false,
                    message: 'Put in all event details'
                })
            }

            const newEvent = new Event({
                name: name,
                date: date,
                time: time,
                description: description,
                location: location,
                organizer: req.userInfo.userId
            })

            newEvent.save()

            if(newEvent){
                return res.status(201).json({
                    success: true,
                    message: 'New Event created!'
                })
            }

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// get all events
const getAllEvents = async(req, res) => {
    try{
        const events = await Event.find({});

        if(!events){
            return res.status(404).json({
                success: false,
                message: 'No upcoming events'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'List of upcoming events',
            data: events
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// get single event with Id
const getSingleEvent = async(req, res) => {
    try{

        const id = req.params.id
        const event = await Event.findById(id)

        if(!event){
            return res.status(404).json({
                success: false,
                message: 'No such event exists'
            })
        }     
        
        return res.status(200).json({
            success: true,
            message: 'Upcoming event',
            data: event
        })


    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// update event by Id
const updateEvent = async(req, res) => {
    try{
        const { name, date, time, description, location } = req.body;
        const id = req.params.id;
        const userId = req.userInfo.userId;

        const event = await Event.findById(id);

        if(!event){
            return res.status(404).json({
                success: false,
                message: 'Could not find event'
            });
        }

        const organizerId = event.organizer.toString();
        
        if(userId !== organizerId){
            return res.status(401).json({
                success: false,
                message: 'Only the event organizer can update this event!'
            });
        }

        event.name = name || event.name;
        event.date = date || event.date;
        event.time = time || event.time;
        event.description = description || event.description;
        event.location = location || event.location;

        await event.save();

        return res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: event
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// delete event by Id
const deleteEvent = async(req, res) => {
    try{
        const id = req.params.id;
        const userId = req.userInfo.userId;

        const event = await Event.findById(id);

        if(!event){
            return res.status(404).json({
                success: false,
                message: 'Could not find event'
            });
        }

        const organizerId = event.organizer.toString();

        if(userId !== organizerId){
            return res.status(401).json({
                success: false,
                message: 'Only event the organizer can delete this event!'
            });
        }

        await event.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Successfully deleted an event'
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

module.exports = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent
}
