import { useEffect, useState } from "react";

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(stored);
  }, []);

  const updateStatus = (index) => {
    const updated = [...complaints];
    updated[index].status = "Resolved";

    localStorage.setItem("complaints", JSON.stringify(updated));
    setComplaints(updated);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-6">
        Manage Complaints
      </h2>

      {complaints.length === 0 ? (
        <p>No complaints available.</p>
      ) : (
        <table className="w-full text-left">

          <thead className="border-b text-gray-500">
            <tr>
              <th className="py-2">Employee</th>
              <th>Title</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((c, index) => (
              <tr key={index} className="border-b">

                <td className="py-3">{c.email}</td>
                <td>{c.title}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      c.status === "Resolved"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>

                <td>
                  {c.status !== "Resolved" && (
                    <button
                      onClick={() => updateStatus(index)}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Mark Resolved
                    </button>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
};

export default ManageComplaints;