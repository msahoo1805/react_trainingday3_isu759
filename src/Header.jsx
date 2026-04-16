import React from 'react';

const Header = () => {
  const headerStyle = {
    backgroundColor: 'var(--primary-color)',
    padding: '24px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: 'white',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
  };

  return (
    <header style={headerStyle}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, letterSpacing: '0.5px' }}>BrandApp</h1>
    </header>
  );
};

export default Header;
