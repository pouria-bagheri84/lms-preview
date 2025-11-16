import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      progress: {},
      updateProgress: (courseId, lessonId) => set((state) => ({
        progress: {
          ...state.progress,
          [courseId]: {
            ...(state.progress[courseId] || { lessons: {} }),
            lessons: {
              ...(state.progress[courseId]?.lessons || {}),
              [lessonId]: true
            }
          }
        }
      })),
      getProgress: (courseId) => get().progress[courseId] || { lessons: {} },
      isLessonCompleted: (courseId, lessonId) => 
        !!get().progress[courseId]?.lessons[lessonId]
    }),
    { name: 'lms-progress' }
  )
);