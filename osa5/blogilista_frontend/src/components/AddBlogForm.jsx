import { useState } from 'react'
//import blogService from '../services/blogs'

const AddBlogForm = (props) => {
    const [blogTitle, setBlogTitle] = useState('')
    const [blogAuthor, setBlogAuthor] = useState('')
    const [blogUrl, setBlogUrl] = useState('')

    /*  const handleAddBlog = (event) => {
       event.preventDefault()
       const blogToAdd = {
         title: blogTitle,
         author: blogAuthor,
         url: blogUrl,
         //  user: {
                   // name: name
               // } 
       }
       blogService.create(blogToAdd)
       props.setBlogs(props.blogs.concat(blogToAdd))
       props.setErrorMessage(`a new blog ${blogToAdd.title} by ${blogToAdd.author} added`)
       setTimeout(() => {
         props.setErrorMessage(null)
       }, 5000)
     } */

    const onSubmit = (event) => {
        const blogToAdd = {
            title: blogTitle,
            author: blogAuthor,
            url: blogUrl,
            //  user: {
            // name: name
            // } 
        }
        props.handleAddBlog(event, blogToAdd)
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <label>
                        title:
                        <input
                            type="text"
                            value={blogTitle}
                            onChange={({ target }) => setBlogTitle(target.value)}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        author:
                        <input
                            type="text"
                            value={blogAuthor}
                            onChange={({ target }) => setBlogAuthor(target.value)}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        url:
                        <input
                            type="text"
                            value={blogUrl}
                            onChange={({ target }) => setBlogUrl(target.value)}
                        />
                    </label>
                </div>
                <button type="submit">create</button>
            </form>
        </div>
    )
}

export default AddBlogForm