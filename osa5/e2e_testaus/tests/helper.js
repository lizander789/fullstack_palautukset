// import { title } from "node:process"

const loginAs = (async (page, username, password) => {


    await page.getByLabel('username').fill(username)
    await page.getByLabel('password').fill(password)
   await page.getByRole('button', { name: 'login' }).click() 
  }
)

const makeABlog = (async (page, title, author, url) =>{
//await page.getByRole('button', { name: 'create new blog' }).click()
    await page.getByLabel('title:').fill(title)
    await page.getByLabel('author:').fill(author)
    await page.getByLabel('url:').fill(url)
   await page.getByRole('button', { name: 'create' }).click() 
   //await page.getByRole('button', {name : 'cancel'}).click()
})

export {loginAs, makeABlog} 