import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#facc15", "#22c55e", "#ef4444"];

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const loadComplaints = () => {
      const stored =
        JSON.parse(localStorage.getItem("complaints")) || [];
      setComplaints(stored);
    };
  
    loadComplaints();
  
    window.addEventListener("storage", loadComplaints);
  
    return () =>
      window.removeEventListener("storage", loadComplaints);
  }, []);

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "Pending").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;
  const rejected = complaints.filter(c => c.status === "Rejected").length;

  const statusData = [
    { name: "Pending", value: pending },
    { name: "Resolved", value: resolved },
    { name: "Rejected", value: rejected },
  ];

  const categoryCount = {};
  complaints.forEach(c => {
    categoryCount[c.category] = (categoryCount[c.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryCount).map(key => ({
    name: key,
    count: categoryCount[key],
  }));

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Admin Analytics Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Overview of system grievance performance.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card title="Total" value={total} color="blue" />
        <Card title="Pending" value={pending} color="yellow" />
        <Card title="Resolved" value={resolved} color="green" />
        <Card title="Rejected" value={rejected} color="red" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-8">

        {/* Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow transition-colors duration-300">
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Complaints by Category
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow transition-colors duration-300">
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Complaint Status Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => {
  const colorMap = {
    blue: "border-blue-500 text-blue-600",
    yellow: "border-yellow-500 text-yellow-600",
    green: "border-green-500 text-green-600",
    red: "border-red-500 text-red-600",
  };

  return (
    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow border-l-4 transition-colors duration-300 ${colorMap[color]}`}>
      <h3 className="text-gray-500 dark:text-gray-400">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
};

export default AdminDashboard;