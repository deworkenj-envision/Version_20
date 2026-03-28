const products = [
  { name: "Business Cards", price: "from $48", icon: "▭", blurb: "Premium matte, gloss, and soft-touch options." },
  { name: "Flyers", price: "from $72", icon: "▤", blurb: "Marketing prints for launches, menus, and events." },
  { name: "Postcards", price: "from $84", icon: "▣", blurb: "Direct-mail ready postcards with luxe finishes." },
  { name: "Banners", price: "from $59", icon: "▬", blurb: "Indoor and outdoor banner products for visibility." }
];

export default function ProductsPage() {
  return (
    <main className="container">
      <section className="pageHead">
        <div className="kicker">Products</div>
        <h1 className="pageTitle">Build your storefront catalog.</h1>
        <p className="lead">V20 includes the core product tiles and merchandising structure for a stronger print-commerce experience.</p>
      </section>

      <section className="section">
        <div className="productGrid">
          {products.map((product) => (
            <div className="glass card productCard" key={product.name}>
              <div className="productVisual">{product.icon}</div>
              <h3>{product.name}</h3>
              <p>{product.blurb}</p>
              <div className="productMeta">
                <span className="muted">{product.price}</span>
                <button className="btnGhost">Customize</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
