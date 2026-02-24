import { useNavigate } from "react-router-dom";
import companyImg from "../../assets/company.png";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-900 text-white">

      {/* Floating Gradient Blobs */}
      <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse top-[-100px] left-[-100px]"></div>
      <div className="absolute w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse bottom-[-100px] right-[-100px]"></div>

      {/* Glass Navbar */}
      <div className="flex justify-between items-center px-12 py-6 backdrop-blur-md bg-white/10 border-b border-white/20 relative z-10">
        <h1 className="text-2xl font-bold tracking-wide">
          ResolveIT
        </h1>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/login?role=employee")}
            className="px-5 py-2 bg-white text-blue-700 rounded-lg font-semibold hover:scale-105 transition"
          >
            Employee Login
          </button>

          <button
            onClick={() => navigate("/login?role=admin")}
            className="px-5 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:scale-105 transition"
          >
            Admin Login
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="grid md:grid-cols-2 items-center px-12 py-24 gap-12 relative z-10">

        {/* Left */}
        <div>
          <h2 className="text-6xl font-extrabold leading-tight mb-6">
            Modern Grievance <br />
            <span className="text-yellow-400">Management Platform</span>
          </h2>

          <p className="text-lg text-gray-200 mb-8">
            Streamline employee complaints, enhance transparency,
            and ensure faster resolutions with ResolveIT.
          </p>

          <div className="space-x-4">
            <button
              onClick={() => navigate("/register?role=employee")}
              className="px-8 py-3 bg-white text-blue-800 font-semibold rounded-lg shadow-lg hover:scale-105 transition"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/login?role=employee")}
              className="px-8 py-3 border border-white rounded-lg hover:bg-white hover:text-blue-800 transition"
            >
              Login
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={companyImg}
            alt="Company"
            className="rounded-3xl shadow-2xl w-[85%] hover:scale-105 transition duration-500"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 bg-white text-gray-800 py-20 px-12 rounded-t-3xl shadow-2xl">

        <h3 className="text-4xl font-bold text-center mb-16">
          Powerful Features
        </h3>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="p-8 bg-gray-100 rounded-2xl shadow hover:shadow-xl transition">
            <h4 className="text-xl font-bold mb-4">📊 Smart Tracking</h4>
            <p>
              Monitor every complaint in real-time with a transparent workflow.
            </p>
          </div>

          <div className="p-8 bg-gray-100 rounded-2xl shadow hover:shadow-xl transition">
            <h4 className="text-xl font-bold mb-4">⚡ Fast Resolution</h4>
            <p>
              Admin dashboard ensures quick actions and better accountability.
            </p>
          </div>

          <div className="p-8 bg-gray-100 rounded-2xl shadow hover:shadow-xl transition">
            <h4 className="text-xl font-bold mb-4">🔒 Secure Access</h4>
            <p>
              Role-based authentication keeps your system secure and reliable.
            </p>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="text-center py-8 text-gray-300 relative z-10">
        © {new Date().getFullYear()} ResolveIT. All rights reserved.
      </div>

    </div>
  );
};

export default Welcome;