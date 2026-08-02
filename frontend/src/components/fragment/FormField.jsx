import React, { forwardRef } from 'react';
import Label from '../element/Label';
import Input from '../element/Input';

const FormField = forwardRef(({ label, id, error, required, className = '', ...props }, ref) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      )}
      <Input id={id} ref={ref} error={error} {...props} />
      {error && <p className="mt-1 text-sm text-red-500">{error.message || error}</p>}
    </div>
  );
});

FormField.displayName = 'FormField';

export default FormField;
