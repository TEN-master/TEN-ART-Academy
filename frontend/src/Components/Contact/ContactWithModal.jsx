import React, { useState } from "react";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";
const ContactWithModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center px-4 py-12 relative">
      {/* Contact Section */}
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 backdrop-blur-lg bg-white/10 border border-white/10 rounded-2xl shadow-2xl p-10">
        
        {/* Contact Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsModalOpen(true);
          }}
          className="flex flex-col justify-center space-y-6"
        >
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Need guidance?
          </h2>
          <p className="text-lg text-gray-300 mb-2">We're here to help you succeed.</p>

          <div>
            <label className="text-sm text-gray-300 mb-1 block">First name</label>
            <input
              type="text"
              required
              placeholder="Your first name"
              className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 mb-1 block">Last name</label>
            <input
              type="text"
              required
              placeholder="Your last name"
              className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 mb-1 block">Email</label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="w-40 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg"
          >
            Continue →
          </button>
        </form>

        {/* Contact Info */}
        <div className="flex flex-col justify-center md:items-start text-gray-200 space-y-5">
          <div>
            <span className="font-semibold text-white">📍 Address</span>
            <p className="text-gray-400 text-sm mt-1">
              14144 Ventura Blvd., Suite #307 Sherman Oaks, CA 91423
            </p>
          </div>
          <div>
            <span className="font-semibold text-white">📞 Phone</span>
            <p className="text-gray-400 text-sm mt-1">+1-800-959-0316</p>
          </div>
          <div>
            <span className="font-semibold text-white">⏰ Hours</span>
            <p className="text-gray-400 text-sm mt-1">
              Mon - Fri, 10:00 AM - 5:30 PM 
            </p>
          </div>
          <div>
            <span className="font-semibold text-white">✉️ Email</span>
            <p className="text-gray-400 text-sm mt-1">info@entrepreneurshipnetwork.net</p>
          </div>
{/* Social Icons  */}
         <div className="flex justify-center flex-wrap gap-4 text-2xl mt-3 md:mt-15">
                     <a
                       href="https://x.com/we_are_ten"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaTwitter />
                     </a>
                     <a
                       href="https://www.facebook.com/p/The-Entrepreneurship-Network-100063983912464/"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaFacebook />
                     </a>
                     <a
                       href="https://www.instagram.com/theentrepreneurshipnetwork/?hl=en"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaInstagram />
                     </a>
                     <a
                       href="https://www.youtube.com/@theentrepreneurshipnetwork3348"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaYoutube />
                     </a>
                     <a
                       href="https://in.linkedin.com/company/the-entrepreneurship-network"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaLinkedin />
                     </a>
                     <a
                       href="https://in.pinterest.com/The_Entrepreneurship_Network/"
                       target="_blank"
                       rel="noreferrer"
                       className="hover:text-red-500 transition"
                     >
                       <FaPinterest />
                     </a>
                   </div>
        </div>
      </div>

      {/* Modal Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900/95 w-full max-w-2xl p-8 rounded-2xl shadow-2xl relative animate-fadeIn">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl"
              onClick={() => setIsModalOpen(false)}
            >
              &times;
            </button>

            <h2 className="text-3xl font-bold text-white mb-2">
              Need guidance?
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Fill out the form and our admissions team will reach out.
            </p>

            <form className="space-y-5">
              <div className="md:flex md:space-x-4">
                <div className="flex-1 mb-2">
                  <label className="text-sm text-gray-300 mb-1 block">
                    First name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="First name"
                  />
                </div>
                <div className="flex-1 mb-2">
                  <label className="text-sm text-gray-300 mb-1 block">
                    Last name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-300 mb-1 block">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Enter your email"
                />
              </div>

              <div className="md:flex md:space-x-4">
                <div className="flex-1 mb-2">
                  <label className="text-sm text-gray-300 mb-1 block">
                    Term Interested
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white outline-none focus:ring-2 focus:ring-red-500">
                    <option>2025 | Fall Term</option>
                    <option>2026 | Winter Term</option>
                    <option>2026 | Spring Term</option>
                    <option>2026 | Summer Term</option>
                  </select>
                </div>
                <div className="flex-1 mb-2">
                  <label className="text-sm text-gray-300 mb-1 block">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="Your phone"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-300 mb-1 block">
                  What can Admissions help you with?
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Share any questions or notes"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl bg-gray-700 text-white hover:bg-gray-600 transition"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold shadow-lg hover:opacity-90 transition"
                >
                  Submit →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactWithModal;
