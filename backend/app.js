const cors = require('cors')
const express = require('express')
const authRoutes = require('./routes/authRoutes')
const hubRoutes = require('./routes/hubRoutes')
const parcelRoutes = require('./routes/parcelRoutes')
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')
const requestLogger = require('./middleware/requestLogger')

const app = express()

app.use(requestLogger)
app.use(express.json({ limit: '20kb' }))
app.use(cors({ exposedHeaders: ['X-Cache'] }))

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/hubs', hubRoutes)
app.use('/api/v1/parcels', parcelRoutes)

app.use(notFound)
app.use(errorHandler)

module.exports = app
