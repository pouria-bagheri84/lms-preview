import { useInvoiceStore } from '../../../store/useInvoiceStore';
import { formatPrice } from '../../../lib/utils';
import { Calendar, CreditCard, Download } from 'lucide-react';

export default function AdminInvoices() {
  const { getInvoices } = useInvoiceStore();
  const invoices = getInvoices();

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg">
      <h1 className="text-3xl font-bold mb-8 dark-mode-text">فاکتورهای پرداخت</h1>

      {invoices.length === 0 ? (
        <p className="text-center text-gray-500 py-12">هنوز فاکتوری ثبت نشده است.</p>
      ) : (
        <div className="space-y-6">
          {invoices.map(inv => (
            <div key={inv.id} className="dark-mode-card p-6 rounded-xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg dark-mode-text">فاکتور #{inv.id}</h3>
                  <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {inv.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-4 h-4" /> **** {inv.cardLast4}
                    </span>
                  </div>
                </div>
                <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 border-t pt-4">
                {inv.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="dark-mode-text">{item.title}</span>
                    <span className="text-blue-600">{formatPrice(item.price)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4 flex justify-between font-bold">
                <span>جمع کل:</span>
                <span className="text-green-600">{formatPrice(inv.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}