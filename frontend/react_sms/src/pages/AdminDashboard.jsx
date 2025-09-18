import React from "react";
import { Link } from "react-router-dom";
import {
  FaUserGraduate, FaChalkboardTeacher, FaBookOpen, FaRupeeSign,
  FaArrowUp, FaArrowDown, FaPlus, FaBullhorn, FaFileAlt
} from "react-icons/fa";

/** simple donut using SVG (no chart lib) */
function Donut({ value = 90, size = 140, stroke = 12, color = "#0d9488", bg = "#e5e7eb" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={bg} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${dash} ${c - dash}`}
        />
      </g>
      <text
        x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        className="fill-slate-700 font-semibold"
      >
        {value}%
      </text>
    </svg>
  );
}

export default function AdminDashboard() {
  // dummy data — replace with API data later
  const stats = [
    { label: "Students", value: 1240, trend: "+2.1%", icon: <FaUserGraduate />, color: "bg-teal-600" },
    { label: "Teachers", value: 82, trend: "+0.5%", icon: <FaChalkboardTeacher />, color: "bg-emerald-600" },
    { label: "Classes", value: 36, trend: "+1", icon: <FaBookOpen />, color: "bg-cyan-600" },
    { label: "Pending Fees", value: "₹ 1.2L", trend: "-5.4%", icon: <FaRupeeSign />, color: "bg-rose-600" },
  ];

  const activities = [
    { text: "3 new admissions approved", time: "2h ago" },
    { text: "Fee payment received: ₹25,000", time: "3h ago" },
    { text: "Timetable updated for Class IX", time: "Today, 9:10 AM" },
    { text: "Teacher leave request: Ms. Priya", time: "Yesterday" },
  ];

  const events = [
    { title: "PTA Meeting", date: "20 Sep", where: "Auditorium" },
    { title: "Midterm Exams Begin", date: "25 Sep", where: "All Classes" },
    { title: "Sports Day", date: "04 Oct", where: "Playground" },
  ];

  const risk = [
    { name: "Arun K", cls: "VII-B", reason: "Low attendance (62%)" },
    { name: "Nisha P", cls: "IX-A", reason: "Fees overdue (₹7,500)" },
    { name: "Rahul S", cls: "XII-C", reason: "Performance dip" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4">
            <div className={`w-12 h-12 ${s.color} text-white rounded-lg grid place-items-center text-lg`}>
              {s.icon}
            </div>
            <div className="flex-1">
              <div className="text-sm text-slate-500">{s.label}</div>
              <div className="text-2xl font-semibold text-slate-800">{s.value}</div>
              <div className={`text-xs mt-1 inline-flex items-center gap-1
                  ${s.trend.startsWith("+") ? "text-emerald-600" : "text-rose-600"}`}>
                {s.trend.startsWith("+") ? <FaArrowUp/> : <FaArrowDown/>}
                {s.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* middle: attendance + recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* attendance snapshot */}
        <div className="bg-white rounded-lg shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Today’s Attendance</h3>
            <span className="text-xs text-slate-500">Updated 10:15 AM</span>
          </div>
          <div className="flex items-center gap-6">
            <Donut value={90} color="#0d9488" /> {/* teal-600 */}
            <div className="space-y-2">
              <div className="text-sm text-slate-600">Present: <span className="font-semibold text-slate-800">1120</span></div>
              <div className="text-sm text-slate-600">Absent: <span className="font-semibold text-slate-800">120</span></div>
              <div className="text-sm text-slate-600">Teachers Present: <span className="font-semibold text-slate-800">79/82</span></div>
              <Link to="/admin/students/attendance" className="text-teal-600 text-sm hover:underline">View details</Link>
            </div>
          </div>
        </div>

        {/* recent activities */}
        <div className="bg-white rounded-lg shadow-md p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-800">Recent Activity</h3>
            <Link to="/admin/dashboard/logs" className="text-teal-600 text-sm hover:underline">See all</Link>
          </div>
          <ul className="divide-y">
            {activities.map((a, i) => (
              <li key={i} className="py-3 flex items-center justify-between">
                <span className="text-sm text-slate-700">{a.text}</span>
                <span className="text-xs text-slate-500">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* bottom: events + risk + quick actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* upcoming events */}
        <div className="bg-white rounded-lg shadow-md p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Upcoming Events</h3>
          <ul className="space-y-3">
            {events.map((e, i) => (
              <li key={i} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-slate-800">{e.title}</div>
                  <div className="text-xs text-slate-500">{e.where}</div>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-teal-50 text-teal-700 border border-teal-100">
                  {e.date}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* at-risk students */}
        <div className="bg-white rounded-lg shadow-md p-5">
          <h3 className="font-semibold text-slate-800 mb-3">At-Risk Students</h3>
          <div className="space-y-2">
            {risk.map((r, i) => (
              <div key={i} className="flex items-center justify-between border rounded-lg px-3 py-2">
                <div>
                  <div className="text-sm font-medium text-slate-800">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.cls} • {r.reason}</div>
                </div>
                <Link to="/admin/students/at-risk" className="text-xs text-teal-600 hover:underline">View</Link>
              </div>
            ))}
          </div>
        </div>

        {/* quick actions */}
        <div className="bg-white rounded-lg shadow-md p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/admin/students/admissions" className="flex items-center gap-2 px-3 py-2 rounded-md bg-teal-50 text-teal-700 hover:bg-teal-100">
              <FaPlus/> Add Student
            </Link>
            <Link to="/admin/communication/announcements" className="flex items-center gap-2 px-3 py-2 rounded-md bg-amber-50 text-amber-700 hover:bg-amber-100">
              <FaBullhorn/> Announcement
            </Link>
            <Link to="/admin/reports" className="flex items-center gap-2 px-3 py-2 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
              <FaFileAlt/> Generate Report
            </Link>
            <Link to="/admin/teachers/allocations" className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200">
              <FaBookOpen/> Assign Class
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
