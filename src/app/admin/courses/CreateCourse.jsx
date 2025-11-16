import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { showToast } from '../../../components/common/Toast';

export default function CreateCourse() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', instructor: '', price: '', description: '', image: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('دوره جدید با موفقیت ایجاد شد!', 'success');
    navigate('/admin/courses');
  };

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 dark-mode-text">افزودن دوره جدید</h1>

      <form onSubmit={handleSubmit} className="dark-mode-card p-6 rounded-xl space-y-6">
        <input
          type="text"
          placeholder="عنوان دوره"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card"
          required
        />

        <input
          type="text"
          placeholder="نام مدرس"
          value={form.instructor}
          onChange={e => setForm({ ...form, instructor: e.target.value })}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card"
          required
        />

        <input
          type="number"
          placeholder="قیمت (تومان)"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card"
          required
        />

        <textarea
          placeholder="توضیحات دوره"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card h-32"
          required
        />

        <input
          type="url"
          placeholder="لینک تصویر (مثال: https://...)"
          value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card"
          required
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700"
          >
            ایجاد دوره
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/courses')}
            className="flex-1 border border-gray-300 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}