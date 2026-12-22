import { useState } from 'react'
import { TextField, Button } from '@mui/material'

const AddBlogForm = (props) => {
    const [blogTitle, setBlogTitle] = useState('')
    const [blogAuthor, setBlogAuthor] = useState('')
    const [blogUrl, setBlogUrl] = useState('')

    const onSubmit = (event) => {
        const blogToAdd = {
            title: blogTitle,
            author: blogAuthor,
            url: blogUrl,
        }
        props.handleAddBlog(event, blogToAdd)
        setBlogTitle('')
        setBlogAuthor('')
        setBlogUrl('')
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <TextField
                        label = "title:"
                        value={blogTitle}
                        onChange={({ target }) => setBlogTitle(target.value)}
                    />
                </div>
                <div>
                    <TextField
                        label = 'author:'
                        value={blogAuthor}
                        onChange={({ target }) => setBlogAuthor(target.value)}
                    />
                </div>
                <div>
                    <TextField
                        label = 'url:'
                        value={blogUrl}
                        onChange={({ target }) => setBlogUrl(target.value)}
                    />
                </div>
                <Button type="submit" variant="contained" style={{ marginTop: 10 }}>create</Button>
            </form>
        </div>
    )
}

export default AddBlogForm