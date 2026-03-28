export default function LoginPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Login</div>
        <h1 className="pageTitle">Sign in to your account.</h1>
        <p className="lead">This V20 screen is intentionally clean and ready to connect to Clerk, NextAuth, Supabase Auth, or your preferred auth provider.</p>
      </section>
      <section className="section">
        <div className="glass" style={{ padding: 24, maxWidth: 560 }}>
          <div className="field">
            <span>Email</span>
            <input className="input" placeholder="you@example.com" />
          </div>
          <div className="field" style={{ marginTop: 14 }}>
            <span>Password</span>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <div className="ctaRow" style={{ marginTop: 18 }}>
            <button className="btn">Sign in</button>
            <button className="btnGhost">Create account</button>
          </div>
        </div>
      </section>
    </main>
  );
}
