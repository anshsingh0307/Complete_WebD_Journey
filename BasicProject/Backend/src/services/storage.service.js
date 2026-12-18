const ImageKit = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadFile(buffer){
    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),            // we converted the buffer to 64 base string 
        fileName: "image.jpg"
    })
    return result 
}

module.exports = uploadFile