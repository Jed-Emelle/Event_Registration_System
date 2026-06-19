require('dotenv').config()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const User = require('../Models/user')


// register controller
const registerUser = async(req, res) => {
    try{
        // extract credentails from form
        const { username, email, role, password } = req.body;
        const existingUser = await User.findOne({$or: [{username}, {email}]});

        // check if such user already exists
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: 'such user already exists. Please use different credentials'
            })
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create new user
        const newUser = User({
            username: username,
            email: email,
            role: role || 'user',
            password: hashedPassword
        })

        // save user
        newUser.save();

        if(newUser){
            return res.status(201).json({
                success: true,
                message: 'New user registered!'
            })
        }
    
    } catch(e){
        res.status(500).json({
            success: false,
            message: e.message
        })
    }
}


// login controller
const loginUser = async(req, res) => {
    try{
        // extract from form
        const { username, password } = req.body;

        const user = await User.findOne({username})

        // check if user exists
        if(!user){
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials. Please try again'
            })
        }

        //compare passwords
        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if(!isPasswordMatch){
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials. Please try again'
            })
        }

        // assign access token to logged in user
        const accessToken = jwt.sign({
            userId: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }, process.env.JWT_SECRET_KEY, {
            expiresIn: '20m'
        })

        return res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            accessToken
        })

    } catch(e){
        res.status(500).json({
            success: false,
            message: e.message,
            
        })
    }
}

module.exports = {
    registerUser,
    loginUser
}