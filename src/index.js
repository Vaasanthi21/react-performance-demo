import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Headphones", price: 200 },
];

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App products={products} />);
