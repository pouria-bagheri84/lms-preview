import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, ShoppingCart, User, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import CartDrawer from '../cart/CartDrawer';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuthStore();
  const { items } = useCartStore();

  return (
    <>
      <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-40 transition-colors">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">

            <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              LearnPath
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={toggle}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <ShoppingCart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {items.length}
                  </span>
                )}
              </button>

              {user ? (
                <div className="flex items-center gap-3">
                  {user.email === 'admin@learnpath.com' && (
                    <Link to="/admin" className="text-purple-600 font-bold hover:text-purple-700">
                      ادمین
                    </Link>
                  )}
                  <Link to="/student" className="text-blue-600 hover:text-blue-700">
                    داشبورد
                  </Link>
                  <button
                    onClick={logout}
                    className="text-red-600 hover:text-red-700 flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" /> خروج
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <User className="w-4 h-4" /> ورود
                </Link>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm">تم تاریک</span>
                <button
                  onClick={toggle}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>

              {user ? (
                <>
                  <div className="py-2 border-t dark:border-gray-700">
                    {user.email === 'admin@learnpath.com' && (
                      <Link to="/admin" onClick={() => setIsOpen(false)} className="block py-2 text-purple-600 font-bold">
                        پنل ادمین
                      </Link>
                    )}
                    <Link to="/student" onClick={() => setIsOpen(false)} className="block py-2 text-blue-600">
                      داشبورد من
                    </Link>
                    <button
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="w-full text-left py-2 text-red-600 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> خروج
                    </button>
                  </div>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  ورود / ثبت‌نام
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}