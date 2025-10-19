import React from 'react';

const GlassCard = ({ children, className = '', blur = 10 }) => {
  return (
    <div 
      className={`glass-card ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: `blur(${blur}px)`,
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
      }}
    >
      {children}
    </div>
  );
};

export default GlassCard;