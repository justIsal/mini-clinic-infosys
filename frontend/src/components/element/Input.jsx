import React, { forwardRef } from 'react';

const Input = forwardRef(({ className = '', error, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`block w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm px-4 py-2 border ${
        error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300'
      } ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
