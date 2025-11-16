import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useInvoiceStore } from '../../store/useInvoiceStore';
import { courses } from '../../data/mockCourses';
import { formatPrice } from '../../lib/utils';
import { Package, DollarSign, FileText } from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { getInvoices } = useInvoiceStore();

  if (user?.email !== 'admin@learnpath.com') {
    navigate('/login');
    return null;
  }

  const totalSales = getInvoices().reduce((sum, inv) => sum + inv.total, 0);
  const totalInvoices = getInvoices().length;

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg transition-colors">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold dark-mode-text">پنل مدیریت</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="dark-mode-card p-6 rounded-xl flex items-center gap-4">
          <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
            <Package className="w-6 h-6 text-blue-600 dark:text-blue-300" />
          </div>
          <div>
            <p className="text-2xl font-bold dark-mode-text">{courses.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">کل دوره‌ها</p>
          </div>
        </div>

        <div className="dark-mode-card p-6 rounded-xl flex items-center gap-4">
          <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-600 dark:text-green-300" />
          </div>
          <div>
            <p className="text-2xl font-bold dark-mode-text">{formatPrice(totalSales)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">کل فروش</p>
          </div>
        </div>

        <div className="dark-mode-card p-6 rounded-xl flex items-center gap-4">
          <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg">
            <FileText className="w-6 h-6 text-purple-600 dark:text-purple-300" />
          </div>
          <div>
            <p className="text-2xl font-bold dark-mode-text">{totalInvoices}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">تعداد فاکتور</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          onClick={() => navigate('/admin/courses')}
          className="dark-mode-card p-8 rounded-xl text-center hover:shadow-lg transition"
        >
          <Package className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <p className="text-lg font-bold dark-mode-text">مدیریت دوره‌ها</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">افزودن، ویرایش و حذف</p>
        </button>

        <button
          onClick={() => navigate('/admin/invoices')}
          className="dark-mode-card p-8 rounded-xl text-center hover:shadow-lg transition"
        >
          <FileText className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <p className="text-lg font-bold dark-mode-text">فاکتورها</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">مشاهده تمام پرداخت‌ها</p>
        </button>
      </div>
    </div>
  );
}