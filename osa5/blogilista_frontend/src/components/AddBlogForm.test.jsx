import { render, screen } from '@testing-library/react'
import AddBlogForm from './AddBlogForm'
import userEvent from '@testing-library/user-event'

test('adding a blog calls correct event handler', async () => {
    const mockHandler = vi.fn()

    render(<AddBlogForm handleAddBlog={mockHandler} />)

    const user = userEvent.setup()
    const button = screen.getByText('create')
    await user.click(button)

    expect(mockHandler.mock.calls).toHaveLength(1)
})