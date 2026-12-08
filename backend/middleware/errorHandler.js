function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((item) => item.message)
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    })
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0]
    return res.status(409).json({
      success: false,
      message: field ? `${field} already exists` : 'Duplicate value',
    })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${error.path}`,
    })
  }

  const status = error.statusCode || error.status || 500
  const message = status >= 500 ? 'Internal server error' : error.message

  if (status >= 500) {
    console.error(error)
  }

  return res.status(status).json({ success: false, message })
}

module.exports = errorHandler
