const express = require('express')
const jwt = require('jsonwebtoken')
const userModel = require('../db/models/user.model')


const router = express.Router()

router.post("/create", async(req, res) => {
    const token = req.cookies.token ;

    if(!token){                                       // to verify if the token is present 
        return res.status(401).json({
            message: "Unauthorised" 
        })
    }

    try{                                                       // to verify if the token is correct

        const decoded = jwt.verify(token, process.env.JWT_SECRET)  // here decoded gives the id of the user and the time when the token was created
        
        const user = await userModel.findOne({
            _id: decoded.id
        })

        console.log(user)

    }catch(err){
        return res.status(401).json({
            message: "Token is invalid"
        })
    }


    res.send("Post created successfully.")
})

module.exports = router ;