const mongoose = require('mongoose')
const userModel = require('./models/user.model');


async function connectDB(){

    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Database connected successfully")
        await userModel.syncIndexes();
    }catch(err){
        console.error("Database connection error:", err)
    }
}

module.exports = connectDB 