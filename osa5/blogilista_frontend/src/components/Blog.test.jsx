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

test('renders url, likes and user if "show" is clicked', async () => {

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
})

test('clicking the button twice calls event handler twice', async () => {
    const mockHandler = vi.fn()

    render(<Blog blog={standardBlog} user={standardUser} handleLike={mockHandler} />)

    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
})