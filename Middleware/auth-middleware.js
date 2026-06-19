require('dotenv').config();
const jwt = require('jsonwebtoken');
const express = require('express');

const authMiddleware = async(req, res, next) => {
    const authHeader = req.headers['authorization']
    console.log(authHeader)
    const token = authHeader && authHeader.split(" ")[1]

    // check for token
    if(!token){
        return res.status(401).json({
            succes: false,
            message: 'Access denied! No token provided. Please log in to continue'
        })
    }

    try{
        //verify token
        const decodedToken = await jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decodedToken)

        req.userInfo = decodedToken; 
        next();
            
    } catch(e){
        return res.status(500).json({
            success: false,
            message: `Access denied! No token provided. Please log in to continue, ${e.message}`
        })
    }
}

module.exports = authMiddleware;