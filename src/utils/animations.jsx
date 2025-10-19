export const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };
  
  export const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 }
  };
  
  export const slideIn = {
    initial: { x: -50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.5 }
  };
  
  export const zoomIn = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.5 }
  };
  
  export const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  // Scroll reveal
  export const scrollReveal = (delay = 0) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
    viewport: { once: true, margin: '-100px' }
  });
  
  // Hover effects
  export const hoverScale = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  };
  
  export const hoverGlow = {
    whileHover: {
      boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)'
    }
  };
  