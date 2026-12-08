import { useState } from 'react'

function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState('')
  const [destinationCity, setDestinationCity] = useState('')
  const [weightKg, setWeightKg] = useState('1')
  const [serviceType, setServiceType] = useState('standard')

  const weight = Number(weightKg) || 0
  const estimate = Math.round((50 + 20 * weight) * (serviceType === 'express' ? 1.5 : 1))

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <section className="booking-layout">
      <div className="page-heading">
        <span className="overline"><span className="overline-line" /> SEND WITH SWIFTPARCEL</span>
        <h1>Book a parcel</h1>
        <p>Tell us where it’s going. We’ll take care of the rest.</p>
      </div>

      <div className="booking-grid">
        <form className="panel booking-panel" onSubmit={handleSubmit}>
          <div className="form-section-heading">
            <span className="step-number">01</span>
            <div>
              <h2>Delivery details</h2>
              <p>Enter the parcel and destination information.</p>
            </div>
          </div>

          <div className="form-fields">
            <label className="field">
              <span>Origin hub</span>
              <input
                type="text"
                value={originHubId}
                onChange={(event) => setOriginHubId(event.target.value)}
                placeholder="Enter origin hub"
                required
              />
            </label>

            <label className="field">
              <span>Destination city</span>
              <input
                type="text"
                value={destinationCity}
                onChange={(event) => setDestinationCity(event.target.value)}
                placeholder="e.g. Ahmedabad"
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Parcel weight</span>
                <div className="input-with-suffix">
                  <input
                    type="number"
                    min="0.1"
                    max="30"
                    step="0.1"
                    value={weightKg}
                    onChange={(event) => setWeightKg(event.target.value)}
                    required
                  />
                  <span>kg</span>
                </div>
              </label>

              <label className="field">
                <span>Service type</span>
                <select
                  value={serviceType}
                  onChange={(event) => setServiceType(event.target.value)}
                >
                  <option value="standard">Standard</option>
                  <option value="express">Express</option>
                </select>
              </label>
            </div>
          </div>

          <div className="estimate-box" aria-live="polite">
            <span>
              <span className="estimate-label">ESTIMATED CHARGE</span>
              <span className="estimate-rule">₹50 base + ₹20 per kg</span>
            </span>
            <strong>₹{estimate}</strong>
          </div>

          <button className="primary-button full-width" type="submit">
            Continue to booking <span aria-hidden="true">→</span>
          </button>
        </form>

        <aside className="booking-aside">
          <div className="aside-icon" aria-hidden="true">↗</div>
          <span className="eyebrow">SIMPLE, TRANSPARENT PRICING</span>
          <h2>A little more speed?</h2>
          <p>Choose Express for priority handling. The estimate updates instantly as you adjust your parcel details.</p>
          <div className="aside-divider" />
          <div className="price-line"><span>Standard</span><span>Base rate</span></div>
          <div className="price-line"><span>Express</span><span>1.5× base rate</span></div>
        </aside>
      </div>
    </section>
  )
}

export default BookParcelPage
