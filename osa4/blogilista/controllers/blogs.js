const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const logger = require('../utils/logger')

blogsRouter.get('/', async (request, response) => {
    const blogs = await Blog.find({})
    response.json(blogs)
})

blogsRouter.post('/', async (request, response) => {
    const blog = new Blog(request.body)

    if (blog.likes === undefined) {
        logger.info('trying to add a blog with empty likes')
        const replacementBlog = new Blog({
            ...request.body,
            likes: 0
        })
        logger.info(replacementBlog)
        const savedBlog = await replacementBlog.save()
        response.status(201).json(savedBlog)
    }

    else {
        const savedBlog = await blog.save()
        response.status(201).json(savedBlog)
    }
})

module.exports = blogsRouter