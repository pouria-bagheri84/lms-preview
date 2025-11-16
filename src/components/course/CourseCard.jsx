import { Link } from 'react-router-dom';
import { Star, Users, Clock, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { showToast } from '../common/Toast'

export default function CourseCard({ course }) {
  const { add } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showToast('لطفاً ابتدا وارد حساب کاربری شوید!', 'danger');
      return;
    }
    add(course);
    showToast('دوره به سبد خرید اضافه شد!', 'success');
  };

  return (
    <Link 
      to={`/course/${course.id}`} 
      className="block group dark-mode-card rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition"></div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 dark-mode-text line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{course.instructor}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            {course.rating}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {course.students}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {course.duration}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            {course.price.toLocaleString()} تومان
          </span>
          
          <button
            onClick={handleAddToCart}
            className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition opacity-0 group-hover:opacity-100"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
}