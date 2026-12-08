const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Customer = require('../models/Customer')
const asyncHandler = require('../utils/asyncHandler')
const httpError = require('../utils/httpError')

function publicCustomer(customer) {
  return {
    _id: customer._id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    role: customer.role,
  }
}

const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body || {}

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !email.trim() ||
    typeof password !== 'string' ||
    !password
  ) {
    throw httpError(400, 'name, email, and password are required')
  }

  const normalizedEmail = email.trim().toLowerCase()
  const existingCustomer = await Customer.findOne({ email: normalizedEmail })

  if (existingCustomer) {
    throw httpError(409, 'Email is already registered')
  }

  const hashedPassword = await bcrypt.hash(password, 12)
  const customer = await Customer.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    phone: typeof phone === 'string' ? phone.trim() : '',
    role: 'customer',
  })

  return res.status(201).json({
    success: true,
    customer: publicCustomer(customer),
  })
})

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {}

  if (typeof email !== 'string' || typeof password !== 'string') {
    throw httpError(400, 'email and password are required')
  }

  const customer = await Customer.findOne({
    email: email.trim().toLowerCase(),
  }).select('+password')

  if (!customer || !(await bcrypt.compare(password, customer.password))) {
    throw httpError(401, 'Invalid email or password')
  }

  const token = jwt.sign(
    { id: customer._id.toString(), role: customer.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  )

  return res.status(200).json({
    success: true,
    token,
    customer: publicCustomer(customer),
  })
})

module.exports = { register, login }
