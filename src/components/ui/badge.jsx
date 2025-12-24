import React from 'react';

export const Badge = ({ children, className = '', ...props }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-semibold ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
