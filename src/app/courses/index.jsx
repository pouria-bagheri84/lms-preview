import { useState } from 'react';
import CourseCard from '../../components/course/CourseCard';
import { courses } from '../../data/mockCourses';

export default function CourseList() {
  const [search, setSearch] = useState('');
  const filtered = courses.filter(c => 
    c.title.includes(search) || c.instructor.includes(search)
  );

  return (
    <div className="container mx-auto px-4 py-12 dark-mode-bg transition-colors">
      <h1 className="text-4xl font-bold text-center mb-8 dark-mode-text">همه دوره‌ها</h1>
      
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="جستجوی دوره..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-4 py-3 border dark-mode-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark-mode-card"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}