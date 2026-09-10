const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose  = require("mongoose")

async function connectDB() {

    await mongoose.connect(process.env.MONGO_URI)   
    // iss uri se abhi hum cluster se connect hue hai but we need to connect to our database 
    // so uri ke baad /halley laga diya kyuki lets say hamare database ka naam halley hai
    // halley naam ka database agar present nai hai to .connect method khud ek db create krega halley naam se aur usse connect hojayega

    console.log("Connect to DB")

}


module.exports = connectDB
