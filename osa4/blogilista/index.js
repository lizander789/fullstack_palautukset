const app = require('./app') // varsinainen Express-sovellus
const config = require('./utils/config')
const logger = require('./utils/logger')

const PORT = config.PORT //portin kuuntelu
app.listen(PORT, () => {
    logger.info(`Server running on port ${config.PORT}`)
})