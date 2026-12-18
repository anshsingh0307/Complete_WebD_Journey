const userModel = require("../db/models/user.model")
const jwt = require("jsonwebtoken")

async function registerUser(req, res){

    const {username, email, password} = req.body

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message: "User Already Exists"
        })
    }

    const user = await userModel.create({
        username, email, password
    })

    const token = jwt.sign({             // it creates a token
        id:user._id
    }, process.env.JWT_SECRET);       

    res.cookie("token", token, )               // storing the token in cookie
    

    res.status(201).json({
        message: "User register successfully",
        user
    })

}

module.exports = {registerUser}