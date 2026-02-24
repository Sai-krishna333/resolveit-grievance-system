import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "employee";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(
        (u) =>
          u.email === email &&
          u.password === password &&
          u.role === role
      );

      if (!user) {
        setError("Invalid email or password");
        setLoading(false);
        return;
      }

      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("currentUser", JSON.stringify(user));

      navigate(`/${role}/dashboard`);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-900 overflow-hidden">

      {/* Floating Glow Effects */}
      <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse top-[-100px] left-[-100px]"></div>
      <div className="absolute w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse bottom-[-100px] right-[-100px]"></div>

      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-10 w-full max-w-md text-white"
      >
        {/* Role Badge */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm px-3 py-1 bg-white/20 rounded-full capitalize font-semibold">
            {role} Login
          </span>

          <button
            type="button"
            onClick={() =>
              navigate(
                role === "employee"
                  ? "/login?role=admin"
                  : "/login?role=employee"
              )
            }
            className="text-sm underline"
          >
            Switch
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          Welcome Back
        </h2>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full mb-4 p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-white/20 placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {error && (
          <p className="text-red-300 text-sm mb-4">{error}</p>
        )}

        <button
          disabled={loading}
          className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-white/30"></div>
          <span className="px-3 text-sm">OR</span>
          <div className="flex-1 h-px bg-white/30"></div>
        </div>

        {/* Google Button (UI Only) */}
        <button
          type="button"
          className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Continue with Google
        </button>

        <p className="text-sm text-center mt-6">
          Don’t have an account?{" "}
          <Link
            to={`/register?role=${role}`}
            className="underline"
          >
            Register
          </Link>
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

export default Login;