import { useState } from "react";

const RaiseComplaint = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const newComplaint = {
      ...formData,
      email: currentUser?.email,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem(
      "complaints",
      JSON.stringify([...existingComplaints, newComplaint])
    );

    alert("Complaint submitted successfully!");

    setFormData({
      title: "",
      category: "",
      description: "",
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Raise Complaint</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="title"
          placeholder="Complaint Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg"
        >
          <option value="">Select Category</option>
          <option value="Salary">Salary</option>
          <option value="Manager">Manager Behaviour</option>
          <option value="Work Environment">Work Environment</option>
        </select>

        <textarea
          name="description"
          placeholder="Describe your issue..."
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg"
          rows="4"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Submit Complaint
        </button>

      </form>
    </div>
  );
};

export default RaiseComplaint;