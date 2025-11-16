import { useInvoiceStore } from '../../store/useInvoiceStore';
import { Download, Calendar, Clock, CreditCard } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

export default function InvoiceHistory() {
  const { getInvoices } = useInvoiceStore();
  const invoices = getInvoices();

  if (invoices.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold dark-mode-text mb-2">هنوز خریدی انجام نداده‌اید</h1>
        <p className="text-gray-600 dark:text-gray-400">فاکتورهای شما اینجا نمایش داده می‌شوند.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg">
      <h1 className="text-3xl font-bold mb-8 dark-mode-text text-center">تاریخچه خرید</h1>
      
      <div className="space-y-6 max-w-4xl mx-auto">
        {invoices.map(inv => (
          <div key={inv.id} className="dark-mode-card p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg dark-mode-text">فاکتور #{inv.id}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> {inv.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {inv.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <CreditCard className="w-4 h-4" /> **** {inv.cardLast4}
                  </span>
                </div>
              </div>
              <button
                onClick={() => window.print()}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>

            <div className="border-t pt-4 space-y-2">
              {inv.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="dark-mode-text">{item.title}</span>
                  <span className="text-blue-600 font-medium">{formatPrice(item.price)}</span>
                </div>
              ))}
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
              <span>جمع کل:</span>
              <span className="text-green-600">{formatPrice(inv.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}