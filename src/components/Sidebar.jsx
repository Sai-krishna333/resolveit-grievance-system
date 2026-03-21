import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Sidebar = ({ role }) => {

  const navigate = useNavigate();
  const [pendingCount, setPendingCount] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);
  const userRole = role || localStorage.getItem("role");
  useEffect(() => {

    const complaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const pending =
      complaints.filter((c) => c.status === "Pending").length;

    setPendingCount(pending);

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    setNotificationCount(notifications.length);

  }, []);

  const baseLink =
    "flex justify-between items-center px-4 py-2 rounded-lg text-white transition-all duration-200";

  return (

    <aside className="w-64 bg-blue-700 dark:bg-gray-900 text-white flex flex-col shadow-lg">

      {/* Logo */}
      <div className="p-6 text-2xl font-bold border-b border-blue-500 dark:border-gray-700">
        ResolveIT
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">

        {/* EMPLOYEE MENU */}
        {role === "employee" && (
          <>

            <NavLink
              to="/employee/dashboard"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/employee/raise"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              Raise Grievance
            </NavLink>

            <NavLink
              to="/employee/tickets"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              My Complaints
            </NavLink>

            <NavLink
              to="/employee/track"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              Track Complaint
            </NavLink>

            {/* ⭐ NOTIFICATIONS */}
            <NavLink
              to="/employee/notifications"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              <span>Notifications</span>

              {notificationCount > 0 && (
                <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                  {notificationCount}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/employee/feedback"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              Feedback
            </NavLink>

          </>
        )}

        {/* ADMIN MENU */}
        {role === "admin" && (
          <>

            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/complaints"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive
                    ? "bg-blue-800 dark:bg-gray-700"
                    : "hover:bg-blue-600 dark:hover:bg-gray-700"
                }`
              }
            >
              <span>Manage Complaints</span>

              {pendingCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {pendingCount}
                </span>
              )}
            </NavLink>

          </>
        )}

      </nav>

      {/* Logout */}
      <div
        className="p-4 border-t border-blue-500 dark:border-gray-700 cursor-pointer hover:bg-blue-600 dark:hover:bg-gray-700 transition-all"
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("currentUser");
          localStorage.removeItem("role");
          navigate("/");
        }}
      >
        Logout
      </div>

    </aside>

  );
};

export default Sidebar;