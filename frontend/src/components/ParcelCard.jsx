const STATUS_COLORS = {
  booked: 'blue',
  'in-transit': 'orange',
  'out-for-delivery': 'purple',
  delivered: 'green',
  cancelled: 'grey',
}

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
  isCancelling = false,
}) {
  const statusColor = STATUS_COLORS[status] || 'grey'

  return (
    <article className="parcel-card">
      <div className="parcel-card-top">
        <div>
          <span className="eyebrow">TRACKING ID</span>
          <h3>{trackingId}</h3>
        </div>
        <span className={`status-pill status-${statusColor}`}>
          <span className="status-dot" aria-hidden="true" />
          {status}
        </span>
      </div>

      <div className="parcel-details">
        <div>
          <span className="eyebrow">DESTINATION</span>
          <strong>{destinationCity}</strong>
        </div>
        <div>
          <span className="eyebrow">WEIGHT</span>
          <strong>{weightKg} kg</strong>
        </div>
        <div>
          <span className="eyebrow">SERVICE</span>
          <strong>
            {serviceType}
            {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          </strong>
        </div>
        <div>
          <span className="eyebrow">CHARGE</span>
          <strong>₹{charge}</strong>
        </div>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            className="cancel-button"
            type="button"
            disabled={isCancelling}
            onClick={() => onCancel?.(trackingId)}
          >
            {isCancelling ? 'Cancelling…' : 'Cancel parcel'}
          </button>
        </div>
      )}
    </article>
  )
}

export default ParcelCard
