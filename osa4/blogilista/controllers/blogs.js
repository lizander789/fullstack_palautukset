const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
//const User = require('../models/user')
//const jwt = require('jsonwebtoken')
const logger = require('../utils/logger')
const { userExtractor } = require('../utils/middleware')

/* const getTokenFrom = request => {
    const authorization = request.get('authorization')
    if (authorization && authorization.startsWith('Bearer ')) {
        return authorization.replace('Bearer ', '')
    }
    return null
} */

blogsRouter.get('/', async (request, response) => {
    const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
    response.json(blogs)
})

blogsRouter.post('/', async (request, response) => {
    /* const decodedToken = jwt.verify(request.token, process.env.SECRET)
    if (!decodedToken.id) {
        return response.status(401).json({ error: 'token invalid' })
    }
    const user = await User.findById(decodedToken.id) */

    const user = request.user

    if (!user) {
        return response.status(400).json({ error: 'userId missing or not valid' })
    }


    const blog = new Blog({
        ...request.body,
        user: user._id
    })

    if (blog.likes === undefined) {
        logger.info('trying to add a blog with empty likes')
        const replacementBlog = new Blog({
            ...request.body,
            likes: 0,
            user: user._id
        })
        logger.info(replacementBlog)
        const savedBlog = await replacementBlog.save()
        user.blogs = user.blogs.concat(savedBlog._id)
        await user.save()
        await savedBlog.populate('user', { username: 1, name: 1 })
        response.status(201).json(savedBlog)
    }

    else {
        const savedBlog = await blog.save()
        user.blogs = user.blogs.concat(savedBlog._id)
        await user.save()
        await savedBlog.populate('user', { username: 1, name: 1 })
        response.status(201).json(savedBlog)
    }
})

blogsRouter.delete('/:id', async (request, response) => {
    //kirjautumisen tarkastus
    /* const decodedToken = jwt.verify(request.token, process.env.SECRET)
    if (!decodedToken.id) {
        return response.status(401).json({ error: 'token invalid' })
    }
    const user = await User.findById(decodedToken.id) */

    const user = request.user

    if (!user) {
        return response.status(400).json({ error: 'userId missing or not valid' })
    }


    //omistajuuden tarkistus
    const blog = await Blog.findById(request.params.id)
    if (!blog) {
        return response.status(404).end()
    }
    if (blog.user.toString() === user._id.toString()) {

        //peruspoisto
        await Blog.findByIdAndDelete(request.params.id)
        response.status(204).end()
    } else {
        return response.status(401).json({ error: 'unauthorized' }).end()
    }
})

blogsRouter.put('/:id', async (request, response) => {
    const { likes } = request.body
    const oldInfo = await Blog.findById(request.params.id)
    if (!oldInfo) {
        return response.status(404).end()
    }
    if (!likes) {
        return response.status(400).end()
    }

    { oldInfo.likes = likes }

    const updatedBlog = await oldInfo.save()
    await updatedBlog.populate('user', { username: 1, name: 1 })
    response.status(200).json(updatedBlog)

})


module.exports = blogsRouter