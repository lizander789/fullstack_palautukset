//import Togglable from './Togglable'
//import BlogService from '../services/blogs'

/* const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
} */

const Blog = (props) => {
    if (!props.blog) {
        return null
    }

    return (
        <div /* style={blogStyle} */ className='blog'>
            <h2>{props.blog.title} {props.blog.author}</h2>
            {/* <Togglable buttonLabel="view" closingButtonLabel="hide"> */}
            <p>{props.blog.url}</p>
            <p className="likes">{props.blog.likes} {props.user !== null &&(<button onClick={() => props.handleLike(props.blog)}>like</button>)}</p>
            <p>{props.blog.user.name}</p>
            {props.user !== null && props.blog.user.username === props.user.username && (
                <p>
                    <button onClick={() => props.handleDelete(props.blog)}>
            remove
                    </button>
                </p>
            )}
            {/* </Togglable> */}
        </div>
    )}

export default Blog