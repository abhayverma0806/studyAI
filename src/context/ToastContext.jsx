import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast Container - Bottom Right */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
        {toasts.map((toast) => {
          let containerClass = 'bg-purple-50 dark:bg-purple-900/30 border-l-4 border-purple-500';
          let textClass = 'text-purple-800 dark:text-purple-200';
          let Icon = Info;
          let iconColor = 'text-purple-500';
          let progressColor = '#a855f7'; // purple-500
          
          if (toast.type === 'success') {
            containerClass = 'bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500';
            textClass = 'text-green-800 dark:text-green-200';
            Icon = CheckCircle;
            iconColor = 'text-green-500';
            progressColor = '#22c55e'; // green-500
          } else if (toast.type === 'error') {
            containerClass = 'bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500';
            textClass = 'text-red-800 dark:text-red-200';
            Icon = AlertCircle;
            iconColor = 'text-red-500';
            progressColor = '#ef4444'; // red-500
          }

          return (
            <div
              key={toast.id}
              className={`relative overflow-hidden min-w-[300px] flex items-start gap-3 p-4 rounded-xl shadow-xl ${containerClass} animate-slide-in-left transition-all duration-300 ease-in-out`}
            >
              <Icon className={`mt-0.5 ${iconColor}`} size={20} />
              <div className="flex-1">
                <p className={`font-medium ${textClass}`}>{toast.message}</p>
              </div>
              <button 
                onClick={() => removeToast(toast.id)}
                className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors shrink-0 z-10"
              >
                <X size={18} />
              </button>
              
              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 h-1 animate-shrink rounded-bl-xl" style={{ backgroundColor: progressColor }}></div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
