import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { updateComplaintStatus } from "../../api/api";
const ReviewComplaint = () => {

  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    const stored =
      JSON.parse(localStorage.getItem("complaints")) || [];

    setComplaints(stored);

    const found = stored.find(
      (c) => c.grievanceId === id
    );

    setComplaint(found);

  }, [id]);

  if (!complaint) {
    return <p>Loading complaint...</p>;
  }

  /* 🧠 AI Sentiment Detection */
  const detectSentiment = (text = "") => {

    const lower = text.toLowerCase();

    if (
      lower.includes("angry") ||
      lower.includes("worst") ||
      lower.includes("harassment") ||
      lower.includes("abuse") ||
      lower.includes("bullying") ||
      lower.includes("unacceptable") ||
      lower.includes("threat") ||
      lower.includes("hostile")
    ) {
      return "Negative";
    }

    return "Neutral";
  };

  /* 🚨 AI Priority Detection */
  const detectPriority = (text = "") => {

    const lower = text.toLowerCase();

    if (
      lower.includes("urgent") ||
      lower.includes("immediately") ||
      lower.includes("as soon as possible") ||
      lower.includes("serious")
    ) {
      return "High";
    }

    return "Normal";
  };

  /* 📊 Monthly Complaint Trend */
  const monthlyData = [
    { month: "Jan", complaints: 3 },
    { month: "Feb", complaints: 5 },
    { month: "Mar", complaints: complaints.length }
  ];

  /* 🔁 Top Recurring Issue */
  const getTopIssue = () => {

    const count = {};

    complaints.forEach((c) => {
      count[c.category] = (count[c.category] || 0) + 1;
    });

    return Object.keys(count).reduce((a, b) =>
      count[a] > count[b] ? a : b
    );
  };

  return (

    <div className="space-y-8">

      <h1 className="text-2xl font-bold">
        Review Complaint
      </h1>

      {/* Complaint Info */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

        <p>
          <strong>Grievance ID:</strong> {complaint.grievanceId}
        </p>

        <p>
          <strong>Email:</strong> {complaint.email}
        </p>

        <p>
          <strong>Date:</strong> {complaint.date}
        </p>

      </div>

      {/* AI Analysis */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

          <h2 className="font-semibold mb-3">
            AI Analysis
          </h2>

          <p>
            <strong>Category:</strong> {complaint.category}
          </p>

          <p>
            <strong>Sentiment:</strong>{" "}
            {detectSentiment(complaint.description)}
          </p>

          <p>
            <strong>Priority:</strong>{" "}
            {detectPriority(complaint.description)}
          </p>

        </div>

        {/* Complaint Details */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

          <h2 className="font-semibold mb-3">
            Complaint Details
          </h2>

          <p>
            <strong>Title:</strong> {complaint.title}
          </p>

          <p>{complaint.description}</p>

        </div>

      </div>

      {/* Respond Section */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-6">

        <h2 className="font-semibold">
          Respond to Complaint
        </h2>

        <div>
          <p>
            <strong>Top Recurring Issue:</strong>{" "}
            {getTopIssue()}
          </p>
        </div>

        <div>

          <h3 className="mb-2">
            Monthly Complaint Trend
          </h3>

          <ResponsiveContainer width="100%" height={250}>

            <LineChart data={monthlyData}>

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="complaints"
                stroke="#3b82f6"
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );
};

export default ReviewComplaint;