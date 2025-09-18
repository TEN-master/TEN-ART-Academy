import React, { useState } from "react";
import { FaTwitter, FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import thanos from "../../../public/images/thanos.webp";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    author: false,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return regex.test(password);
  };

  const handleRegister = async () => {
    console.log("📦 Form data before submit:", form);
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
       // ✅ Clear all input fields
    setForm({
      name: "",
      username: "",
      email: "",
      password: "",
      confirm_password: "",
      author: false,
    });
    navigate("/login");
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
        {/* Logo */}
        <div
          className="mt-6 mb-8 text-white hover:text-green-500 cursor-pointer w-fit"
          onClick={() => navigate("/")}
        >
           <svg
  xmlns="http://www.w3.org/2000/svg"
  preserveAspectRatio="xMidYMid"
  width="85"
  height="60"
  viewBox="0 0 1500 500"
  fill="currentColor"
>

  <path d="M100,0 L520,0 L490,60 L360,60 L330,500 L230,500 L260,60 L140,60 Z" />


  <path d="M560,0 L900,0 L870,60 L720,60 L700,190 L860,190 L830,250 L700,250 L680,420 L870,420 L840,500 L540,500 Z" />

  <path d="M960,0 L1060,0 L1220,220 L1240,0 L1340,0 L1290,500 L1180,500 L1020,280 L1000,500 L900,500 Z" />
</svg>
          
        </div>

        {/* Form Section */}
        <div className="flex flex-col mt-12 justify-start flex-grow mx-9 md:mt-0 md:mx-20">
          <h2 className="text-white text-2xl sm:text-3xl md:text-3xl font-bold mb-4 leading-snug text-left">
            Create your <br /> TEN account
          </h2>

          <div className="w-full sm:w-80 text-left">
            {/* Name */}
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Username */}
            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Confirm Password */}
            <input
              type="password"
              placeholder="Confirm Password"
              value={form.confirm_password}
              onChange={(e) =>
                setForm({ ...form, confirm_password: e.target.value })
              }
              className="w-full px-3 py-2 mb-3 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

{/* Author True/False Select Side by Side */}
<div className="flex items-center justify-between mb-3">
  <label htmlFor="author" className="text-sm text-gray-300 mr-3">
    Register as Author
  </label>
  <select
    id="author"
    value={form.author ? "true" : "false"}
    onChange={(e) =>
      setForm({ ...form, author: e.target.value === "true" })
    }
    className="px-2 py-1 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none cursor-pointer"
  >
    <option value="false">NO</option>
    <option value="true">YES</option>
  </select>
</div>



            {/* Messages */}
            {message && (
              <p
                className={`text-xs mb-3 ${
                  message.startsWith("✅") ? "text-green-400" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}

            {/* Register Button */}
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
            {/* ✅ Already have account? Login */}
<p className="text-sm text-gray-400 mt-4 text-center">
  Already have an account?{" "}
  <span
    onClick={() => navigate("/login")}
    className="text-green-500 hover:underline cursor-pointer"
  >
    Login here
  </span>
</p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="hidden md:block w-3/5 relative min-h-screen overflow-hidden">
        <img
          src={thanos}
          alt="Register Illustration"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-[#111827] to-transparent"></div>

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
