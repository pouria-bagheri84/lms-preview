import { Link } from 'react-router-dom';
import { Moon, Sun, Menu, User, LogOut, ShoppingCart } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';

export default function Navbar({ onCartOpen }) { 
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuthStore();
  const { items } = useCartStore();

  return (
    <nav className="dark-mode-card shadow-md sticky top-0 z-40 transition-colors">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            LearnPath
            </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="/courses" className="hover:text-blue-600 transition">دوره‌ها</Link>
          {user && (
            <Link to="/invoices" className="hover:text-blue-600 transition">
              تاریخچه خرید
            </Link>
          )}
          {user ? (
            <>
              <Link to="/student" className="hover:text-blue-600">داشبورد</Link>
              {user.email === 'admin@learnpath.com' && (
                <Link to="/admin" className="text-purple-600 font-bold">ادمین</Link>
              )}
              <button onClick={onCartOpen} className="relative p-2">
                <ShoppingCart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {items.length}
                  </span>
                )}
              </button>
              <button onClick={logout} className="flex items-center gap-1 text-red-600">
                <LogOut className="w-4 h-4" /> خروج
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              ورود
            </Link>
          )}
          <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-400" />}
          </button>
        </div>

        <button className="md:hidden">
          <Menu />
        </button>
      </div>
    </nav>
  );
}