const path = require('node:path')
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') })

const app = require('./app')
const connectDatabase = require('./config/database')

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET must be set in the root .env file')
  }

  await connectDatabase()

  const port = Number(process.env.PORT) || 5000
  app.listen(port, () => {
    console.log(`SwiftParcel API listening on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error(`SwiftParcel API failed to start: ${error.message}`)
  process.exitCode = 1
})
