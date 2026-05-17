import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  type = 'text',
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="input-group w-full">
      <input
        ref={ref}
        type={type}
        id={inputId}
        placeholder=" "
        className={`
          w-full bg-surface border border-surface-border rounded-lg px-4 pt-5 pb-2
          text-white placeholder-transparent
          focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
          transition-all duration-200
          ${error ? 'border-rose-500 focus:ring-rose-500/50' : ''}
          ${className}
        `}
        {...props}
      />
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium">
          {label}
        </label>
      )}
      {error && (
        <p className="mt-1 text-xs text-rose-400">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
