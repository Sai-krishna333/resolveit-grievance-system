import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();

  const linkClass =
    "block px-4 py-2 rounded-lg transition-all duration-200 hover:bg-blue-600";

  const activeClass = "bg-blue-800";

  return (
    <div className="w-64 bg-blue-700 text-white flex flex-col min-h-screen">

      <div className="p-6 text-2xl font-bold border-b border-blue-500">
        ResolveIT
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {/* EMPLOYEE MENU */}
        {role === "employee" && (
          <>
            <NavLink
              to="/employee/dashboard"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/employee/raise"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              Raise Grievance
            </NavLink>

            <NavLink
              to="/employee/tickets"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              My Complaints
            </NavLink>

            <NavLink
              to="/employee/feedback"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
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
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/complaints"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              Manage Complaints
            </NavLink>
          </>
        )}

      </nav>

      {/* Logout */}
      <div
        className="p-4 border-t border-blue-500 cursor-pointer hover:bg-blue-600"
        onClick={() => {
          localStorage.removeItem("isAuthenticated");
          localStorage.removeItem("role");
          localStorage.removeItem("currentUser");
          navigate("/");
        }}
      >
        Logout
      </div>

    </div>
  );
};

export default Sidebar;