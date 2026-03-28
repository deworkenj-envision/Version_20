import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container heroGrid">
          <div>
            <div className="eyebrow">V20 premium storefront</div>
            <h1 className="headline">Sell print products with a cleaner, smarter SaaS foundation.</h1>
            <p className="lead">
              This V20 build gives you a polished multi-page storefront, quote calculator, login screen, and customer dashboard shell.
              It is set up to be the stable base for V21 payments, saved designs, admin tools, and production workflows.
            </p>
            <div className="ctaRow" style={{ marginTop: 22 }}>
              <Link href="/pricing" className="btn">Build a quote</Link>
              <Link href="/dashboard" className="btnGhost">View dashboard</Link>
            </div>
            <div className="stats">
              <div className="stat"><strong>4</strong><span className="muted">Core product types</span></div>
              <div className="stat"><strong>24/7</strong><span className="muted">Quote generation</span></div>
              <div className="stat"><strong>V21</strong><span className="muted">Upgrade path ready</span></div>
            </div>
          </div>
          <div className="glass heroCard">
            <div className="kicker">Inside this build</div>
            <h3>Deployment-ready structure</h3>
            <div className="card" style={{ marginTop: 14 }}>
              <h3>Storefront pages</h3>
              <p>Home, products, pricing, login, and dashboard pages are already scaffolded with a premium visual system.</p>
            </div>
            <div className="card" style={{ marginTop: 14 }}>
              <h3>Quote engine</h3>
              <p>A solid pricing model powers real-time estimates and can be expanded into advanced rule-based pricing.</p>
            </div>
            <div className="card" style={{ marginTop: 14 }}>
              <h3>V21-ready architecture</h3>
              <p>Prepared for Stripe, database persistence, customer accounts, artwork storage, and order tracking.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3">
            <div className="card"><h3>Premium UI</h3><p>Luxury-inspired gradients, glass panels, and a clean responsive layout that feels more sellable than a starter template.</p></div>
            <div className="card"><h3>Modular build</h3><p>Pages and components are separated cleanly, making the next upgrade cycle faster and safer.</p></div>
            <div className="card"><h3>Fast handoff</h3><p>Push this to GitHub and import to Vercel to start from a better base right away.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
