// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import AdminLayout from "./layouts/AdminLayout"; // <-- make sure this path is right
import StudentsList from "./pages/student/StudentList";

export default function App() {
  return (
    <Routes>
      {/* Default redirect to admin dashboard */}
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Admin area (everything under /admin uses the AdminLayout) */}
      <Route path="/admin" element={<AdminLayout />}>
        {/* index route -> /admin */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* main pages */}
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="reports" element={<h1>Reports</h1>} />

        {/* students */}
        <Route path="students/list" element={<StudentsList />} />
        <Route path="students/admissions" element={<h1>Admissions</h1>} />
        <Route path="students/attendance" element={<h1>Student Attendance</h1>} />
        <Route path="students/classes" element={<h1>Classes & Sections</h1>} />
        <Route path="students/subjects" element={<h1>Subjects</h1>} />
        <Route path="students/assignments" element={<h1>Assignments</h1>} />
        <Route path="students/at-risk" element={<h1>At-Risk Monitor</h1>} />
        <Route path="students/library" element={<h1>Library</h1>} />

        {/* teachers */}
        <Route path="teachers/list" element={<h1>Teacher List</h1>} />
        <Route path="teachers/timetable" element={<h1>Timetable</h1>} />
        <Route path="teachers/attendance" element={<h1>Teacher Attendance</h1>} />
        <Route path="teachers/allocations" element={<h1>Class Allocations</h1>} />
        <Route path="teachers/leave" element={<h1>Leave Requests</h1>} />
        <Route path="teachers/performance" element={<h1>Performance</h1>} />
        <Route path="teachers/login" element={<h1>Username &amp; Password</h1>} />

        {/* admin settings */}
        <Route path="users" element={<h1>Users</h1>} />
        <Route path="admissions" element={<h1>Admissions (Admin)</h1>} />
        <Route path="academics" element={<h1>Academics</h1>} />
        <Route path="settings" element={<h1>Settings</h1>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<h1>Not Found</h1>} />
    </Routes>
  );
}
