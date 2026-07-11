import React from 'react';

const HeroSection = () => {
  return (
    <section
      className="hero-panel"
      style={{
        backgroundImage:
          "linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.55)), url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
      }}
    >
      <h2 style={{ color: 'white' }}>Welcome to Fake Store</h2>
      <p style={{ marginTop: '8px', color: '#f3f4f6' }}>
        Discover the latest gadgets, fashion, and everyday essentials in one place.
      </p>
    </section>
  );
};

export default HeroSection;