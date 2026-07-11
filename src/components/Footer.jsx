import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      © 2026 Fake Store. All rights reserved.
    </footer>
  );
};

const styles = {
  footer: {
    padding: '20px',
    textAlign: 'center',
    background: '#2f3e46',
    color: 'white',
    marginTop: '40px',
  },
};

export default Footer;