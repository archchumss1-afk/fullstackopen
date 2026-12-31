require('dotenv').config()
const express = require('express')
const mongoose = require ('mongoose')

const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log('Connected to mongoDB')
})
.catch((error) =>{
    console.log('Error connecting to MongoDB:', error.message)
})

const PORT = process.env.PORT
const blogSchema = new mongoose.Schema({
    title: String,
    author: String,
    url: String,
    likes: Number
})

const Blog =mongoose.model('Blog', blogSchema)

app.get('/api/blogs', (request, response) => {
    Blog.find({}).then(blogs => {
        response.json(blogs)
    })
})

app.post('/api/blogs',(request,response) =>{
    const blog = new Blog(request.body)
    blog.save().then(savedBlog =>{
        response.status(201).json(savedBlog)
    })
})
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

