const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return (
        blogs.reduce(
            (totalLikes, nextBlog) => totalLikes + nextBlog.likes, 0)
    )
}

module.exports = {
    dummy,
    totalLikes
}