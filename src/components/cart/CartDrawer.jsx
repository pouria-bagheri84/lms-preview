import { useState } from 'react';
import { X, Trash2, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import PaymentForm from './PaymentForm';
import Invoice from '../invoice/Invoice';

export default function CartDrawer({ open, onClose }) {
  const { items, remove, total, clear } = useCartStore();
  const [step, setStep] = useState('cart');
  const [invoice, setInvoice] = useState(null);

  if (!open) return null;

  const handlePaymentSuccess = (inv) => {
    clear(); 
    setInvoice(inv);
    setStep('success');
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full md:w-96 dark-mode-card shadow-2xl z-50 overflow-y-auto transition-colors">
        <div className="p-6 border-b sticky top-0 bg-inherit z-10">
          <div className="flex items-center justify-between">
            {step !== 'cart' && (
              <button onClick={() => setStep('cart')} className="p-2">
                <ArrowLeft />
              </button>
            )}
            <h2 className="text-xl font-bold flex-1 text-center">
              {step === 'cart' ? 'سبد خرید' : step === 'payment' ? 'پرداخت' : 'فاکتور'}
            </h2>
            <button onClick={onClose}><X /></button>
          </div>
        </div>

        <div className="p-6">
          {step === 'cart' && items.length === 0 && (
            <p className="text-center text-gray-500 py-12">سبد خرید خالی است</p>
          )}

          {step === 'cart' && items.length > 0 && (
            <>
              <div className="space-y-4 mb-6">
                {items.map(course => (
                  <div key={course.id} className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <img src={course.image} alt="" className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm line-clamp-2">{course.title}</h4>
                      <p className="text-blue-600 font-bold">{course.price.toLocaleString()} تومان</p>
                    </div>
                    <button onClick={() => remove(course.id)} className="text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t pt-6">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>جمع کل:</span>
                  <span>{total().toLocaleString()} تومان</span>
                </div>
                <button
                  onClick={() => setStep('payment')}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
                >
                  ادامه به پرداخت
                </button>
              </div>
            </>
          )}

          {step === 'payment' && (
            <PaymentForm onSuccess={handlePaymentSuccess} />
          )}

          {step === 'success' && invoice && (
            <Invoice data={invoice} onClose={onClose} />
          )}
        </div>
      </div>
    </>
  );
}