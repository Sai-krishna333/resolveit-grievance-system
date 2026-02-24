import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet, useLocation } from "react-router-dom";

const DashboardLayout = () => {
  const location = useLocation();

  const role = location.pathname.startsWith("/admin")
    ? "admin"
    : "employee";

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} />

      <div className="flex-1 flex flex-col bg-gray-100">
        <Navbar />

        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
