const API_BASE = "http://localhost:8080/api";

export const registerUser = async (data) => {
  const res = await fetch(`${API_BASE}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const loginUser = async (data) => {
  const res = await fetch(`${API_BASE}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const raiseComplaint = async (data) => {
  const res = await fetch(`${API_BASE}/complaints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getAllComplaints = async () => {
  const res = await fetch(`${API_BASE}/complaints`);
  return res.json();
};

export const getUserComplaints = async (userId) => {
  const res = await fetch(`${API_BASE}/complaints/user/${userId}`);
  return res.json();
};

export const updateComplaintStatus = async (id, status) => {
  const res = await fetch(`${API_BASE}/complaints/${id}/status?status=${status}`, {
    method: "PUT",
  });
  return res.json();
};