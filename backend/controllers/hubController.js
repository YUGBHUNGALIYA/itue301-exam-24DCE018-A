const Hub = require('../models/Hub')
const { cacheHubs, getCachedHubs, invalidateHubs } = require('../services/cache')
const asyncHandler = require('../utils/asyncHandler')
const httpError = require('../utils/httpError')

const listHubs = asyncHandler(async (req, res) => {
  const cachedHubs = getCachedHubs()

  if (cachedHubs !== undefined) {
    res.set('X-Cache', 'HIT')
    return res.status(200).json({ success: true, hubs: cachedHubs })
  }

  const hubs = await Hub.find().sort({ name: 1 }).lean()
  cacheHubs(hubs)
  res.set('X-Cache', 'MISS')
  return res.status(200).json({ success: true, hubs })
})

const toggleHubOperational = asyncHandler(async (req, res) => {
  const hub = await Hub.findById(req.params.id)

  if (!hub) {
    throw httpError(404, 'Hub not found')
  }

  hub.isOperational = !hub.isOperational
  await hub.save()
  invalidateHubs()

  return res.status(200).json({ success: true, hub })
})

module.exports = { listHubs, toggleHubOperational }
