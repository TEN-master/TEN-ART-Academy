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
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-7xl justify-between flex">
          <div>
            <h2 className="text-[22px] font-bold text-white mb-2">
              TEN ART ACADEMY
            </h2>
            <p className="mb-1 text-[15px] text-white">0-0000-000-00</p>
            <Link
              to="/appointment"
              className="underline text-[15px] hover:text-white"
            >
              Request Appointment
            </Link>
          </div>

          <div className="flex text-[16px] gap-17 ">
            <div >
              <h3 className="text-[18px] font-semibold text-white mb-1">
                ACADEMIES
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/conceptart"
                    className=" hover:text-white"
                  >
                    Concept Art
                  </Link>
                </li>
                <li>
                  <Link to="/game-art" className=" hover:text-white">
                    Game Art
                  </Link>
                </li>
                <li>
                  <Link to="/vfx" className=" hover:text-white">
                    VFX
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-white mb-1">
                CAMPUS
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/academic-calendar"
                    className=" hover:text-white"
                  >
                    Academic Calendar
                  </Link>
                </li>
                <li>
                  <Link to="/tracks" className=" hover:text-white">
                    Tracks
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className=" hover:text-white">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link
                    to="/instructors"
                    className=" hover:text-white"
                  >
                    Instructors
                  </Link>
                </li>
                <li>
                  <Link to="/gifts" className=" hover:text-white">
                    Gift certificates
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-white mb-1">
                ABOUT
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link to="/ten" className=" hover:text-white">
                    TEN
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className=" hover:text-white"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/alumni" className=" hover:text-white">
                    Alumni
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    className=" hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-white mb-1">
                RESOURCES
              </h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/course-guide"
                    className=" hover:text-white"
                  >
                    Course Guide
                  </Link>
                </li>
                <li>
                  <Link
                    to="/portfolio-review"
                    className=" hover:text-white"
                  >
                    Portfolio Review
                  </Link>
                </li>
                <li>
                  <Link
                    to="/tuition-aid"
                    className=" hover:text-white"
                  >
                    Tuition Aid
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className=" hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/refund" className=" hover:text-white">
                    Refund
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className=" hover:text-white">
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

          <div className="flex items-end space-x-3 mt-4 text-[20px] ">
            <a
              href="https://x.com/we_are_ten"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.facebook.com/p/The-Entrepreneurship-Network-100063983912464/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/theentrepreneurshipnetwork/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@theentrepreneurshipnetwork3348"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
            >
              <FaYoutube />
            </a>
            <a
              href="https://in.linkedin.com/company/the-entrepreneurship-network"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://in.pinterest.com/The_Entrepreneurship_Network/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white text-[22px] transition-all duration-300"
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
