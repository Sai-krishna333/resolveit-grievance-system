import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "employee";

  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validatePassword(formData.password)) {
      setError(
        "Password must be minimum 6 characters, contain 1 capital letter, 1 number & 1 special character."
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // CHECK IF EMAIL ALREADY EXISTS
    const emailExists = users.find(
      (u) => u.email === formData.email
    );

    if (emailExists) {
      setError("Email already registered. Please login.");
      return;
    }

    const newUser = {
      name: formData.name,
      employeeId: formData.employeeId,
      dob: formData.dob,
      email: formData.email,
      password: formData.password,
      role,
    };

    // 🔵 SEND DATA TO SPRING BOOT BACKEND
    try {
      const response = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        mode: "cors",   // ✅ FIX FOR CORS
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        console.log("Backend returned error");
      }

    } catch (err) {
      console.log("Backend not reachable yet");
    }

    // ORIGINAL LOCALSTORAGE LOGIC (UNCHANGED)
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-900 overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse top-[-100px] left-[-100px]"></div>
      <div className="absolute w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse bottom-[-100px] right-[-100px]"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-10 w-full max-w-lg text-white"
      >
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm px-3 py-1 bg-white/20 rounded-full capitalize font-semibold">
            {role} Register
          </span>

          <button
            type="button"
            onClick={() =>
              navigate(
                role === "employee"
                  ? "/register?role=admin"
                  : "/register?role=employee"
              )
            }
            className="text-sm underline"
          >
            Switch Role
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          Create Account
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Employee ID"
            className="p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) =>
              setFormData({ ...formData, employeeId: e.target.value })
            }
            required
          />

          <input
            type="date"
            className="p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) =>
              setFormData({ ...formData, dob: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            className="p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          <input
            type="password"
            placeholder="Confirm Password"
            className="p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) =>
              setFormData({
                ...formData,
                confirmPassword: e.target.value,
              })
            }
            required
          />

        </div>

        {error && (
          <p className="text-red-300 text-sm mt-4">{error}</p>
        )}

        <button
          type="submit"
          className="w-full mt-6 bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          Register
        </button>

        <p className="text-sm text-center mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate(`/login?role=${role}`)}
            className="underline cursor-pointer"
          >
            Login
          </span>
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="block mx-auto mt-4 text-sm underline"
        >
          ← Back to Home
        </button>

      </form>
    </div>
  );
};

export default Register;