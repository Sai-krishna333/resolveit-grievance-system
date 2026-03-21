import { useState } from "react";

const Feedback = () => {
  const [message, setMessage] = useState("");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleSubmit = () => {
    if (!message.trim()) {
      alert("Please write feedback before submitting.");
      return;
    }

    const feedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbacks.push({
      name: currentUser?.name,
      email: currentUser?.email,
      message,
      date: new Date().toLocaleDateString(),
    });

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    alert("Feedback submitted successfully!");
    setMessage("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow transition-colors duration-300">

      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        Feedback
      </h2>

      <textarea
        placeholder="Write your feedback..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-3 border rounded-lg mb-4 dark:bg-gray-700 dark:text-white"
        rows={4}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Submit Feedback
      </button>

    </div>
  );
};

export default Feedback;