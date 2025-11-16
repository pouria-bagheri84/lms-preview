import { Link } from 'react-router-dom';
import { courses } from '../../data/mockCourses';
import { usePurchaseStore } from '../../store/usePurchaseStore';
import { useProgressStore } from '../../store/useProgressStore';
import { useAuthStore } from '../../store/useAuthStore'; 
import { Play, Trophy, BookOpen } from 'lucide-react';
import { generateCertificate } from '../../components/common/Certificate';

export default function StudentDashboard() {
  const { purchasedCourses } = usePurchaseStore();
  const { getProgress } = useProgressStore();
  const { user } = useAuthStore();

  const activeCourses = courses.filter(c => purchasedCourses.includes(c.id));

  return (
    <div className="container mx-auto px-4 py-8 dark-mode-bg transition-colors">
      <h1 className="text-3xl font-bold mb-8 dark-mode-text">داشبورد دانش‌آموز</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="dark-mode-card p-6 rounded-xl flex items-center gap-4">
          <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-300" />
          </div>
          <div>
            <p className="text-2xl font-bold dark-mode-text">{activeCourses.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">دوره فعال</p>
          </div>
        </div>

        <div className="dark-mode-card p-6 rounded-xl flex items-center gap-4">
          <div className="bg-green-100 dark:bg-green-900 p-3 rounded-lg">
            <Trophy className="w-6 h-6 text-green-600 dark:text-green-300" />
          </div>
          <div>
            <p className="text-2xl font-bold dark-mode-text">
              {activeCourses.filter(c => {
                const p = getProgress(c.id);
                const total = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
                const completed = Object.keys(p.lessons || {}).length;
                return completed === total;
              }).length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">دوره تکمیل‌شده</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {activeCourses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-lg dark-mode-text">هنوز دوره‌ای خریداری نکرده‌اید.</p>
            <Link to="/courses" className="text-blue-600 hover:underline mt-2 inline-block">
              مشاهده دوره‌ها
            </Link>
          </div>
        ) : (
          activeCourses.map(course => {
            const progress = getProgress(course.id);
            const completed = Object.keys(progress.lessons || {}).length;
            const total = course.chapters.reduce((a, c) => a + c.lessons.length, 0);
            const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <div key={course.id} className="dark-mode-card p-6 rounded-xl flex flex-col md:flex-row items-center gap-6">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-32 h-32 object-cover rounded-lg shadow-md"
                />
                
                <div className="flex-1 text-center md:text-right">
                  <h3 className="font-bold text-lg dark-mode-text">{course.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">مدرس: {course.instructor}</p>
                  
                  <div className="mt-4">
                    <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="text-xs mt-2 text-gray-600 dark:text-gray-400">
                      {completed} از {total} درس ({percent}%)
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link 
                    to={`/path/${course.id}`} 
                    className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
                    title="ادامه یادگیری"
                  >
                    <Play className="w-5 h-5" />
                  </Link>

                  {/* {percent === 100 && ( */}
                    <button
                      onClick={() => generateCertificate(user?.name || 'کاربر', course)} // درست شد
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition flex items-center justify-center shadow-lg"
                      title="دریافت گواهی"
                    >
                      <Trophy className="w-5 h-5" />
                    </button>
                  {/* )} */}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}