import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
  FaUsers,
  FaClipboardList,
  FaBookOpen,
  FaChartBar,
  FaCog,
  FaChevronDown,
} from "react-icons/fa";

// Active/inactive link styles (teal theme)
const linkStyle = ({ isActive }) =>
  `flex items-center gap-2 px-4 py-2 rounded-md mb-1 text-sm transition
   ${
     isActive
       ? "bg-teal-600 text-white font-semibold"
       : "text-slate-300 hover:bg-teal-500 hover:text-white"
   }`;

export default function AdminSidebar() {
  const { user } = useAuth();

  const [openStudents, setOpenStudents] = useState(true);
  const [openTeachers, setOpenTeachers] = useState(false);
  const [openAdmin, setOpenAdmin] = useState(false);

  return (
    <aside className="w-64 h-screen bg-slate-800 shadow-lg flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900 p-4 border-b border-slate-700">
        <h2 className="text-xl text-teal-400 font-bold">
          {user?.name || "Guest"}
        </h2>
        <p className="text-xs text-slate-400">{user?.role || "Not logged in"}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-4">
        {/* Dashboard */}
        <NavLink to="/admin/dashboard" className={linkStyle}>
          <FaTachometerAlt /> Dashboard
        </NavLink>

        {/* Reports */}
        <NavLink to="/admin/reports" className={linkStyle}>
          <FaChartBar /> Reports
        </NavLink>

        {/* Students */}
        <button
          type="button"
          onClick={() => setOpenStudents((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-md mb-1 text-slate-400 hover:bg-slate-700"
        >
          <span className="flex items-center gap-2">
            <FaUserGraduate className="text-teal-400 text-sm" />
            <span className="font-medium text-sm">Students</span>
          </span>
          <FaChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              openStudents ? "rotate-180 text-teal-400" : "text-slate-400"
            }`}
          />
        </button>
        {openStudents && (
          <div className="ml-4 border-l border-slate-600 pl-3 mb-2">
            <NavLink to="/admin/students/list" className={linkStyle}>
              Student List
            </NavLink>
            <NavLink to="/admin/students/admissions" className={linkStyle}>
              Add Student
            </NavLink>
            <NavLink to="/admin/students/attendance" className={linkStyle}>
              Attendance
            </NavLink>
            <NavLink to="/admin/students/classes" className={linkStyle}>
              Classes & Sections
            </NavLink>
            <NavLink to="/admin/students/subjects" className={linkStyle}>
              Subjects
            </NavLink>
            <NavLink to="/admin/students/assignments" className={linkStyle}>
              Assignments
            </NavLink>
            <NavLink to="/admin/students/at-risk" className={linkStyle}>
              At-Risk Monitor
            </NavLink>
            <NavLink to="/admin/students/library" className={linkStyle}>
              Edit Profile
            </NavLink>
          </div>
        )}

        {/* Teachers */}
        <button
          type="button"
          onClick={() => setOpenTeachers((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-md mb-1 text-slate-400 hover:bg-slate-700"
        >
          <span className="flex items-center gap-2">
            <FaChalkboardTeacher className="text-teal-400 text-sm" />
            <span className="font-medium text-sm">Teachers</span>
          </span>
          <FaChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              openTeachers ? "rotate-180 text-teal-400" : "text-slate-400"
            }`}
          />
        </button>
        {openTeachers && (
          <div className="ml-4 border-l border-slate-600 pl-3 mb-2">
            <NavLink to="/admin/teachers/list" className={linkStyle}>
              Teacher List
            </NavLink>
            <NavLink to="/admin/teachers/timetable" className={linkStyle}>
              Timetable
            </NavLink>
            <NavLink to="/admin/teachers/attendance" className={linkStyle}>
              Attendance
            </NavLink>
            <NavLink to="/admin/teachers/allocations" className={linkStyle}>
              Class Allocations
            </NavLink>
            <NavLink to="/admin/teachers/leave" className={linkStyle}>
              Leave Requests
            </NavLink>
            <NavLink to="/admin/teachers/performance" className={linkStyle}>
              Performance
            </NavLink>
            <NavLink to="/admin/teachers/login" className={linkStyle}>
              User &amp; Password
            </NavLink>
          </div>
        )}

        {/* Admin */}
        <button
          type="button"
          onClick={() => setOpenAdmin((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-md mb-1 text-slate-400 hover:bg-slate-700"
        >
          <span className="flex items-center gap-2">
            <FaUserShield className="text-teal-400 text-sm" />
            <span className="font-medium text-sm">Admin</span>
          </span>
          <FaChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              openAdmin ? "rotate-180 text-teal-400" : "text-slate-400"
            }`}
          />
        </button>
        {openAdmin && (
          <div className="ml-4 border-l border-slate-600 pl-3 mb-2">
            <NavLink to="/admin/users" className={linkStyle}>
              <FaUsers /> Users
            </NavLink>
            <NavLink to="/admin/admissions" className={linkStyle}>
              <FaClipboardList /> Admissions
            </NavLink>
            <NavLink to="/admin/academics" className={linkStyle}>
              <FaBookOpen /> Academics
            </NavLink>
            <NavLink to="/admin/settings" className={linkStyle}>
              <FaCog /> Settings
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}
