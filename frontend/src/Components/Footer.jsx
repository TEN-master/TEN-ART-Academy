import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";

function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-black text-gray-400 py-10 px-6">
      <div className="mx-auto max-w-[1200px] space-y-10">
        {/* Top Section */}
        <div className="flex flex-col gap-8 text-center md:text-left md:flex-row md:justify-between">
          {/* Brand / Contact */}
          <div className="space-y-3 ">
            <h2 className="text-3xl font-bold text-white md:text-3xl">
              TEN ART ACADEMY
            </h2>
            <h4 className="text-white-400 text-md ">
              info@entrepreneurshipnetwork.net
            </h4>
          </div>
          <div className="flex flex-wrap gap-15 flex-grow md:justify-end gap-y-8 justify-center">
            {/* Academies */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3">ACADEMIES</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/concept-art" className="hover:text-white">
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
              <h3 className="text-sm font-bold text-white mb-3">CAMPUS</h3>
              <ul className="space-y-2 text-sm">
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
                  <Link to="/gift-certificates" className="hover:text-white">
                    Gift Certificates
                  </Link>
                </li>
              </ul>
            </div>

            {/* About */}
            <div>
              <h3 className="text-sm font-bold text-white mb-3">ABOUT</h3>
              <ul className="space-y-2 text-sm">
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
              <h3 className="text-sm font-bold text-white mb-3">RESOURCES</h3>
              <ul className="space-y-2 text-sm">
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
                  <Link to="/financial" className="hover:text-white">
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
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start text-center md:text-left">
          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-white mb-2">FOLLOW US</h3>
            <p className="text-xs mb-3">
              Subscribe to get industry news, inspiration and TEN updates in
              your inbox
            </p>
            <form className="flex items-center bg-gray-800 rounded-lg px-3 py-2">
              <input
                type="email"
                placeholder="Email"
                className="text-sm bg-transparent outline-none text-gray-200 flex-grow placeholder-gray-400"
              />
              <button
                type="button"
                aria-label="Go to signup page"
                onClick={() => navigate("/signup")}
                className="text-gray-300 hover:text-white transition px-3 py-1"
              >
                →
              </button>
            </form>
          </div>

          <div className="flex justify-center md:justify-end flex-wrap gap-4 text-2xl mt-3 md:mt-15">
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
        <div className="border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between items-center text-xs gap-2">
          <p className="text-center">
            © 2025 TEN ART ACADEMY. All rights reserved. Become a better artist™
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/dmca" className="hover:text-white underline">
              DMCA
            </Link>
            <Link to="/privacy-policy" className="hover:text-white underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white underline">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
