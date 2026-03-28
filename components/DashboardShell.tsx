export function DashboardShell() {
  const orders = [
    { id: "PLX-2048", item: "Luxury Business Cards", status: "In Production", amount: "$128.00" },
    { id: "PLX-2051", item: "Real Estate Flyers", status: "Shipped", amount: "$212.50" },
    { id: "PLX-2055", item: "Vinyl Banner", status: "Awaiting Artwork", amount: "$89.00" }
  ];

  return (
    <div className="dashboardGrid">
      <aside className="glass sidebar">
        <strong>Customer dashboard</strong>
        <div style={{ marginTop: 14 }}>
          <a className="sideLink active" href="#">Overview</a>
          <a className="sideLink" href="#">Orders</a>
          <a className="sideLink" href="#">Saved Quotes</a>
          <a className="sideLink" href="#">Artwork</a>
          <a className="sideLink" href="#">Billing</a>
        </div>
      </aside>

      <div style={{ display: "grid", gap: 18 }}>
        <div className="glass" style={{ padding: 22 }}>
          <div className="kicker">Account snapshot</div>
          <h2 style={{ marginBottom: 6 }}>Welcome back, John</h2>
          <p className="muted">This V20 dashboard is a polished shell ready for real auth, database storage, and live order states in V21.</p>
          <div className="stats">
            <div className="stat"><strong>12</strong><span className="muted">Orders</span></div>
            <div className="stat"><strong>4</strong><span className="muted">Saved quotes</span></div>
            <div className="stat"><strong>2</strong><span className="muted">Pending approvals</span></div>
          </div>
        </div>

        <div className="glass" style={{ padding: 22 }}>
          <div className="notice">V21 upgrade target: connect payments, artwork uploads, and true order tracking events.</div>
          <h3>Recent orders</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Product</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.item}</td>
                  <td>{order.status}</td>
                  <td>{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
