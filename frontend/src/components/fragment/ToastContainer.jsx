import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, XCircle, Loader2, X } from 'lucide-react';

let toastSetter = null;

export const toast = {
  success: (msg, opts) => toastSetter?.('success', msg, opts),
  error: (msg, opts) => toastSetter?.('error', msg, opts),
  loading: (msg, opts) => toastSetter?.('loading', msg, opts),
  dismiss: (id) => toastSetter?.('dismiss', null, { id }),
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((type, msg, opts = {}) => {
    if (type === 'dismiss') {
      setToasts((prev) => prev.filter((t) => t.id !== opts.id));
      return;
    }

    const id = opts.id || Math.random().toString(36).substring(2, 9);
    
    setToasts((prev) => {
      const existingIdx = prev.findIndex((t) => t.id === id);
      if (existingIdx > -1) {
        const newToasts = [...prev];
        newToasts[existingIdx] = { ...newToasts[existingIdx], type, msg, closing: false };
        return newToasts;
      }
      return [...prev, { id, type, msg, closing: false }];
    });

    if (type !== 'loading') {
      const duration = type === 'error' ? 5000 : 3000;
      setTimeout(() => {
        setToasts((prev) => 
          prev.map((t) => (t.id === id ? { ...t, closing: true } : t))
        );
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 300);
      }, duration);
    }

    return id;
  }, []);

  useEffect(() => {
    toastSetter = addToast;
    return () => {
      toastSetter = null;
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end gap-3 pointer-events-none">
      {toasts.map((t) => {
        const isSuccess = t.type === 'success';
        const isError = t.type === 'error';
        const isLoading = t.type === 'loading';

        return (
          <div
            key={t.id}
            className={`
              pointer-events-auto min-w-[300px] max-w-sm flex items-center p-4 rounded-xl shadow-xl border backdrop-blur-xl transition-all duration-300 ease-in-out
              ${t.closing ? 'opacity-0 translate-x-8 scale-95' : 'opacity-100 translate-x-0 scale-100 animate-in slide-in-from-right-4 fade-in'}
              ${isSuccess ? 'bg-emerald-50/90 border-emerald-200 text-emerald-800' : ''}
              ${isError ? 'bg-rose-50/90 border-rose-200 text-rose-800' : ''}
              ${isLoading ? 'bg-white/90 border-slate-200 text-slate-700' : ''}
            `}
          >
            <div className="flex-shrink-0 mr-3">
              {isSuccess && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
              {isError && <XCircle className="w-6 h-6 text-rose-500" />}
              {isLoading && <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />}
            </div>
            <div className="flex-1 mr-2">
              <p className="text-sm font-bold leading-5">
                {isSuccess && 'Berhasil'}
                {isError && 'Gagal'}
                {isLoading && 'Memproses'}
              </p>
              <p className={`text-xs mt-0.5 font-medium ${isSuccess ? 'text-emerald-600' : isError ? 'text-rose-600' : 'text-slate-500'}`}>
                {t.msg}
              </p>
            </div>
            {!isLoading && (
              <button 
                onClick={() => addToast('dismiss', null, { id: t.id })}
                className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-black/5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};
