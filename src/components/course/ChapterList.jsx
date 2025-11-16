import { Link } from 'react-router-dom';
import { Lock, Play, CheckCircle2 } from 'lucide-react';
import { usePurchaseStore } from '../../store/usePurchaseStore';
import { useProgressStore } from '../../store/useProgressStore';

export default function ChapterList({ course, showPurchaseModal }) {
  const { isPurchased } = usePurchaseStore();
  const { isLessonCompleted } = useProgressStore();
  const purchased = isPurchased(course.id);

  return (
    <div className="space-y-6">
      {course.chapters.map(chapter => (
        <div key={chapter.id} className="dark-mode-card p-4 rounded-lg">
          <h3 className="font-bold text-lg mb-3 dark-mode-text">{chapter.title}</h3>
          <div className="space-y-2">
            {chapter.lessons.map(lesson => {
              const completed = isLessonCompleted(course.id, lesson.id);
              const isFree = lesson.isFree;
              const canAccess = isFree || purchased;

              return (
                <div
                  key={lesson.id}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all
                    ${canAccess ? 'hover:bg-gray-50 dark:hover:bg-gray-700' : 'opacity-60'}`}
                >
                  <div className="flex items-center gap-3">
                    {completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : canAccess ? (
                      <Play className="w-5 h-5 text-blue-500" />
                    ) : (
                      <Lock className="w-5 h-5 text-red-500" />
                    )}
                    <span className={`text-sm ${completed ? 'line-through text-gray-500' : 'dark-mode-text'}`}>
                      {lesson.title}
                    </span>
                  </div>

                  {isFree ? (
                    <Link to={`/watch/${course.id}/${lesson.id}`}>رایگان</Link>
                    ) : purchased ? (
                    <Link to={`/watch/${course.id}/${lesson.id}`}>تماشا</Link>
                    ) : (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">قفل</span>
                    )
                   }
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}