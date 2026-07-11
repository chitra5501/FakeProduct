import React, { useEffect, useState } from 'react';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setProducts([]);
        setLoading(false);
      });
  }, []);

  return (
    <section className="page">
      <div className="hero-panel">
        <h2>Products</h2>
        <p style={{ marginTop: '8px', color: '#4b5563' }}>
          Fresh picks from the fake store API.
        </p>
      </div>

      {loading ? (
        <p className="status-text">Loading products...</p>
      ) : (
        <div className="card-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Product;