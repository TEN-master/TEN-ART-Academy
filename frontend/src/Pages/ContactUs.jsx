import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube
} from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", formData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center px-6 py-12 relative"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/2716795/pexels-photo-2716795.jpeg')"
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Section */}
        <div className="space-y-6 text-white">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="text-lg">
            Need guidance? We’re here to help! Email, call, or complete the form.
          </p>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold">Address:</p>
              <p>
                123 Creative Lane, Floor 5
                <br />
                Austin, TX 78701
              </p>
            </div>
            <div>
              <p className="font-semibold">Phone:</p>
              <p className="text-blue-400">+1-888-456-7890</p>
            </div>
            <div>
              <p className="font-semibold">Time:</p>
              <p>
                Mon – Sat
                <br />
                9:00 AM – 6:00 PM (Central Time)
              </p>
            </div>
            <div>
              <p className="font-semibold">Email:</p>
              <p className="text-blue-400">hello@artvisionstudio.com</p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="pt-6 flex gap-5 text-2xl text-white">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithub className="hover:text-gray-300" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="hover:text-blue-400" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="hover:text-pink-400" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="hover:text-blue-400" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="hover:text-sky-300" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="hover:text-red-500" />
            </a>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="w-full max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Get in Touch</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="First name"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                required
                className="w-1/2 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Last name"
                value={formData.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                required
                className="w-1/2 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <input
              type="email"
              placeholder="Your email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="flex gap-2">
              <select
                value={formData.countryCode}
                onChange={(e) => handleChange("countryCode", e.target.value)}
                required
                className="w-1/4 px-2 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+61">+61</option>
                <option value="+81">+81</option>
              </select>
              <input
                type="tel"
                placeholder="Phone number"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                required
                className="w-3/4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <textarea
              placeholder="Your message"
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              maxLength={100}
              required
              className="w-full px-4 py-2 border rounded-md resize-none min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <p className="text-xs text-right text-gray-500">
              {formData.message.length}/100
            </p>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
