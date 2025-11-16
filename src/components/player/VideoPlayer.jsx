import ReactPlayer from 'react-player';
import { useProgressStore } from '../../store/useProgressStore';

export default function VideoPlayer({ lesson, courseId }) {
  const { updateProgress, isLessonCompleted } = useProgressStore();
  const completed = isLessonCompleted(courseId, lesson.id);

  const handleProgress = (state) => {
    if (state.played > 0.8 && !completed) {
      updateProgress(courseId, lesson.id);
    }
  };

  return (
    <div className="bg-black rounded-lg overflow-hidden">
      <ReactPlayer
        url={lesson.videoUrl}
        controls
        width="100%"
        height="500px"
        onProgress={handleProgress}
      />
      {completed && (
        <div className="bg-green-600 text-white text-center py-2 font-bold">
          درس تکمیل شد
        </div>
      )}
    </div>
  );
}