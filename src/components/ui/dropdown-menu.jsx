import React from 'react';

export const DropdownMenu = ({ children, className = '' }) => (
  <div className={`relative inline-block text-left ${className}`}>{children}</div>
);

export const DropdownMenuTrigger = ({ children, asChild = false, className = '', ...props }) => {
  // Support Radix-like `asChild` behavior: render child as trigger if passed
  if (asChild && React.isValidElement(children)) {
    const child = React.Children.only(children);
    const childClass = (child.props.className ? child.props.className + ' ' : '') + `inline-flex items-center gap-2 px-3 py-2 rounded-md bg-card border border-border hover:bg-accent/5 ${className}`;
    return React.cloneElement(child, { ...props, className: childClass });
  }

  return (
    <button {...props} className={`inline-flex items-center gap-2 px-3 py-2 rounded-md bg-card border border-border hover:bg-accent/5 ${className}`}>
      {children}
    </button>
  );
};

export const DropdownMenuContent = ({ children, className = '', align = 'end' }) => {
  const alignClass = align === 'start' ? 'left-0' : align === 'center' ? 'left-1/2 -translate-x-1/2' : 'right-0';
  return (
    <div className={`absolute ${alignClass} mt-2 w-48 rounded-md bg-card shadow-lg ring-1 ring-black/5 ${className}`} role="menu">
      <div className="py-1">{children}</div>
    </div>
  );
};

export const DropdownMenuItem = ({ children, className = '', onClick }) => (
  <button onClick={onClick} className={`w-full text-left px-4 py-2 text-sm hover:bg-accent/10 ${className}`}>{children}</button>
);

export default DropdownMenu;
