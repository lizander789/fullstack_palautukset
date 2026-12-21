import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

const standardUser = {
    username: 'test user 2',
    name: 'test',
}

const standardBlog = {

    title: 'test blog',
    author: 'AAAA',
    url: 'urlhere',
    likes: 11,
    user: standardUser

}

test('renders title and author', () => {



    render(<Blog blog={standardBlog} user={standardUser} />)

    const element = screen.getByText('test blog AAAA')
    expect(element).toBeDefined()
})

/* test('renders url, likes and user if "show" is clicked', async () => {

    //const mockHandler = vi.fn()


    render(<Blog blog={standardBlog} user={standardUser} />)

    const user = userEvent.setup()
    const button = screen.getByText('view')
    await user.click(button)

    const elementUrl = screen.getByText('urlhere')
    expect(elementUrl).toBeDefined()

    const elementLikes = screen.getByText('11')
    expect(elementLikes).toBeDefined()

    const elementUser = screen.getByText('test')
    expect(elementUser).toBeDefined()
}) */

test('clicking the like button twice calls event handler twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={standardBlog} user={standardUser} handleLike={mockHandler} />)

    const user = userEvent.setup()
    /* const viewButton = screen.getByText('view')
    await user.click(viewButton) */

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
})

test('blog info is shown when not logged in, but not buttons', async() => {
    render(<Blog blog={standardBlog} user={null} /> )

    const elementUrl = screen.getByText('urlhere')
    expect(elementUrl).toBeDefined()

    const elementLikes = screen.getByText('11')
    expect(elementLikes).toBeDefined()

    const likeButtons = screen.queryAllByText('like')
    const deleteButtons = screen.queryAllByText('remove')

    expect(likeButtons).toHaveLength(0)
    expect(deleteButtons).toHaveLength(0)
})

test('when logged in and viewing someone elses post, show like button but not delete button', async() => {
    const otherUser = {
        username : 'someone else',
        name: 'not you'
    }

    render(<Blog blog={standardBlog} user={otherUser} /> )

    const likeButtons = screen.queryAllByText('like')
    const deleteButtons = screen.queryAllByText('remove')

    expect(likeButtons).toHaveLength(1)
    expect(deleteButtons).toHaveLength(0)
})

test('creator can see everything :>', async() => {
    render(<Blog blog={standardBlog} user={standardUser} /> )

    const likeButtons = screen.queryAllByText('like')
    const deleteButtons = screen.queryAllByText('remove')

    expect(likeButtons).toHaveLength(1)
    expect(deleteButtons).toHaveLength(1)
})