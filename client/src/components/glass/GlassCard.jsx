import { motion } from 'framer-motion';

/**
 * GlassCard Component
 * 
 * Reusable glassmorphism card with different variants
 * 
 * @param {string} variant - 'light', 'green', 'dark', 'light-strong', 'green-strong', 'dark-strong'
 * @param {string} className - Additional CSS classes
 * @param {boolean} hover - Enable hover effects
 * @param {boolean} animate - Enable entrance animation
 * @param {React.ReactNode} children - Card content
 */
const GlassCard = ({ 
  children, 
  variant = 'light', 
  className = '', 
  hover = true,
  animate = false,
  onClick,
  ...props 
}) => {
  const baseClass = 'glass-' + variant;
  const hoverClass = hover ? 'hover:scale-105 hover:shadow-glass-lg cursor-pointer' : '';
  
  const CardComponent = animate ? motion.div : 'div';
  
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  } : {};

  return (
    <CardComponent
      className={`${baseClass} ${hoverClass} transition-all duration-300 ${className}`}
      onClick={onClick}
      {...animationProps}
      {...props}
    >
      {children}
    </CardComponent>
  );
};

export default GlassCard;
