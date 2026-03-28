import { QuoteCalculator } from "@/components/QuoteCalculator";

export default function PricingPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Pricing</div>
        <h1 className="pageTitle">Dynamic print pricing calculator.</h1>
        <p className="lead">This is the core of the V20 flow: premium UI plus a working quote engine you can extend in V21.</p>
      </section>
      <section className="section">
        <QuoteCalculator />
      </section>
    </main>
  );
}
