const express = require('express');
const isAdminUser = require('../Middleware/admin-middleware');
const isUser = require('../Middleware/user-middleware');
const {
        getALlReg,
        getMyReg,
        makeReg,
        updateReg,
        deleteReg
    } = require('../controllers/register-controller')

const router = express.Router();

// routes here
router.get('/get',isAdminUser, getALlReg) //done
router.get('/getUser',isUser, getMyReg) //done
router.post('/register/:id',isUser, makeReg) //done
router.patch('/update/:id/status',isUser, updateReg) //done
router.delete('/delete/:id', isAdminUser, deleteReg) //done


module.exports = router;