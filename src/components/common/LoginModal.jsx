import { X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

export default function LoginModal({ open, onClose, onSuccess }) {
  const login = useAuthStore(s => s.login);
  const navigate = useNavigate();

  if (!open) return null;

  const handleLogin = () => {
    login('demo@learnpath.com', 'کاربر دمو');
    onSuccess?.();
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="dark-mode-card p-6 rounded-xl max-w-sm w-full shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold dark-mode-text">ورود لازم است</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            برای افزودن دوره به سبد خرید، ابتدا وارد حساب کاربری شوید.
          </p>

          <div className="space-y-3">
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              ورود دمو (1 ثانیه)
            </button>
            <button
              onClick={() => {
                onClose();
                navigate('/login');
              }}
              className="w-full border border-gray-300 dark:border-gray-600 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              ورود با ایمیل
            </button>
          </div>
        </div>
      </div>
    </>
  );
}