const express = require('express')

const isUser = (req, res, next) => {
    if(req.userInfo.role !== 'user'){
        return res.status(403).json({
            success: false,
            message: 'Must be an User to perform this action!'
        })
    }
    next();
}

module.exports = isUser;