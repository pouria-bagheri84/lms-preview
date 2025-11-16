import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './app/Layout.jsx';
import Home from './app/Home.jsx';
import Login from './app/auth/Login.jsx';
import Register from './app/auth/Register.jsx';
import CourseList from './app/courses/index.jsx';
import CourseDetail from './app/courses/1.jsx';
import WatchLesson from './app/student/course/1/WatchLesson.jsx';
import LearningPath from './app/student/course/1/LearningPath.jsx';
import AdminDashboard from './app/admin/Dashboard.jsx';
import CreateCourse from './app/admin/courses/CreateCourse.jsx';
import StudentDashboard from './app/student/Dashboard.jsx';
import InvoiceHistory from './app/student/InvoiceHistory';
import AdminCourses from './app/admin/courses/index.jsx';
import AdminInvoices from './app/admin/invoices/index.jsx';
import EditCourse from './app/admin/courses/EditCourse.jsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/watch/:id/:lessonId" element={<WatchLesson />} />
          <Route path="/path/:id" element={<LearningPath />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/courses" element={<AdminCourses />} />
          <Route path="/admin/courses/create" element={<CreateCourse />} />
          <Route path="/admin/courses/edit/:id" element={<EditCourse />} />
          <Route path="/admin/invoices" element={<AdminInvoices />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/invoices" element={<InvoiceHistory />} />
        </Route>
      </Routes>
    </Router>
  );
}