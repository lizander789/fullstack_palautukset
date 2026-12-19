import { useState, useEffect } from 'react'
import loginService from './services/login'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import AddBlogForm from './components/AddBlogForm'
import blogService from './services/blogs'
import './index.css'
import Notification from './components/Notification'


const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const [blogTitle, setBlogTitle] = useState('')
  const [blogAuthor, setBlogAuthor] = useState('')
  const [blogUrl, setBlogUrl] = useState('')

  useEffect(() => {  //haetaan blogit
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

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
    console.log("logging out")
    window.localStorage.clear()
    window.location.reload()
  }

  const handleAddBlog = (event) => {
    event.preventDefault()
    const blogToAdd = {
      title: blogTitle,
      author: blogAuthor,
      url: blogUrl
    }
    blogService.create(blogToAdd)
    setBlogs(blogs.concat(blogToAdd))
    setErrorMessage(`a new blog ${blogToAdd.title} by ${blogToAdd.author} added`)
    setTimeout(() => {
      setErrorMessage(null)
    }, 5000)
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
      <AddBlogForm
        blogTitle={blogTitle} setBlogTitle={setBlogTitle}
        blogAuthor={blogAuthor} setBlogAuthor={setBlogAuthor}
        blogUrl={blogUrl} setBlogUrl={setBlogUrl}
        handleAddBlog={handleAddBlog}
      />
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
    </div>
  )
}

export default App