const { randomInt } = require('node:crypto')
const Customer = require('../models/Customer')
const Hub = require('../models/Hub')
const Parcel = require('../models/Parcel')
const parcelEvents = require('../services/parcelNotifications')
const asyncHandler = require('../utils/asyncHandler')
const httpError = require('../utils/httpError')

const STATUS_FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered']

function createTrackingId() {
  return `SP${Date.now()}${randomInt(1000, 10000)}`
}

const createParcel = asyncHandler(async (req, res) => {
  const { originHubId, destinationCity, weightKg } = req.body
  const serviceType = req.body.serviceType || 'standard'
  const hub = await Hub.findById(originHubId)

  if (!hub || !hub.isOperational) {
    throw httpError(400, 'Origin hub does not exist or is not operational')
  }

  const customer = await Customer.findById(req.user.id)

  if (!customer) {
    throw httpError(401, 'Customer account no longer exists')
  }

  const multiplier = serviceType === 'express' ? 1.5 : 1
  const charge = Math.round((50 + 20 * weightKg) * multiplier)
  const parcel = await Parcel.create({
    trackingId: createTrackingId(),
    customerId: customer._id,
    originHubId: hub._id,
    destinationCity: destinationCity.trim(),
    weightKg,
    serviceType,
    charge,
    status: 'booked',
  })

  res.once('finish', () => {
    parcelEvents.emit('parcelBooked', {
      trackingId: parcel.trackingId,
      customerId: customer._id.toString(),
    })
  })

  return res.status(201).json({ success: true, parcel })
})

const listMyParcels = asyncHandler(async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 })
    .populate('originHubId', 'name city')

  return res.status(200).json({ success: true, parcels })
})

const cancelParcel = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id)

  if (!parcel) {
    throw httpError(404, 'Parcel not found')
  }

  if (parcel.customerId.toString() !== req.user.id) {
    throw httpError(403, 'You can only cancel your own parcels')
  }

  if (parcel.status !== 'booked') {
    throw httpError(400, 'Only booked parcels can be cancelled')
  }

  parcel.status = 'cancelled'
  await parcel.save()

  return res.status(200).json({ success: true, parcel })
})

const updateParcelStatus = asyncHandler(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id)

  if (!parcel) {
    throw httpError(404, 'Parcel not found')
  }

  const nextStatus = req.body?.status
  const currentIndex = STATUS_FLOW.indexOf(parcel.status)
  const nextIndex = STATUS_FLOW.indexOf(nextStatus)

  if (currentIndex === -1 || nextIndex !== currentIndex + 1) {
    throw httpError(400, 'Parcel status must move forward by one step')
  }

  parcel.status = nextStatus
  await parcel.save()

  return res.status(200).json({ success: true, parcel })
})

module.exports = {
  createParcel,
  listMyParcels,
  cancelParcel,
  updateParcelStatus,
}
