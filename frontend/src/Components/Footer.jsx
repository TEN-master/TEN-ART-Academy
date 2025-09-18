import React from "react";
import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-4">
      <div className="mx-auto max-w-[1200px] space-y-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center sm:items-start text-center sm:text-left">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3 hover:text-green-400">
              TEN ART ACADEMY
            </h2>
            <p className="mb-2 text-[15px] text-white">0-0000-000-00</p>
            <Link
              to="/appointment"
              className="underline text-[15px] hover:text-white transition"
            >
              Request Appointment
            </Link>
          </div>

          {/* Academies */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 hover:text-green-400">
              ACADEMIES
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/conceptart" className="hover:text-white">
                  Concept Art
                </Link>
              </li>
              <li>
                <Link to="/game-art" className="hover:text-white">
                  Game Art
                </Link>
              </li>
              <li>
                <Link to="/vfx" className="hover:text-white">
                  VFX
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 hover:text-green-400">
              CAMPUS
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/academic-calendar" className="hover:text-white">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link to="/programtracks" className="hover:text-white">
                  Tracks
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/instructors" className="hover:text-white">
                  Instructors
                </Link>
              </li>
              <li>
                <Link to="/gifts" className="hover:text-white">
                  Gift Certificates
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 hover:text-green-400">
              ABOUT
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/ten" className="hover:text-white">
                  TEN
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/alumni" className="hover:text-white">
                  Alumni
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3 hover:text-green-400">
              RESOURCES
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/course-guide" className="hover:text-white">
                  Course Guide
                </Link>
              </li>
              <li>
                <Link to="/portfolio-review" className="hover:text-white">
                  Portfolio Review
                </Link>
              </li>
              <li>
                <Link to="/tuition-aid" className="hover:text-white">
                  Tuition Aid
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/refund" className="hover:text-white">
                  Refund
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start text-center md:text-left">
          {/* Newsletter */}
          <div>
            <h3 className="text-base font-bold text-white mb-2 hover:text-green-400">
              FOLLOW US
            </h3>
            <p className="text-sm mb-3">
              Subscribe to get industry news, inspiration and TEN updates in
              your inbox
            </p>
            <form className="flex items-center bg-gray-800 rounded-lg px-3 py-2 gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="text-sm bg-transparent outline-none text-gray-200 flex-grow placeholder-gray-400"
              />
              <button
                type="submit"
                className="text-gray-300 hover:text-white transition px-3 py-1"
              >
                →
              </button>
            </form>
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end flex-wrap gap-4 text-2xl mt-3 md:mt-0">
            <a
              href="https://x.com/we_are_ten"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.facebook.com/p/The-Entrepreneurship-Network-100063983912464/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/theentrepreneurshipnetwork/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@theentrepreneurshipnetwork3348"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaYoutube />
            </a>
            <a
              href="https://in.linkedin.com/company/the-entrepreneurship-network"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://in.pinterest.com/The_Entrepreneurship_Network/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              <FaPinterest />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-4 text-center text-xs space-y-2">
          <p>
            © 2025 TEN ART ACADEMY. All rights reserved. Become a better artist™
          </p>
          <div className="flex flex-wrap justify-center gap-4">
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
      </div>
    </footer>
  );
}

export default Footer;
