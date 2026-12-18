const assert = require('node:assert')
const { test, after, describe, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')

const api = supertest(app)

const initialBlogs = [{
    _id: "5a422a851b54a676234d17f7",
    title: "React patterns",
    author: "Michael Chan",
    url: "https://reactpatterns.com/",
    likes: 7,
    __v: 0
},
{
    _id: "5a422aa71b54a676234d17f8",
    title: "Go To Statement Considered Harmful",
    author: "Edsger W. Dijkstra",
    url: "http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html",
    likes: 5,
    __v: 0
},
{
    _id: "5a422b3a1b54a676234d17f9",
    title: "Canonical string reduction",
    author: "Edsger W. Dijkstra",
    url: "http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html",
    likes: 12,
    __v: 0
},
{
    _id: "5a422b891b54a676234d17fa",
    title: "First class tests",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll",
    likes: 10,
    __v: 0
},
{
    _id: "5a422ba71b54a676234d17fb",
    title: "TDD harms architecture",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html",
    likes: 0,
    __v: 0
},
{
    _id: "5a422bc61b54a676234d17fc",
    title: "Type wars",
    author: "Robert C. Martin",
    url: "http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html",
    likes: 2,
    __v: 0
}]

beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(initialBlogs)

})

describe('the blogs returned via get', () => {
    test('are returned as json', async () => {
        await api
            .get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/)
    })



    test('all blogs are returned', async () => {
        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, initialBlogs.length)
    })

    test('identify with "id instead of id_"', async () => {
        const response = await api.get('/api/blogs')

        response.body.forEach(blog => {
            assert.strictEqual(Object.hasOwn(blog, 'id'), true)
            assert.strictEqual(Object.hasOwn(blog, '_id'), false)
        })
    })

})

describe('posting blogs', () => {
    test('adds a valid blog to the list', async () => {
        const newBlog = {
            title: "test blog",
            author: "AAA",
            url: "add url here",
            likes: 5
        }
        await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)
        const response = await api.get('/api/blogs')

        const titles = response.body.map(r => r.title)

        assert.strictEqual(response.body.length, initialBlogs.length + 1)

        assert(titles.includes('test blog'))
    })

    test('replaces likes with 0 if not defined', async () => {
        const noLikesBlog = {
            title: "test blog",
            author: "AAA",
            url: "add url here"
        }


        await api
            .post('/api/blogs')
            .send(noLikesBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)
        const response = await api.get('/api/blogs')

        response.body.forEach(blog => {
            assert.strictEqual(Object.hasOwn(blog, 'likes'), true)
        })
        assert.strictEqual(response.body.some(blog =>
            blog.title === 'test blog' &&
            blog.likes === 0
        ),
            true)

    })

    test('doesnt add a blog without a title', async () => {
        const noTitleBlog = {
            author: "AAA",
            url: "add url here",
            likes: 5
        }

        await api
            .post('/api/blogs')
            .send(noTitleBlog)
            .expect(400)

        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, initialBlogs.length)

    })

    test('doesnt add a blog without url', async () => {
        const noUrlBlog = {
            title: "test blog2",
            author: "BBB",
            likes: 0
        }
        await api
            .post('/api/blogs')
            .send(noUrlBlog)
            .expect(400)

        const response = await api.get('/api/blogs')

        assert.strictEqual(response.body.length, initialBlogs.length)

    })

})

describe('deleting blogs', () => {
    test('deletes blog specified by id'), async () => {
        const blogToDelete = {
            _id: "5a422ba71b54a676234d17fb",
            title: "TDD harms architecture",
            author: "Robert C. Martin",
            url: "http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html",
            likes: 0,
            __v: 0
        }
        await api
            .delete(`/api/blogs/${blogToDelete._id}`)
            .expect(204)

        const response = await api.get('/api/blogs')

        const ids = response.map(n => n.id)
        assert(!ids.includes(blogToDelete._id))


        assert.strictEqual(response.body.length, initialBlogs.length - 1)
    }

    test('returns 400 if id is malformatted', async () => {
        await api
            .delete('/api/blogs/123')
            .expect(400)
    })

    test('returns 404 if id is not found', async () => {
        await api
            .delete('/api/blogs/5a422ba71b54a6a623bd17fb')
            .expect(404)
    })
})

describe('updating blogs', () => {
    const newLikes = { likes: 5 }
    test('likes is successful if id is known ', async () => {
        await api
            .put('/api/blogs/5a422ba71b54a676234d17fb')
            .send(newLikes)
            .expect(200)
        const response = await api.get('/api/blogs')
        assert.strictEqual(response.body.some(blog =>
            blog.id === '5a422ba71b54a676234d17fb' &&
            blog.likes === 5
        ),
            true)

    })
    test('returns 400 if id is malformatted', async () => {
        await api
            .put('/api/blogs/123')
            .send(newLikes)
            .expect(400)
    })

    test('returns 404 if id is not found', async () => {
        await api
            .put('/api/blogs/5a422ba71b54a6a623bd17fb')
            .send(newLikes)
            .expect(404)
    })

    test('returns 400 if new likes not specified', async () => {
        await api
            .put('/api/blogs/5a422ba71b54a676234d17fb')
            .send({})
            .expect(400)
    })


})

after(async () => {
    await mongoose.connection.close() //tama kaikkien testien jalkeen
})