function MyParcelsPage() {
  return (
    <section className="parcels-page">
      <div className="page-heading">
        <span className="overline"><span className="overline-line" /> YOUR DELIVERY DASHBOARD</span>
        <h1>My parcels</h1>
        <p>All your deliveries, together in one place.</p>
      </div>

      <div className="panel empty-state">
        <div className="empty-icon" aria-hidden="true">↗</div>
        <h2>Your parcels will show up here</h2>
        <p>Once connected to the parcel service, your current deliveries will appear here.</p>
      </div>
    </section>
  )
}

export default MyParcelsPage
