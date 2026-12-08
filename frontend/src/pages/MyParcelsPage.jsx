import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ParcelCard from '../components/ParcelCard.jsx'
import { useAuth } from '../context/useAuth.js'
import { apiRequest } from '../api/client.js'

const STATUS_FILTERS = [
  { value: 'all', label: 'All parcels' },
  { value: 'booked', label: 'Booked' },
  { value: 'in-transit', label: 'In transit' },
  { value: 'out-for-delivery', label: 'Out for delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
]

function MyParcelsPage() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()
  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [cancellingId, setCancellingId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadParcels() {
      setLoading(true)
      setError('')

      try {
        const { response, payload } = await apiRequest('/api/v1/parcels/my', {
          token,
          signal: controller.signal,
        })

        if (!active) return

        if (response.status === 401) {
          logout()
          navigate('/', { replace: true })
          return
        }

        if (!response.ok || !Array.isArray(payload.parcels)) {
          throw new Error('Unable to load parcels')
        }

        setParcels(payload.parcels)
      } catch {
        if (active) {
          setError('Unable to load your parcels. Please try again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadParcels()

    return () => {
      active = false
      controller.abort()
    }
  }, [logout, navigate, token])

  async function handleCancel(trackingId) {
    const parcel = parcels.find((item) => item.trackingId === trackingId)

    if (cancellingId) {
      return
    }

    setActionError('')

    if (!parcel?._id) {
      setActionError('Unable to cancel parcel. Please try again.')
      return
    }

    setCancellingId(parcel._id)

    try {
      const { response, payload } = await apiRequest(
        `/api/v1/parcels/${encodeURIComponent(parcel._id)}/cancel`,
        { method: 'PATCH', token },
      )

      if (response.status === 401) {
        logout()
        navigate('/', { replace: true })
        return
      }

      if (!response.ok || !payload.parcel?._id) {
        throw new Error('Unable to cancel parcel')
      }

      setParcels((current) =>
        current.map((item) =>
          item._id === parcel._id ? payload.parcel : item,
        ),
      )
    } catch {
      setActionError('Unable to cancel parcel. Please try again.')
    } finally {
      setCancellingId(null)
    }
  }

  const filteredParcels = statusFilter === 'all'
    ? parcels
    : parcels.filter((parcel) => parcel.status === statusFilter)

  return (
    <section className="parcels-page">
      <div className="page-heading">
        <span className="overline"><span className="overline-line" /> YOUR DELIVERY DASHBOARD</span>
        <h1>My parcels</h1>
        <p>All your deliveries, together in one place.</p>
      </div>

      <div className="parcels-toolbar">
        <span className="eyebrow">FILTER BY STATUS</span>
        <label className="filter-control">
          <span className="visually-hidden">Filter parcels by status</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            {STATUS_FILTERS.map((filter) => (
              <option key={filter.value} value={filter.value}>
                {filter.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="error-banner" role="alert">{error}</p>}
      {actionError && <p className="error-banner" role="alert">{actionError}</p>}

      {loading ? (
        <div className="panel loading-state" role="status">Loading your parcels…</div>
      ) : error ? null : parcels.length === 0 ? (
        <div className="panel empty-state">
          <div className="empty-icon" aria-hidden="true">↗</div>
          <h2>Your parcels will show up here</h2>
          <p>Once you book a delivery, its tracking details will appear here.</p>
        </div>
      ) : filteredParcels.length === 0 ? (
        <div className="panel empty-state compact-empty">
          <h2>No {statusFilter} parcels</h2>
          <p>Try another status filter to see your deliveries.</p>
        </div>
      ) : (
        <div className="parcel-list">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
              isCancelling={cancellingId === parcel._id}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default MyParcelsPage
