const AddBlogForm = (props) => {

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={props.handleAddBlog}>
                <div>
                    <label>
                        title:
                        <input
                            type="text"
                            value={props.blogTitle}
                            onChange={({ target }) => props.setBlogTitle(target.value)}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        author:
                        <input
                            type="text"
                            value={props.blogAuthor}
                            onChange={({ target }) => props.setBlogAuthor(target.value)}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        url:
                        <input
                            type="text"
                            value={props.blogUrl}
                            onChange={({ target }) => props.setBlogUrl(target.value)}
                        />
                    </label>
                </div>
                <button type="submit">create</button>
            </form>
        </div>
    )
}

export default AddBlogForm