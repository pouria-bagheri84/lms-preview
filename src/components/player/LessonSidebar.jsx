import { Link, useParams } from 'react-router-dom';
import { Lock, Play, CheckCircle2 } from 'lucide-react';
import { courses } from '../../data/mockData';
import { useProgressStore } from '../../store/useProgressStore';

export default function LessonSidebar() {
  const { id, lessonId } = useParams();
  const course = courses.find(c => c.id === id);
  const { isLessonCompleted } = useProgressStore();

  if (!course) return null;

  return (
    <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg h-fit">
      <h3 className="font-bold text-lg mb-4">فهرست دروس</h3>
      <div className="space-y-3">
        {course.chapters.map(chapter => (
          <div key={chapter.id}>
            <h4 className="font-medium text-sm text-gray-600 mb-2">{chapter.title}</h4>
            {chapter.lessons.map(lesson => {
              const done = isLessonCompleted(id, lesson.id);
              const isActive = lesson.id === lessonId;

              return (
                <Link
                  key={lesson.id}
                  to={`/watch/${id}/${lesson.id}`}
                  className={`flex items-center gap-2 p-2 rounded-lg text-sm transition
                    ${isActive ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  ) : (
                    <Play className="w-4 h-4 text-gray-500" />
                  )}
                  <span className={done ? 'line-through text-gray-500' : ''}>
                    {lesson.title}
                  </span>
                  {!done && !lesson.isFree && <Lock className="w-3 h-3 ml-auto" />}
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}