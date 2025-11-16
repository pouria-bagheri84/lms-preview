import CourseCard from '../components/course/CourseCard';
import { courses } from '../data/mockCourses';

export default function Home() {
  const popular = courses.filter(c => c.rating >= 4.5);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">به LearnPath خوش آمدید</h1>
          <p className="text-xl mb-8">یادگیری حرفه‌ای با بهترین اساتید</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
            شروع یادگیری
          </button>
        </div>
      </section>

      <section className="py-16 dark-mode-bg transition-colors">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 dark-mode-text">دوره‌های محبوب</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
            </div>
        </div>
       </section>
    </div>
  );
}