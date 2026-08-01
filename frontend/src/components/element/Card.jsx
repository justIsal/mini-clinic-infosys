import React from 'react';

const Card = ({ children, className = '', variant = 'default' }) => {
  const variants = {
    default: 'bg-white premium-shadow rounded-2xl border border-slate-100/50',
    glass: 'glass rounded-2xl border border-white/20 backdrop-blur-lg',
  };

  return (
    <div
      className={`${variants[variant]} overflow-hidden transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 border-b border-slate-100/80 ${className}`}>{children}</div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 bg-slate-50/50 border-t border-slate-100 ${className}`}>
    {children}
  </div>
);

export default Card;
