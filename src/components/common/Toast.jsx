import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

let showToast;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    showToast = (message, type = 'success') => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 3000);
    };
  }, []);

  return (
    <>
      {children}
      <div className="fixed bottom-4 left-4 space-y-2 z-50">
        {toasts.map(t => (
          <div key={t.id} className={`flex items-center gap-2 p-4 rounded-lg text-white shadow-lg
            ${t.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
            <span>{t.message}</span>
            <button onClick={() => setToasts(prev => prev.filter(to => to.id !== t.id))}>
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export { showToast };