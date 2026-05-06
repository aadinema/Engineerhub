import React from 'react';

const TechRibbon = () => {
  const techs = [
    'SAP ERP', 'Microsoft Dynamics', 'Oracle', 'React.js', 
    'Node.js', 'Python', 'AWS', 'Azure', 'Salesforce', 
    'Power BI', 'Tableau', 'Docker', 'Kubernetes'
  ];

  return (
    <div style={{
      padding: '2rem 0',
      background: 'white',
      borderBottom: '1px solid var(--border-color)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div className="animate-scroll">
        {[...techs, ...techs].map((tech, index) => (
          <div key={index} style={{
            padding: '0 3rem',
            fontSize: '1.2rem',
            fontWeight: '600',
            color: 'rgba(16, 49, 66, 0.4)',
            fontFamily: 'var(--font-heading)',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center'
          }}>
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechRibbon;
