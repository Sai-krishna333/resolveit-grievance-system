import { useState } from "react";
import { raiseComplaint } from "../../api/api";
const RaiseComplaint = () => {

  // JWT version (no currentUser needed)
const token = localStorage.getItem("token");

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

  const generateGrievanceID = () => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    const nextNumber = stored.length + 1;
    const year = new Date().getFullYear();

    return `GRV-${year}-${String(nextNumber).padStart(4, "0")}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/complaints", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token   // ✅ JWT HEADER
      },
      body: JSON.stringify(formData)
    });
    const stored =
      JSON.parse(localStorage.getItem("complaints")) || [];

    const grievanceID = generateGrievanceID();

    const newComplaint = {
      grievanceId: grievanceID,
      title: formData.title,
      category: formData.category,
      description: formData.description,
      email: "from-token", // or remove later when backend extracts from JWT
      status: "Pending",
      date: new Date().toISOString().split("T")[0],
    };

    const updated = [...stored, newComplaint];

    localStorage.setItem("complaints", JSON.stringify(updated));

    alert(`Complaint submitted successfully!\nGrievance ID: ${grievanceID}`);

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