import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-dark)',
      color: 'white',
      padding: '80px 0 40px',
      marginTop: '100px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '4rem',
          marginBottom: '60px'
        }}>
          <div>
            <div className="logo" style={{
              fontSize: '1.5rem',
              fontWeight: '800',
              fontFamily: 'var(--font-heading)',
              marginBottom: '1.5rem'
            }}>
              BRAINTREE<span style={{ fontWeight: '300' }}>PRODUCTS</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '300px', lineHeight: 1.6 }}>
              Leading the way in digital transformation and innovative business solutions.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Solutions</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
              <li><a href="#">ERP Implementations</a></li>
              <li><a href="#">Cloud Migration</a></li>
              <li><a href="#">Data Analytics</a></li>
              <li><a href="#">Custom Software</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Company</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Clients</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
              <li>info@braintreeproducts.com</li>
              <li>+1 (555) 000-0000</li>
              <li>Global Offices</li>
            </ul>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '40px',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '0.9rem'
        }}>
          © {new Date().getFullYear()} Braintree Products. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
