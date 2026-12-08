import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function LoginPage() {
  const { token, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (token) {
    return <Navigate to="/book" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    login({
      customer: { name: email.split('@')[0], email },
      token: 'preview-session',
      role: 'customer',
    })
  }

  return (
    <section className="login-layout">
      <div className="login-copy">
        <span className="overline"><span className="overline-line" /> COURIER, MADE CLEAR</span>
        <h1>Your parcel.<br /><span>Every step.</span></h1>
        <p>Book a delivery in minutes and keep every shipment in sight, from pickup to doorstep.</p>
        <div className="login-trust">
          <span className="trust-icon" aria-hidden="true">✓</span>
          <span>Reliable delivery, with updates that keep you moving.</span>
        </div>
      </div>

      <form className="panel login-panel" onSubmit={handleSubmit}>
        <span className="eyebrow">WELCOME TO SWIFTPARCEL</span>
        <h2>Sign in to continue</h2>
        <p className="panel-intro">Access your bookings and delivery updates.</p>

        <label className="field">
          <span>Email address</span>
          <input
            autoComplete="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            autoComplete="current-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
        </label>

        <button className="primary-button full-width" type="submit">Sign in <span aria-hidden="true">→</span></button>
        <p className="preview-note">
          Preview sign-in for Task 1. Secure API authentication will be connected in Task 3.
        </p>
      </form>
    </section>
  )
}

export default LoginPage
