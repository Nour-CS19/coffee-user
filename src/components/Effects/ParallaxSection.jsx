import React, { useEffect, useRef } from 'react';

const ParallaxSection = ({ children, speed = 0.5, className = '' }) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      
      const scrolled = window.pageYOffset;
      const rect = ref.current.getBoundingClientRect();
      const elementTop = rect.top + scrolled;
      const elementHeight = rect.height;
      
      if (scrolled > elementTop - window.innerHeight && scrolled < elementTop + elementHeight) {
        const yPos = (scrolled - elementTop) * speed;
        ref.current.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className={`parallax-section ${className}`}>
      {children}
    </div>
  );
};

export default ParallaxSection;