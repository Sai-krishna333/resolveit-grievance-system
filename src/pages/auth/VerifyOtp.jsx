import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const VerifyOtp = () => {

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email");

  // ⏳ OTP timer
  useEffect(() => {

    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);

  // 🔐 Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch("http://localhost:8080/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          otp
        })
      });

      if (response.ok) {
        navigate(`/reset-password?email=${email}`);
      } else {
        alert("Invalid or expired OTP");
      }

    } catch (error) {
      alert("Server error");
    }
  };

  // 🔁 Resend OTP
  const handleResendOtp = async () => {

    try {

      const response = await fetch("http://localhost:8080/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      if (response.ok) {
        alert("New OTP sent to your email");
        setTimer(60);
      } else {
        alert("Unable to resend OTP");
      }

    } catch (error) {
      alert("Server error");
    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-900 text-white">

      <form
        onSubmit={handleVerify}
        className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-10 w-full max-w-md"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          Verify OTP
        </h2>

        <p className="text-sm mb-4 text-center">
          OTP sent to <b>{email}</b>
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full mb-4 p-3 rounded-lg bg-white/20 placeholder-white"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button
          className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold"
        >
          Verify OTP
        </button>

        {/* ⏳ Timer + Resend */}
        <div className="text-center mt-4">

          {timer > 0 ? (
            <p className="text-sm">
              Resend OTP in <b>{timer}s</b>
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResendOtp}
              className="text-yellow-300 underline"
            >
              Resend OTP
            </button>
          )}

        </div>

      </form>
    </div>
  );
};

export default VerifyOtp;