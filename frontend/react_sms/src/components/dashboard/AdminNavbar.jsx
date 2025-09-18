import React from "react";
import { Link } from "react-router-dom";
import { FaBars, FaBell, FaUserCircle, FaSearch, FaSignOutAlt } from "react-icons/fa";

export default function AdminNavbar({ onToggleSidebar, user = { name: "Admin", role: "admin" }, onLogout }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-teal-500 border-none ">
      <div className="h-19 px-4 flex items-center justify-between">
        {/* Left: Burger + Brand */}
        <div className="flex items-center gap-3">
          
        </div>

        {/* Center: Search (hidden on small) */}
        {/* <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center px-3 py-1.5 rounded-md border border-slate-200">
            <FaSearch className="text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="Search…"
              className="outline-none text-sm w-64"
            />
          </div>
        </div> */}

        {/* Right: Icons + User */}
        <div className="flex items-center gap-3 relative">
          <button className="p-2 rounded-md text-gray-100" aria-label="Notifications">
            <FaBell />
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 p-1.5 rounded-md-6 "
          >
            <FaUserCircle className="text-gray-100 text-xl" />
            <span className="hidden sm:inline text-sm text-gray-100 font-semibold">{user?.name}</span>
          </button>

          {/* User dropdown */}
          {menuOpen && (
            <div
              className="absolute right-0 top-12 w-44 bg-white border border-slate-200 rounded-md shadow-md py-1"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <div className="px-3 py-2 text-xs text-slate-500 border-b border-slate-100">
                Signed in as<br /> <span className="font-medium text-slate-700">{user?.role}</span>
              </div>

              <Link
                to="/settings"
                className="block px-3 py-2 text-sm hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                Settings
              </Link>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  onLogout && onLogout(); // optional handler
                }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 text-red-600"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
