const Hub = require('../models/Hub')
const asyncHandler = require('../utils/asyncHandler')
const httpError = require('../utils/httpError')

const listHubs = asyncHandler(async (req, res) => {
  const hubs = await Hub.find().sort({ name: 1 })
  return res.status(200).json({ success: true, hubs })
})

const toggleHubOperational = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id)

  if (!hub) {
    throw httpError(404, 'Hub not found')
  }

  hub.isOperational = !hub.isOperational
  await hub.save()

  return res.status(200).json({ success: true, hub })
})

module.exports = { listHubs, toggleHubOperational }
