const path = require('node:path')
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') })

const mongoose = require('mongoose')
const Hub = require('./models/Hub')

const hubs = [
  {
    name: 'Surat Main Hub',
    city: 'Surat',
    pincode: '395001',
    isOperational: true,
  },
  {
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Vadodara Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: false,
  },
]

async function seedHubs() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI must be set in the root .env file')
  }

  await mongoose.connect(process.env.MONGO_URI)

  await Hub.bulkWrite(
    hubs.map((hub) => ({
      updateOne: {
        filter: { pincode: hub.pincode },
        update: { $set: hub },
        upsert: true,
      },
    })),
  )

  console.log(`Seeded ${hubs.length} hubs`)
}

seedHubs()
  .catch((error) => {
    console.error(`Hub seeding failed: ${error.message}`)
    process.exitCode = 1
  })
  .finally(() => mongoose.disconnect())
