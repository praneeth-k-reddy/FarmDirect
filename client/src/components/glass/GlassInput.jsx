/**
 * GlassInput Component
 * 
 * Glass-styled input field
 * 
 * @param {string} type - Input type
 * @param {string} placeholder - Placeholder text
 * @param {string} value - Input value
 * @param {function} onChange - Change handler
 * @param {boolean} required - Required field
 * @param {string} className - Additional CSS classes
 */
const GlassInput = ({ 
  type = 'text',
  placeholder = '',
  value,
  onChange,
  required = false,
  className = '',
  ...props 
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`input-field-glass ${className}`}
      {...props}
    />
  );
};

export default GlassInput;
