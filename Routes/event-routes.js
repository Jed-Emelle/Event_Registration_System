const express = require('express');
const isAdminUser = require('../Middleware/admin-middleware');
const authMiddleware = require('../Middleware/auth-middleware')
const{
        createEvent,
        getAllEvents,
        getSingleEvent,
        updateEvent,
        deleteEvent
    } = require('../controllers/event-controller');


const router = express.Router();

// routes
router.post('/create', isAdminUser, createEvent)
router.get('/get', getAllEvents)
router.get('/get/:id', getSingleEvent)
router.patch('/update/:id', isAdminUser, updateEvent)
router.delete('/delete/:id',isAdminUser, deleteEvent)

module.exports = router;