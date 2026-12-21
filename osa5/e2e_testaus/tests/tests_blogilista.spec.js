const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginAs } = require('./helper')
const { makeABlog } = require('./helper')

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await request.post('http://localhost:3003/api/testing/reset')
        await request.post('http://localhost:3003/api/users', {
            data: {
                name: 'Matti Luukkainen',
                username: 'mluukkai',
                password: 'salainen'
            }
        })
        await request.post('http://localhost:3003/api/users', {
            data: {
                name: 'Second User',
                username: '2nd',
                password: 'testing'
            }
        })

        await page.goto('http://localhost:5173')
    })



    test('Login form is shown', async ({ page }) => {
        await page.goto('http://localhost:5173')

        await expect(page.getByLabel('username')).toBeVisible()
        await expect(page.getByLabel('password')).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {

            await page.goto('http://localhost:5173')

            loginAs(page, 'mluukkai', 'salainen')

            await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await page.goto('http://localhost:5173')

            loginAs(page, 'mluukkai', 'julkinen')

            const errorDiv = page.locator('.error')
            await expect(errorDiv).toContainText('wrong credentials')
            await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await page.goto('http://localhost:5173')

            loginAs(page, 'mluukkai', 'salainen')
        })

        test('a new blog can be created', async ({ page }) => {
            makeABlog(page, 'blog title', 'blog author', 'blogurl')

            await expect(page.getByText('blog title blog author')).toBeVisible()
        })

        test('blogs can be liked', async ({ page }) => {
            makeABlog(page, 'blog title', 'blog author', 'blogurl')
            await page.getByRole('button', { name: 'view' }).click()
            await page.getByRole('button', { name: 'like' }).click()

            await expect(page.getByText('1')).toBeVisible()

        })

        test('blogs added by logged in user can be deleted', async ({ page }) => {
            page.once('dialog', dialog => dialog.accept())

            makeABlog(page, 'blog title', 'blog author', 'blogurl')

            await page.getByRole('button', { name: 'view' }).click()
            await page.getByRole('button', { name : 'remove' }).click()

            await expect(page.getByText('blog title blog author')).not.toBeVisible()

        })

        test('only user who added the blog can see the remove button', async ({ page }) => {

            makeABlog(page, 'blog title', 'blog author', 'blogurl')

            await expect(page.getByText('blog title blog author')).toBeVisible()

            await page.getByRole('button', { name : 'logout' }).click()

            await page.getByText('Log in to application')

            loginAs(page, '2nd', 'testing')

            await expect(page.getByText('Second User logged in')).toBeVisible()

            await page.getByRole('button', { name: 'view' }).click()

            await expect(page.getByText('blogurl')).toBeVisible()
            await expect(page.getByRole('button', { name : 'remove' })).not.toBeVisible()
        })

        test('user can see the blogs listed by number of likes', async ({ page }) => {
            makeABlog(page, 'blog title', 'blog author', 'blogurl')
            const errorDiv = page.locator('.error')
            await expect(errorDiv).toContainText('a new blog blog title by blog author added')
            await page.getByLabel('title:').fill('another title')
            await page.getByLabel('author:').fill('another author')
            await page.getByLabel('url:').fill('anotherurl')
            await page.getByRole('button', { name: 'create' }).click()
            await expect(errorDiv).toContainText('a new blog another title by another author added')

            await page.getByRole('button', { name: 'view' }).first().click()
            await page.getByRole('button', { name: 'view' }).last().click()

            await page.getByRole('button', { name: 'like' }).first().click()
            await expect(page.getByText('1')).toBeVisible()
            await page.waitForTimeout(100)
            await page.getByRole('button', { name: 'like' }).last().click()
            await page.waitForTimeout(100)
            await page.getByRole('button', { name: 'like' }).last().click()
            await page.waitForTimeout(100)

            await expect(page.getByText('2')).toBeVisible()

            const likes = await page.locator('.likes').allTextContents()

            const numbers = likes.map(Number)

            const sorted = [...numbers].sort((a, b) => b - a)

            expect(numbers).toEqual(sorted)

        })
    })
})