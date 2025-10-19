import React, { useEffect, useRef, useState } from 'react';

const SlideIn = ({ children, direction = 'left', delay = 0, duration = 0.6 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  const getTransform = () => {
    if (isVisible) return 'translateX(0)';
    
    switch (direction) {
      case 'left': return 'translateX(-50px)';
      case 'right': return 'translateX(50px)';
      case 'up': return 'translateY(-50px)';
      case 'down': return 'translateY(50px)';
      default: return 'translateX(0)';
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 1000);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `all ${duration}s ease-out`
      }}
    >
      {children}
    </div>
  );
};

export default SlideIn;