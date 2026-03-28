"use client";

import { useMemo, useState } from "react";
import { calculateQuote, ProductType } from "@/lib/pricing";

export function QuoteCalculator() {
  const [product, setProduct] = useState<ProductType>("business-cards");
  const [quantity, setQuantity] = useState(500);
  const [turnaround, setTurnaround] = useState<"standard" | "rush">("standard");
  const [coating, setCoating] = useState<"none" | "matte" | "gloss" | "soft-touch">("matte");
  const [size, setSize] = useState<"standard" | "large">("standard");

  const quote = useMemo(
    () => calculateQuote({ product, quantity, turnaround, coating, size }),
    [product, quantity, turnaround, coating, size]
  );

  return (
    <div className="calculator">
      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Dynamic pricing engine</div>
        <h2>Configure your print job</h2>
        <p className="muted">Fast quoting for a VistaPrint-style workflow, built as a solid V20 base.</p>

        <div className="formGrid" style={{ marginTop: 18 }}>
          <label className="field">
            <span>Product</span>
            <select className="select" value={product} onChange={(e) => setProduct(e.target.value as ProductType)}>
              <option value="business-cards">Business Cards</option>
              <option value="flyers">Flyers</option>
              <option value="postcards">Postcards</option>
              <option value="banners">Banners</option>
            </select>
          </label>

          <label className="field">
            <span>Quantity</span>
            <input className="input" type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
          </label>

          <label className="field">
            <span>Turnaround</span>
            <select className="select" value={turnaround} onChange={(e) => setTurnaround(e.target.value as "standard" | "rush") }>
              <option value="standard">Standard</option>
              <option value="rush">Rush</option>
            </select>
          </label>

          <label className="field">
            <span>Finish</span>
            <select className="select" value={coating} onChange={(e) => setCoating(e.target.value as typeof coating)}>
              <option value="none">None</option>
              <option value="matte">Matte</option>
              <option value="gloss">Gloss</option>
              <option value="soft-touch">Soft Touch</option>
            </select>
          </label>

          <label className="field">
            <span>Size</span>
            <select className="select" value={size} onChange={(e) => setSize(e.target.value as "standard" | "large") }>
              <option value="standard">Standard</option>
              <option value="large">Large / Premium</option>
            </select>
          </label>
        </div>
      </div>

      <div className="glass" style={{ padding: 22 }}>
        <div className="kicker">Live quote summary</div>
        <h2>${quote.total.toFixed(2)}</h2>
        <div className="summaryItem"><span className="muted">Subtotal</span><strong>${quote.subtotal.toFixed(2)}</strong></div>
        <div className="summaryItem"><span className="muted">Setup</span><strong>${quote.setup.toFixed(2)}</strong></div>
        <div className="summaryItem"><span className="muted">Shipping</span><strong>{quote.shipping === 0 ? 'Free' : `$${quote.shipping.toFixed(2)}`}</strong></div>
        <div className="summaryItem" style={{ borderBottom: 0 }}><span className="muted">Estimated turnaround</span><strong>{turnaround === "rush" ? "2–3 days" : "5–7 days"}</strong></div>
        <div className="ctaRow" style={{ marginTop: 16 }}>
          <button className="btn">Continue to checkout</button>
          <button className="btnGhost">Save quote</button>
        </div>
        <p className="muted" style={{ marginTop: 16 }}>V21 step-up: Stripe checkout, saved quotes, and live order tracking.</p>
      </div>
    </div>
  );
}
