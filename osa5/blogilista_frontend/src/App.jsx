import { useState, useEffect } from 'react'
import loginService from './services/login'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import AddBlogForm from './components/AddBlogForm'
import blogService from './services/blogs'
import Togglable from './components/Togglable'
import './index.css'
import Notification from './components/Notification'
import {
    Routes, Route, Link, useNavigate, useMatch
} from 'react-router-dom'

const App = () => {
    const [blogs, setBlogs] = useState([])
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [user, setUser] = useState(null)
    const [errorMessage, setErrorMessage] = useState(null)
    //const [likesGiven, setLikesGiven] = useState(0)

    const navigate = useNavigate()
    const match = useMatch('/blogs/:id')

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
        navigate('/')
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
                    navigate('/')
                })
        } else {
            console.log('dont delete')
        }
    }

    const padding = {
        padding: 5
    }

    const blog = match
        ? blogs.find(blog => blog.id === match.params.id)
        : null

    /*  if (user === null) {
        return (
            <div>
                <Notification message={errorMessage} />
                <LoginForm
                    username={username} setUsername={setUsername}
                    password={password} setPassword={setPassword}
                    handleLogin={handleLogin} />
            </div>
        )
    } */

    return (
        <div>
            <div>
                <Link style={padding} to="/">blogs</Link>
                {user !== null ? <Link style={padding} to="/create">new blog</Link> : null }
                {user === null ? <Link style={padding} to="/login">login</Link> : <button onClick={handleLogout}>logout</button> }
            </div>


            <Notification message={errorMessage} />
            <Routes>
                <Route path="/blogs/:id" element={
                    <Blog blog={blog} handleLike={handleLike} handleDelete={handleDelete} user={user} />
                } />
                <Route path="/login" element={
                    <LoginForm
                        username={username} setUsername={setUsername}
                        password={password} setPassword={setPassword}
                        handleLogin={handleLogin} />
                }/>
                <Route path='/' element= {
                    <div>
                        <h2>blogs</h2>
                        <ul>
                            { [...blogs]
                                .sort((a, b) => b.likes - a.likes)
                                .map(blog =>
                                    <li key = {blog.id}><Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link> </li>
                                )}
                        </ul>
                    </div>}/>
                <Route path='/create' element= {
                    <AddBlogForm
                        handleAddBlog={handleAddBlog}
                        //user={user}
                    />
                } />



                {/* <div>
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
                            <Blog key={blog.id} blog={blog}  handleLike={handleLike} handleDelete={handleDelete} user={user} />
                        )}
                </div> */}
            </Routes>
        </div>
    )
}

export default App