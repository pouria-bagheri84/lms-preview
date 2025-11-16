import { useParams, useNavigate } from 'react-router-dom';
import { courses } from '../../../../data/mockCourses';
import VideoPlayer from '../../../../components/player/VideoPlayer';
import { usePurchaseStore } from '../../../../store/usePurchaseStore';

export default function WatchLesson() {
  const { id, lessonId } = useParams();
  const navigate = useNavigate();
  const { isPurchased } = usePurchaseStore();

  const course = courses.find(c => c.id === id);
  const lesson = course?.chapters.flatMap(ch => ch.lessons).find(l => l.id === lessonId);

  if (!course || !lesson) return <div>درس یافت نشد</div>;

  if (!lesson.isFree && !isPurchased(id)) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Lock className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2 dark-mode-text">دسترسی محدود</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          این درس فقط برای خریداران دوره در دسترس است.
        </p>
        <button
          onClick={() => navigate(`/course/${id}`)}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700"
        >
          بازگشت به دوره
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl999 font-bold mb-6 dark-mode-text">{lesson.title}</h1>
      <VideoPlayer lesson={lesson} courseId={id} />
    </div>
  );
}