import Link from "next/link";

export function Navbar() {
  return (
    <div className="nav">
      <div className="container navInner">
        <Link href="/" className="brand">
          <span className="brandDot" />
          <span>PRINTLUXE V20</span>
        </Link>

        <div className="navLinks">
          <Link href="/products">Products</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>

        <div className="ctaRow">
          <Link href="/login" className="btnGhost">Sign in</Link>
          <Link href="/pricing" className="btn">Get a quote</Link>
        </div>
      </div>
    </div>
  );
}
