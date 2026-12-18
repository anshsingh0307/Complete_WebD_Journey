const express = require('express')
const authRoutes = require("./routes/auth.routes")
const postRoutes = require("./routes/post.routes")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRoutes)             //  /api/auth is the prefix of our api
app.use("/api/posts", postRoutes)

module.exports = app 