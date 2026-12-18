const assert = require('node:assert')
const { test, after, describe, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')

const api = supertest(app)

const initialUser = {
    username: "BBB",
    name: "AAA",
    password: "123"
}

beforeEach(async () => {
    await User.deleteMany({})
    await User.insertMany(initialUser)

})

describe('users cant be made if', () => {
    test('username is not unique', async () => {
        const testUser = {
            username: "BBB",
            name: "CCC",
            password: "321"
        }
        const response = await api
            .post('/api/users')
            .send(testUser)
            .expect(400)

        assert.strictEqual(response.body.error, 'expected `username` to be unique')
    })

    test('usename is not specified', async () => {
        const testUser = {
            name: "CCC",
            password: "321"
        }
        const response = await api
            .post('/api/users')
            .send(testUser)
            .expect(400)

        assert.strictEqual(response.body.error, 'please add an username')
    })

    test('password is not specified', async () => {
        const testUser = {
            name: "CCC",
            username: "321"
        }
        const response = await api
            .post('/api/users')
            .send(testUser)
            .expect(400)

        assert.strictEqual(response.body.error, 'please add a password')
    })

    test('username is shorter than 3 characters', async () => {
        const testUser = {
            username: "aa",
            name: "CCC",
            password: "321"
        }
        const response = await api
            .post('/api/users')
            .send(testUser)
            .expect(400)

        assert.strictEqual(response.body.error, "User validation failed: username: Path `username` (`aa`, length 2) is shorter than the minimum allowed length (3).")
    })

    test('password is shorter than 3 characters', async () => {
        const testUser = {
            username: "CCC",
            name: "DDD",
            password: "4"
        }
        const response = await api
            .post('/api/users')
            .send(testUser)
            .expect(400)

        assert.strictEqual(response.body.error, 'password must be at least 3 characters long')
    })
})

after(async () => {
    await mongoose.connection.close() //tama kaikkien testien jalkeen
})