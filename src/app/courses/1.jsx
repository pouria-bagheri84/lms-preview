import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { courses } from '../../data/mockCourses';
import ChapterList from '../../components/course/ChapterList';
import { useCartStore } from '../../store/useCartStore';
import { usePurchaseStore } from '../../store/usePurchaseStore';
import { useAuthStore } from '../../store/useAuthStore';
import LoginModal from '../../components/common/LoginModal';
import { ShoppingCart } from 'lucide-react';
import { showToast } from '../../components/common/Toast';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);
  const { add } = useCartStore();
  const { isPurchased } = usePurchaseStore();
  const { user } = useAuthStore();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleAddToCart = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    add(course);
    showToast('دوره به سبد خرید اضافه شد!', 'success');
  };

  if (!course) return <div>دوره یافت نشد</div>;

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <img src={course.image} alt="" className="w-full h-64 object-cover rounded-xl shadow-lg" />
          <h1 className="text-3xl font-bold mt-6 dark-mode-text">{course.title}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{course.description}</p>

          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 dark-mode-text">سرفصل‌ها</h2>
            <ChapterList course={course} />
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="dark-mode-card p-6 rounded-xl shadow-lg sticky top-24">
            <div className="text-3xl font-bold text-blue-600 mb-4">
              {course.price.toLocaleString()} تومان
            </div>

            {isPurchased(course.id) ? (
              <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center font-bold">
                خریداری شده
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                disabled={!user}
                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition ${
                  user
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {user ? 'افزودن به سبد' : 'ورود لازم است'}
              </button>
            )}
          </div>
        </div>
      </div>

      <LoginModal
        open={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSuccess={() => add(course)} 
      />
    </div>
  );
}