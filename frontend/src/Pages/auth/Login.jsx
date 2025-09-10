import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTwitter, FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import thanos from "../../../public/images/thanos.webp";

const Login = () => {
  const [userInput, setUserInput] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Password validation regex
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return regex.test(password);
  };

  const handleLogin = async () => {
    if (!userInput || !password) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    if (!validatePassword(password)) {
      setMessage(
        "⚠️ Password must be 6+ chars, include uppercase, lowercase, number, special char."
      );
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/auth/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_input: userInput,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json();
      console.log("✅ Login successful:", data);
      setMessage("✅ Login successful!");

      // if (data.token) {
      //   localStorage.setItem("authToken", data.token);
      // }
      setUserInput("");
      setPassword("");  
      navigate("/"); // Redirect to home page after successful login
    } catch (error) {
      setMessage("❌ Invalid username/email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section */}
      <div className="w-full md:w-2/5 bg-gray-900 flex flex-col relative px-6 sm:px-12 lg:px-16 min-h-screen md:min-h-auto">
        {/* ✅ SVG Logo */}
        <div
          className="absolute top-6 left-6 text-white hover:text-green-500 cursor-pointer"
          onClick={() => navigate("/")}
        >
     <svg
  xmlns="http://www.w3.org/2000/svg"
  preserveAspectRatio="xMidYMid"
  width="100"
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
        <div className="flex flex-col justify-center flex-grow pt-20 md:pt-0 md:mx-15 md:my-8">
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-snug text-left">
            Hello! Sign in <br /> to TEN
          </h2>

          <div className="w-full sm:w-80 text-left">
            {/* Email/Username Input */}
            <input
              type="text"
              placeholder="Email or Username"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="w-full px-3 py-2 mb-5 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Password Input */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mb-5 rounded-md bg-gray-800 text-sm text-white border border-gray-700 focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Message */}
            {message && (
              <p
                className={`text-xs mb-5 ${
                  message.startsWith("✅") ? "text-green-400" : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}

            {/* Button */}
            <button
              onClick={handleLogin}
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
                "Sign In"
              )}
            </button>
            {/* ✅ No account? Register */}
<p className="text-sm text-gray-400 mt-4 text-center">
  No account?{" "}
  <span
    onClick={() => navigate("/register")}
    className="text-green-500 hover:underline cursor-pointer"
  >
    Register here
  </span>
</p>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-6 mb-8 flex flex-col justify-center items-center text-gray-400 text-xs">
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
            <a href="https://twitter.com/CGMasterAcademy" target="_blank" rel="noreferrer">
              <FaTwitter size={20} className="hover:text-green-400" />
            </a>
            <a href="https://www.instagram.com/cgmasteracademy" target="_blank" rel="noreferrer">
              <FaInstagram size={20} className="hover:text-green-400" />
            </a>
            <a href="https://www.youtube.com/user/CGMWORKSHOPS?feature=mhsn" target="_blank" rel="noreferrer">
              <FaYoutube size={20} className="hover:text-green-400" />
            </a>
            <a href="https://www.facebook.com/cgmasteracedemy" target="_blank" rel="noreferrer">
              <FaFacebook size={20} className="hover:text-green-400" />
            </a>
          </div>

          <p>© 2025 CGMA | All rights reserved</p>
        </div>
      </div>

{/* Right Section */}
<div className="hidden md:block w-3/5 relative min-h-screen">
  <img
    src={thanos}
    alt="Login Illustration"
    className="w-full h-full object-cover object-center"
  />

  {/* 👇 Fix for orange seam */}
  <div className="absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-[#111827] to-transparent"></div>

  {/* ✅ Curve */}
  <svg
    className="absolute top-0 left-0 h-full w-[200px] sm:w-[280px] md:w-[350px] lg:w-[400px] xl:w-[450px] pointer-events-none"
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

export default Login;
