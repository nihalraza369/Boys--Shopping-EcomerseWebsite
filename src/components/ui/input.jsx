import React from 'react';

export const Input = React.forwardRef(({ className = '', ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`px-3 py-2 rounded-md border border-gray-300 bg-input text-base outline-none focus:ring-2 focus:ring-accent transition-shadow ${className}`}
      {...props}
    />
  );
});

export default Input;
