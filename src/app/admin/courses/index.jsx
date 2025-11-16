import { useState } from 'react';
import { courses } from '../../../data/mockCourses';
import { Edit, Trash2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../../lib/utils';
import { showToast } from '../../../components/common/Toast';

export default function AdminCourses() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (confirm('آیا از حذف این دوره مطمئن هستید؟')) {
      showToast(`دوره ${id} حذف شد!`, 'success');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold dark-mode-text">مدیریت دوره‌ها</h1>
        <button
          onClick={() => navigate('/admin/courses/create')}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
        >
          <Plus className="w-5 h-5" /> افزودن دوره
        </button>
      </div>

      <input
        type="text"
        placeholder="جستجوی دوره..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full max-w-md mb-6 px-4 py-3 border dark-mode-border rounded-lg dark-mode-card"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(course => (
          <div key={course.id} className="dark-mode-card p-6 rounded-xl">
            <img src={course.image} alt="" className="w-full h-40 object-cover rounded-lg mb-4" />
            <h3 className="font-bold text-lg dark-mode-text mb-2">{course.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{course.instructor}</p>
            <p className="text-xl font-bold text-blue-600 mb-4">{formatPrice(course.price)}</p>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/admin/courses/edit/${course.id}`)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-blue-700"
                >
                <Edit className="w-4 h-4" /> ویرایش
              </button>
              <button
                onClick={() => handleDelete(course.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-red-700"
              >
                <Trash2 className="w-4 h-4" /> حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}