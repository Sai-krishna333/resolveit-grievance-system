import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8080/api/auth/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    navigate("/verify-otp?email=" + email);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">

      <form onSubmit={handleSendOtp} className="bg-gray-800 p-8 rounded-lg">

        <h2 className="text-2xl mb-4">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="p-3 rounded w-full mb-4 text-black"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="bg-yellow-400 text-black px-6 py-2 rounded">
          Send OTP
        </button>

      </form>

    </div>
  );
};

export default ForgotPassword;