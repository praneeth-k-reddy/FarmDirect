/**
 * GlassButton Component
 * 
 * Glass-styled button with different variants
 * 
 * @param {string} variant - 'light', 'green', 'primary', 'secondary'
 * @param {string} size - 'sm', 'md', 'lg'
 * @param {boolean} disabled - Disabled state
 * @param {function} onClick - Click handler
 * @param {React.ReactNode} children - Button content
 */
const GlassButton = ({ 
  children, 
  variant = 'light', 
  size = 'md',
  disabled = false,
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) => {
  const variants = {
    light: 'glass-button text-text-primary hover:text-forest',
    green: 'glass-button-green',
    primary: 'btn-primary-glass',
    secondary: 'btn-secondary-glass',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const baseClass = variants[variant] || variants.light;
  const sizeClass = sizes[size] || sizes.md;
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      type={type}
      className={`${baseClass} ${sizeClass} ${disabledClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default GlassButton;
