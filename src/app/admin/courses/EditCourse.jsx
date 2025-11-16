import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courses } from '../../../data/mockCourses';
import { formatPrice } from '../../../lib/utils';
import { Save, ArrowLeft, Loader2 } from 'lucide-react';
import { showToast } from '../../../components/common/Toast';

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    instructor: '',
    price: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    const course = courses.find(c => c.id === id);
    if (course) {
      setForm({
        title: course.title,
        instructor: course.instructor,
        price: course.price.toString(),
        description: course.description,
        image: course.image
      });
      setLoading(false);
    } else {
      showToast('دوره یافت نشد!', 'danger');
      navigate('/admin/courses');
    }
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.instructor || !form.price || !form.description || !form.image) {
      showToast('لطفاً همه فیلدها را پر کنید.', 'danger');
      return;
    }

    setSaving(true);
    // شبیه‌سازی ذخیره (در پروژه واقعی به API ارسال میشه)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    showToast(`دوره "${form.title}" با موفقیت ویرایش شد!`, 'success');
    setSaving(false);
    navigate('/admin/courses');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
        <p className="mt-4 text-lg dark-mode-text">در حال بارگذاری دوره...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/admin/courses')}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-bold dark-mode-text">ویرایش دوره</h1>
      </div>

      <form onSubmit={handleSubmit} className="dark-mode-card p-8 rounded-xl space-y-6">
        <div>
          <label className="block text-sm font-medium dark-mode-text mb-2">عنوان دوره</label>
          <input
            type="text"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium dark-mode-text mb-2">نام مدرس</label>
          <input
            type="text"
            value={form.instructor}
            onChange={e => setForm({ ...form, instructor: e.target.value })}
            className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium dark-mode-text mb-2">قیمت (تومان)</label>
          <input
            type="number"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card focus:ring-2 focus:ring-blue-500"
            min="0"
            required
          />
          <p className="text-sm text-gray-500 mt-1">قیمت فعلی: {formatPrice(parseInt(form.price) || 0)}</p>
        </div>

        <div>
          <label className="block text-sm font-medium dark-mode-text mb-2">توضیحات دوره</label>
          <textarea
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card h-32 resize-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium dark-mode-text mb-2">لینک تصویر</label>
          <input
            type="url"
            value={form.image}
            onChange={e => setForm({ ...form, image: e.target.value })}
            className="w-full px-4 py-3 border dark-mode-border rounded-lg dark-mode-card focus:ring-2 focus:ring-blue-500"
            placeholder="https://example.com/image.jpg"
            required
          />
          {form.image && (
            <img 
              src={form.image} 
              alt="پیش‌نمایش" 
              className="mt-3 w-full h-48 object-cover rounded-lg shadow"
              onError={(e) => e.target.style.display = 'none'}
            />
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition ${
              saving 
                ? 'bg-gray-400 text-white cursor-not-allowed' 
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                در حال ذخیره...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                ذخیره تغییرات
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/courses')}
            className="flex-1 border border-gray-300 dark:border-gray-600 py-3 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}