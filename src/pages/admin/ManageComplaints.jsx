import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllComplaints } from "../../api/api";
const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [categoryFilter, setCategoryFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(stored);
  }, []);

  const updateStorage = (updated) => {
    setComplaints(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  /* ⭐ STATUS UPDATE WITH NOTIFICATION */
  const updateStatus = (index, status) => {

    const updated = [...complaints];
    updated[index].status = status;

    const complaint = updated[index];

    /* CREATE NOTIFICATION */
    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      grievanceId: complaint.grievanceId,
      email: complaint.email,
      message: `Your complaint ${complaint.grievanceId} has been ${status}`,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));

    updateStorage(updated);

    alert(`Complaint ${complaint.grievanceId} marked as ${status}`);
  };

  const addComment = (index) => {
    const updated = [...complaints];
    updated[index].adminComment = commentInputs[index] || "";
    updateStorage(updated);

    setCommentInputs((prev) => ({
      ...prev,
      [index]: ""
    }));
  };

  const filtered = complaints
    .map((c, originalIndex) => ({ ...c, originalIndex }))
    .filter((c) => {
      return (
        (c.title?.toLowerCase().includes(search.toLowerCase()) ||
          c.email?.toLowerCase().includes(search.toLowerCase()) ||
          c.grievanceId?.toLowerCase().includes(search.toLowerCase())) &&
        (categoryFilter ? c.category === categoryFilter : true) &&
        (dateFilter ? c.date === dateFilter : true)
      );
    });

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Complaints</h1>

        <input
          type="text"
          placeholder="Search complaints..."
          className="border px-3 py-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p>No complaints found.</p>
      ) : (

        <table className="w-full text-left">

          <thead className="border-b text-gray-500">
            <tr>
              <th>Grievance ID</th>
              <th>Employee</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Admin Comment</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map((c, index) => (

              <tr key={index} className="border-b">

                <td className="text-blue-600 font-semibold">
                  {c.grievanceId}
                </td>

                <td>{c.email}</td>

                <td>{c.title}</td>

                <td>{c.category}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      c.status === "Resolved"
                        ? "bg-green-100 text-green-600"
                        : c.status === "Rejected"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {c.status}
                  </span>

                </td>

                <td>

                  <textarea
                    placeholder="Add comment..."
                    className="border p-2 rounded w-full"
                    value={commentInputs[c.originalIndex] || ""}
                    onChange={(e) =>
                      setCommentInputs({
                        ...commentInputs,
                        [c.originalIndex]: e.target.value
                      })
                    }
                  />

                  <button
                    onClick={() => addComment(c.originalIndex)}
                    className="bg-blue-500 text-white px-2 py-1 rounded mt-1"
                  >
                    Save
                  </button>

                </td>

                <td>

                  <button
                    onClick={() =>
                      navigate(`/admin/review/${c.grievanceId}`)
                    }
                    className="bg-purple-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Review
                  </button>

                  {c.status === "Pending" && (
                    <>
                      <button
                        onClick={() =>
                          updateStatus(c.originalIndex, "Resolved")
                        }
                        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Resolve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(c.originalIndex, "Rejected")
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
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