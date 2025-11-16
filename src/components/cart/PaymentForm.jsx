import { useState } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { CheckCircle2, CreditCard, Lock, AlertCircle } from 'lucide-react';
import { useInvoiceStore } from '../../store/useInvoiceStore';
import { usePurchaseStore } from '../../store/usePurchaseStore';

export default function PaymentForm({ onSuccess }) {
  const { items, total, clear } = useCartStore();
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { addInvoice } = useInvoiceStore();
  const { purchase } = usePurchaseStore();
  
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '');
    const limited = digits.slice(0, 16);
    return limited.match(/.{1,4}/g)?.join(' ') || limited;
  };


  const handleCardChange = (e) => {
    const rawValue = e.target.value;
    const formatted = formatCardNumber(rawValue);
    setCardNumber(formatted);
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!cardNumber || cardNumber.length < 16) return setError('شماره کارت نامعتبر');
    if (!expiry || expiry.length !== 5) return setError('تاریخ انقضا نامعتبر');
    if (!cvc || cvc.length !== 3) return setError('CVC نامعتبر');


    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

    const invoice = {
      id: `INV-${Date.now()}`,
      date: new Date().toLocaleDateString('fa-IR'),
      time: new Date().toLocaleTimeString('fa-IR'),
      items: items.map(i => ({
        id: i.id,
        title: i.title,
        price: i.price
      })),
      total: total(),
      cardLast4: cardNumber.slice(-4)
    };

    
    addInvoice(invoice);
    
    items.forEach(item => {
      purchase(item.id); 
    });
      
    clear();

    setTimeout(() => {
      onSuccess(invoice);
    }, 1500);
  }, 2000);
};

  if (success) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600">پرداخت موفق!</h3>
        <p className="text-gray-600 mt-2">فاکتور در تاریخچه قابل مشاهده است</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg text-sm transition-colors">
        <p className="font-bold text-blue-700 dark:text-blue-300 mb-2">برای تست پرداخت:</p>
        <p>کارت: <code className="dark-mode-card px-2 rounded">4242 4242 4242 4242</code></p>
        <p>تاریخ: <code className="dark-mode-card px-2 rounded">12/34</code></p>
        <p>CVC: <code className="dark-mode-card px-2 rounded">123</code></p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="relative">
          <CreditCard className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="4242 4242 4242 4242"
            value={cardNumber}
            onChange={(e) => handleCardChange(e)}
            className="w-full px-4 py-3 pl-12 border rounded-lg focus:ring-2 focus:ring-blue-500 dark-mode-card"
            maxLength="19"
            required
            dir='ltr'
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={e => setExpiry(e.target.value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d{0,2})/, '$1/$2'))}
            className="px-4 dark-mode-card py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            maxLength="5"
            required
          />
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="CVC"
              value={cvc}
              onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))}
              className="w-full dark-mode-card px-4 py-3 pl-12 border rounded-lg focus:ring-2 focus:ring-blue-500"
              maxLength="3"
              required
            />
          </div>
        </div>

        <input
          type="text"
          placeholder="نام دارنده کارت"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full dark-mode-card px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition ${
          loading 
            ? 'bg-gray-400 text-white' 
            : 'bg-green-600 text-white hover:bg-green-700'
        }`}
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            در حال پردازش...
          </>
        ) : (
          <>
            پرداخت {total().toLocaleString()} تومان
          </>
        )}
      </button>
    </form>
  );
}