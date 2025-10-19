import React from 'react';

const GradientBg = ({ 
  colors = ['#667eea', '#764ba2'],
  animate = true,
  className = ''
}) => {
  return (
    <div 
      className={`gradient-bg ${animate ? 'gradient-animate' : ''} ${className}`}
      style={{
        background: `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 100%)`,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -1
      }}
    />
  );
};

export default GradientBg;