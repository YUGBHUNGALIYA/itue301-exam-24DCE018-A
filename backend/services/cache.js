const NodeCache = require('node-cache')

const HUBS_CACHE_KEY = 'hubs:list'
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 })

function getCachedHubs() {
  return cache.get(HUBS_CACHE_KEY)
}

function cacheHubs(hubs) {
  cache.set(HUBS_CACHE_KEY, hubs)
}

function invalidateHubs() {
  cache.del(HUBS_CACHE_KEY)
}

module.exports = { cacheHubs, getCachedHubs, invalidateHubs }
