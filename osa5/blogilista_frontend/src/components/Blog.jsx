//import Togglable from './Togglable'
//import BlogService from '../services/blogs'
import { Card, Button, CardContent, Link } from '@mui/material'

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
        <Card sx={{ margin: '1em' }} className='blog'>
            <CardContent>
                <h2>{props.blog.title}</h2>
                <h3>by {props.blog.author}</h3>
                {/* <Togglable buttonLabel="view" closingButtonLabel="hide"> */}
                <Link href={props.blog.url} underline="always">{props.blog.url}</Link>
                <p>Added by {props.blog.user.name}</p>
                <p className="likes">{props.blog.likes + ' likes'}
                    {props.user !== null &&(<Button sx={{ margin: '1em' }} variant="outlined" onClick={() => props.handleLike(props.blog)}>like</Button>)}
                    {props.user !== null && props.blog.user.username === props.user.username && (

                        <Button color='error' sx={{ margin: '1em' }} variant="outlined" onClick={() => props.handleDelete(props.blog)}>
            remove
                        </Button>

                    )}
                </p>
                {/* </Togglable> */}
            </CardContent>
        </Card>
    )}

export default Blog