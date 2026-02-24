import { useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const role = location.pathname.startsWith("/admin")
    ? "admin"
    : "employee";

  const title = role === "admin"
    ? "Admin Dashboard"
    : "Employee Dashboard";

  const avatarLetter =
    role === "admin"
      ? "A"
      : currentUser?.name?.charAt(0).toUpperCase() || "E";

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">

      {/* Dynamic Title */}
      <h1 className="text-xl font-semibold">
        {title}
      </h1>

      {/* Avatar */}
      <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
        {avatarLetter}
      </div>

    </div>
  );
};

export default Navbar;
