import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar({ user, onLogout }) {
  const [dark, setDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-indigo-400 rounded-lg flex items-center justify-center text-white font-semibold shadow">
              BP
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">Budget Planner</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Personal finance dashboard</div>
            </div>
          </Link>

          {user && (
            <div className="hidden md:flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition ${location.pathname === "/" ? "bg-gray-50 dark:bg-gray-800 font-medium" : ""}`}
              >
                Dashboard
              </Link>

              <Link
                to="/budget"
                className={`px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition ${location.pathname === "/budget" ? "bg-gray-50 dark:bg-gray-800 font-medium" : ""}`}
              >
                Budget
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            onClick={() => setDark((d) => !d)}
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-9H21M3 12H2" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-9H21M3 12H2" />
              </svg>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right mr-2 hidden sm:block">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{user.email}</div>
              </div>
              <button
                onClick={onLogout}
                className="bg-red-50 text-red-600 px-3 py-1 rounded-md text-sm hover:bg-red-100 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="text-sm text-indigo-600 hover:underline">Login</Link>
              <Link to="/register" className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

