import { DashboardShell } from "@/components/DashboardShell";

export default function DashboardPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Dashboard</div>
        <h1 className="pageTitle">Customer account center.</h1>
        <p className="lead">A polished V20 account shell that is ready to be upgraded into real auth + database-backed flows in V21.</p>
      </section>
      <section className="section">
        <DashboardShell />
      </section>
    </main>
  );
}
