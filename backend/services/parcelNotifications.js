const { EventEmitter } = require('node:events')

const parcelEvents = new EventEmitter()

parcelEvents.on('parcelBooked', ({ trackingId }) => {
  console.log(`[NOTIFY] done: ${trackingId}`)
})

module.exports = parcelEvents
