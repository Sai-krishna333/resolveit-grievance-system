import { Routes, Route, Navigate } from "react-router-dom";

import Welcome from "../pages/welcome/Welcome";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyOtp from "../pages/auth/VerifyOtp";
import ResetPassword from "../pages/auth/ResetPassword";

import DashboardLayout from "../layouts/DashboardLayout";

import EmployeeDashboard from "../pages/employee/EmployeeDashboard";
import RaiseComplaint from "../pages/employee/RaiseComplaint";
import MyComplaints from "../pages/employee/MyComplaints";
import Feedback from "../pages/employee/Feedback";
import TrackComplaint from "../pages/employee/TrackComplaint";
import Notifications from "../pages/employee/Notifications"; // ⭐ NEW

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageComplaints from "../pages/admin/ManageComplaints";
import ReviewComplaint from "../pages/admin/ReviewComplaint";

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("token");
  return isAuth ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/verify-otp" element={<VerifyOtp />} />
<Route path="/reset-password" element={<ResetPassword />} />

      {/* Employee */}
      <Route
        path="/employee"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<EmployeeDashboard />} />
        <Route path="dashboard" element={<EmployeeDashboard />} />
        <Route path="raise" element={<RaiseComplaint />} />
        <Route path="tickets" element={<MyComplaints />} />

        <Route path="track" element={<TrackComplaint />} />
        <Route path="track/:id" element={<TrackComplaint />} />

        <Route path="notifications" element={<Notifications />} /> {/* ⭐ NEW */}

        <Route path="feedback" element={<Feedback />} />
      </Route>

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="complaints" element={<ManageComplaints />} />
        <Route path="review/:id" element={<ReviewComplaint />} />
      </Route>

      {/* Catch */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
};

export default AppRoutes;