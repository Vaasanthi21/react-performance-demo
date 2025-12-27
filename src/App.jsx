import React, { useState } from "react";
import ProductList from "./ProductList";

export default function App({ products }) {
  const [count, setCount] = useState(0);

  // Baseline: recalculated every render
  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  // Baseline: new function reference every render
  const handleSelect = (product) => {
    alert(`Selected: ${product.name}`);
  };

  return (
    <div>
      <h2>Total Price: ${totalPrice}</h2>
      <button onClick={() => setCount((c) => c + 1)}>Counter: {count}</button>
      <ProductList products={products} onSelect={handleSelect} />
    </div>
  );
}
