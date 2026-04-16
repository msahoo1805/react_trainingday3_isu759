import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: 'var(--primary-color)',
    color: 'rgba(255, 255, 255, 0.8)',
    padding: '20px',
    textAlign: 'center',
    marginTop: 'auto',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 -4px 15px rgba(0, 0, 0, 0.2)'
  };

  return (
    <footer style={footerStyle}>
      <p style={{ margin: 0, fontSize: '0.9rem' }}>&copy; 2026 Brand App. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
