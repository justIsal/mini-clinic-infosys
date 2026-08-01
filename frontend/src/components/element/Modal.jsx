import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, size = 'md', isDanger = false }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
    '2xl': 'max-w-4xl',
  };

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-slate-900/50 backdrop-blur-sm p-4 sm:p-0">
      <div className="fixed inset-0 transition-opacity" onClick={onClose} aria-hidden="true"></div>

      <div
        className={`relative w-full ${sizeClasses[size]} transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 animate-in zoom-in-95 duration-200 border border-slate-100`}
      >
        <div
          className={`flex items-center justify-between border-b px-6 py-4 ${isDanger ? 'border-rose-100 bg-rose-50/50' : 'border-slate-100 bg-slate-50/50'}`}
        >
          <h3
            className={`text-lg font-bold tracking-tight ${isDanger ? 'text-rose-700' : 'text-slate-800'}`}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            className={`rounded-full p-1.5 transition-colors focus:outline-none focus:ring-2 ${isDanger ? 'text-rose-400 hover:bg-rose-200 hover:text-rose-700 focus:ring-rose-500/20' : 'text-slate-400 hover:bg-slate-200 hover:text-slate-600 focus:ring-primary-500/20'}`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-4 max-h-[75vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default Modal;
