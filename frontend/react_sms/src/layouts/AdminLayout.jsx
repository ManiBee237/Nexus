import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import AdminNavbar from "../components/dashboard/AdminNavbar";
import AdminSidebar from "../components/dashboard/AdminSidebar";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    // Full-screen app area
    <div className="min-h-screen bg-slate-100 grid grid-cols-[16rem_minmax(0,1fr)]">
      {/* LEFT: Sidebar column (reaches top) */}
      <aside
        className={`relative bg-slate-800 text-white
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          transition-transform duration-200`}
      >
        {/* Sticky so it stays while right side scrolls */}
        <div className="sticky top-0 h-screen overflow-y-auto">
          <AdminSidebar />
        </div>
      </aside>

      {/* RIGHT: Navbar + Page content */}
      <div className="min-h-screen flex flex-col">
        {/* Navbar sits at top of right pane (can be shorter/taller as you like) */}
        <div className="sticky top-0 z-40">
          <AdminNavbar
            onToggleSidebar={() => setSidebarOpen((v) => !v)}
            onLogout={handleLogout}
          />
        </div>

        {/* Main content scrolls independently of the sidebar */}
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile backdrop when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
