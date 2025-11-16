import { CheckCircle2, Download } from 'lucide-react';

export default function Invoice({ data, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600">پرداخت موفق!</h3>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg space-y-4 transition-colors">
        <div className="flex justify-between">
          <span>شماره فاکتور:</span>
          <span className="font-mono">#{data.id}</span>
        </div>
        <div className="flex justify-between">
          <span>تاریخ:</span>
          <span>{data.date} - {data.time}</span>
        </div>
        <div className="flex justify-between">
          <span>پرداخت با کارت:</span>
          <span>**** **** **** {data.cardLast4}</span>
        </div>
        <div className="border-t pt-4 flex justify-between font-bold text-lg">
          <span>مبلغ پرداختی:</span>
          <span className="text-green-600">{data.total.toLocaleString()} تومان</span>
        </div>
      </div>

      <button
        onClick={handlePrint}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-blue-700"
      >
        <Download className="w-5 h-5" />
        دانلود فاکتور
      </button>

      <button
        onClick={onClose}
        className="w-full border border-gray-300 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 mt-4"
        >
        بازگشت به خانه
      </button>
    </div>
  );
}