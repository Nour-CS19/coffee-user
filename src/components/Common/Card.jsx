import React from 'react';

const Card = ({ 
  children, 
  className = '',
  hover = false,
  onClick,
  style
}) => {
  const hoverClass = hover ? 'card-hover' : '';
  const clickableClass = onClick ? 'card-clickable' : '';
  
  return (
    <div 
      className={`card ${hoverClass} ${clickableClass} ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
};

export default Card;