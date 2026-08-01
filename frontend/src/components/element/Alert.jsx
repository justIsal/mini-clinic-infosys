import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

const Alert = ({ variant = 'info', title, children, className = '' }) => {
  const variants = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      iconColor: 'text-blue-400',
      icon: <Info className="h-5 w-5" />,
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      iconColor: 'text-green-400',
      icon: <CheckCircle className="h-5 w-5" />,
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      iconColor: 'text-yellow-400',
      icon: <AlertCircle className="h-5 w-5" />,
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      iconColor: 'text-red-400',
      icon: <XCircle className="h-5 w-5" />,
    },
  };

  const style = variants[variant];

  return (
    <div className={`rounded-md border p-4 ${style.bg} ${style.border} ${className}`}>
      <div className="flex">
        <div className={`shrink-0 ${style.iconColor}`}>{style.icon}</div>
        <div className="ml-3">
          {title && <h3 className={`text-sm font-medium ${style.text}`}>{title}</h3>}
          <div className={`text-sm ${title ? 'mt-2' : ''} ${style.text}`}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Alert;
