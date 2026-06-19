const Registration = require('../Models/registration')
const Event = require('../Models/event');
const express = require('express')


// get all registrations (Organizer)
const getALlReg = async(req, res) => {
    try{
        const allReg = await Registration.find({});

        if(!allReg || allReg.length === 0){
            return res.status(404).json({
                success: false,
                messsage: 'No registrations found!'
            })
        }

        res.status(200).json({
            success: true,
            message: 'These are the registrations',
            data: allReg
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// get user single registration
const getMyReg = async(req, res) => {
    try{
        const userID = req.userInfo.userId;
        const allUserReg = await Registration.find({user: userID}).populate("event","name date time location")

        if(!allUserReg || allUserReg.length === 0){
            return res.status(404).json({
                success: false,
                message: 'You have not registered for any events'
            })
        }

        res.status(200).json({
            success: true,
            message: 'These are your upcoming events',
            data: allUserReg
        })
        
    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// register for an event
const makeReg = async(req, res) => {
    try{
        const eventID = req.params.id;
        const userID = req.userInfo.userId;
        const { status } = req.body;

        const registerData = new Registration({
            user: userID,
            event: eventID,
            status: status || 'attending'
        })

        await registerData.save();

        if(!registerData){
            return res.status(400).json({
                success: false,
                message: 'Something went wrong. Please try again'
            })
        }

        res.status(201).json({
            success: true,
            message: 'Successfully registered for an event!'
        })

    } catch(error){
        if(error.code ===  11000){
            res.status(500).json({
                success: false,
                message: `You have already registered for this event`
            })
        } else{
            console.log(error.message)
            res.status(500).json({
                succes: false,
                message: 'Something went wrong. please try again!'
            })
        }

    }
}

// user update registration. This takes the registration ID, not the event ID
const updateReg = async(req, res) => {
    try{
        const { status } = req.body;
        const id = req.params.id;
        const userId = req.userInfo.userId;

        const findRegistration = await Registration.findById(id);

        if(!findRegistration){
            return res.status(404).json({
                success: false,
                message: 'Could not find event.'
            })
        }

        const user = findRegistration.user.toString();
        if(userId !== user){
            return res.status(401).json({
                success: false,
                message: 'You cannot update this registration'
            })
        }

        findRegistration.status = status || findRegistration.status;

        await findRegistration.save();

        res.status(200).json({
            success: true,
            message: 'Successfully updates registration',
            data: findRegistration
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}

// delete registration (organizer). This takes the registration ID, not the evnt ID
const deleteReg = async(req, res) => {
    try{
        const id = req.params.id;
        const userId = req.userInfo.userId;

        const findReg = await Registration.findById(id).populate("event");

        if(!findReg){
            return res.status(404).json({
                success: false,
                message: 'Could not find Registration'
            })
        }

        if(userId !== findReg.event.organizer.toString()){
            return res.status(401).json({
                success: false,
                message: 'Only the event Organizer can delete this Registration!'
            })
        }

        await findReg.deleteOne();

        res.status(200).json({
            success: true,
            message: 'You have successfully deleted this Registration'
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: `Something went wrong please try again, ${e.message}`
        })
    }
}


module.exports = {
    getALlReg,
    getMyReg,
    makeReg,
    updateReg,
    deleteReg
}