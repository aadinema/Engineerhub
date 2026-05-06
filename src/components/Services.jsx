import React, { useState } from 'react';

const servicesData = [
  {
    id: 'erp',
    title: 'ERP Solutions',
    description: 'Streamline your business operations with our custom ERP implementations and support.',
    features: ['Real-time Analytics', 'Process Automation', 'Resource Management'],
    icon: '📊'
  },
  {
    id: 'digital',
    title: 'Digital Marketing',
    description: 'Elevate your brand presence and drive growth through data-driven marketing strategies.',
    features: ['SEO/SEM', 'Social Media Management', 'Content Strategy'],
    icon: '🚀'
  },
  {
    id: 'it',
    title: 'IT Infrastructure',
    description: 'Robust and scalable IT solutions to support your growing business needs.',
    features: ['Cloud Computing', 'Network Security', 'Managed Services'],
    icon: '💻'
  },
  {
    id: 'creative',
    title: 'Creative Design',
    description: 'Compelling designs that tell your brand story and engage your audience.',
    features: ['UI/UX Design', 'Branding', 'Graphic Design'],
    icon: '🎨'
  }
];

const Services = () => {
  const [activeTab, setActiveTab] = useState('erp');

  const activeService = servicesData.find(s => s.id === activeTab);

  return (
    <section className="section-padding" id="services">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our <span className="gradient-text">Expertise</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            We provide specialized services across multiple domains to help you stay ahead in a competitive market.
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '2rem',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            padding: '0.5rem',
            background: 'rgba(16, 49, 66, 0.05)',
            borderRadius: '50px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {servicesData.map(service => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                style={{
                  padding: '1rem 2rem',
                  borderRadius: '50px',
                  fontWeight: '600',
                  background: activeTab === service.id ? 'white' : 'transparent',
                  color: activeTab === service.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  boxShadow: activeTab === service.id ? '0 4px 10px rgba(0,0,0,0.05)' : 'none'
                }}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{
            marginTop: '3rem',
            background: 'white',
            padding: '3rem',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(16, 49, 66, 0.05)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center',
            maxWidth: '1000px',
            width: '100%'
          }}>
            <div>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{activeService.icon}</div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{activeService.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                {activeService.description}
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activeService.features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-gradient)' }} />
                    <span style={{ fontWeight: '500' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{
              background: 'var(--bg-dark)',
              height: '300px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.1)',
              fontSize: '10rem'
            }}>
              {activeService.icon}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
