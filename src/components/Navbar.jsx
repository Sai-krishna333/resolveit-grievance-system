import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const role = location.pathname.startsWith("/admin")
    ? "admin"
    : "employee";

  const title =
    role === "admin"
      ? "Admin Dashboard"
      : "Employee Dashboard";

  const avatarLetter =
    role === "admin"
      ? "A"
      : currentUser?.name?.charAt(0).toUpperCase() || "E";

  // 🔥 Load dark mode from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");

    if (savedTheme === "true") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // 🔥 Toggle Dark Mode
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow p-4 flex justify-between items-center transition-all">

      {/* Dynamic Title */}
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
        {title}
      </h1>

      <div className="flex items-center gap-4">

        {/* 🌙 Dark Mode Button */}
        <button
          onClick={toggleDarkMode}
          className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-lg text-sm"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
          {avatarLetter}
        </div>

      </div>
    </div>
  );
};

export default Navbar;