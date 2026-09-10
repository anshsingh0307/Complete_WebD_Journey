const express = require('express')
const noteModel = require("./models/note.model")

const app = express()
app.use(express.json())

//creating a post api
app.post("/notes", async (req, res) => {

    const data = req.body   // {title, description}
    await noteModel.create({
        title: data.title ,
        description: data.description
    })

    res.status(201).json({
        message: "Note created"
    })
})


//creating a get api
app.get('/notes', async(req, res) => {

    const notes = await noteModel.find()      
    // "find" always returns an array , it will return all the notes that we posted

    /*
    we can also use findOne if we want to find one note that satisfies a condition , we can aslo pass condition in find 
    find =>>> [{},{}] or []
    findOne =>>> {} or null
    */

    res.status(200).json({
        message: "Notes fetched successfully .",
        notes: notes
    })
})

// deleting an api
app.delete('/notes/:id', async (req, res) => {
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message: "Note deleted successfully"
    })
})

app.patch('/notes/:id', async (req, res) => {
    const id = req.params.id
    const description = req.body.description

    await noteModel.findOneAndUpdate({ _id: id }, {description: description})

    res.status(200).json({
        message: "Note updated successfully ."
    })
})

module.exports = app 