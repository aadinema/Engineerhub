import React from 'react';

const Hero = () => {
  return (
    <section style={{
      backgroundColor: 'var(--bg-dark)',
      color: 'var(--text-light)',
      paddingTop: 'calc(var(--nav-height) + 100px)',
      paddingBottom: '100px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '40%',
        height: '60%',
        background: 'radial-gradient(circle, rgba(45, 121, 255, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: 0
      }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h1 style={{
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          maxWidth: '900px',
          margin: '0 auto 2rem',
          lineHeight: 1.1
        }}>
          Spearheading <span className="gradient-text">Growth</span> Through Tech
        </h1>
        
        <p style={{
          fontSize: '1.25rem',
          maxWidth: '700px',
          margin: '0 auto 3rem',
          color: 'rgba(246, 249, 247, 0.8)',
          lineHeight: 1.6
        }}>
          Comprehensive solutions tailored to elevate your business. 
          From ERP to Digital Marketing, we drive results that matter.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          justifyContent: 'center'
        }}>
          <button style={{
            background: 'var(--blue-gradient)',
            color: 'white',
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            fontWeight: '600',
            fontSize: '1.1rem',
            boxShadow: '0 10px 25px rgba(45, 121, 255, 0.4)'
          }}>
            Explore Our Services
          </button>
          <button style={{
            background: 'transparent',
            color: 'white',
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            fontWeight: '600',
            fontSize: '1.1rem',
            border: '1px solid rgba(255, 255, 255, 0.3)'
          }}>
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
