const _ = require('lodash')

const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return (
        blogs.reduce(
            (totalLikes, nextBlog) => totalLikes + nextBlog.likes, 0)
    )
}

const favoriteBlog = (blogs) => {
    return (
        blogs.reduce((max, blog) => {
            return !max || blog.likes > max.likes ? blog : max
        }, null)
    )
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) return null

    const counts = _.countBy(blogs, 'author')

    const authors = Object.entries(counts).map(([author, blogs]) => ({
        author,
        blogs
    }))

    return _.maxBy(authors, 'blogs')

}

const mostLikes = (blogs) => {
    if (blogs.length === 0) return null

    const groupedBlogs = _.groupBy(blogs, 'author')
    const authors = Object.entries(groupedBlogs).map(([author, blogs]) => ({
        author,
        likes: _.sumBy(blogs, 'likes')
    }))
    return _.maxBy(authors, 'likes')
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog,
    mostBlogs,
    mostLikes
}

