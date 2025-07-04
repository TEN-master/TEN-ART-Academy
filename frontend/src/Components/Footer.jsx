import React from "react";
import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaVimeoV,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";
{
  /* npm install react-icons */
}

function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-1.5 px-2 text-xs">
      <div className="mx-auto max-w-[1000px]">
        <div className="max-w-7xl justify-between flex">
          <div>
            <h2 className="text-[20px] font-bold text-white mb-2">
              TEN ART ACADEMY
            </h2>
            <p className="mb-1 text-[13px] text-white">0-0000-000-00</p>
            <Link
              to="/appointment"
              className="underline text-[13px] hover:text-white"
            >
              Request Appointment
            </Link>
          </div>

          <div className="flex gap-20">
            <div>
              <h3 className="text-[13px] font-semibold text-white mb-1">
                ACADEMIES
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/concept-art"
                    className="text-[12px] hover:text-white"
                  >
                    Concept Art
                  </Link>
                </li>
                <li>
                  <Link to="/game-art" className="text-[12px] hover:text-white">
                    Game Art
                  </Link>
                </li>
                <li>
                  <Link to="/vfx" className="text-[12px] hover:text-white">
                    VFX
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-1">
                CAMPUS
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/academic-calendar"
                    className="text-[12px] hover:text-white"
                  >
                    Academic Calendar
                  </Link>
                </li>
                <li>
                  <Link to="/tracks" className="text-[12px] hover:text-white">
                    Tracks
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="text-[12px] hover:text-white">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link
                    to="/instructors"
                    className="text-[12px] hover:text-white"
                  >
                    Instructors
                  </Link>
                </li>
                <li>
                  <Link to="/gifts" className="text-[12px] hover:text-white">
                    Gift certificates
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-1">
                ABOUT
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link to="/ten" className="text-[12px] hover:text-white">
                    TEN
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="text-[12px] hover:text-white"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/alumni" className="text-[12px] hover:text-white">
                    Alumni
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    className="text-[12px] hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-white mb-1">
                RESOURCES
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/course-guide"
                    className="text-[12px] hover:text-white"
                  >
                    Course Guide
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio-review"
                    className="text-[12px] hover:text-white"
                  >
                    Portfolio Review
                  </Link>
                </li>
                <li>
                  <Link
                    to="/tuition-aid"
                    className="text-[12px] hover:text-white"
                  >
                    Tuition Aid
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-[12px] hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/refund" className="text-[12px] hover:text-white">
                    Refund
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-[12px] hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="mt-6 max-w-[280px]">
            <h3 className="text-[16px] font-bold text-white mb-1">FOLLOW US</h3>
            <p className="text-[12px] mb-2">
              Subscribe to get industry news, inspiration and TEN updates in
              your inbox
            </p>
            <form className="flex items-center bg-gray-800 rounded px-2 py-1">
              <input
                type="email"
                placeholder="Email"
                className="text-[13px] bg-transparent outline-none text-gray-200 flex-grow placeholder-gray-400"
              />
              <button
                type="submit"
                className="text-gray-300 hover:text-white ml-1"
              >
                →
              </button>
            </form>
          </div>

          <div className="flex items-end space-x-3 mt-4 text-[14px]">
            <a
              href="https://x.com/we_are_ten"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.facebook.com/p/The-Entrepreneurship-Network-100063983912464/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/theentrepreneurshipnetwork/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@theentrepreneurshipnetwork3348"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
            <a
              href="https://in.linkedin.com/company/the-entrepreneurship-network"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://in.pinterest.com/The_Entrepreneurship_Network/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaPinterest />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-gray-700 pt-2 text-xs text-center">
        <p>
          © 2025 TEN ART ACADEMY. All rights reserved. Become a better artist™
        </p>
        <div className="mt-1 space-x-3">
          <Link to="/ten" className="underline hover:text-white">
            TEN
          </Link>
          <Link to="/privacy-policy" className="underline hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/terms" className="underline hover:text-white">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
