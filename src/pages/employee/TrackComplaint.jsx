import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const TrackComplaint = () => {

  const { id } = useParams();

  const [grievanceId, setGrievanceId] = useState("");
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {

    if (id) {
      setGrievanceId(id);
      searchComplaint(id);
    }

  }, [id]);

  const searchComplaint = (gid) => {

    const stored =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const found = stored.find(
      (c) => c.grievanceId === gid
    );

    if (found) {
      setComplaint(found);
    } else {
      setComplaint(null);
    }

  };

  const handleSearch = () => {
    searchComplaint(grievanceId.trim());
  };

  return (

    <div className="bg-white p-6 rounded-xl shadow max-w-2xl">

      <h2 className="text-2xl font-bold mb-6">
        Track Complaint
      </h2>

      <div className="flex gap-3 mb-6">

        <input
          type="text"
          placeholder="Enter Grievance ID"
          value={grievanceId}
          onChange={(e) => setGrievanceId(e.target.value)}
          className="border p-3 rounded w-full"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 rounded"
        >
          Search
        </button>

      </div>

      {complaint && (

        <div className="bg-gray-50 p-4 rounded space-y-3">

          <p><strong>Grievance ID:</strong> {complaint.grievanceId}</p>
          <p><strong>Title:</strong> {complaint.title}</p>
          <p><strong>Category:</strong> {complaint.category}</p>

          <p>

            <strong>Status:</strong>

            <span
              className={`ml-2 px-3 py-1 rounded-full text-sm ${
                complaint.status === "Resolved"
                  ? "bg-green-100 text-green-600"
                  : complaint.status === "Rejected"
                  ? "bg-red-100 text-red-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {complaint.status}
            </span>

          </p>

          <p>
            <strong>Admin Comment:</strong>{" "}
            {complaint.adminComment || "No update yet"}
          </p>

          <p><strong>Date:</strong> {complaint.date}</p>

        </div>

      )}

    </div>

  );

};

export default TrackComplaint;