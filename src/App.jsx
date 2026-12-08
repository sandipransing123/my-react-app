import { useState } from "react";
import "./App.css";

// Reusable child component receiving props
function ProductCard({ title, price, category }) {
  const [inCart, setInCart] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", marginBottom: "12px", borderRadius: "8px" }}>
      <small>{category}</small>
      <h3>{title}</h3>
      <p>₹{price}</p>
      <button onClick={() => setInCart(!inCart)}>
        {inCart ? "Added to Cart ✓" : "Add to Cart"}
      </button>
    </div>
  );
}

// Parent component rendering multiple ProductCards
export default function App() {
  return (
    <main style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Mini Store</h2>
      <ProductCard title="Canvas Sketchbook" price={499} category="Stationery" />
      <ProductCard title="Acrylic Paint Set" price={899} category="Art Supplies" />
    </main>
  );
}

