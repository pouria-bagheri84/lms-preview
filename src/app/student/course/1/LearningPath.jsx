import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Circle, Trophy } from 'lucide-react';
import { courses } from '../../../../data/mockCourses';
import { useProgressStore } from '../../../../store/useProgressStore';

export default function LearningPath() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id);
  const { isLessonCompleted } = useProgressStore();

  if (!course) return <div>دوره یافت نشد</div>;

  const total = course.chapters.reduce((a, c) => a + c.lessons.length, 0);
  const done = course.chapters.reduce((a, c) => 
    a + c.lessons.filter(l => isLessonCompleted(id, l.id)).length, 0
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">مسیر یادگیری: {course.title}</h1>
          <div className="flex items-center justify-center gap-2 text-lg">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span>{done} از {total} درس تکمیل شد</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          {course.chapters.map((chapter, i) => {
            const chapterDone = chapter.lessons.filter(l => isLessonCompleted(id, l.id)).length;
            const percent = (chapterDone / chapter.lessons.length) * 100;

            return (
              <div key={chapter.id} className="mb-8 last:mb-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white
                      ${percent === 100 ? 'bg-green-500' : 'bg-blue-600'}`}>
                      {i + 1}
                    </div>
                    <h3 className="text-xl font-bold">{chapter.title}</h3>
                  </div>
                  <span className="text-sm text-gray-500">{chapterDone}/{chapter.lessons.length}</span>
                </div>

                <div className="ml-14 space-y-2">
                  {chapter.lessons.map(lesson => {
                    const completed = isLessonCompleted(id, lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        to={`/watch/${id}/${lesson.id}`}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                      >
                        {completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                        <span className={completed ? 'line-through text-gray-500' : ''}>
                          {lesson.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}