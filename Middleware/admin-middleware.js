const express = require('express')

const isAdminUser = (req, res, next) => {
    if(req.userInfo.role !== 'organizer'){
        return res.status(403).json({
            success: false,
            message: 'Must be an Organizer to perform this action!'
        })
    }
    next();
}

module.exports = isAdminUser;