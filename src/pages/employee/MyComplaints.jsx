import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserComplaints } from "../../api/api";
const MyComplaints = () => {

  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const currentUser =
      JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      setComplaints([]);
      return;
    }

    const storedComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const myComplaints = storedComplaints.filter(
      (complaint) => complaint.email === currentUser.email
    );

    setComplaints(myComplaints);

  }, []);

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-6">
        My Complaints
      </h2>

      {complaints.length === 0 ? (

        <div className="text-gray-500">
          No complaints submitted yet.
        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse">

            <thead className="border-b text-gray-500">

              <tr>
                <th className="py-2">Grievance ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Admin Comment</th>
                <th>Date</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {complaints.map((c, index) => (

                <tr key={index} className="border-b hover:bg-gray-50">

                  <td className="py-3 font-semibold text-blue-600">
                    {c.grievanceId}
                  </td>

                  <td className="font-medium">{c.title}</td>

                  <td>{c.category}</td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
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

                    {c.adminComment ? (
                      <span className="text-gray-700">
                        {c.adminComment}
                      </span>
                    ) : (
                      <span className="text-gray-400">
                        No comment yet
                      </span>
                    )}

                  </td>

                  <td>{c.date}</td>

                  <td>

                    <button
                      onClick={() =>
                        navigate(`/employee/track/${c.grievanceId}`)
                      }
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Track
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );
};

export default MyComplaints;