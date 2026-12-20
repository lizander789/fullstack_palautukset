import Togglable from './Togglable'
import BlogService from '../services/blogs'

const blogStyle = {
  paddingTop: 10,
  paddingLeft: 2,
  border: 'solid',
  borderWidth: 1,
  marginBottom: 5
}

const handleLike = (blogToUpdate, blogs, setBlogs) => {
  console.log('liked', blogToUpdate.title)
  const newBlogData = {
    user: blogToUpdate.user,
    likes: blogToUpdate.likes + 1,
    author: blogToUpdate.author,
    title: blogToUpdate.title,
    url: blogToUpdate.url
  }
  BlogService.update(blogToUpdate.id, newBlogData)
  setBlogs(blogs =>
    blogs.map(blog =>
      blog.id === blogToUpdate.id
        ? { ...blog, likes: blog.likes + 1 }
        : blog
    )
  )
}

const handleDelete = (blogToDelete, blogs, setBlogs) => {
  if (window.confirm('Remove ' + blogToDelete.title + ' by ' + blogToDelete.author + '?')) {
    console.log('delete', blogToDelete.id)
    BlogService
      .deleteBlog(blogToDelete.id)
      .then(() => {
        setBlogs([...blogs].filter((p) => p.id !== blogToDelete.id))
      })
  } else {
    console.log('dont delete')
  }
}

const Blog = (props) => (


  <div style={blogStyle}>
    {props.blog.title} {props.blog.author}
    <Togglable buttonLabel="view" closingButtonLabel="hide">
      <p>{props.blog.url}</p>
      <p>{props.blog.likes} <button onClick={() => handleLike(props.blog, props.blogs, props.setBlogs)}>like</button></p>
      <p>{props.blog.user.name}</p>
      {props.blog.user.username === props.user.username && (
        <p>
          <button onClick={() => handleDelete(props.blog, props.blogs, props.setBlogs)}>
            remove
          </button>
        </p>
      )}
    </Togglable>
  </div>
)

export default Blog