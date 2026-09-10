const mongoose = require('mongoose')


const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})                                                         // noteSchema tells how will the data look

const noteModel = mongoose.model("note", noteSchema)               // database me kuch bhi operation(CRUD) krne ke liye we have to make noteModel

module.exports = noteModel