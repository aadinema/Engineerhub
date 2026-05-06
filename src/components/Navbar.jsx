import React from 'react';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      zIndex: 1000,
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        <div className="logo" style={{
          fontSize: '1.5rem',
          fontWeight: '800',
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-primary)'
        }}>
          BRAINTREE<span style={{ fontWeight: '300' }}>PRODUCTS</span>
        </div>
        
        <ul style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <li><a href="#solutions">Solutions</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#clients">Clients</a></li>
          <li><a href="#careers">Careers</a></li>
          <li>
            <button style={{
              background: 'var(--blue-gradient)',
              color: 'white',
              padding: '0.8rem 1.5rem',
              borderRadius: '50px',
              fontWeight: '600',
              fontSize: '0.9rem',
              boxShadow: '0 4px 15px rgba(45, 121, 255, 0.3)'
            }}>
              Request Demo
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
