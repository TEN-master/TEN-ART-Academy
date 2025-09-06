import React, { useState } from "react";
import { FaTwitter, FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import thanos from "../../../public/images/thanos.webp";

const Registration = () => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return regex.test(password);
  };

  const handleRegister = async () => {
    if (!form.name || !form.username || !form.email) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }
    if (!validatePassword(form.password)) {
      setMessage(
        "⚠️ Password must be at least 6 chars, include uppercase, lowercase, number & special char."
      );
      return;
    }
    if (form.password !== form.confirm_password) {
      setMessage("⚠️ Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/auth/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      const data = await response.json();
      console.log("✅ Registration success:", data);
      setMessage("✅ Registration successful! Please login.");
    } catch (err) {
      console.error("❌ Registration failed:", err);
      setMessage("❌ Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-x-hidden">
      {/* Left Section */}
      <div className="w-full md:w-2/5 bg-gray-900 flex flex-col relative px-6 sm:px-12 lg:px-16 min-h-screen md:min-h-auto">
        {/* ✅ SVG Logo */}
        <div className="mt-6 mb-8 text-white hover:text-green-500 cursor-pointer w-fit">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid"
            width="100"
            height="40"
            viewBox="0 0 2044 504"
            fill="currentColor"
          >
            <path d="M1849.221,502.086 L1760.496,353.886 L1674.307,502.725 L1480.379,503.362 L1761.764,8.945 L2043.149,502.086 L1849.221,502.086 ZM1380.880,504.002 L1380.880,195.466 L1401.793,162.889 L1380.880,162.889 L1245.889,400.517 L1109.001,162.889 L1091.889,162.889 L1109.001,195.466 L1109.001,504.002 L1040.554,504.002 L947.394,339.196 L947.394,-0.001 L1162.235,-0.001 L1245.889,145.645 L1331.445,-0.001 L1542.485,-0.001 L1542.485,310.449 L1542.485,339.196 L1446.156,504.002 L1380.880,504.002 ZM586.155,339.196 L700.229,339.196 L719.243,366.024 L736.354,366.024 L637.489,195.466 L833.317,195.466 L1012.037,504.002 L523.415,504.002 L422.648,339.196 L422.648,-0.001 L916.974,-0.001 L916.974,162.889 L586.155,162.889 L586.155,339.196 ZM394.130,339.196 L491.092,504.002 L102.667,504.002 L0.567,331.246 L0.567,-0.001 L394.130,-0.001 L394.130,162.889 L165.979,162.889 L165.979,339.196 L394.130,339.196 Z" />
          </svg>
        </div>

        {/* Form Section */}
        <div className="flex flex-col  mt-12 justify-start flex-grow mx-9 md:mt-0">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug text-left">
            Create your <br /> CGMA account
          </h2>

          <div className="w-full sm:w-80 text-left">
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={form.confirm_password}
              onChange={(e) =>
                setForm({ ...form, confirm_password: e.target.value })
              }
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {message && (
              <p
                className={`text-xs mb-3 ${
                  message.startsWith("✅") ? "text-green-400" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}

            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white text-sm font-medium py-2 rounded-md shadow-md transition flex items-center justify-center"
            >
              {loading ? (
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                "Register"
              )}
            </button>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-10 mb-6 flex flex-col justify-center items-center text-gray-400 text-xs">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <a href="/dmca" className="hover:text-green-400">
              DMCA
            </a>
            <a href="/privacy-policy" className="hover:text-green-400">
              Privacy policy
            </a>
            <a href="/terms" className="hover:text-green-400">
              Terms & conditions
            </a>
          </div>

          <div className="flex gap-6 mb-4">
            <a
              href="https://twitter.com/CGMasterAcademy"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter size={20} className="hover:text-green-400" />
            </a>
            <a
              href="https://www.instagram.com/cgmasteracademy"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram size={20} className="hover:text-green-400" />
            </a>
            <a
              href="https://www.youtube.com/user/CGMWORKSHOPS?feature=mhsn"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube size={20} className="hover:text-green-400" />
            </a>
            <a
              href="https://www.facebook.com/cgmasteracedemy"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook size={20} className="hover:text-green-400" />
            </a>
          </div>

          <p>© 2025 CGMA | All rights reserved</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden md:block w-3/5 relative min-h-screen overflow-hidden">
        <img
          src={thanos}
          alt="Register Illustration"
          className="w-full h-full object-cover object-center"
        />

        {/* 👇 Fix orange seam */}
        <div className="absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-[#111827] to-transparent"></div>

        {/* ✅ Curve */}
        <svg
          className="absolute top-0 left-0 h-full w-[350px] max-w-full pointer-events-none"
          viewBox="0 0 350 1080"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 H100 C300,360 -100,600 250,1080 H0 V0 Z"
            fill="#111827"
          />
        </svg>
      </div>
    </div>
  );
};

export default Registration;
