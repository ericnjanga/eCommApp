"use client";

import { useMemo, useState } from "react";
import products from "@/data/products.json";

export default function ProductCatalogue() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const visible = useMemo(() => category === "All" ? products : products.filter((p) => p.category === category), [category]);

  return (
    <section className="catalogue" id="shop" aria-labelledby="catalogue-title">
      <div className="section-heading">
        <div><p className="eyebrow">Shop the collection</p><h2 id="catalogue-title">Objects of intention</h2></div>
        <p>Every piece earns its place—chosen for its material, maker, and lasting usefulness.</p>
      </div>
      <div className="filters" aria-label="Product categories">
        {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="product-grid">
        {visible.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              {product.badge && <span className="badge">{product.badge}</span>}
              <img className="product-image" src={product.image} alt={product.name} />
              <button className="quick-add" aria-label={`Add ${product.name} to bag`}>Quick add <span>＋</span></button>
            </div>
            <div className="product-meta"><div><p className="category">{product.category}</p><h3>{product.name}</h3></div><p className="price">${product.price}</p></div>
            <p className="product-description">{product.description}</p>
            <p className="rating" aria-label={`${product.rating} out of 5 stars`}>★ {product.rating} <span>({product.reviews})</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}
