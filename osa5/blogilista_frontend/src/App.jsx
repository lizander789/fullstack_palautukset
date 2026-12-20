import { useState, useEffect } from 'react'
import loginService from './services/login'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import AddBlogForm from './components/AddBlogForm'
import blogService from './services/blogs'
import Togglable from './components/Togglable'
import './index.css'
import Notification from './components/Notification'


const App = () => {
    const [blogs, setBlogs] = useState([])
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [user, setUser] = useState(null)
    const [errorMessage, setErrorMessage] = useState(null)
    //const [likesGiven, setLikesGiven] = useState(0)

    useEffect(() => {  //haetaan blogit
        blogService.getAll().then(blogs =>
            setBlogs(blogs)
        )
    }, [/* blogs */])

    useEffect(() => {  //haetaan kayttaja
        const loggedUserJSON = window.localStorage.getItem('loggedAppUser')
        if (loggedUserJSON) {
            const user = JSON.parse(loggedUserJSON)
            setUser(user)
            blogService.setToken(user.token)
        }
    }, [])

    const handleLogin = async event => {
        event.preventDefault()

        try {
            const user = await loginService.login({ username, password })

            window.localStorage.setItem(
                'loggedAppUser', JSON.stringify(user)
            )
            blogService.setToken(user.token)
            setUser(user)
            setUsername('')
            setPassword('')
        } catch {
            setErrorMessage('wrong credentials')
            setTimeout(() => {
                setErrorMessage(null)
            }, 5000)
        }
    }

    const handleLogout = () => {
        console.log('logging out')
        window.localStorage.clear()
        window.location.reload()
    }

    const handleAddBlog = async (event, blogToAdd) => {
        event.preventDefault()
        const addedBlog = await blogService.create(blogToAdd)
        setBlogs(blogs.concat(addedBlog))
        setErrorMessage(`a new blog ${addedBlog.title} by ${addedBlog.author} added`)
        setTimeout(() => {
            setErrorMessage(null)
        }, 5000)
    }

    const handleLike = async (blogToUpdate) => {
        console.log('liked', blogToUpdate.title)
        const newBlogData = {
            user: blogToUpdate.user,
            likes: blogToUpdate.likes + 1,
            author: blogToUpdate.author,
            title: blogToUpdate.title,
            url: blogToUpdate.url
        }
        const updatedBlog = await blogService.update(blogToUpdate.id, newBlogData)
        const newBlogs = [...blogs]
        setBlogs(newBlogs.map(blog =>
            blog.id === updatedBlog.id
                ? updatedBlog
                : blog
        ))
    }

    const handleDelete = (blogToDelete) => {
        if (window.confirm('Remove ' + blogToDelete.title + ' by ' + blogToDelete.author + '?')) {
            console.log('delete', blogToDelete.id)
            blogService
                .deleteBlog(blogToDelete.id)
                .then(() => {
                    setBlogs([...blogs].filter((p) => p.id !== blogToDelete.id))
                })
        } else {
            console.log('dont delete')
        }
    }


    if (user === null) {
        return (
            <div>
                <Notification message={errorMessage} />
                <LoginForm
                    username={username} setUsername={setUsername}
                    password={password} setPassword={setPassword}
                    handleLogin={handleLogin} />
            </div>
        )
    }

    return (
        <div>
            <Notification message={errorMessage} />
            <h2>blogs</h2>
            <p>{user.name} logged in
                <button onClick={handleLogout}>logout</button></p>
            <Togglable buttonLabel="create new blog" closingButtonLabel="cancel">
                <AddBlogForm
                    handleAddBlog={handleAddBlog}
                //user={user}
                />
            </Togglable>
            {[...blogs]
                .sort((a, b) => b.likes - a.likes)
                .map(blog =>
                    <Blog key={blog.id} blog={blog} /* likesGiven={likesGiven} setLikesGiven={setLikesGiven} */ handleLike={handleLike} handleDelete={handleDelete} user={user} />
                )}
        </div>
    )
}

export default App