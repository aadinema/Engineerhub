import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechRibbon from './components/TechRibbon'
import Services from './components/Services'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <TechRibbon />
        
        <section className="section-padding" style={{ background: 'white' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '2rem'
            }}>
              {[
                { title: '150+', subtitle: 'Global Clients', icon: '🌍' },
                { title: '10+', subtitle: 'Years Experience', icon: '⭐' },
                { title: '500+', subtitle: 'Projects Delivered', icon: '✅' }
              ].map((stat, i) => (
                <div key={i} style={{
                  padding: '3rem',
                  background: 'var(--bg-primary)',
                  borderRadius: '24px',
                  textAlign: 'center',
                  transition: 'transform 0.3s ease'
                }} 
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{stat.icon}</div>
                  <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }} className="gradient-text">{stat.title}</h3>
                  <p style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>{stat.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Services />

        <section className="section-padding" style={{ 
          background: 'var(--blue-gradient)',
          color: 'white',
          textAlign: 'center'
        }}>
          <div className="container">
            <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Ready to transform your business?</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', opacity: 0.9 }}>
              Join hundreds of companies that trust Braintree Products for their digital growth.
            </p>
            <button style={{
              background: 'white',
              color: 'var(--text-primary)',
              padding: '1.2rem 3rem',
              borderRadius: '50px',
              fontWeight: '700',
              fontSize: '1.1rem'
            }}>
              Get Started Now
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App

