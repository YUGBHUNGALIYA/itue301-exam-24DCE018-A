import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { apiRequest } from '../api/client.js'
import { useAuth } from '../context/useAuth.js'

function LoginPage() {
  const { token, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (token) {
    return <Navigate to="/book" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const { response, payload } = await apiRequest('/api/v1/auth/login', {
        method: 'POST',
        body: { email, password },
      })

      if (!response.ok || !payload.token || !payload.customer) {
        throw new Error(payload.message || 'Unable to sign in. Please try again.')
      }

      login({
        customer: payload.customer,
        token: payload.token,
        role: payload.customer.role || payload.role,
      })
    } catch (requestError) {
      setError(
        requestError instanceof Error && requestError.message !== 'Failed to fetch'
          ? requestError.message
          : 'Unable to reach the sign-in service. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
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

        {error && <p className="error-banner" role="alert">{error}</p>}
        <button className="primary-button full-width" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">→</span>
        </button>
        <p className="preview-note">Your sign-in session stays in memory for this browser tab.</p>
      </form>
    </section>
  )
}

export default LoginPage
