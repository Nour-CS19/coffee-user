import React from 'react';

const FloatingElements = ({ icons = ['☕', '🥐', '🍰'], count = 5 }) => {
  const positions = [
    { top: '15%', left: '10%', delay: '0s' },
    { top: '25%', right: '15%', delay: '1s' },
    { top: '60%', left: '20%', delay: '2s' },
    { top: '70%', right: '25%', delay: '1.5s' },
    { top: '40%', right: '8%', delay: '0.5s' }
  ];

  return (
    <div className="floating-elements">
      {positions.slice(0, count).map((pos, idx) => (
        <div
          key={idx}
          className="floating-icon"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            animationDelay: pos.delay
          }}
        >
          {icons[idx % icons.length]}
        </div>
      ))}
    </div>
  );
};

export default FloatingElements;