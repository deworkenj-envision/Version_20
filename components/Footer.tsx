export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="glass" style={{ padding: 24 }}>
          <strong>V20 is deployment-ready.</strong>
          <p className="muted" style={{ marginBottom: 0 }}>
            This version includes the storefront, pricing flow, login shell, and dashboard shell. V21 adds live payments,
            persistence, saved designs, and real order operations.
          </p>
        </div>
      </div>
    </footer>
  );
}
