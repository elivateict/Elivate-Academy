import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-[#070F24] border-r border-white/10 min-h-screen p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Elivate Academy</h2>
        <p className="text-sm text-gray-400">Admin Dashboard</p>
      </div>

      <nav className="space-y-2">
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <span>Dashboard</span>
        </Link>

        <Link
          to="/dashboard/students"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/students")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          <span>All Students</span>
        </Link>

        <Link
          to="/dashboard/create"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/create")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>Add Student</span>
        </Link>

        <Link
          to="/dashboard/classes"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/classes")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          <span>Class Management</span>
        </Link>

        <Link
          to="/dashboard/hackathons"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/hackathons")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Hackathons</span>
        </Link>

        <Link
          to="/dashboard/hackathon-registrations"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/hackathon-registrations")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7h18M3 12h18M3 17h18"
            />
          </svg>
          <span>Hackathon Registrations</span>
        </Link>

        {/* <Link
          to="/dashboard/attendance"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/attendance")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          <span>Attendance</span>
        </Link> */}

        <Link
          to="/dashboard/contacts"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/dashboard/contacts")
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Contact Messages</span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-all mt-8"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span>Back to Website</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
