const express = require('express');
const isAdminUser = require('../Middleware/admin-middleware');
const isUser = require('../Middleware/user-middleware');
const {
    getAllRegistrations,
    getMyRegistrations,
    registerForEvent,
    updateRegistration,
    deleteRegistration
    } = require('../controllers/register-controller')

const router = express.Router();

// routes here
router.get('/get',isAdminUser, getAllRegistrations);
router.get('/getMy',isUser, getMyRegistrations);
router.post('/registerEvent/:id',isUser, registerForEvent);
router.patch('/update/:id/status',isUser, updateRegistration);
router.delete('/delete/:id', isAdminUser, deleteRegistration);


module.exports = router;