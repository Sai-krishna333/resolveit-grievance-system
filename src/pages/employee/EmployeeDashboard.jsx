import { useEffect, useState } from "react";

const EmployeeDashboard = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const storedComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    // Show only current user's complaints
    const userComplaints = storedComplaints.filter(
      (c) => c.email === currentUser?.email
    );

    setComplaints(userComplaints);
  }, [currentUser]);

  const total = complaints.length;
  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;
  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  return (
    <div className="space-y-8">

      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {currentUser?.name} 👋
        </h1>
        <p className="text-gray-500">
          Here’s an overview of your grievances.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6 border-l-4 border-blue-600">
          <h3 className="text-gray-500">Total Complaints</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {total}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 border-l-4 border-yellow-500">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-3xl font-bold text-yellow-500 mt-2">
            {pending}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 border-l-4 border-green-600">
          <h3 className="text-gray-500">Resolved</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {resolved}
          </p>
        </div>

      </div>

      {/* Recent Complaints Table */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">
          Recent Complaints
        </h2>

        {complaints.length === 0 ? (
          <p className="text-gray-500">
            No complaints submitted yet.
          </p>
        ) : (
          <table className="w-full text-left">

            <thead className="text-gray-500 border-b">
              <tr>
                <th className="py-2">Title</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {complaints.slice(0, 5).map((complaint, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="py-3">
                    {complaint.title}
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        complaint.status === "Resolved"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {complaint.status}
                    </span>
                  </td>

                  <td>
                    {complaint.date}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

    </div>
  );
};

export default EmployeeDashboard;