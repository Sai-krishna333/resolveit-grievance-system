import { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const storedComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    setComplaints(storedComplaints);
  }, []);

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "Pending").length;
  const resolved = complaints.filter(c => c.status === "Resolved").length;

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Overview of all employee complaints.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500">Total Complaints</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {total}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-yellow-500">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">
            {pending}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500">
          <h3 className="text-gray-500">Resolved</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {resolved}
          </p>
        </div>

      </div>

      {/* Complaints Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Recent Complaints
        </h2>

        {complaints.length === 0 ? (
          <p className="text-gray-500">
            No complaints submitted yet.
          </p>
        ) : (
          <table className="w-full text-left">

            <thead className="border-b text-gray-500">
              <tr>
                <th className="py-2">Employee</th>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((c, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="py-3 font-medium">
                    {c.email}
                  </td>

                  <td>{c.title}</td>
                  <td>{c.category}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        c.status === "Resolved"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td>{c.date}</td>

                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;