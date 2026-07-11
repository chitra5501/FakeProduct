import React, { useEffect, useState } from 'react';
import HeroSection from '../components/HeroSection';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=3')
      .then((res) => res.json())
      .then((data) => setFeaturedProducts(data))
      .catch(() => setFeaturedProducts([]));
  }, []);

  return (
    <section className="page">
      <HeroSection />

      <div className="card-grid">
        {featuredProducts.length > 0 ? (
          featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>
            </div>
          ))
        ) : (
          <p className="status-text">Loading featured products...</p>
        )}
      </div>
    </section>
  );
};

export default Home;